import { describe, expect, it } from 'vitest'
import { isMistakeDue, mistakeBreakdown, nextReview } from './mistakes'
import type { MistakeItem } from '../types'

const now = new Date('2026-03-10T12:00:00Z')

function item(overrides: Partial<MistakeItem> = {}): MistakeItem {
  return {
    id: 'a',
    source: 'Dilbilgisi · Partitiivi',
    path: '/dilbilgisi/partitiivi',
    exercise: {
      id: 'e1',
      type: 'multiple-choice',
      prompt: 'Soru',
      options: ['a', 'b'],
      answer: 'a',
      explanation: 'Aciklama',
    },
    date: '2026-03-09T10:00:00.000Z',
    wrongCount: 1,
    reviewedCount: 0,
    due: '2026-03-09',
    intervalDays: 0,
    ...overrides,
  }
}

describe('nextReview', () => {
  it('yuksek basari araligi ikiye katlar', () => {
    const result = nextReview({ intervalDays: 4, reviewedCount: 1 }, 0.9, now)
    expect(result.intervalDays).toBe(8)
    expect(result.due).toBe('2026-03-18')
    expect(result.reviewedCount).toBe(2)
  })

  it('aralik en fazla 60 gun olur', () => {
    expect(nextReview({ intervalDays: 40, reviewedCount: 1 }, 1, now).intervalDays).toBe(60)
  })

  it('dusuk basarida yarin tekrar sorulur', () => {
    const result = nextReview({ intervalDays: 8, reviewedCount: 1 }, 0.3, now)
    expect(result.intervalDays).toBe(1)
    expect(result.due).toBe('2026-03-11')
  })

  it('orta basarida aralik korunur', () => {
    expect(nextReview({ intervalDays: 8, reviewedCount: 1 }, 0.6, now).intervalDays).toBe(8)
  })
})

describe('isMistakeDue', () => {
  it('tarihi olmayan eski kayit bugun sorulur', () => {
    expect(isMistakeDue({}, '2026-03-10')).toBe(true)
  })

  it('gelecek tarihli kayit bugun sorulmaz', () => {
    expect(isMistakeDue({ due: '2026-03-12' }, '2026-03-10')).toBe(false)
    expect(isMistakeDue({ due: '2026-03-10' }, '2026-03-10')).toBe(true)
  })
})

describe('mistakeBreakdown', () => {
  it('kayitlari kaynak ve ture gore sayar', () => {
    const items = [
      item({ id: 'a', due: '2026-03-10' }),
      item({ id: 'b', due: '2026-03-20' }),
      item({ id: 'c', source: 'Dinleme · Sayilar', due: '2026-03-01', reviewedCount: 2 }),
    ]
    const result = mistakeBreakdown(items, '2026-03-10')
    expect(result.total).toBe(3)
    expect(result.due).toBe(2)
    expect(result.neverReviewed).toBe(2)
    expect(result.bySource[0].total).toBe(2)
    expect(result.byType[0]).toEqual({ type: 'multiple-choice', total: 3 })
  })
})
