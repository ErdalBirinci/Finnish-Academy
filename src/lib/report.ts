// İlerleme raporu: son N günün özeti, beceri tablosu, zayıf alanlar ve
// sonraki adımlar. Saf fonksiyon; testte tarih ve toplamlar dışarıdan verilir.
import type { UserData } from '../types'

export interface ContentTotals {
  grammar: number
  reading: number
  listening: number
}

export interface ReportSkill {
  key: 'grammar' | 'listening' | 'reading' | 'vocabulary' | 'writing' | 'speaking'
  label: string
  done: number
  total: number | null
  score: number
  hint: string
}

export interface ReportTotals {
  minutes: number
  xp: number
  sessions: number
  activeDays: number
}

export interface ReportExam {
  name: string
  date: string
  percent: number
}

export interface ProgressReport {
  period: { from: string; to: string; days: number }
  totals: ReportTotals
  bySkill: ReportSkill[]
  weakest: ReportSkill[]
  recentExams: ReportExam[]
  nextSteps: string[]
}

const dayKey = (d: Date) => d.toISOString().slice(0, 10)

function averageScore(rows: { score: number; total: number }[]): number {
  const valid = rows.filter((r) => r.total > 0)
  if (!valid.length) return 0
  return Math.round(valid.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) / valid.length)
}

const HINTS: Record<ReportSkill['key'], string> = {
  grammar: 'Dilbilgisi dersleri ve alıştırmaları',
  listening: 'Gerçek kayıtlarla dinleme',
  reading: 'Okuma metinleri ve sorular',
  vocabulary: 'Kelime kartları ve tekrar',
  writing: 'Yazma görevleri ve geri bildirim',
  speaking: 'Konuşma oturumları',
}

/** Son `days` günü kapsayan rapor üretir. */
export function buildReport(
  data: UserData,
  now: Date = new Date(),
  days = 30,
  totals: ContentTotals = { grammar: 0, reading: 0, listening: 0 },
): ProgressReport {
  const windowDays = Math.max(1, Math.min(365, Math.floor(days)))
  const from = new Date(now)
  from.setDate(from.getDate() - (windowDays - 1))
  const fromKey = dayKey(from)
  const toKey = dayKey(now)

  let minutes = 0
  let activeDays = 0
  for (const [key, value] of Object.entries(data.activity)) {
    if (key < fromKey || key > toKey) continue
    minutes += value
    if (value > 0) activeDays += 1
  }

  const sessionsInWindow = (data.dailySessions ?? []).filter((s) => s.date >= fromKey && s.date <= toKey).length

  const grammarRows = Object.values(data.completedGrammar)
  const listeningRows = Object.values(data.completedListening)
  const readingRows = Object.values(data.completedReading)
  const wordStates = Object.values(data.wordStates)
  const knownWords = wordStates.filter((w) => w.box >= 2).length

  const bySkill: ReportSkill[] = [
    {
      key: 'grammar',
      label: 'Dilbilgisi',
      done: grammarRows.length,
      total: totals.grammar || null,
      score: averageScore(grammarRows),
      hint: HINTS.grammar,
    },
    {
      key: 'listening',
      label: 'Dinleme',
      done: listeningRows.length,
      total: totals.listening || null,
      score: averageScore(listeningRows),
      hint: HINTS.listening,
    },
    {
      key: 'reading',
      label: 'Okuma',
      done: readingRows.length,
      total: totals.reading || null,
      score: averageScore(readingRows),
      hint: HINTS.reading,
    },
    {
      key: 'vocabulary',
      label: 'Kelime',
      done: wordStates.length,
      total: null,
      score: wordStates.length ? Math.round((knownWords / wordStates.length) * 100) : 0,
      hint: HINTS.vocabulary,
    },
    {
      key: 'writing',
      label: 'Yazma',
      done: data.writingSubmissions.length,
      total: null,
      score: data.writingSubmissions.length
        ? Math.round(data.writingSubmissions.reduce((s, w) => s + w.analysis.score, 0) / data.writingSubmissions.length)
        : 0,
      hint: HINTS.writing,
    },
    {
      key: 'speaking',
      label: 'Konuşma',
      done: data.speakingSessions.length,
      total: null,
      score: data.speakingSessions.length
        ? Math.round(data.speakingSessions.reduce((s, w) => s + w.score, 0) / data.speakingSessions.length)
        : 0,
      hint: HINTS.speaking,
    },
  ]

  const weak = bySkill
    .filter((s) => s.done > 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)

  const recentExams: ReportExam[] = [...data.examResults]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 3)
    .map((r) => ({
      name: r.examName,
      date: r.date,
      percent: Math.round((r.totalScore / Math.max(1, r.maxScore)) * 100),
    }))

  const nextSteps: string[] = []
  for (const skill of weak) {
    if (skill.score >= 80) continue
    nextSteps.push(`${skill.label}: %${skill.score} — ${skill.hint} ile pekiştirin.`)
  }
  const overdue = data.mistakeLog.filter((m) => !m.due || m.due <= toKey).length
  if (overdue > 0) nextSteps.push(`Hata defterinde ${overdue} kayıt tekrar bekliyor.`)
  if (!data.lastBackupAt) nextSteps.push('Bu cihazdaki ilerleme için JSON yedeği indirin.')
  if (nextSteps.length === 0) nextSteps.push('Düzenli çalışmayı sürdürün; dört beceriyi dengede tutun.')

  return {
    period: { from: fromKey, to: toKey, days: windowDays },
    totals: {
      minutes,
      xp: data.xp,
      sessions: sessionsInWindow || activeDays,
      activeDays,
    },
    bySkill,
    weakest: weak,
    recentExams,
    nextSteps: nextSteps.slice(0, 4),
  }
}

export function formatReportDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('tr-TR')
}
