// Dikte karşılaştırması: yazılan cümleyi doğru cümleyle kelime ve harf
// düzeyinde karşılaştırır. Noktalama ve büyük harf önemsizdir.

import { levenshtein } from './srs'

/** Bir harf: doğru mu, farklı mı? */
export type CharPart = { char: string; diff: boolean }

export type WordStatus = 'ok' | 'letter' | 'wrong' | 'missing' | 'extra'

export type WordDiff = {
  /** Doğru kelime (fazladan yazılan kelimede boş). */
  target: string
  /** Kullanıcının yazdığı kelime (eksik kelimede boş). */
  typed: string
  status: WordStatus
  /** Doğru kelimenin harfleri; farklı harfler işaretli. */
  targetChars: CharPart[]
  /** Yazılan kelimenin harfleri; farklı harfler işaretli. */
  typedChars: CharPart[]
}

const PUNCTUATION = /[.,!?;:"'’‘“”«»()\-–—]/g

/** Harf işaretlerini atar: ä → a, ö → o. */
function foldLetters(word: string): string {
  return word.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

/** Cümleyi karşılaştırmaya uygun kelimelere böler. */
export function dictationWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(PUNCTUATION, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

function charParts(word: string, diff: boolean[]): CharPart[] {
  return word.split('').map((char, index) => ({ char, diff: Boolean(diff[index]) }))
}

/** İki kelimenin ortak harflerini bulur (en uzun ortak alt dizi). */
function charMasks(target: string, typed: string) {
  const n = target.length
  const m = typed.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] =
        target[i] === typed[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const targetMask = new Array<boolean>(n).fill(true)
  const typedMask = new Array<boolean>(m).fill(true)
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (target[i] === typed[j]) {
      targetMask[i] = false
      typedMask[j] = false
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i += 1
    } else {
      j += 1
    }
  }
  return { targetMask, typedMask, common: dp[0][0] }
}

type Pair = { target?: string; typed?: string }

/** Kelimeleri sırayla eşler: aynı kelimeler çapa, aralarda değişen kelimeler ikame. */
function alignWords(target: string[], typed: string[]): Pair[] {
  const n = target.length
  const m = typed.length
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = target[i] === typed[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }

  const pairs: Pair[] = []
  let pendingTarget: string[] = []
  let pendingTyped: string[] = []
  const flush = () => {
    const shared = Math.min(pendingTarget.length, pendingTyped.length)
    for (let k = 0; k < shared; k++) pairs.push({ target: pendingTarget[k], typed: pendingTyped[k] })
    for (let k = shared; k < pendingTarget.length; k++) pairs.push({ target: pendingTarget[k] })
    for (let k = shared; k < pendingTyped.length; k++) pairs.push({ typed: pendingTyped[k] })
    pendingTarget = []
    pendingTyped = []
  }

  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (target[i] === typed[j]) {
      flush()
      pairs.push({ target: target[i], typed: typed[j] })
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      pendingTarget.push(target[i])
      i += 1
    } else {
      pendingTyped.push(typed[j])
      j += 1
    }
  }
  while (i < n) pendingTarget.push(target[i++])
  while (j < m) pendingTyped.push(typed[j++])
  flush()
  return pairs
}

/** Cümleleri kelime ve harf farklarıyla karşılaştırır. */
export function diffSentence(target: string, typed: string): WordDiff[] {
  const targetWords = dictationWords(target)
  const typedWords = dictationWords(typed)

  return alignWords(targetWords, typedWords).map(({ target: want, typed: got }) => {
    if (want === undefined) {
      return { target: '', typed: got ?? '', status: 'extra', targetChars: [], typedChars: charParts(got ?? '', []) }
    }
    if (got === undefined) {
      return {
        target: want,
        typed: '',
        status: 'missing',
        targetChars: charParts(want, want.split('').map(() => true)),
        typedChars: [],
      }
    }
    if (want === got) {
      return { target: want, typed: got, status: 'ok', targetChars: charParts(want, []), typedChars: charParts(got, []) }
    }
    const { targetMask, typedMask } = charMasks(want, got)
    // Yalnızca ä/ö gibi harf işareti farkı ise ya da kelimenin çoğu tutuyorsa
    // harf hatası; çok farklıysa yanlış kelime.
    const onlyMarks = foldLetters(want) === foldLetters(got)
    const near = 1 - levenshtein(want, got) / Math.max(want.length, got.length, 1)
    return {
      target: want,
      typed: got,
      status: onlyMarks || near >= 0.7 ? 'letter' : 'wrong',
      targetChars: charParts(want, targetMask),
      typedChars: charParts(got, typedMask),
    }
  })
}

/** 0-100 arası puan: tam kelime 1, harf farkı yarım sayılır. */
export function dictationScore(words: WordDiff[]): number {
  const targetWords = words.filter((word) => word.status !== 'extra')
  if (targetWords.length === 0) return 0
  const points = targetWords.reduce(
    (sum, word) => sum + (word.status === 'ok' ? 1 : word.status === 'letter' ? 0.5 : 0),
    0,
  )
  return Math.round((points / targetWords.length) * 100)
}

export function isPerfectDictation(words: WordDiff[]): boolean {
  return words.length > 0 && words.every((word) => word.status === 'ok')
}

/** Cümledeki kelimeyi boşlukla değiştirir; büyük harf ve Fince harfler korunur. */
export function blankWord(sentence: string, word: string): string {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`(^|\\s)${escaped}(?=[\\s.,!?;:]|$)`, 'i')
  return pattern.test(sentence) ? sentence.replace(pattern, '$1___') : '___'
}

/**
 * Dikte kelimesini çalışma listesindeki kelimeyle eşleştirir.
 * Ek alan biçimler de eşleşir: "kirjastossa" → "kirjasto".
 */
export function matchStudyWord<T extends { id: string; fi: string }>(word: string, candidates: T[]): T | null {
  const target = dictationWords(word).join(' ')
  if (!target) return null
  let best: T | null = null
  let bestLength = 0
  for (const candidate of candidates) {
    const base = dictationWords(candidate.fi).join(' ')
    if (!base) continue
    const exact = base === target
    const inflected = base.length >= 4 && target.startsWith(base)
    if (!exact && !inflected) continue
    if (base.length > bestLength) {
      best = candidate
      bestLength = base.length
    }
  }
  return best
}

/** "3 doğru · 1 harf farkı · 1 kelime eksik" gibi kısa özet. */
export function dictationSummary(words: WordDiff[]): string {
  const ok = words.filter((word) => word.status === 'ok').length
  const letter = words.filter((word) => word.status === 'letter').length
  const wrong = words.filter((word) => word.status === 'wrong').length
  const missing = words.filter((word) => word.status === 'missing').length
  const extra = words.filter((word) => word.status === 'extra').length
  const parts = [`${ok} doğru`]
  if (letter) parts.push(`${letter} harf farkı`)
  if (wrong) parts.push(`${wrong} yanlış kelime`)
  if (missing) parts.push(`${missing} eksik`)
  if (extra) parts.push(`${extra} fazla`)
  return parts.join(' · ')
}
