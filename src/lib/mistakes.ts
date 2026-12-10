import type { ExerciseType, MistakeItem } from '../types'

// Hata defteri zamanlamasi: dogru cozulen hata daha gec, yanlis cozulen hemen tekrar sorulur.

const DAY_MS = 24 * 60 * 60 * 1000

function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function todayKey(now = new Date()): string {
  return dayKey(now)
}

export interface ReviewSchedule {
  due: string
  intervalDays: number
  reviewedCount: number
}

/** Tekrar sonucuna gore yeni araligi hesaplar. correctRatio: 0..1 */
export function nextReview(
  item: Pick<MistakeItem, 'intervalDays' | 'reviewedCount'>,
  correctRatio: number,
  now = new Date(),
): ReviewSchedule {
  const previous = Math.max(1, item.intervalDays ?? 1)
  const intervalDays = correctRatio >= 0.8 ? Math.min(60, previous * 2) : correctRatio >= 0.5 ? Math.max(2, previous) : 1
  const due = new Date(now.getTime() + intervalDays * DAY_MS)
  return { due: dayKey(due), intervalDays, reviewedCount: item.reviewedCount + 1 }
}

/** Kayit bugun tekrar edilmeli mi? Tarihi olmayan eski kayitlar hemen sorulur. */
export function isMistakeDue(item: Pick<MistakeItem, 'due'>, today = todayKey()): boolean {
  if (!item.due) return true
  return item.due <= today
}

export interface MistakeBreakdown {
  total: number
  due: number
  neverReviewed: number
  bySource: { source: string; total: number; due: number }[]
  byType: { type: ExerciseType; total: number }[]
}

export function mistakeBreakdown(items: MistakeItem[], today = todayKey()): MistakeBreakdown {
  const sources = new Map<string, { total: number; due: number }>()
  const types = new Map<ExerciseType, number>()
  let due = 0
  let neverReviewed = 0

  for (const item of items) {
    const isDue = isMistakeDue(item, today)
    if (isDue) due += 1
    if (item.reviewedCount === 0) neverReviewed += 1
    const source = sources.get(item.source) ?? { total: 0, due: 0 }
    source.total += 1
    if (isDue) source.due += 1
    sources.set(item.source, source)
    types.set(item.exercise.type, (types.get(item.exercise.type) ?? 0) + 1)
  }

  return {
    total: items.length,
    due,
    neverReviewed,
    bySource: [...sources.entries()]
      .map(([source, value]) => ({ source, ...value }))
      .sort((a, b) => b.due - a.due || b.total - a.total),
    byType: [...types.entries()].map(([type, total]) => ({ type, total })).sort((a, b) => b.total - a.total),
  }
}
