import { describe, expect, it } from 'vitest'
import { verbDrillItems, type VerbDrillItem } from '../data/verb-drills'
import { buildVerbSession, toExercise, verbCountByLevel } from './verbDrills'

const all = verbDrillItems

function endingOk(item: VerbDrillItem): boolean {
  const answer = item.answer
  if (item.tense === 'negatiivi') {
    const prefix: Record<VerbDrillItem['person'], string> = {
      minä: 'en ',
      sinä: 'et ',
      hän: 'ei ',
      me: 'emme ',
      te: 'ette ',
      he: 'eivät ',
    }
    return answer.startsWith(prefix[item.person])
  }
  if (item.person === 'hän') return true
  if (item.tense === 'preesens') {
    if (item.person === 'minä') return answer.endsWith('n')
    if (item.person === 'sinä') return answer.endsWith('t')
    if (item.person === 'me') return answer.endsWith('mme')
    if (item.person === 'te') return answer.endsWith('tte')
    return answer.endsWith('vat') || answer.endsWith('vät')
  }
  if (item.person === 'minä') return answer.endsWith('in')
  if (item.person === 'sinä') return answer.endsWith('it')
  if (item.person === 'me') return answer.endsWith('imme')
  if (item.person === 'te') return answer.endsWith('itte')
  return answer.endsWith('ivat') || answer.endsWith('ivät')
}

describe('verb drill content', () => {
  it('has a useful number of items across levels and verb types', () => {
    expect(all.length).toBeGreaterThanOrEqual(48)
    const types = new Set(all.map((item) => item.verbType))
    expect(types.size).toBe(6)
    for (const level of ['A1', 'A2', 'B1', 'B2'] as const) {
      expect(verbCountByLevel(all, level)).toBeGreaterThan(0)
    }
  })

  it('uses unique ids and a single correct answer', () => {
    const ids = new Set<string>()
    for (const item of all) {
      expect(ids.has(item.id), `tekrarlanan id: ${item.id}`).toBe(false)
      ids.add(item.id)
      expect(item.answer.trim().length).toBeGreaterThan(0)
      expect(item.distractors).not.toContain(item.answer)
      expect(item.distractors.length).toBeGreaterThanOrEqual(2)
      expect(item.explanation.trim().length).toBeGreaterThan(10)
      expect(item.prompt.trim().length).toBeGreaterThan(0)
    }
  })

  it('builds a four-option exercise with the answer inside', () => {
    for (const item of all.slice(0, 12)) {
      const exercise = toExercise(item)
      expect(exercise.type).toBe('multiple-choice')
      expect(exercise.options).toHaveLength(4)
      expect(exercise.options).toContain(item.answer)
      expect(exercise.answer).toBe(item.answer)
      expect(exercise.id).toBe(item.id)
    }
  })

  it('keeps person endings in line with the tense', () => {
    const wrong = all.filter((item) => !endingOk(item))
    expect(wrong.map((item) => `${item.id}:${item.answer}`)).toEqual([])
  })

  it('filters sessions by level and size', () => {
    const session = buildVerbSession(all, 'A1', 4)
    expect(session).toHaveLength(4)
    expect(new Set(session.map((exercise) => exercise.id)).size).toBe(4)
    expect(buildVerbSession([], 'A1', 10)).toHaveLength(0)
  })
})
