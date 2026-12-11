import type { WordState } from '../types'

/** Leitner kutulari: kutu -> gun cinsinden tekrar araligi */
const BOX_INTERVALS = [0, 1, 2, 4, 7, 15, 30, 60]

export function newWordState(): WordState {
  return {
    box: 0,
    due: new Date().toISOString().slice(0, 10),
    correct: 0,
    wrong: 0,
    favorite: false,
    difficult: false,
  }
}

export function scheduleNext(state: WordState, correct: boolean): WordState {
  const box = correct ? Math.min(state.box + 1, BOX_INTERVALS.length - 1) : Math.max(state.box - 1, 0)
  const days = BOX_INTERVALS[box]
  const due = new Date()
  due.setDate(due.getDate() + (correct ? days : 0))
  return {
    ...state,
    box,
    due: due.toISOString().slice(0, 10),
    correct: state.correct + (correct ? 1 : 0),
    wrong: state.wrong + (correct ? 0 : 1),
    difficult: state.difficult || (!correct && state.wrong + 1 >= 2),
    lastSeen: new Date().toISOString().slice(0, 10),
  }
}

export function isDue(state: WordState | undefined, today = new Date().toISOString().slice(0, 10)): boolean {
  if (!state) return true
  return state.due <= today
}

export function masteryPercent(state: WordState | undefined): number {
  if (!state) return 0
  return Math.min(100, Math.round((state.box / (BOX_INTERVALS.length - 1)) * 100))
}

export function dueWords<T extends { id: string }>(words: T[], states: Record<string, WordState>): T[] {
  const today = new Date().toISOString().slice(0, 10)
  return words.filter((w) => isDue(states[w.id], today))
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:"'’]/g, '')
    .replace(/\s+/g, ' ')
}

/** Basit benzerlik (0-1): kelime ortakligi + Levenshtein. */
export function similarity(a: string, b: string): number {
  const x = normalizeAnswer(a)
  const y = normalizeAnswer(b)
  if (!x || !y) return 0
  if (x === y) return 1
  const dist = levenshtein(x, y)
  const charSim = 1 - dist / Math.max(x.length, y.length)
  const xw = new Set(x.split(' '))
  const yw = new Set(y.split(' '))
  let common = 0
  xw.forEach((w) => {
    if (yw.has(w)) common += 1
  })
  const wordSim = common / Math.max(xw.size, yw.size)
  return Math.max(0, Math.round((charSim * 0.65 + wordSim * 0.35) * 100) / 100)
}

export function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    let prev = dp[0]
    dp[0] = i
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j]
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return dp[n]
}
