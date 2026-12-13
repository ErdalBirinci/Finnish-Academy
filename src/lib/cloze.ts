import type { VocabWord } from '../types'
import { shuffle } from './srs'

// Kelimeyi anlamından değil, cümle içinde kullanımından soran alıştırma.
// Cümle yalnızca kelimenin gerçekten geçtiği örnekten üretilir; uydurulmaz.

export interface ClozeQuestion {
  wordId: string
  /** Kelimenin yerine boşluk konmuş Fince cümle. */
  sentence: string
  /** Doğru kelime. */
  answer: string
  /** Dört seçenek; doğru cevap dahil. */
  options: string[]
  /** Cümlenin Türkçe çevirisi. */
  translation: string
}

const BLANK = '_____'

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Cümlede tam kelime olarak geçen ilk eşleşmeyi boşluğa çevirir. */
function blankOut(sentence: string, word: string): string | null {
  const clean = word.trim()
  if (!clean) return null
  // \b Fince ä/ö harflerinde güvenilir değil; harf olmayan sınırlarla kontrol edilir.
  const pattern = new RegExp(`(?<!\\p{L})${escapeRegExp(clean)}(?!\\p{L})`, 'iu')
  if (!pattern.test(sentence)) return null
  return sentence.replace(pattern, BLANK)
}

function pickDistractors(word: VocabWord, pool: VocabWord[], count: number): string[] {
  const seen = new Set([word.fi.trim().toLowerCase()])
  const sameType: string[] = []
  const others: string[] = []
  for (const candidate of pool) {
    const fi = candidate.fi.trim()
    const key = fi.toLowerCase()
    if (!fi || seen.has(key)) continue
    seen.add(key)
    if (candidate.type === word.type) sameType.push(fi)
    else others.push(fi)
  }
  const ordered = [...shuffle(sameType), ...shuffle(others)]
  const picked: string[] = []
  for (const option of ordered) {
    if (picked.length >= count) break
    if (picked.some((existing) => existing.toLowerCase() === option.toLowerCase())) continue
    picked.push(option)
  }
  return picked
}

export function buildCloze(word: VocabWord, pool: VocabWord[], count = 3): ClozeQuestion | null {
  const example = (word.exampleFi ?? '').trim()
  if (!example) return null
  const sentence = blankOut(example, word.fi)
  if (!sentence) return null
  const options = [word.fi.trim(), ...pickDistractors(word, pool, Math.max(1, count))]
  return {
    wordId: word.id,
    sentence,
    answer: word.fi.trim(),
    options: shuffle(options),
    translation: (word.exampleTr ?? '').trim(),
  }
}

export function buildClozeSession(words: VocabWord[], size = 10): ClozeQuestion[] {
  const questions: ClozeQuestion[] = []
  const seen = new Set<string>()
  for (const word of shuffle(words)) {
    if (questions.length >= size) break
    if (seen.has(word.id)) continue
    const question = buildCloze(word, words)
    if (!question) continue
    seen.add(word.id)
    questions.push(question)
  }
  return questions
}
