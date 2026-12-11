import { describe, expect, it } from 'vitest'
import { buildReviewQueue, DEFAULT_EASE, MAX_INTERVAL_DAYS, MIN_EASE, nextSchedule, reviewStateOf } from './review'
import type { MistakeItem } from '../types'

const now = new Date('2026-12-11T09:00:00Z')

function schedule(overrides: Partial<MistakeItem> = {}, correct = true) {
  return nextSchedule(
    {
      intervalDays: 0,
      reviewedCount: 0,
      ease: DEFAULT_EASE,
      lapses: 0,
      ...overrides,
    },
    correct,
    now,
  )
}

function item(overrides: Partial<MistakeItem>): MistakeItem {
  return {
    id: overrides.id ?? 'x',
    source: 'Test',
    path: '/',
    exercise: {
      id: 'e1',
      type: 'fill-blank',
      prompt: 'p',
      answer: 'a',
      explanation: 'e',
    },
    date: '2026-12-01T00:00:00.000Z',
    wrongCount: 1,
    reviewedCount: 0,
    ...overrides,
  }
}

describe('nextSchedule', () => {
  it('yeni kayıtta doğru cevap 1 gün sonra tekrar eder', () => {
    const result = schedule()
    expect(result.intervalDays).toBe(1)
    expect(result.due).toBe('2026-12-12')
    expect(result.reviewedCount).toBe(1)
  })

  it('aralık doğru cevaplarda büyür', () => {
    const first = schedule()
    const second = schedule({ intervalDays: first.intervalDays, reviewedCount: first.reviewedCount }, true)
    const third = schedule({ intervalDays: second.intervalDays, reviewedCount: second.reviewedCount }, true)
    expect(second.intervalDays).toBe(3)
    expect(third.intervalDays).toBeGreaterThan(second.intervalDays)
  })

  it('yanlış cevap aralığı 1 güne düşürür ve zorluk çarpanını azaltır', () => {
    const result = schedule({ intervalDays: 30, reviewedCount: 5, ease: 2.5 }, false)
    expect(result.intervalDays).toBe(1)
    expect(result.ease).toBe(2.3)
    expect(result.lapses).toBe(1)
    expect(result.due).toBe('2026-12-12')
  })

  it('zorluk çarpanı 1.3 altına inmez', () => {
    let ease = 1.4
    for (let i = 0; i < 5; i++) ease = schedule({ intervalDays: 10, reviewedCount: 3, ease }, false).ease
    expect(ease).toBe(MIN_EASE)
  })

  it('aralık üst sınırı aşmaz', () => {
    const result = schedule({ intervalDays: 110, reviewedCount: 9, ease: 2.9 }, true)
    expect(result.intervalDays).toBe(MAX_INTERVAL_DAYS)
  })
})

describe('buildReviewQueue', () => {
  it('önce gecikmişleri, sonra yenileri koyar', () => {
    const items = [
      item({ id: 'later', due: '2027-01-01', reviewedCount: 3, intervalDays: 10 }),
      item({ id: 'overdue-old', due: '2026-12-01', reviewedCount: 2, intervalDays: 5 }),
      item({ id: 'fresh', due: '2026-12-20', reviewedCount: 0 }),
      item({ id: 'overdue-newer', due: '2026-12-05', reviewedCount: 1, intervalDays: 1 }),
      item({ id: 'no-date', reviewedCount: 1 }),
    ]
    const ids = buildReviewQueue(items, '2026-12-11').map((entry) => entry.id)
    expect(ids).toEqual(['no-date', 'overdue-old', 'overdue-newer', 'fresh', 'later'])
  })

  it('kuyruk en fazla 20 kayıt döner', () => {
    const items = Array.from({ length: 30 }, (_, index) =>
      item({ id: `i${index}`, due: '2026-12-01', reviewedCount: 1, intervalDays: 1 }),
    )
    expect(buildReviewQueue(items, '2026-12-11')).toHaveLength(20)
    expect(buildReviewQueue(items, '2026-12-11', 5)).toHaveLength(5)
  })
})

describe('reviewStateOf', () => {
  it('yeni, öğrenme ve olgun kaydı ayırır', () => {
    expect(reviewStateOf({ reviewedCount: 0, intervalDays: 0 })).toBe('new')
    expect(reviewStateOf({ reviewedCount: 2, intervalDays: 3 })).toBe('learning')
    expect(reviewStateOf({ reviewedCount: 3, intervalDays: 14 })).toBe('review')
  })
})
