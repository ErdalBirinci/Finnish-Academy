import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { dueWords, isDue, masteryPercent, newWordState, scheduleNext } from './srs'
import type { WordState } from '../types'

const TODAY = '2026-03-10'
const at = (iso: string) => vi.setSystemTime(new Date(iso))

const state = (patch: Partial<WordState> = {}): WordState => ({
  box: 0,
  due: TODAY,
  correct: 0,
  wrong: 0,
  favorite: false,
  difficult: false,
  ...patch,
})

beforeEach(() => {
  vi.useFakeTimers()
  at(`${TODAY}T09:00:00Z`)
})

afterEach(() => {
  vi.useRealTimers()
})

describe('kelime tekrar plani', () => {
  it('yeni kelime bugun tekrar edilmek uzere 0. kutuda baslar', () => {
    expect(newWordState()).toMatchObject({ box: 0, due: TODAY, correct: 0, wrong: 0, difficult: false })
  })

  it('dogru cevap kutuyu buyutur ve tekrar tarihini araliga gore ileri atar', () => {
    const next = scheduleNext(state(), true)
    expect(next.box).toBe(1)
    expect(next.due).toBe('2026-03-11')
    expect(next.correct).toBe(1)
    expect(next.wrong).toBe(0)
    expect(next.lastSeen).toBe(TODAY)
  })

  it('araliklar 1, 2, 4, 7, 15, 30, 60 gun olarak buyur', () => {
    let s = state()
    const gaps: string[] = []
    for (let i = 0; i < 7; i++) {
      s = scheduleNext(s, true)
      gaps.push(s.due)
    }
    expect(s.box).toBe(7)
    expect(gaps).toEqual(['2026-03-11', '2026-03-12', '2026-03-14', '2026-03-17', '2026-03-25', '2026-04-09', '2026-05-09'])
  })

  it('en yuksek kutuda kalir, 60 gunden fazla ileri gitmez', () => {
    const top = state({ box: 7, due: '2026-01-01' })
    const next = scheduleNext(top, true)
    expect(next.box).toBe(7)
    expect(next.due).toBe('2026-05-09')
  })

  it('yanlis cevap kutuyu bir dusurur ve kelimeyi bugune geri getirir', () => {
    const next = scheduleNext(state({ box: 4, correct: 5, wrong: 1 }), false)
    expect(next.box).toBe(3)
    expect(next.due).toBe(TODAY)
    expect(next.correct).toBe(5)
    expect(next.wrong).toBe(2)
    expect(next.difficult).toBe(true)
  })

  it('0. kutudan asagi inmez, iki yanlista zor kelime olur ve bu isaret kalir', () => {
    let s = state()
    s = scheduleNext(s, false)
    expect(s.box).toBe(0)
    expect(s.difficult).toBe(false)
    s = scheduleNext(s, false)
    expect(s.difficult).toBe(true)
    s = scheduleNext(s, true)
    expect(s.difficult).toBe(true)
    expect(s.wrong).toBe(2)
  })

  it('favori bilgisini korur', () => {
    expect(scheduleNext(state({ favorite: true }), true).favorite).toBe(true)
  })

  it('hakimiyet yuzdesi 0-100 arasinda kalir', () => {
    expect(masteryPercent(undefined)).toBe(0)
    expect(masteryPercent(state({ box: 0 }))).toBe(0)
    expect(masteryPercent(state({ box: 7 }))).toBe(100)
    expect(masteryPercent(state({ box: 4 }))).toBe(57)
  })

  it('tekrar zamani gelen kelimeleri secer', () => {
    expect(isDue(undefined)).toBe(true)
    expect(isDue(state({ due: TODAY }))).toBe(true)
    expect(isDue(state({ due: '2026-03-09' }))).toBe(true)
    expect(isDue(state({ due: '2026-03-11' }))).toBe(false)

    const words = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
    const states = { a: state({ due: '2026-03-09' }), b: state({ due: '2026-04-01' }) }
    expect(dueWords(words, states).map((w) => w.id)).toEqual(['a', 'c'])
  })
})
