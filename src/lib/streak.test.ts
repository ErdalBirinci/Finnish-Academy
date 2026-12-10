import { describe, expect, it } from 'vitest'
import { advanceStreak, freezeAvailable } from './streak'
import type { UserData } from '../types'

const now = new Date('2026-03-10T12:00:00Z')

type StreakInput = Pick<UserData, 'streakCount' | 'lastActiveDate' | 'streakFreezeUsedAt'>

function state(overrides: Partial<StreakInput> = {}): StreakInput {
  return { streakCount: 4, lastActiveDate: '2026-03-09', streakFreezeUsedAt: '', ...overrides }
}

describe('advanceStreak', () => {
  it('ayni gun seriyi degistirmez', () => {
    const result = advanceStreak(state({ lastActiveDate: '2026-03-10' }), now)
    expect(result.streakCount).toBe(4)
    expect(result.lastActiveDate).toBe('2026-03-10')
    expect(result.usedFreeze).toBe(false)
  })

  it('dun calisildiysa seriyi artirir', () => {
    const result = advanceStreak(state(), now)
    expect(result.streakCount).toBe(5)
    expect(result.usedFreeze).toBe(false)
  })

  it('bir gun kacirildiysa dondurma hakkiyla seriyi korur', () => {
    const result = advanceStreak(state({ lastActiveDate: '2026-03-08' }), now)
    expect(result.streakCount).toBe(5)
    expect(result.usedFreeze).toBe(true)
    expect(result.streakFreezeUsedAt).toBe('2026-03-10')
  })

  it('dondurma hakki kullanildiysa seri sifirlanir', () => {
    const result = advanceStreak(state({ lastActiveDate: '2026-03-08', streakFreezeUsedAt: '2026-03-08' }), now)
    expect(result.streakCount).toBe(1)
    expect(result.usedFreeze).toBe(false)
  })

  it('uzun aradan sonra seri birden baslar', () => {
    const result = advanceStreak(state({ lastActiveDate: '2026-03-01' }), now)
    expect(result.streakCount).toBe(1)
  })
})

describe('freezeAvailable', () => {
  it('hic kullanilmadiysa hazir', () => {
    expect(freezeAvailable({ streakCount: 3, streakFreezeUsedAt: '' }, now)).toBe(true)
  })

  it('yedi gunden kisa sure once kullanildiysa hazir degil', () => {
    expect(freezeAvailable({ streakCount: 3, streakFreezeUsedAt: '2026-03-06' }, now)).toBe(false)
  })

  it('yedi gun gectiyse yeniden hazir', () => {
    expect(freezeAvailable({ streakCount: 3, streakFreezeUsedAt: '2026-03-01' }, now)).toBe(true)
  })

  it('seri yoksa dondurma yok', () => {
    expect(freezeAvailable({ streakCount: 0, streakFreezeUsedAt: '' }, now)).toBe(false)
  })
})
