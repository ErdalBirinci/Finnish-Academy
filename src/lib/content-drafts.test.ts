import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { GrammarLesson } from '../types'
import {
  applyDraftLesson,
  applyDrafts,
  deleteDraft,
  exportPatch,
  readDrafts,
  saveDraft,
  validateDraft,
} from './content-drafts'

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

const lesson: GrammarLesson = {
  id: 'gr-test',
  level: 'A1',
  title: 'Eski başlık',
  finnishTerm: 'Testi',
  summary: 'Eski özet',
  sections: [{ heading: 'Bölüm', body: 'Metin' }],
  examples: [{ fi: 'Minä olen.', tr: 'Benim.' }],
  turkishPitfalls: ['Not'],
  exercises: [
    { id: 'ex-1', type: 'multiple-choice', prompt: 'Eski soru', options: ['a', 'b'], answer: 'a', explanation: 'Eski açıklama' },
    { id: 'ex-2', type: 'fill-blank', prompt: 'İkinci soru', answer: 'on', explanation: 'İkinci açıklama' },
  ],
}

describe('içerik taslakları', () => {
  it('taslak kaydeder, okur ve siler', () => {
    expect(saveDraft('gr-test', { title: 'Yeni başlık' }).ok).toBe(true)
    expect(readDrafts()['gr-test'].title).toBe('Yeni başlık')
    expect(deleteDraft('gr-test')).toBe(true)
    expect(readDrafts()['gr-test']).toBeUndefined()
  })

  it('geçersiz taslağı reddeder', () => {
    expect(validateDraft({ text: 'x' }).ok).toBe(false)
    expect(saveDraft('', { title: 'x' }).ok).toBe(false)
    expect(saveDraft('gr-test', { exercises: [{ id: '' }] }).ok).toBe(false)
    expect(saveDraft('gr-test', { exercises: [{ id: 'ex-1', answer: 5 } as never] }).ok).toBe(false)
  })

  it('yalnızca değişen alanları uygular, kimlikleri korur', () => {
    const merged = applyDraftLesson(lesson, {
      title: 'Yeni başlık',
      exercises: [{ id: 'ex-1', prompt: 'Yeni soru' }],
      savedAt: new Date().toISOString(),
    })
    expect(merged.title).toBe('Yeni başlık')
    expect(merged.summary).toBe('Eski özet')
    expect(merged.exercises).toHaveLength(2)
    expect(merged.exercises[0].prompt).toBe('Yeni soru')
    expect(merged.exercises[0].answer).toBe('a')
    expect(merged.exercises[1].prompt).toBe('İkinci soru')
  })

  it('sunucuda düzenlenmiş dersi atlar', () => {
    const drafts = { 'gr-test': { title: 'Yerel', savedAt: new Date().toISOString() } }
    expect(applyDrafts([lesson], drafts, ['gr-test'])[0].title).toBe('Eski başlık')
    expect(applyDrafts([lesson], drafts)[0].title).toBe('Yerel')
  })

  it('yama yalnızca değişen alanları taşır', () => {
    saveDraft('gr-test', { title: 'Yeni', exercises: [{ id: 'ex-2', prompt: 'Değişen' }] })
    const patch = exportPatch(readDrafts(), new Date('2026-12-11T00:00:00Z'))
    expect(patch.kind).toBe('finnish-academy-content-patch')
    expect(patch.lessons).toHaveLength(1)
    expect(patch.lessons[0]).toEqual({
      id: 'gr-test',
      title: 'Yeni',
      exercises: [{ id: 'ex-2', prompt: 'Değişen' }],
    })
  })
})
