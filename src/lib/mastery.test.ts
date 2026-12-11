import { describe, expect, it } from 'vitest'
import type { UserData } from '../types'
import { createDefaultUser } from './storage'
import { daysSinceActive, estimateMastery, forecastExamReadiness } from './mastery'

function emptyData(): UserData {
  return createDefaultUser('Test', 'test@ornek.com')
}

function strongData(): UserData {
  const data = emptyData()
  data.profile.level = 'A2'
  data.lastActiveDate = '2026-12-10'
  data.xp = 3200
  data.totalMinutes = 900

  for (let i = 0; i < 30; i++) {
    data.completedGrammar[`g-${i}`] = { score: 5, total: 6, date: '2026-12-09' }
  }
  for (let i = 0; i < 12; i++) {
    data.completedListening[`l-${i}`] = { score: 4, total: 5, date: '2026-12-09' }
    data.completedReading[`r-${i}`] = { score: 4, total: 5, date: '2026-12-09' }
  }
  for (let i = 0; i < 40; i++) {
    data.wordStates[`w-${i}`] = { box: 3, due: '2026-12-20', correct: 4, wrong: 1, favorite: false, difficult: false }
  }
  data.speakingSessions = Array.from({ length: 8 }, () => ({ scenarioId: 's', date: '2026-12-08', turns: 5, score: 80 }))
  data.writingSubmissions = Array.from({ length: 6 }, (_, i) => ({
    id: `wr-${i}`,
    taskId: 't',
    taskTitle: 'Görev',
    text: 'Teksti.',
    wordCount: 40,
    date: '2026-12-07',
    analysis: {
      score: 82,
      estimatedLevel: 'A2',
      grammar: 80,
      vocabulary: 84,
      structure: 82,
      spelling: 90,
      coherence: 80,
      issues: [],
      strengths: [],
      nextSteps: [],
      source: 'local',
    },
  }))
  data.examResults = [
    {
      id: 'e1',
      examId: 'yki',
      examName: 'YKI',
      date: '2026-12-06',
      totalScore: 70,
      maxScore: 100,
      bySkill: {} as UserData['examResults'][number]['bySkill'],
      answers: {},
    },
  ]
  for (let i = 0; i < 14; i++) {
    const d = new Date(2026, 11, 10)
    d.setDate(d.getDate() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    data.activity[key] = 35
  }
  return data
}

const now = new Date(2026, 11, 10, 12, 0, 0)

describe('estimateMastery', () => {
  it('boş veride sıfıra yakın ustalık ve düşük güven verir', () => {
    const rows = estimateMastery(emptyData(), now)
    expect(rows).toHaveLength(6)
    for (const row of rows) {
      expect(row.mastery).toBe(0)
      expect(row.confidence).toBe('low')
      expect(row.evidence.length).toBeGreaterThan(3)
    }
  })

  it('güçlü veride daha yüksek ustalık ve daha yüksek güven verir', () => {
    const rows = estimateMastery(strongData(), now)
    const grammar = rows.find((r) => r.key === 'grammar')!
    const listening = rows.find((r) => r.key === 'listening')!
    expect(grammar.mastery).toBeGreaterThan(25)
    expect(grammar.confidence).toBe('high')
    expect(listening.mastery).toBeGreaterThan(20)
    expect(rows.every((r) => r.mastery <= 100)).toBe(true)
  })

  it('uzun aradan sonra puanı düşürür', () => {
    const data = strongData()
    const fresh = estimateMastery(data, now)
    const later = estimateMastery(data, new Date(2027, 2, 10, 12, 0, 0))
    expect(later[0].mastery).toBeLessThan(fresh[0].mastery)
  })

  it('aynı veri ve tarih aynı sonucu verir', () => {
    const a = estimateMastery(strongData(), now)
    const b = estimateMastery(strongData(), now)
    expect(a).toEqual(b)
  })
})

describe('daysSinceActive', () => {
  it('kayıt yoksa null döner', () => {
    expect(daysSinceActive(emptyData(), now)).toBeNull()
  })

  it('en yeni kayda göre gün sayısını verir', () => {
    const data = emptyData()
    data.activity['2026-12-01'] = 20
    data.lastActiveDate = '2026-11-20'
    expect(daysSinceActive(data, now)).toBe(9)
  })
})

describe('forecastExamReadiness', () => {
  it('tarih yoksa sınava kalan gün ve yetişme bilgisi null olur', () => {
    const forecast = forecastExamReadiness(emptyData(), now)
    expect(forecast.daysUntilExam).toBeNull()
    expect(forecast.onTrack).toBeNull()
    expect(forecast.daysToTarget).toBeNull()
    expect(forecast.assumptions.length).toBeGreaterThan(2)
  })

  it('çalışma varsa hedefe kalan gün üretir ve sınavla karşılaştırır', () => {
    const data = strongData()
    data.examDate = '2027-04-01'
    const forecast = forecastExamReadiness(data, now)
    expect(forecast.daysUntilExam).toBe(112)
    expect(forecast.daysToTarget).not.toBeNull()
    expect(typeof forecast.onTrack).toBe('boolean')
    expect(['A2', 'B1', 'B2', 'C1']).toContain(forecast.estimatedLevel)
  })

  it('boş veride hedef B1 ve tahmin yok', () => {
    const forecast = forecastExamReadiness(emptyData(), now)
    expect(forecast.targetLevel).toBe('B1')
    expect(forecast.daysToTarget).toBeNull()
    expect(forecast.overallMastery).toBe(0)
  })
})
