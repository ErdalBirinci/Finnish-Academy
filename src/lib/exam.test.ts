import { describe, expect, it } from 'vitest'
import { aggregateExam } from './exam'
import type { Exam } from '../types'

const exam: Exam = {
  id: 'ex-test',
  name: 'Deneme',
  level: 'B1',
  description: 'test',
  sections: [
    { id: 'l1', skill: 'listening', title: 'Dinleme 1', instructions: '', timeLimitSec: 600, questions: [] },
    { id: 'l2', skill: 'listening', title: 'Dinleme 2', instructions: '', timeLimitSec: 600, questions: [] },
    { id: 'r1', skill: 'reading', title: 'Okuma', instructions: '', timeLimitSec: 900, questions: [] },
    { id: 'w1', skill: 'writing', title: 'Yazma', instructions: '', timeLimitSec: 900, questions: [] },
    { id: 's1', skill: 'speaking', title: 'Konusma', instructions: '', timeLimitSec: 600, questions: [] },
  ],
}

describe('sinav motoru', () => {
  it('ayni becerideki bolumleri toplar ve genel puani hesaplar', () => {
    const result = aggregateExam(exam, {
      l1: { score: 4, total: 5 },
      l2: { score: 3, total: 5 },
      r1: { score: 8, total: 10 },
      w1: { score: 6, total: 10 },
      s1: { score: 7, total: 10 },
    })
    expect(result.bySkill.listening).toEqual({ score: 7, total: 10 })
    expect(result.bySkill.reading).toEqual({ score: 8, total: 10 })
    expect(result.totalScore).toBe(28)
    expect(result.maxScore).toBe(40)
    expect(result.examId).toBe('ex-test')
    expect(result.examName).toBe('Deneme')
  })

  it('yuzdeye gore tahmini seviye verir', () => {
    const level = (score: number) => aggregateExam(exam, { l1: { score, total: 100 } }).estimatedLevel
    expect(level(90)).toBe('C1')
    expect(level(80)).toBe('B2')
    expect(level(65)).toBe('B1')
    expect(level(50)).toBe('A2')
    expect(level(35)).toBe('A1')
    expect(level(34)).toBe('A0')
  })

  it('eksik bolumu sifir sayar, sifira bolme yapmaz', () => {
    const result = aggregateExam(exam, { r1: { score: 5, total: 10 } })
    expect(result.bySkill.listening).toEqual({ score: 0, total: 0 })
    expect(result.totalScore).toBe(5)
    expect(result.maxScore).toBe(10)
    expect(result.estimatedLevel).toBe('A2')
  })

  it('hic sonuc yoksa sifir puan ve A0 dondurur', () => {
    const result = aggregateExam(exam, {})
    expect(result.totalScore).toBe(0)
    expect(result.maxScore).toBe(0)
    expect(result.estimatedLevel).toBe('A0')
  })

  it('girilen sonuc nesnesini degistirmez', () => {
    const results = { r1: { score: 5, total: 10 } }
    aggregateExam(exam, results)
    expect(results).toEqual({ r1: { score: 5, total: 10 } })
  })
})
