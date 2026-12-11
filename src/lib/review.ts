// Hata defteri için aralıklı tekrar planlayıcısı (SM-2 benzeri).
// Doğru cevap aralığı büyütür; yanlış cevap aralığı 1 güne düşürür ve zorluk
// çarpanını azaltır. Çarpan 1.3'ün altına inmez; aralık 120 günü geçmez.
import type { MistakeItem } from '../types'

const DAY_MS = 24 * 60 * 60 * 1000

export const MIN_EASE = 1.3
export const MAX_EASE = 3
export const MAX_INTERVAL_DAYS = 120
export const DEFAULT_EASE = 2.5
export const QUEUE_LIMIT = 20

export type ReviewState = 'new' | 'learning' | 'review'

export interface ScheduledReview {
  due: string
  intervalDays: number
  reviewedCount: number
  ease: number
  lapses: number
}

/** Kaydın olgunluk durumu: yeni, öğrenme veya olgun tekrar. */
export function reviewStateOf(
  item: Pick<MistakeItem, 'reviewedCount' | 'intervalDays'>,
): ReviewState {
  if (!item.reviewedCount) return 'new'
  if ((item.intervalDays ?? 0) < 7) return 'learning'
  return 'review'
}

export const reviewStateLabel: Record<ReviewState, string> = {
  new: 'Yeni',
  learning: 'Öğrenme',
  review: 'Olgun tekrar',
}

function clampEase(value: number): number {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, Math.round(value * 100) / 100))
}

function dayKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/** Sonuca göre yeni aralık, tekrar tarihi ve zorluk çarpanını hesaplar. */
export function nextSchedule(
  item: Pick<MistakeItem, 'intervalDays' | 'reviewedCount' | 'ease' | 'lapses'>,
  correct: boolean,
  now = new Date(),
): ScheduledReview {
  const previousInterval = Math.max(0, item.intervalDays ?? 0)
  const reviewedCount = item.reviewedCount ?? 0
  let ease = clampEase(item.ease ?? DEFAULT_EASE)
  let lapses = item.lapses ?? 0
  let intervalDays: number

  if (correct) {
    if (reviewedCount === 0 || previousInterval === 0) intervalDays = 1
    else if (previousInterval < 3) intervalDays = 3
    else intervalDays = Math.round(previousInterval * ease)
    intervalDays = Math.min(MAX_INTERVAL_DAYS, Math.max(1, intervalDays))
    ease = clampEase(ease + 0.05)
  } else {
    lapses += 1
    ease = clampEase(ease - 0.2)
    intervalDays = 1
  }

  const due = new Date(now.getTime() + intervalDays * DAY_MS)
  return {
    due: dayKey(due),
    intervalDays,
    reviewedCount: reviewedCount + 1,
    ease,
    lapses,
  }
}

/**
 * Bugünün tekrar kuyruğu: önce gecikmiş kayıtlar (en eski önce), sonra hiç
 * tekrar edilmemişler, sonra kalanlar. En fazla 20 kayıt döner.
 */
export function buildReviewQueue(
  items: MistakeItem[],
  today = new Date().toISOString().slice(0, 10),
  limit = QUEUE_LIMIT,
): MistakeItem[] {
  const dueKey = (item: MistakeItem) => item.due ?? ''
  const overdue = items
    .filter((item) => !item.due || item.due <= today)
    .sort((a, b) => dueKey(a).localeCompare(dueKey(b)))
  const overdueIds = new Set(overdue.map((item) => item.id))
  const fresh = items
    .filter((item) => !overdueIds.has(item.id) && !item.reviewedCount)
    .sort((a, b) => dueKey(a).localeCompare(dueKey(b)))
  const later = items
    .filter((item) => !overdueIds.has(item.id) && item.reviewedCount > 0)
    .sort((a, b) => dueKey(a).localeCompare(dueKey(b)))
  return [...overdue, ...fresh, ...later].slice(0, Math.max(0, limit))
}
