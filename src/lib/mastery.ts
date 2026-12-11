// Beceri ustalığı tahmini ve hedefe kalan süre.
// Saf fonksiyonlar: aynı veri ve tarih aynı sonucu verir.
// Tahmin; tamamlanan içerik kapsamı, puanlar ve son çalışma gününe dayanır.
// Resmî seviye belgesi veya sınav sonucu değildir.

import type { CEFR, UserData } from '../types'
import { publishedLessons } from './content'
import { listeningTracks } from '../data/listening'
import { readingTexts } from '../data/reading'
import { vocabWords } from '../data/vocabulary'
import { writingTasks } from '../data/writing'
import { speakingScenarios } from '../data/speaking'
import {
  grammarScore,
  listeningScore,
  readingScore,
  speakingScore,
  writingScore,
} from './stats'

const DAY_MS = 24 * 60 * 60 * 1000
const TARGET_MASTERY = 70
const MINUTES_PER_POINT = 40

export type SkillKey = 'grammar' | 'vocabulary' | 'listening' | 'reading' | 'speaking' | 'writing'
export type Confidence = 'low' | 'medium' | 'high'

export interface SkillMastery {
  key: SkillKey
  label: string
  /** 0-100 arası tahmini ustalık */
  mastery: number
  confidence: Confidence
  /** Kısa, Türkçe kanıt cümlesi */
  evidence: string
}

export interface ReadinessForecast {
  estimatedLevel: CEFR
  targetLevel: CEFR
  /** Ağırlıklı genel ustalık (0-100) */
  overallMastery: number
  /** Hedefe kalan gün; yeterli kayıt yoksa null */
  daysToTarget: number | null
  /** Sınava kalan gün; tarih yoksa null */
  daysUntilExam: number | null
  /** Yetişip yetişmediği; tarih yoksa null */
  onTrack: boolean | null
  assumptions: string[]
}

