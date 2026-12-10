import type { WritingAnalysis, CEFR, WritingTask } from '../types'

// Yerel, kural tabanli yazma analizi. AI DEGILDIR ve bunu arayuzde acikca belirtir.
// Gercek AI degerlendirmesi icin src/lib/tutor.ts kullanilir.

const TURKISH_CHARS = /[çğışİ]/
const COMMON_CONNECTIVES = [
  'koska',
  'mutta',
  'kuitenkin',
  'lisäksi',
  'siksi',
  'vaikka',
  'joten',
  'kun',
  'että',
  'myös',
  'ensin',
  'lopuksi',
  'toisaalta',
]

const NUMBER_WORDS = new Set([
  'kaksi',
  'kolme',
  'neljä',
  'viisi',
  'kuusi',
  'seitsemän',
  'kahdeksan',
  'yhdeksän',
  'kymmenen',
])

const COLLOQUIAL_FORMS = new Set(['mä', 'sä', 'oon', 'oot', 'mennään', 'tuun'])

const FUNCTION_WORDS = new Set([
  'ja',
  'on',
  'ei',
  'että',
  'se',
  'hän',
  'minä',
  'sinä',
  'me',
  'te',
  'he',
  'oli',
  'ovat',
  'kun',
  'jos',
  'mutta',
  'tai',
  'koska',
])

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

const LEVEL_THRESHOLDS: { level: CEFR; min: number }[] = [
  { level: 'C2', min: 92 },
  { level: 'C1', min: 85 },
  { level: 'B2', min: 76 },
  { level: 'B1', min: 65 },
  { level: 'A2', min: 52 },
  { level: 'A1', min: 35 },
  { level: 'A0', min: 0 },
]

export function levelFromScore(score: number): CEFR {
  return LEVEL_THRESHOLDS.find((t) => score >= t.min)!.level
}

