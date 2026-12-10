// Sinav tarihine gore gunluk odak plani. Saf fonksiyon: ayni veri ve tarih ayni
// sonucu verir. Sinyaller mevcut kayitlardan gelir: hata defteri, kelime
// zamanlamasi, beceri puanlari ve tamamlanan icerik sayilari.

import type { UserData } from '../types'
import { mistakeBreakdown } from './mistakes'
import { isDue } from './srs'
import { vocabWords } from '../data/vocabulary'
import {
  grammarScore,
  listeningScore,
  readingScore,
  speakingScore,
  writingScore,
} from './stats'

export type ExamPhase = 'temel' | 'pekiştirme' | 'deneme' | 'son hafta'

export interface PlanFocus {
  /** Beceri adi, orn. "Hata tekrarı" */
  skill: string
  /** Neden bu odak secildi (Turkce) */
  reason: string
  /** Ogrencinin yapacagi somut is (Turkce) */
  action: string
  /** Uygulama yolu */
  path: string
  minutes: number
}

export interface ExamPlan {
  /** Sinava kalan gun; tarih yoksa veya gecersizse 0 */
  daysLeft: number
  phase: ExamPhase
  focus: PlanFocus[]
  weeklyTargetMinutes: number
  warnings: string[]
  /** Gecerli sinav tarihi (YYYY-MM-DD) veya null */
  examDate: string | null
}

const DAY_MS = 24 * 60 * 60 * 1000

function dateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function isIsoDate(value: string | undefined | null): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

function diffDays(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number)
  const [ty, tm, td] = to.split('-').map(Number)
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / DAY_MS)
}

export function examPhase(daysLeft: number): ExamPhase {
  if (daysLeft > 56) return 'temel'
  if (daysLeft > 28) return 'pekiştirme'
  if (daysLeft > 7) return 'deneme'
  return 'son hafta'
}

interface SkillSignal {
  skill: string
  score: number
  attempts: number
  reason: string
  action: string
  path: string
  minutes: number
  priority: number
}

function skillSignals(data: UserData): SkillSignal[] {
  const rows: { skill: string; score: number; attempts: number; action: string; path: string; minutes: number }[] = [
    {
      skill: 'Dilbilgisi',
      score: grammarScore(data),
      attempts: Object.keys(data.completedGrammar).length,
      action: 'Seviyenizdeki ilk tamamlanmamış dilbilgisi dersini bitirin.',
      path: '/dilbilgisi',
      minutes: 20,
    },
    {
      skill: 'Dinleme',
      score: listeningScore(data),
      attempts: Object.keys(data.completedListening).length,
      action: 'Bir kaydı yavaş hızda dinleyip transkriptle karşılaştırın.',
      path: '/dinleme',
      minutes: 15,
    },
    {
      skill: 'Okuma',
      score: readingScore(data),
      attempts: Object.keys(data.completedReading).length,
      action: 'Seviyenizde bir metin okuyup sorularını çözün.',
      path: '/okuma',
      minutes: 15,
    },
    {
      skill: 'Yazma',
      score: writingScore(data),
      attempts: data.writingSubmissions.length,
      action: 'Kısa bir yazma görevi yazın ve geri bildirimi okuyun.',
      path: '/yazma',
      minutes: 20,
    },
    {
      skill: 'Konuşma',
      score: speakingScore(data),
      attempts: data.speakingSessions.length,
      action: 'Bir konuşma senaryosunu sesli tamamlayın.',
      path: '/konusma',
      minutes: 15,
    },
  ]

  return rows.map((row) => ({
    ...row,
    reason:
      row.attempts === 0
        ? 'Bu beceride henüz kayıt yok.'
        : row.score < 75
          ? `Puanınız %${row.score}; hedef %75.`
          : `Puanınız %${row.score}; en düşük alan bu.`,
    priority: row.attempts === 0 ? 80 : Math.max(30, 85 - row.score),
  }))
}

