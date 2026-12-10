import { describe, expect, it } from 'vitest'
import { buildExamPlan, examPhase, phaseLabel } from './examPlan'
import type { UserData } from '../types'

const TODAY = new Date('2026-12-10T09:00:00')

function user(overrides: Partial<UserData> = {}): UserData {
  return {
    profile: {
      name: 'Test',
      email: 'test@example.com',
      level: 'A2',
      startLevel: 'A0',
      placed: true,
      dailyGoal: 30,
    },
    xp: 100,
    totalMinutes: 120,
    streakCount: 3,
    lastActiveDate: '2026-12-10',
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

function mistake(due: string) {
  return {
    id: 'm1',
    source: 'Dilbilgisi · Partitiivi',
    path: '/dilbilgisi/gr-a1-partitiivi',
    exercise: {
      id: 'ex-1',
      type: 'fill-blank' as const,
      prompt: 'Boşluğu doldurun.',
      answer: 'kahvia',
      explanation: 'Partitiivi eki.',
    },
    date: '2026-12-01',
    wrongCount: 2,
    reviewedCount: 0,
    due,
    intervalDays: 1,
  }
}

describe('examPhase', () => {
  it('gun sinirlarina gore evre secer', () => {
    expect(examPhase(120)).toBe('temel')
    expect(examPhase(57)).toBe('temel')
    expect(examPhase(56)).toBe('pekiştirme')
    expect(examPhase(29)).toBe('pekiştirme')
    expect(examPhase(28)).toBe('deneme')
    expect(examPhase(8)).toBe('deneme')
    expect(examPhase(7)).toBe('son hafta')
    expect(examPhase(0)).toBe('son hafta')
    expect(examPhase(-3)).toBe('son hafta')
  })

  it('Turkce etiket dondurur', () => {
    expect(phaseLabel('son hafta')).toBe('Son hafta')
  })
})

describe('buildExamPlan', () => {
  it('tarih yoksa uyari verir ve plan yine uretir', () => {
    const plan = buildExamPlan(user(), TODAY)
    expect(plan.examDate).toBeNull()
    expect(plan.daysLeft).toBe(0)
    expect(plan.warnings.join(' ')).toContain('Sınav tarihi')
    expect(plan.focus.length).toBe(3)
  })

  it('kalan gunu ve evreyi hesaplar', () => {
    const plan = buildExamPlan(user({ examDate: '2027-01-05' }), TODAY)
    expect(plan.daysLeft).toBe(26)
    expect(plan.phase).toBe('deneme')
    expect(plan.focus.some((f) => f.skill === 'Deneme')).toBe(true)
  })

  it('gecmis tarihte uyari verir', () => {
    const plan = buildExamPlan(user({ examDate: '2026-12-01' }), TODAY)
    expect(plan.daysLeft).toBe(-9)
    expect(plan.warnings.join(' ')).toContain('geçmiş')
  })

  it('geciken hata kaydini ilk odaga koyar', () => {
    const plan = buildExamPlan(
      user({ examDate: '2026-12-24', mistakeLog: [mistake('2026-12-09')] }),
      TODAY,
    )
    expect(plan.focus[0].skill).toBe('Hata tekrarı')
    expect(plan.focus[0].reason).toContain('1 hata')
    expect(plan.focus[0].path).toBe('/hata-defteri')
  })

  it('gelecekteki hata kaydini odaga almaz', () => {
    const plan = buildExamPlan(
      user({ examDate: '2026-12-24', mistakeLog: [mistake('2027-01-20')] }),
      TODAY,
    )
    expect(plan.focus.some((f) => f.skill === 'Hata tekrarı')).toBe(false)
  })

  it('haftalik hedef taban hedefin altina inmez ve denemede artar', () => {
    const base = buildExamPlan(user(), TODAY).weeklyTargetMinutes
    const closer = buildExamPlan(user({ examDate: '2027-01-05' }), TODAY).weeklyTargetMinutes
    expect(base).toBe(210)
    expect(closer).toBe(270)
    expect(closer % 15).toBe(0)
  })

  it('ayni girdide ayni sonucu verir', () => {
    const data = user({ examDate: '2026-12-20', mistakeLog: [mistake('2026-12-10')] })
    expect(buildExamPlan(data, TODAY)).toEqual(buildExamPlan(data, TODAY))
  })

  it('en fazla uc odak ve tekrar eden beceri yok', () => {
    const plan = buildExamPlan(user({ examDate: '2026-12-20' }), TODAY)
    expect(plan.focus.length).toBeLessThanOrEqual(3)
    expect(new Set(plan.focus.map((f) => f.skill)).size).toBe(plan.focus.length)
    for (const item of plan.focus) {
      expect(item.minutes).toBeGreaterThan(0)
      expect(item.reason.length).toBeGreaterThan(0)
      expect(item.path.startsWith('/')).toBe(true)
    }
  })
})