export function analyzeWritingLocal(text: string, task?: WritingTask): WritingAnalysis {
  const issues: WritingAnalysis['issues'] = []
  const words = countWords(text)
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)
  const lower = text.toLowerCase()
  const wordList = lower.split(/\s+/).filter(Boolean)
  const unique = new Set(wordList).size
  const avgSentence = sentences.length ? words / sentences.length : 0
  const connectives = COMMON_CONNECTIVES.filter((c) => lower.includes(c))
  let grammar = 100
  let vocabulary = 100
  let structure = 100
  let spelling = 100
  let coherence = 100

  // Turkce karakter kullanimi (Fince yazimda yoktur). Ozel adlarda (orn. Ayşe) uyari verilmez.
  const turkishMatch = (() => {
    const m = text.match(TURKISH_CHARS)
    if (!m || m.index === undefined) return null
    const before = text.slice(0, m.index)
    const wordStart = before.lastIndexOf(' ') + 1
    const word = text.slice(wordStart, m.index + 1)
    const isProperNoun = /^[A-ZÇĞİÖŞÜ]/.test(word) && word.length > 1
    return isProperNoun ? null : m
  })()
  if (turkishMatch) {
    spelling -= 25
    issues.push({
      type: 'Yazım',
      fragment: turkishMatch[0],
      explanation:
        'Fince alfabesinde ç, ğ, ı, ş harfleri yoktur. Fince yazarken ä, ö ve y kullanılır; ı yerine y veya i gelir.',
      suggestion: 'Metindeki Türkçe harfleri Fince karşılıklarıyla değiştirin.',
    })
  }

  // Bitiş noktalama
  if (!/[.!?]$/.test(text.trim())) {
    spelling -= 8
    issues.push({
      type: 'Noktalama',
      fragment: text.trim().slice(-40),
      explanation: 'Metin cümle sonu noktalama işaretiyle bitmiyor.',
      suggestion: 'Son cümleye nokta veya soru işareti ekleyin.',
    })
  }

  // Buyuk harf ile baslama
  if (text.trim() && text.trim()[0] !== text.trim()[0].toUpperCase()) {
    spelling -= 5
    issues.push({
      type: 'Yazım',
      fragment: text.trim().slice(0, 30),
      explanation: 'Cümle büyük harfle başlamalı.',
      suggestion: 'İlk harfi büyük yapın.',
    })
  }

  // Bosluk ve tekrar
  if (/ {2,}/.test(text)) {
    spelling -= 4
    issues.push({
      type: 'Biçim',
      fragment: 'çift boşluk',
      explanation: 'Kelimeler arasında birden fazla boşluk var.',
      suggestion: 'Tek boşluk kullanın.',
    })
  }

  const repeated = wordList.filter((w, i) => i > 0 && w === wordList[i - 1] && w.length > 2)
  if (repeated.length) {
    vocabulary -= 6
    issues.push({
      type: 'Tekrar',
      fragment: repeated.slice(0, 3).join(', '),
      explanation: 'Aynı kelime art arda tekrarlanmış.',
      suggestion: 'Tekrarı silin veya eş anlamlı bir ifade kullanın.',
    })
  }

  // Sayi + yalin isim: "kaksi auto" yerine "kaksi autoa" gerekir.
  const numberPartitive = findNumberPartitiveIssue(text)
  if (numberPartitive) {
    grammar -= 8
    issues.push({
      type: 'Partitiivi',
      fragment: numberPartitive,
      explanation:
        'Sayıdan sonra isim partitiivi hâlinde gelir: kaksi autoa, kolme kirjaa, viisi lasta. "' +
        numberPartitive +
        '" biçiminde isim yalın hâlde görünüyor.',
      suggestion: 'Sayıdan sonra ismin partitiivi biçimini kullanın (ör. kaksi lasta, kolme taloa).',
    })
  }

  // Fiil cekimi ve olumsuz fiil: "minä on", "minä ei ole" vb.
  for (const verbIssue of findVerbIssues(text).slice(0, 2)) {
    grammar -= 6
    issues.push({
      type: 'Fiil çekimi',
      fragment: verbIssue.fragment,
      explanation: verbIssue.explanation,
      suggestion: `Doğru biçim: "${verbIssue.correction}".`,
    })
  }

  // Resmi olmayan kisaltmalar: yalnizca kayit duzeyi uyarisi, puan dusurmez.
  const colloquial = findColloquialForm(text)
  if (colloquial) {
    issues.push({
      type: 'Kayıt düzeyi',
      fragment: colloquial,
      explanation:
        'Metinde konuşma dili (puhekieli) biçimi var. Bu biçim günlük konuşmada doğaldır, ama resmî metinde yleiskieli kullanılır.',
      suggestion: 'Resmî metinlerde yazılı biçimi kullanın: minä olen, sinä olet, menemme, tulen.',
    })
  }

  // Virgul cevresindeki bosluk hatalari.
  const commaIssue = findCommaSpacingIssue(text)
  if (commaIssue) {
    spelling -= 4
    issues.push({
      type: 'Noktalama',
      fragment: commaIssue.fragment,
      explanation: commaIssue.explanation,
      suggestion: 'Virgülden önce boşluk bırakmayın; virgülden sonra bir boşluk bırakın.',
    })
  }

  // Unlu uyumu: son hece ile ek unlu­sü uyusmali (-ssa/-ssä, -sta/-stä, -lla/-llä, -lta/-ltä, -tta/-ttä, -na/-nä).
  const harmonyWords = findHarmonyIssues(text)
  for (const harmonyWord of harmonyWords) {
    grammar -= 6
    issues.push({
      type: 'Ünlü uyumu',
      fragment: harmonyWord,
      explanation: `"${harmonyWord}" biçiminde ek ünlüsü kelimenin son ünlüsüyle uyuşmuyor. Son ünlü a, o, u ise ek -ssa/-sta/-lla/-lta/-tta/-na; ä, ö, y ise ek -ssä/-stä/-llä/-ltä/-ttä/-nä olur.`,
      suggestion: 'Ek ünlüsünü kelimenin son ünlüsüne göre düzeltin.',
    })
  }

  // Kisa metin
  if (task && words < task.minWords) {
    const shortfall = (task.minWords - words) / Math.max(1, task.minWords)
    structure -= Math.min(30, Math.round(shortfall * 35) + 8)
    issues.push({
      type: 'Uzunluk',
      fragment: `${words} kelime`,
      explanation: `Bu görev için beklenen uzunluk ${task.minWords}–${task.maxWords} kelime. Metin ${task.minWords - words} kelime kısa.`,
      suggestion: 'Her istenen noktayı birer cümleyle ele alın.',
    })
  }

  // Cumle uzunlugu
  if (avgSentence > 30) {
    structure -= 8
    issues.push({
      type: 'Cümle yapısı',
      fragment: `ortalama ${Math.round(avgSentence)} kelime`,
      explanation: 'Cümleler çok uzun. Fince yazıda uzun cümleyi ikiye bölmek okunabilirliği artırır.',
      suggestion: 'Uzun cümleleri nokta ile ayırın.',
    })
  }

  // Baglac yoklugu
  if (words > 40 && connectives.length === 0) {
    coherence -= 10
    issues.push({
      type: 'Bağlantı',
      fragment: 'bağlaç yok',
      explanation: 'Metinde bağlaç kullanılmamış. Fikirleri bağlamak için "koska, mutta, lisäksi, siksi" gibi bağlaçlar gerekir.',
      suggestion: 'En az iki bağlaç ekleyin.',
    })
  }

  // Kelime cesitliligi
  const diversity = words ? unique / words : 0
  if (words > 25 && diversity < 0.55) {
    vocabulary -= 10
    issues.push({
      type: 'Kelime çeşitliliği',
      fragment: `tek/çok kelime oranı ${Math.round(diversity * 100)}%`,
      explanation: 'Aynı kelimeler sık tekrarlanıyor. Eş anlamlılar ve farklı yapılar kullanın.',
      suggestion: 'Yeni kelimeler deneyin, örn. "hyvä" yerine "erinomainen".',
    })
  } else if (connectives.length >= 2) {
    vocabulary += 4
  }

  grammar = clamp(grammar)
  vocabulary = clamp(vocabulary)
  structure = clamp(structure)
  spelling = clamp(spelling)
  coherence = clamp(coherence)

  let score = clamp(Math.round(grammar * 0.3 + vocabulary * 0.2 + structure * 0.2 + coherence * 0.2 + spelling * 0.1))

  // Uzunluk tabanli ust sinir: cok kisa metin yuksek seviye gosteremez.
  const lengthCap: { maxWords: number; cap: number; level: CEFR }[] = [
    { maxWords: 35, cap: 60, level: 'A2' },
    { maxWords: 70, cap: 72, level: 'B1' },
    { maxWords: 110, cap: 82, level: 'B2' },
    { maxWords: 160, cap: 89, level: 'C1' },
  ]
  const cap = lengthCap.find((c) => words < c.maxWords)
  if (cap) score = Math.min(score, cap.cap)

  // Seviye = puan tabanli seviye ile uzunluk sinirinin kucugu.
  const order: CEFR[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const byScore = levelFromScore(score)
  const finalLevel = cap && order.indexOf(cap.level) < order.indexOf(byScore) ? cap.level : byScore

  const strengths: string[] = []
  if (words >= (task?.minWords ?? 20)) strengths.push('Metin uzunluğu görev için yeterli.')
  if (connectives.length >= 2) strengths.push('Fikirler bağlaçlarla bağlanmış: ' + connectives.slice(0, 4).join(', '))
  if (avgSentence >= 6 && avgSentence <= 22) strengths.push('Cümle uzunlukları okunabilir düzeyde.')
  if (!TURKISH_CHARS.test(text)) strengths.push('Fince yazım harfleri doğru kullanılmış (ä, ö, y).')
  if (!issues.some((i) => i.type === 'Partitiivi') && hasCorrectNumberPartitive(text)) {
    strengths.push('Sayıdan sonra partitiivi doğru kullanılmış.')
  }
  if (issues.every((i) => i.type !== 'Fiil çekimi') && /\b(minä|sinä|me|te|he)\s+(olen|olet|olemme|olette|ovat)\b/i.test(text)) {
    strengths.push('Özne ile fiil çekimi uyumlu görünüyor.')
  }
  if (strengths.length === 0) strengths.push('Metin gönderildi — düzeltmeleri adım adım uygulayın.')

  const nextSteps: string[] = []
  if (issues.some((i) => i.type === 'Ünlü uyumu')) nextSteps.push('Ünlü uyumu dersini tekrar edin (A1: Vokaaliharmonia).')
  if (issues.some((i) => i.type === 'Bağlantı')) nextSteps.push('Bağlaçlar alıştırmasını çözün (B1: Konjunktiot).')
  if (issues.some((i) => i.type === 'Uzunluk')) nextSteps.push('Daha uzun bir taslak yazın: giriş, gövde, kapanış.')
  if (issues.some((i) => i.type === 'Partitiivi')) nextSteps.push('Sayı + partitiivi kuralını tekrar edin (A1: Partitiivi).')
  if (issues.some((i) => i.type === 'Fiil çekimi')) nextSteps.push('"Olla" fiilinin çekimini ve olumsuz biçimini tekrar edin (A1: Preesens).')
  if (issues.some((i) => i.type === 'Kayıt düzeyi')) nextSteps.push('Resmî metinlerde yleiskieli biçimini kullanın.')
  if (nextSteps.length === 0) nextSteps.push('Bu metni bir üst seviye görevle genişletin.')

  return {
    score,
    estimatedLevel: finalLevel,
    grammar,
    vocabulary,
    structure,
    spelling,
    coherence,
    issues: issues.slice(0, 10),
    strengths,
    nextSteps,
    source: 'local',
  }
}