const LEVELS: CEFR[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseKey(key: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null
  const [y, m, d] = key.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

/** Son çalışma gününe göre gün sayısı. Kayıt yoksa null. */
export function daysSinceActive(data: UserData, now: Date = new Date()): number | null {
  const keys = [
    data.lastActiveDate,
    ...Object.keys(data.activity ?? {}),
    ...data.writingSubmissions.map((w) => w.date?.slice(0, 10) ?? ''),
    ...data.speakingSessions.map((s) => s.date?.slice(0, 10) ?? ''),
    ...data.examResults.map((r) => r.date?.slice(0, 10) ?? ''),
  ].filter(Boolean)

  let latest: number | null = null
  for (const key of keys) {
    const time = parseKey(key)
    if (time !== null && (latest === null || time > latest)) latest = time
  }
  if (latest === null) return null
  const today = parseKey(dateKey(now))
  if (today === null) return null
  return Math.max(0, Math.round((today - latest) / DAY_MS))
}

/** Uzun aradan sonra ustalık puanını küçük ölçüde düşürür. */
function recencyFactor(days: number | null): number {
  if (days === null) return 1
  if (days > 60) return 0.8
  if (days > 30) return 0.88
  if (days > 14) return 0.94
  return 1
}

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

function confidenceOf(attempts: number, hasQuality: boolean): Confidence {
  if (attempts >= 8 && hasQuality) return 'high'
  if (attempts >= 3) return 'medium'
  return 'low'
}

function qualityScore(score: number, attempts: number): number {
  if (!attempts || score <= 0) return 0
  return score
}

/** Kapsam ve kaliteyi birleştirir: %60 kapsam, %40 kalite. */
function combine(coverage: number, quality: number, hasQuality: boolean): number {
  const qualityPart = hasQuality ? quality : 0
  return clampPercent((coverage * 0.6 + (qualityPart / 100) * 0.4) * 100)
}

function evidenceText(done: number, total: number, attempts: number, score: number, unit: string): string {
  if (attempts === 0 && done === 0) return `Henüz ${unit} kaydı yok.`
  if (score > 0) return `${done}/${total} ${unit} · ortalama %${score}.`
  return `${done}/${total} ${unit} tamamlandı.`
}

export function estimateMastery(data: UserData, now: Date = new Date()): SkillMastery[] {
  const days = daysSinceActive(data, now)
  const factor = recencyFactor(days)

  const grammarTotal = Math.max(1, publishedLessons().length)
  const grammarDone = Object.keys(data.completedGrammar).length
  const grammarPct = grammarScore(data)

  const vocabTotal = Math.max(1, vocabWords.length)
  const studied = Object.keys(data.wordStates).length
  const known = Object.values(data.wordStates).filter((s) => s.correct > 0).length
  const solid = Object.values(data.wordStates).filter((s) => s.box >= 2).length
  const vocabQuality = studied ? Math.round((solid / studied) * 100) : 0

  const listeningTotal = Math.max(1, listeningTracks.length)
  const listeningDone = Object.keys(data.completedListening).length
  const listeningPct = listeningScore(data)

  const readingTotal = Math.max(1, readingTexts.length)
  const readingDone = Object.keys(data.completedReading).length
  const readingPct = readingScore(data)

  const speakingTotal = Math.max(1, speakingScenarios.length)
  const speakingDone = data.speakingSessions.length
  const speakingPct = speakingScore(data)

  const writingTotal = Math.max(1, writingTasks.length)
  const writingDone = data.writingSubmissions.length
  const writingPct = writingScore(data)

  const rows: SkillMastery[] = [
    {
      key: 'grammar',
      label: 'Dilbilgisi',
      mastery: 0,
      confidence: confidenceOf(grammarDone, grammarPct > 0),
      evidence: evidenceText(grammarDone, grammarTotal, grammarDone, grammarPct, 'ders'),
    },
    {
      key: 'vocabulary',
      label: 'Kelime',
      mastery: 0,
      confidence: confidenceOf(studied, studied > 0),
      evidence: studied
        ? `${known}/${vocabTotal} kelime çalışıldı, ${solid} tanesi kalıcı kutusunda.`
        : 'Henüz kelime kaydı yok.',
    },
    {
      key: 'listening',
      label: 'Dinleme',
      mastery: 0,
      confidence: confidenceOf(listeningDone, listeningPct > 0),
      evidence: evidenceText(listeningDone, listeningTotal, listeningDone, listeningPct, 'kayıt'),
    },
    {
      key: 'reading',
      label: 'Okuma',
      mastery: 0,
      confidence: confidenceOf(readingDone, readingPct > 0),
      evidence: evidenceText(readingDone, readingTotal, readingDone, readingPct, 'metin'),
    },
    {
      key: 'speaking',
      label: 'Konuşma',
      mastery: 0,
      confidence: confidenceOf(speakingDone, speakingPct > 0),
      evidence: evidenceText(speakingDone, speakingTotal, speakingDone, speakingPct, 'oturum'),
    },
    {
      key: 'writing',
      label: 'Yazma',
      mastery: 0,
      confidence: confidenceOf(writingDone, writingPct > 0),
      evidence: evidenceText(writingDone, writingTotal, writingDone, writingPct, 'görev'),
    },
  ]

  for (const row of rows) {
    let base = 0
    switch (row.key) {
      case 'grammar':
        base = combine(Math.min(1, grammarDone / grammarTotal), qualityScore(grammarPct, grammarDone), grammarPct > 0)
        break
      case 'vocabulary':
        base = combine(Math.min(1, solid / vocabTotal), vocabQuality, studied > 0)
        break
      case 'listening':
        base = combine(
          Math.min(1, listeningDone / listeningTotal),
          qualityScore(listeningPct, listeningDone),
          listeningPct > 0,
        )
        break
      case 'reading':
        base = combine(Math.min(1, readingDone / readingTotal), qualityScore(readingPct, readingDone), readingPct > 0)
        break
      case 'speaking':
        base = combine(
          Math.min(1, speakingDone / speakingTotal),
          qualityScore(speakingPct, speakingDone),
          speakingPct > 0,
        )
        break
      case 'writing':
        base = combine(
          Math.min(1, writingDone / writingTotal),
          qualityScore(writingPct, writingDone),
          writingPct > 0,
        )
        break
    }
    row.mastery = clampPercent(base * factor)
  }

  return rows
}

function estimatedLevelOf(mastery: number): CEFR {
  if (mastery >= 85) return 'C1'
  if (mastery >= 72) return 'B2'
  if (mastery >= 58) return 'B1'
  if (mastery >= 40) return 'A2'
  if (mastery >= 22) return 'A1'
  return 'A0'
}

function nextLevel(level: CEFR): CEFR {
  const index = LEVELS.indexOf(level)
  if (index < 0) return 'A1'
  return LEVELS[Math.min(LEVELS.length - 1, index + 1)]
}

function avgDailyMinutes(data: UserData, now: Date, days = 14): number {
  let sum = 0
  for (let i = 0; i < days; i++) {
    const d = new Date(now)
    d.setDate(d.getDate() - i)
    sum += data.activity[dateKey(d)] ?? 0
  }
  return sum / days
}

function daysUntil(dateIso: string | undefined, now: Date): number | null {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return null
  const target = parseKey(dateIso)
  const today = parseKey(dateKey(now))
  if (target === null || today === null) return null
  return Math.round((target - today) / DAY_MS)
}

export function forecastExamReadiness(data: UserData, now: Date = new Date()): ReadinessForecast {
  const skills = estimateMastery(data, now)
  const weights: Record<SkillKey, number> = {
    grammar: 0.25,
    vocabulary: 0.2,
    listening: 0.18,
    reading: 0.15,
    speaking: 0.11,
    writing: 0.11,
  }
  const overallMastery = clampPercent(skills.reduce((sum, s) => sum + s.mastery * weights[s.key], 0))
  const estimatedLevel = estimatedLevelOf(overallMastery)

  const profileLevel = data.profile.level
  const targetLevel = LEVELS.indexOf(profileLevel) < LEVELS.indexOf('B1') ? 'B1' : nextLevel(profileLevel)

  const pace = avgDailyMinutes(data, now)
  const gap = Math.max(0, TARGET_MASTERY - overallMastery)
  let daysToTarget: number | null = null
  if (gap === 0) {
    daysToTarget = 0
  } else if (pace > 0) {
    const perDay = pace / MINUTES_PER_POINT
    daysToTarget = Math.min(730, Math.ceil(gap / perDay))
    if (gap / perDay > 730) daysToTarget = null
  }

  const examDays = daysUntil(data.examDate, now)
  const onTrack = examDays !== null && daysToTarget !== null ? daysToTarget <= examDays : null

  const assumptions: string[] = [
    `Hedef, %${TARGET_MASTERY} ustalık (yaklaşık ${targetLevel} becerisi).`,
    pace > 0
      ? `Son 14 günde günde ortalama ${Math.round(pace)} dakika çalıştınız.`
      : 'Son 14 günde çalışma kaydı yok; süre tahmini üretilemez.',
    `Her ${MINUTES_PER_POINT} dakika çalışmanın 1 ustalık puanı eklediği varsayılır.`,
  ]
  const inactive = daysSinceActive(data, now)
  if (inactive !== null && inactive > 14) {
    assumptions.push(`Son çalışmadan ${inactive} gün geçti; puanlar bu yüzden biraz düşük.`)
  }
  if (!data.examDate) {
    assumptions.push('Sınav tarihi girilmedi; sınava kalan gün hesaplanmadı.')
  }
  if (daysToTarget === null && gap > 0) {
    assumptions.push('Mevcut hızla hedef iki yıldan uzak; günlük süreyi artırın.')
  }

  return {
    estimatedLevel,
    targetLevel,
    overallMastery,
    daysToTarget,
    daysUntilExam: examDays,
    onTrack,
    assumptions,
  }
}
