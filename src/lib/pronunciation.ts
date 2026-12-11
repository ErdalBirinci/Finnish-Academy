// Konuşma tanıma çıktısını hedef cümleyle kelime kelime karşılaştırır.
// Puan TAHMİNİDİR: resmî telaffuz değerlendirmesi değildir.

export interface WordFeedback {
  expected: string
  heard: string | null
  ok: boolean
  nearMiss?: boolean
}

export interface PronunciationFeedback {
  score: number
  words: WordFeedback[]
  tips: string[]
}

function normalize(text: string): string {
  return text
    .toLocaleLowerCase('fi-FI')
    .replace(/[.,!?;:"'’”“()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function tokens(text: string): string[] {
  const clean = normalize(text)
  return clean ? clean.split(' ') : []
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j]
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return dp[n]
}

function isNear(a: string, b: string): boolean {
  if (a === b) return false
  return levenshtein(a, b) <= 1
}

const LONG_VOWEL = /([aeiouyäö])\1/
const LONG_CONSONANT = /([bcdfghjklmnpqrstvwxz])\1/

function addTip(tips: string[], tip: string) {
  if (!tips.includes(tip)) tips.push(tip)
}

/** Kelime hizalaması: eşleşme, yakın kelime, eksik ve fazla kelimeler. */
export function compareSpoken(target: string, heard: string): PronunciationFeedback {
  const expectedWords = tokens(target)
  const heardWords = tokens(heard)

  if (!expectedWords.length) {
    return { score: 0, words: [], tips: ['Önce hedef kelimeyi veya cümleyi yazın.'] }
  }
  if (!heardWords.length) {
    return {
      score: 0,
      words: expectedWords.map((expected) => ({ expected, heard: null, ok: false })),
      tips: ['Ses algılanmadı. Mikrofon iznini kontrol edip daha yakın konuşun.'],
    }
  }

  const m = expectedWords.length
  const n = heardWords.length
  const cost: number[][] = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => 0))
  for (let i = 1; i <= m; i++) cost[i][0] = i
  for (let j = 1; j <= n; j++) cost[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const same = expectedWords[i - 1] === heardWords[j - 1]
      const near = !same && isNear(expectedWords[i - 1], heardWords[j - 1])
      const sub = cost[i - 1][j - 1] + (same ? 0 : near ? 0.5 : 1)
      cost[i][j] = Math.min(sub, cost[i - 1][j] + 1, cost[i][j - 1] + 1)
    }
  }

  const words: WordFeedback[] = []
  const tips: string[] = []
  let i = m
  let j = n
  let exact = 0
  let near = 0
  let extras = 0

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const a = expectedWords[i - 1]
      const b = heardWords[j - 1]
      if (a === b && Math.abs(cost[i][j] - cost[i - 1][j - 1]) < 1e-9) {
        words.unshift({ expected: a, heard: b, ok: true })
        exact += 1
        i -= 1
        j -= 1
        continue
      }
      const nearMatch = isNear(a, b)
      const step = nearMatch ? 0.5 : 1
      if (Math.abs(cost[i][j] - (cost[i - 1][j - 1] + step)) < 1e-9) {
        words.unshift({ expected: a, heard: b, ok: false, nearMiss: nearMatch })
        if (nearMatch) near += 1
        collectTips(a, b, tips)
        i -= 1
        j -= 1
        continue
      }
    }
    if (i > 0 && Math.abs(cost[i][j] - (cost[i - 1][j] + 1)) < 1e-9) {
      words.unshift({ expected: expectedWords[i - 1], heard: null, ok: false })
      addTip(tips, `“${expectedWords[i - 1]}” kelimesi duyulmadı. Cümleyi küçük parçalara bölerek söyleyin.`)
      i -= 1
      continue
    }
    extras += 1
    j -= 1
  }

  const raw = (exact + near * 0.6) / m - Math.min(0.2, extras * 0.05)
  const score = Math.max(0, Math.min(100, Math.round(raw * 100)))

  if (!tips.length && score >= 95) {
    addTip(tips, 'Kelime sınırları net. Şimdi hızı biraz artırıp aynı cümleyi tekrar edin.')
  }
  if (!tips.length) {
    addTip(tips, 'Anlaşıldı. Uzun sesleri koruyarak bir kez daha söyleyin.')
  }

  return { score, words, tips: tips.slice(0, 3) }
}

function collectTips(expected: string, heard: string, tips: string[]) {
  const e = expected
  const h = heard

  if (h.includes('ü') && e.includes('y')) {
    addTip(tips, 'Fince y sesi dilin arkasında oluşur; Türkçedeki “ü” gibi yuvarlanmaz.')
  }
  if (h.includes('y') && e.includes('ü')) {
    addTip(tips, 'Fince ä/ö/ü yuvarlak seslerdir; “y” yazımı ince ve düz bir ses verir.')
  }
  if (h.includes('a') && e.includes('ä')) {
    addTip(tips, 'ä sesi “a” değil, “e” ile “a” arasında ince bir sestir: ääni, päivä.')
  }
  if (h.includes('ä') && !e.includes('ä')) {
    addTip(tips, 'Türkçe “e” sesi Fince “ä” yerine geçmez; ä daha açık söylenir.')
  }
  if (h.includes('o') && e.includes('ö')) {
    addTip(tips, 'ö sesi “o” değil; dudaklar yuvarlak, dil öndedir: työ, yö.')
  }
  if (LONG_VOWEL.test(e) && !LONG_VOWEL.test(h)) {
    addTip(tips, 'Uzun ünlüyü iki kat söyleyin: tuuli, sataa, tiili.')
  }
  if (LONG_CONSONANT.test(e) && !LONG_CONSONANT.test(h)) {
    addTip(tips, 'Çift ünsüzü belirgin tutun: kukka, kissa, kyllä.')
  }
  if (e.length > h.length + 2 && !tips.length) {
    addTip(tips, 'Kelimenin sonunu yutmayın; son heceyi de söyleyin.')
  }
}