// ---- Kural yardimcilari ----

const BACK_VOWELS = new Set(['a', 'o', 'u'])
const FRONT_VOWELS = new Set(['ä', 'ö', 'y'])

const HARMONY_ENDINGS: { ending: string; vowel: 'back' | 'front' }[] = [
  { ending: 'ssa', vowel: 'back' },
  { ending: 'ssä', vowel: 'front' },
  { ending: 'sta', vowel: 'back' },
  { ending: 'stä', vowel: 'front' },
  { ending: 'lla', vowel: 'back' },
  { ending: 'llä', vowel: 'front' },
  { ending: 'lta', vowel: 'back' },
  { ending: 'ltä', vowel: 'front' },
  { ending: 'tta', vowel: 'back' },
  { ending: 'ttä', vowel: 'front' },
  { ending: 'na', vowel: 'back' },
  { ending: 'nä', vowel: 'front' },
]

/** Kelimenin son unlu­sune gore uyum: e ve i notr kabul edilir. */
function stemHarmony(stem: string): 'back' | 'front' | 'neutral' {
  for (let i = stem.length - 1; i >= 0; i--) {
    const ch = stem[i]
    if (BACK_VOWELS.has(ch)) return 'back'
    if (FRONT_VOWELS.has(ch)) return 'front'
    if (ch === 'e' || ch === 'i') return 'neutral'
  }
  return 'neutral'
}

