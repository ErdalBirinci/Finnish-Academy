import { describe, expect, it } from 'vitest'
import { buildReport } from './report'
import { createDefaultUser } from './storage'

const now = new Date('2026-12-11T12:00:00.000Z')

describe('buildReport', () => {
  it('boş veride sıfır toplam ve yedek adımı verir', () => {
    const report = buildReport(createDefaultUser('Test', 't@ornek.com'), now, 30, {
      grammar: 45,
      reading: 28,
      listening: 12,
    })
    expect(report.totals.minutes).toBe(0)
    expect(report.totals.activeDays).toBe(0)
    expect(report.weakest).toEqual([])
    expect(report.nextSteps.some((s) => s.includes('yede'))).toBe(true)
    expect(report.period.days).toBe(30)
  })

  it('yalnızca pencere içindeki çalışmayı sayar', () => {
    const data = createDefaultUser('Test', 't@ornek.com')
    data.activity = {
      '2026-12-10': 20,
      '2026-12-11': 10,
      '2026-10-01': 99,
    }
    const report = buildReport(data, now, 30)
    expect(report.totals.minutes).toBe(30)
    expect(report.totals.activeDays).toBe(2)
  })

  it('en düşük puanlı becerileri sıralar', () => {
    const data = createDefaultUser('Test', 't@ornek.com')
    data.completedGrammar = {
      a: { score: 6, total: 6, date: '2026-12-01T10:00:00.000Z' },
      b: { score: 5, total: 6, date: '2026-12-02T10:00:00.000Z' },
    }
    data.completedListening = { c: { score: 1, total: 5, date: '2026-12-03T10:00:00.000Z' } }
    data.completedReading = { d: { score: 3, total: 5, date: '2026-12-04T10:00:00.000Z' } }
    const report = buildReport(data, now)
    expect(report.weakest[0].key).toBe('listening')
    expect(report.weakest.map((s) => s.key)).toContain('reading')
    expect(report.weakest.length).toBeLessThanOrEqual(3)
  })

  it('son sınavları tarihe göre sıralar', () => {
    const data = createDefaultUser('Test', 't@ornek.com')
    data.examResults = [
      {
        id: '1',
        examId: 'e1',
        examName: 'Eski',
        date: '2026-11-01T10:00:00.000Z',
        totalScore: 10,
        maxScore: 20,
        bySkill: {
          listening: { score: 0, total: 0 },
          reading: { score: 0, total: 0 },
          writing: { score: 0, total: 0 },
          speaking: { score: 0, total: 0 },
        },
      },
      {
        id: '2',
        examId: 'e2',
        examName: 'Yeni',
        date: '2026-12-05T10:00:00.000Z',
        totalScore: 15,
        maxScore: 20,
        bySkill: {
          listening: { score: 0, total: 0 },
          reading: { score: 0, total: 0 },
          writing: { score: 0, total: 0 },
          speaking: { score: 0, total: 0 },
        },
      },
    ]
    const report = buildReport(data, now)
    expect(report.recentExams[0].name).toBe('Yeni')
    expect(report.recentExams[0].percent).toBe(75)
  })

  it('aynı girdide aynı çıktıyı verir', () => {
    const data = createDefaultUser('Test', 't@ornek.com')
    data.activity = { '2026-12-11': 15 }
    data.completedGrammar = { a: { score: 4, total: 6, date: '2026-12-01T10:00:00.000Z' } }
    expect(buildReport(data, now)).toEqual(buildReport(data, now))
  })
})
