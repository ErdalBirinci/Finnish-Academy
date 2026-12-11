import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CitizenQuestion } from '../types'
import {
  buildCivicQueue,
  civicSummary,
  loadCivicState,
  nextCivic,
  saveCivicState,
} from './civic-review'

const store = new Map<string, string>()

const memoryStorage = {
  get length() {
    return store.size
  },
  clear: () => store.clear(),
  getItem: (key: string) => store.get(key) ?? null,
  key: (index: number) => Array.from(store.keys())[index] ?? null,
  removeItem: (key: string) => {
    store.delete(key)
  },
  setItem: (key: string, value: string) => {
    store.set(key, String(value))
  },
}

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', memoryStorage)
})

const questions = [
  { id: 'q1', question: 'Bir', options: ['a', 'b'], answer: 'a', explanation: '', category: 'history', topicId: 't1', type: 'multiple-choice' },
  { id: 'q2', question: 'İki', options: ['a', 'b'], answer: 'a', explanation: '', category: 'history', topicId: 't1', type: 'multiple-choice' },
  { id: 'q3', question: 'Üç', options: ['a', 'b'], answer: 'b', explanation: '', category: 'law', topicId: 't2', type: 'multiple-choice' },
] as unknown as CitizenQuestion[]

describe('vatandaşlık tekrar planı', () => {
  it('yeni soru bugünkü kuyruğa girer', () => {
    const queue = buildCivicQueue(questions, {}, '2026-12-11')
    expect(queue.map((q) => q.id)).toEqual(['q1', 'q2', 'q3'])
  })

  it('doğru cevap kutuyu ve aralığı büyütür', () => {
    const first = nextCivic(undefined, true, new Date('2026-12-11T10:00:00Z'))
    expect(first.box).toBe(0)
    expect(first.due).toBe('2026-12-12')
    const second = nextCivic(first, true, new Date('2026-12-12T10:00:00Z'))
    expect(second.box).toBe(1)
    expect(second.due).toBe('2026-12-14')
    expect(second.correct).toBe(2)
  })

  it('yanlış cevap kutuyu sıfırlar', () => {
    const learned = nextCivic({ box: 3, correct: 3, wrong: 0 }, false, new Date('2026-12-11T10:00:00Z'))
    expect(learned.box).toBe(0)
    expect(learned.due).toBe('2026-12-12')
    expect(learned.wrong).toBe(1)
  })

  it('kutu en fazla 4 olur ve 15 güne çıkar', () => {
    const top = nextCivic({ box: 4, correct: 9, wrong: 0 }, true, new Date('2026-12-11T10:00:00Z'))
    expect(top.box).toBe(4)
    expect(top.due).toBe('2026-12-26')
  })

  it('kuyruk önce tarihi gelenleri alır ve sınırı uygular', () => {
    const state = {
      q3: { box: 1, due: '2026-12-10', correct: 1, wrong: 0 },
      q2: { box: 1, due: '2026-12-11', correct: 1, wrong: 0 },
      q1: { box: 1, due: '2026-12-20', correct: 1, wrong: 0 },
    }
    const queue = buildCivicQueue(questions, state, '2026-12-11', 1)
    expect(queue.map((q) => q.id)).toEqual(['q3'])
    const all = buildCivicQueue(questions, state, '2026-12-11')
    expect(all.map((q) => q.id)).toEqual(['q3', 'q2'])
  })

  it('hesap durumları ayrı tutulur', () => {
    saveCivicState('a@ornek.com', { q1: { box: 1, due: '2026-12-01', correct: 1, wrong: 0 } })
    expect(loadCivicState('a@ornek.com').q1.due).toBe('2026-12-01')
    expect(loadCivicState('b@ornek.com')).toEqual({})
  })

  it('özet yeni, gecikmiş ve öğrenilmiş sayısını verir', () => {
    saveCivicState('a@ornek.com', {
      q1: { box: 1, due: '2026-12-01', correct: 2, wrong: 0 },
      q2: { box: 2, due: '2026-12-11', correct: 2, wrong: 0 },
      q3: { box: 0, due: '2026-12-30', correct: 1, wrong: 0 },
    })
    const summary = civicSummary(questions, loadCivicState('a@ornek.com'), '2026-12-11')
    expect(summary).toEqual({ due: 2, fresh: 0, learned: 2 })
  })

  it('bozuk kayıt yok sayılır', () => {
    localStorage.setItem('fa.civic.v1.a@ornek.com', '{bozuk')
    expect(loadCivicState('a@ornek.com')).toEqual({})
  })
})
