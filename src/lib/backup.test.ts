import { describe, expect, it } from 'vitest'
import { backupReminderText, daysSince, shouldRemindBackup, validateBackupPayload } from './backup'
import type { UserData } from '../types'

function user(overrides: Partial<UserData> = {}): UserData {
  return {
    profile: {
      name: 'Test',
      email: 'test@example.com',
      level: 'A1',
      startLevel: 'A0',
      placed: true,
      dailyGoal: 30,
    },
    xp: 100,
    totalMinutes: 5,
    streakCount: 1,
    lastActiveDate: '2026-03-10',
    completedGrammar: {},
    completedReading: {},
    completedListening: {},
    wordStates: {},
    examResults: [],
    writingSubmissions: [],
    speakingSessions: [],
    citizenshipDone: {},
    achievements: [],
    activity: {},
    skillMistakes: {},
    mistakeLog: [],
    customWords: [],
    ...overrides,
  }
}

describe('validateBackupPayload', () => {
  it('reddeder: bos ve dizi olmayan nesne', () => {
    expect(validateBackupPayload(null).ok).toBe(false)
    expect(validateBackupPayload([]).ok).toBe(false)
    expect(validateBackupPayload('metin').ok).toBe(false)
  })

  it('profil yoksa Turkce hata verir', () => {
    const result = validateBackupPayload({ xp: 1, wordStates: {} })
    expect(result.ok).toBe(false)
    expect(result.error).toContain('profil')
  })

  it('ogrenme verisi eksikse reddeder', () => {
    const result = validateBackupPayload({ profile: { name: 'A' } })
    expect(result.ok).toBe(false)
    expect(result.error).toContain('öğrenme verisi')
  })

  it('gecerli yedegi kabul eder', () => {
    const result = validateBackupPayload(user())
    expect(result.ok).toBe(true)
    expect(result.data?.xp).toBe(100)
  })
})

describe('yedek hatirlatmasi', () => {
  const now = new Date('2026-03-10T12:00:00Z')

  it('gun farki hesaplar', () => {
    expect(daysSince('2026-03-08T12:00:00Z', now)).toBe(2)
    expect(daysSince('', now)).toBeNull()
    expect(daysSince('gecersiz', now)).toBeNull()
  })

  it('hic yedek yoksa hatirlatir', () => {
    expect(shouldRemindBackup(user(), now)).toBe(true)
    expect(backupReminderText(user(), now)).toContain('Hiç yedek')
  })

  it('yeni yedekte hatirlatmaz, eski yedekte hatirlatir', () => {
    const fresh = user({ lastBackupAt: '2026-03-09T12:00:00Z' })
    expect(shouldRemindBackup(fresh, now)).toBe(false)
    const stale = user({ lastBackupAt: '2026-03-01T12:00:00Z' })
    expect(shouldRemindBackup(stale, now)).toBe(true)
    expect(backupReminderText(stale, now)).toContain('9 gün')
  })
})
