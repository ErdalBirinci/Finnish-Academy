import { publishedLessons } from './content'
import { listeningTracks } from '../data/listening'
import { readingTexts } from '../data/reading'
import { vocabWords } from '../data/vocabulary'
import { roadmapLevels, levelOrder } from '../data/roadmap'
import type { CEFR, UserData } from '../types'

const pct = (score: number, total: number) => (total ? Math.round((score / total) * 100) : 0)

export function listeningScore(data: UserData): number {
  const rows = Object.values(data.completedListening)
  if (!rows.length) return 0
  return Math.round(rows.reduce((s, r) => s + pct(r.score, r.total), 0) / rows.length)
}

export function readingScore(data: UserData): number {
  const rows = Object.values(data.completedReading)
  if (!rows.length) return 0
  return Math.round(rows.reduce((s, r) => s + pct(r.score, r.total), 0) / rows.length)
}

export function grammarScore(data: UserData): number {
  const rows = Object.values(data.completedGrammar)
  if (!rows.length) return 0
  return Math.round(rows.reduce((s, r) => s + pct(r.score, r.total), 0) / rows.length)
}

export function writingScore(data: UserData): number {
  if (!data.writingSubmissions.length) return 0
  return Math.round(data.writingSubmissions.reduce((s, w) => s + w.analysis.score, 0) / data.writingSubmissions.length)
}

export function speakingScore(data: UserData): number {
  if (!data.speakingSessions.length) return 0
  return Math.round(data.speakingSessions.reduce((s, w) => s + w.score, 0) / data.speakingSessions.length)
}

export function overallProgress(data: UserData): number {
  const roadmap = roadmapLevels.find((r) => r.level === data.profile.level) ?? roadmapLevels[0]
  const grammarAtLevel = publishedLessons().filter((l) => l.level === data.profile.level || levelOrder.indexOf(l.level) < levelOrder.indexOf(data.profile.level))
  const grammarDone = Object.keys(data.completedGrammar).length
  const wordsKnown = Object.entries(data.wordStates).filter(([, s]) => s.box >= 2).length
  const g = Math.min(1, grammarDone / Math.max(1, grammarAtLevel.length || roadmap.grammarTarget))
  const v = Math.min(1, wordsKnown / Math.max(1, roadmap.vocabTarget * 0.25))
  const t = Math.min(1, data.totalMinutes / Math.max(1, roadmap.minutesTarget))
  return Math.round((g * 0.45 + v * 0.35 + t * 0.2) * 100)
}

export function wordsLearned(data: UserData): number {
  return Object.values(data.wordStates).filter((s) => s.correct > 0).length
}

export function knownWords(data: UserData): number {
  return Object.values(data.wordStates).filter((s) => s.box >= 2).length
}

export function dueVocabularyCount(data: UserData): number {
  const today = new Date().toISOString().slice(0, 10)
  return vocabWords.filter((w) => {
    const s = data.wordStates[w.id]
    return !s || s.due <= today
  }).length
}

export interface Recommendation {
  title: string
  reason: string
  path: string
  label: string
}

export function recommendNext(data: UserData): Recommendation {
  const level = data.profile.level
  const lessonsAtLevel = publishedLessons().filter((l) => l.level === level)
  const nextGrammar = lessonsAtLevel.find((l) => !data.completedGrammar[l.id])
  if (nextGrammar) {
    return {
      title: `${nextGrammar.level} · ${nextGrammar.title}`,
      reason: 'Seviyenizde henüz tamamlamadığınız ilk dilbilgisi dersi.',
      path: `/dilbilgisi/${nextGrammar.id}`,
      label: 'Derse git',
    }
  }
  const nextReading = readingTexts.find((t) => t.level === level && !data.completedReading[t.id])
  if (nextReading) {
    return {
      title: `${nextReading.level} · ${nextReading.title}`,
      reason: 'Okuma becerisini aynı seviyede pekiştirin.',
      path: '/okuma',
      label: 'Okumaya git',
    }
  }
  const nextListening = listeningTracks.find((t) => t.level === level && !data.completedListening[t.id])
  if (nextListening) {
    return {
      title: `${nextListening.level} · ${nextListening.title}`,
      reason: 'Dinleme pratiği ile kulak alışkanlığı kazanın.',
      path: '/dinleme',
      label: 'Dinlemeye git',
    }
  }
  const due = dueVocabularyCount(data)
  if (due > 0) {
    return {
      title: `${due} kelime tekrar bekliyor`,
      reason: 'Aralıklı tekrar planınıza göre bugün tekrar edilecek kelimeler var.',
      path: '/kelime',
      label: 'Kelime çalış',
    }
  }
  return {
    title: 'YKI deneme sınavı',
    reason: 'Dört beceriyi birlikte ölçen bir deneme ile seviyenizi kontrol edin.',
    path: '/yki',
    label: 'Sınav merkezi',
  }
}

export function weakAreas(data: UserData): { label: string; score: number; hint: string }[] {
  const areas = [
    { label: 'Dilbilgisi', score: grammarScore(data) || null, hint: 'Dilbilgisi derslerini ve alıştırmalarını tekrar edin.', path: '/dilbilgisi' },
    { label: 'Dinleme', score: listeningScore(data) || null, hint: 'Yavaş hızda dinleyip transkriptle karşılaştırın.', path: '/dinleme' },
    { label: 'Okuma', score: readingScore(data) || null, hint: 'Sözlük desteğiyle kısa metinlerden başlayın.', path: '/okuma' },
    { label: 'Yazma', score: writingScore(data) || null, hint: 'Kısa e-posta görevleriyle başlayın.', path: '/yazma' },
    { label: 'Konuşma', score: speakingScore(data) || null, hint: 'Rehberli konuşma senaryolarını tekrarlayın.', path: '/konusma' },
  ]
  return areas
    .filter((a) => a.score !== null && a.score < 70)
    .sort((a, b) => (a.score ?? 0) - (b.score ?? 0))
    .slice(0, 3)
    .map((a) => ({ label: a.label, score: a.score ?? 0, hint: a.hint }))
}

export function estimatedExamLevel(percent: number): CEFR {
  if (percent >= 90) return 'C1'
  if (percent >= 80) return 'B2'
  if (percent >= 65) return 'B1'
  if (percent >= 50) return 'A2'
  if (percent >= 35) return 'A1'
  return 'A0'
}

export function levelProgress(data: UserData) {
  return levelOrder.map((level) => {
    const lessons = publishedLessons().filter((l) => l.level === level)
    const done = lessons.filter((l) => data.completedGrammar[l.id]).length
    return { level, total: lessons.length, done }
  })
}
