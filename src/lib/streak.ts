import type { UserData } from '../types'

// Gunluk seri mantigi. Haftada bir gun kacirmak seriyi bozmaz (seri dondurma).

const DAY_MS = 24 * 60 * 60 * 1000

function dateKey(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function offsetKey(from: Date, days: number): string {
  const d = new Date(from.getTime() - days * DAY_MS)
  return dateKey(d)
}

export interface StreakState {
  streakCount: number
  lastActiveDate: string
  streakFreezeUsedAt?: string
}

/** Seri dondurma hakki var mi? Haftada bir kez. */
export function freezeAvailable(data: Pick<UserData, 'streakFreezeUsedAt' | 'streakCount'>, now = new Date()): boolean {
  if (data.streakCount <= 0) return false
  if (!data.streakFreezeUsedAt) return true
  const used = Date.parse(data.streakFreezeUsedAt)
  if (Number.isNaN(used)) return true
  return now.getTime() - used >= 7 * DAY_MS
}

/**
 * Gunluk aktiviteyi isler.
 * - Bugun zaten calisildiysa seri degismez.
 * - Dun calisildiysa seri bir artar.
 * - Iki gun once calisildiysa ve dondurma hakki varsa seri korunur.
 */
export function advanceStreak(data: StreakState, now = new Date()): StreakState & { usedFreeze: boolean } {
  const today = dateKey(now)
  if (data.lastActiveDate === today) return { ...data, usedFreeze: false }

  if (data.lastActiveDate === offsetKey(now, 1)) {
    return { streakCount: data.streakCount + 1, lastActiveDate: today, streakFreezeUsedAt: data.streakFreezeUsedAt, usedFreeze: false }
  }

  if (data.lastActiveDate === offsetKey(now, 2) && freezeAvailable({ streakFreezeUsedAt: data.streakFreezeUsedAt, streakCount: data.streakCount }, now)) {
    return { streakCount: data.streakCount + 1, lastActiveDate: today, streakFreezeUsedAt: today, usedFreeze: true }
  }

  return { streakCount: 1, lastActiveDate: today, streakFreezeUsedAt: data.streakFreezeUsedAt, usedFreeze: false }
}