/** Yalnizca son hecenin unlu­sune gore yanlis ek almis kelimeleri dondurur. */
function findHarmonyIssues(text: string): string[] {
  const found: string[] = []
  const tokens = text.match(/[a-zåäö]+/gi) ?? []
  for (const raw of tokens) {
    const word = raw.toLowerCase()
    const match = HARMONY_ENDINGS.find((entry) => word.endsWith(entry.ending))
    if (!match || word.length <= match.ending.length + 2) continue
    const stem = word.slice(0, word.length - match.ending.length)
    const harmony = stemHarmony(stem)
    if (harmony === 'neutral' || harmony === match.vowel) continue
    if (!found.includes(raw)) found.push(raw)
    if (found.length >= 2) break
  }
  return found
}

/**
 * Isim partitiivi gibi mi gorunuyor? Partitiivi her zaman a/ä ile biter.
 * Son harf a/ä ve ondan onceki harf unlu ya da t ise partitiivi kabul edilir:
 * kirjaa, taloa, tyttöä, lasta, huonetta. "kirja", "kala", "kana" yalin sayilir.
 */
function looksPartitive(word: string): boolean {
  const lower = word.toLowerCase()
  if (!/[aä]$/.test(lower) || lower.length < 2) return false
  const previous = lower[lower.length - 2]
  return 'aäeiouyö'.includes(previous) || previous === 't'
}

/** Sayidan sonra partitiivi beklenir; yalin isim supheliyse eslesmeyi dondurur. */
function findNumberPartitiveIssue(text: string): string | null {
  const re = /\b(kaksi|kolme|neljä|viisi|kuusi|seitsemän|kahdeksan|yhdeksän|kymmenen)\s+([a-zåäö]+)(?![a-zåäö])/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(text))) {
    const noun = match[2]
    const lower = noun.toLowerCase()
    if (/^[A-ZÅÄÖ]/.test(noun)) continue
    if (FUNCTION_WORDS.has(lower) || NUMBER_WORDS.has(lower)) continue
    if (looksPartitive(noun)) continue
    return match[0]
  }
  return null
}

