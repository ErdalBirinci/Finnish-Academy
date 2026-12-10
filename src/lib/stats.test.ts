import { describe, expect, it } from 'vitest'
import {
  dueVocabularyCount,
  estimatedExamLevel,
  grammarScore,
  knownWords,
  levelProgress,
  overallProgress,
  recommendNext,
  wordsLearned,
} from './stats'
import { grammarLessons } from '../data/grammar'
import { vocabWords } from '../data/vocabulary'
import type { UserData } from '../types'

function userData(patch: Partial<UserData> = {}): UserData {
  return {
    profile: { name: 'Test', email: 't@example.com', level: 'A0', startLevel: 'A0', placed: false, dailyGoal: 30 },
    xp: 0,
    totalMinutes: 0,
    streakCount: 0,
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
    ...patch,
  }
}

const done = (score: number, total: number) => ({ score, total, date: '2026-03-10T09:00:00.000Z' })

describe('ilerleme kaydi', () => {
  it('ders puanlarini yuzdeye cevirip ortalar', () => {
    expect(grammarScore(userData())).toBe(0)
    expect(grammarScore(userData({ completedGrammar: { a: done(5, 5) } }))).toBe(100)
    expect(grammarScore(userData({ completedGrammar: { a: done(5, 5), b: done(0, 5) } }))).toBe(50)
    expect(grammarScore(userData({ completedGrammar: { a: done(1, 3) } }))).toBe(33)
  })

  it('ogrenilen ve bilinen kelimeleri kutulara gore ayirir', () => {
    const data = userData({
      wordStates: {
        a: { box: 0, due: '2026-03-10', correct: 1, wrong: 0, favorite: false, difficult: false },
        b: { box: 2, due: '2026-03-10', correct: 3, wrong: 1, favorite: false, difficult: false },
        c: { box: 5, due: '2026-03-10', correct: 6, wrong: 0, favorite: true, difficult: false },
      },
    })
    expect(wordsLearned(data)).toBe(3)
    expect(knownWords(data)).toBe(2)
  })

  it('tekrar zamani gelen kelime sayisini verir', () => {
    const empty = userData()
    expect(dueVocabularyCount(empty)).toBe(vocabWords.length)

    const first = vocabWords[0].id
    const second = vocabWords[1].id
    const data = userData({
      wordStates: {
        [first]: { box: 1, due: '2099-01-01', correct: 1, wrong: 0, favorite: false, difficult: false },
        [second]: { box: 1, due: '2020-01-01', correct: 1, wrong: 0, favorite: false, difficult: false },
      },
    })
    expect(dueVocabularyCount(data)).toBe(vocabWords.length - 1)
  })

  it('genel ilerleme 0-100 arasinda ve tamamlanan dersle artar', () => {
    const empty = overallProgress(userData())
    expect(empty).toBeGreaterThanOrEqual(0)

    const withLesson = overallProgress(userData({ completedGrammar: { [grammarLessons[0].id]: done(5, 5) } }))
    expect(withLesson).toBeGreaterThanOrEqual(empty)
    expect(withLesson).toBeLessThanOrEqual(100)
  })

  it('seviye ilerlemesi tum dersleri kapsar ve tamamlanani sayar', () => {
    const rows = levelProgress(userData({ completedGrammar: { [grammarLessons[0].id]: done(5, 5) } }))
    const total = rows.reduce((sum, row) => sum + row.total, 0)
    expect(total).toBe(grammarLessons.length)
    expect(rows[0].done).toBe(1)
    expect(rows.reduce((sum, row) => sum + row.done, 0)).toBe(1)
  })

  it('tahmini sinav seviyesi esiklerde dogru sonuc verir', () => {
    expect(estimatedExamLevel(100)).toBe('C1')
    expect(estimatedExamLevel(90)).toBe('C1')
    expect(estimatedExamLevel(89)).toBe('B2')
    expect(estimatedExamLevel(65)).toBe('B1')
    expect(estimatedExamLevel(50)).toBe('A2')
    expect(estimatedExamLevel(35)).toBe('A1')
    expect(estimatedExamLevel(0)).toBe('A0')
  })

  it('soldaki ilk tamamlanmamis dersi onerir', () => {
    const level = grammarLessons[0].level
    const data = userData({ profile: { ...userData().profile, level } })
    const recommendation = recommendNext(data)
    expect(recommendation.path).toBe(`/dilbilgisi/${grammarLessons[0].id}`)
  })
})