/** Sinyalleri tek listeye indirir ve ayni beceriyi iki kez gostermez. */
export function buildExamPlan(data: UserData, today: Date = new Date()): ExamPlan {
  const todayIso = dateKey(today)
  const examDate = isIsoDate(data.examDate) ? data.examDate : null
  const daysLeft = examDate ? diffDays(todayIso, examDate) : 0
  const phase = examDate ? examPhase(daysLeft) : 'temel'

  const mistakes = mistakeBreakdown(data.mistakeLog, todayIso)
  const dueWords = vocabWords.filter((w) => isDue(data.wordStates[w.id], todayIso)).length

  const candidates: SkillSignal[] = []

  if (mistakes.due > 0) {
    candidates.push({
      skill: 'Hata tekrarı',
      score: 0,
      attempts: mistakes.due,
      reason: `${mistakes.due} hata kaydı tekrar bekliyor.`,
      action: 'Hata defterini açın; 10 soruluk tekrar oturumu çözün.',
      path: '/hata-defteri',
      minutes: Math.min(20, Math.max(10, mistakes.due * 2)),
      priority: 100,
    })
  }

  if (dueWords >= 5) {
    candidates.push({
      skill: 'Kelime',
      score: 0,
      attempts: dueWords,
      reason: `${dueWords} kelime bugün tekrar bekliyor.`,
      action: 'Kelime kartlarında tekrar oturumunu tamamlayın.',
      path: '/kelime',
      minutes: 15,
      priority: 95,
    })
  }

  // Ucuncu beceri yedek: hata ve kelime odagi yoksa plan yine uc madde dolsun.
  const skills = skillSignals(data).sort((a, b) => a.score - b.score || b.attempts - a.attempts)
  candidates.push(...skills.slice(0, 3))

  if (examDate) {
    if (phase === 'deneme' || phase === 'son hafta') {
      candidates.push({
        skill: 'Deneme',
        score: 0,
        attempts: data.examResults.length,
        reason:
          phase === 'son hafta'
            ? `Sınava ${Math.max(0, daysLeft)} gün kaldı; süre yönetimi belirleyici.`
            : `Sınava ${daysLeft} gün var; dört beceriyi birlikte ölçün.`,
        action:
          phase === 'son hafta'
            ? 'Bir deneme bölümünü süre tutarak çözün.'
            : 'Zamanlı bir YKI denemesi çözün.',
        path: '/yki',
        minutes: phase === 'son hafta' ? 25 : 40,
        priority: 90,
      })
    } else if (phase === 'temel') {
      candidates.push({
        skill: 'Günlük akış',
        score: 0,
        attempts: 0,
        reason: `Sınava ${daysLeft} gün var; düzenli günlük akış temel kurar.`,
        action: 'Bugünün günlük oturumunu tamamlayın.',
        path: '/gunluk',
        minutes: 15,
        priority: 20,
      })
    }
  }

  const seen = new Set<string>()
  const focus = candidates
    .sort((a, b) => b.priority - a.priority)
    .filter((item) => {
      if (seen.has(item.skill)) return false
      seen.add(item.skill)
      return true
    })
    .slice(0, 3)
    .map(({ skill, reason, action, path, minutes }) => ({ skill, reason, action, path, minutes }))

  const base = data.profile.dailyGoal * 7
  const phaseBonus = phase === 'deneme' ? 60 : phase === 'son hafta' ? 45 : phase === 'pekiştirme' ? 30 : 0
  const backlogBonus = mistakes.due > 20 ? 30 : 0
  const weeklyTargetMinutes = Math.min(900, Math.round((base + phaseBonus + backlogBonus) / 15) * 15)

  const warnings: string[] = []
  if (!examDate) {
    warnings.push('Sınav tarihi girilmedi. Tarih girince plan günlük hedefe göre hesaplanır.')
  } else if (daysLeft < 0) {
    warnings.push('Sınav tarihi geçmiş görünüyor. Yeni bir tarih girin.')
  }
  if (examDate && daysLeft >= 0 && daysLeft <= 14 && data.examResults.length === 0) {
    warnings.push('Son iki haftada hiç deneme çözmediniz. Süre baskısını şimdi deneyin.')
  }
  if (mistakes.due > 20) {
    warnings.push(`Hata defterinde ${mistakes.due} kayıt birikmiş. Sınav haftasına taşımadan azaltın.`)
  }
  if (dueWords > 80) {
    warnings.push(`${dueWords} kelime tekrar bekliyor. Günde 20 kelime ile birikimi eritin.`)
  }
  if (examDate && daysLeft >= 0 && daysLeft <= 28 && data.writingSubmissions.length === 0) {
    warnings.push('Yakın sınav için hiç yazma görevi tamamlamadınız. Bir e-posta görevi yazın.')
  }

  return { daysLeft, phase, focus, weeklyTargetMinutes, warnings, examDate }
}

/** Dashboard ve Ayarlar icin kisa etiket. */
export function phaseLabel(phase: ExamPhase): string {
  switch (phase) {
    case 'temel':
      return 'Temel kurma'
    case 'pekiştirme':
      return 'Pekiştirme'
    case 'deneme':
      return 'Deneme dönemi'
    case 'son hafta':
      return 'Son hafta'
  }
}