/** Sayidan sonra partitiivi dogru kullanilmis mi? (kaksi autoa, kolme kirjaa) */
function hasCorrectNumberPartitive(text: string): boolean {
  const re = /\b(kaksi|kolme|neljä|viisi|kuusi|seitsemän|kahdeksan|yhdeksän|kymmenen)\s+([a-zåäö]+)(?![a-zåäö])/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(text))) {
    const noun = match[2]
    const lower = noun.toLowerCase()
    if (FUNCTION_WORDS.has(lower) || NUMBER_WORDS.has(lower)) continue
    if (looksPartitive(noun)) return true
  }
  return false
}

interface VerbIssue {
  fragment: string
  correction: string
  explanation: string
}

const NEGATIVE_OLLA: Record<string, string> = {
  minä: 'minä en ole',
  sinä: 'sinä et ole',
  me: 'me emme ole',
  te: 'te ette ole',
  he: 'he eivät ole',
}

const PLURAL_OLLA: Record<string, string> = {
  me: 'me olemme',
  te: 'te olette',
  he: 'he ovat',
}

/** "olla" fiilinin yaygin cekim hatalarini bulur. */
function findVerbIssues(text: string): VerbIssue[] {
  const found: VerbIssue[] = []
  const add = (fragment: string, correction: string, explanation: string) => {
    const key = fragment.toLowerCase()
    if (!found.some((issue) => issue.fragment.toLowerCase() === key)) {
      found.push({ fragment, correction, explanation })
    }
  }

  const singular = text.match(/\b(minä|sinä)\s+on\b/i)
  if (singular) {
    const subject = singular[1].toLowerCase()
    add(singular[0], `${singular[1]} ${subject === 'minä' ? 'olen' : 'olet'}`, '"Olla" fiili özneye göre çekilir: minä olen, sinä olet.')
  }

  const plural = text.match(/\b(me|te|he)\s+on\b/i)
  if (plural) {
    const subject = plural[1].toLowerCase()
    add(plural[0], PLURAL_OLLA[subject], 'Çoğul özneden sonra "olla" çoğul çekilir: me olemme, te olette, he ovat.')
  }

  const mixed = text.match(/\b(sinä\s+olen|minä\s+olet)\b/i)
  if (mixed) {
    const isSine = mixed[0].toLowerCase().startsWith('sinä')
    add(mixed[0], isSine ? 'sinä olet' : 'minä olen', 'Özne ile fiil kişisi uyuşmuyor.')
  }

  const negative = text.match(/\b(minä|sinä|me|te|he)\s+ei\s+ole\b/i)
  if (negative) {
    const subject = negative[1].toLowerCase()
    add(negative[0], NEGATIVE_OLLA[subject], 'Olumsuz cümlede "ei" özneye göre çekilir: minä en ole, sinä et ole, me emme ole.')
  }

  const missingNegative = text.match(/\b(minä|sinä)\s+ole\b/i)
  if (missingNegative) {
    const subject = missingNegative[1].toLowerCase()
    add(missingNegative[0], NEGATIVE_OLLA[subject], 'Olumsuz cümlede olumsuz fiil gerekir: minä en ole, sinä et ole.')
  }

  return found
}

/** Konusma dili kisaltmasi var mi? */
function findColloquialForm(text: string): string | null {
  for (const raw of text.split(/\s+/)) {
    const word = raw.toLowerCase().replace(/[^a-zåäö]/g, '')
    if (COLLOQUIAL_FORMS.has(word)) return word
  }
  return null
}

/** Virgul oncesi/sonrasi bosluk hatasi. */
function findCommaSpacingIssue(text: string): { fragment: string; explanation: string } | null {
  const before = text.match(/\S\s+,/)
  if (before) {
    return {
      fragment: before[0].trim().slice(-12),
      explanation: 'Virgülden önce boşluk var. Fince yazıda virgül kelimeye bitişik yazılır.',
    }
  }
  const after = text.match(/,[a-zA-ZåäöÅÄÖ]/)
  if (after) {
    return {
      fragment: after[0],
      explanation: 'Virgülden sonra boşluk yok. Virgülden sonra bir boşluk gelir.',
    }
  }
  return null
}

function clamp(n: number): number {
  return Math.max(20, Math.min(100, Math.round(n)))
}
