import { beforeEach, describe, expect, it, vi } from 'vitest'
import { applyA11y, defaultA11y, loadA11y, normalizeA11y, setA11y } from './a11y'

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

describe('loadA11y', () => {
  it('kayıt yoksa varsayılanı döndürür', () => {
    expect(loadA11y()).toEqual(defaultA11y)
  })

  it('bozuk JSON kaydında varsayılana döner', () => {
    store.set('fa.a11y.v1', '{bozuk')
    expect(loadA11y()).toEqual(defaultA11y)
  })

  it('geçersiz yazı boyutunu 1 yapar', () => {
    store.set('fa.a11y.v1', JSON.stringify({ fontScale: 1.5, highContrast: 'evet', reduceMotion: 1 }))
    expect(loadA11y()).toEqual({ fontScale: 1, highContrast: false, reduceMotion: false })
  })
})

describe('setA11y', () => {
  it('tercihi kaydeder ve geçerli değeri döndürür', () => {
    const saved = setA11y({ fontScale: 1.25, highContrast: true, reduceMotion: true })
    expect(saved).toEqual({ fontScale: 1.25, highContrast: true, reduceMotion: true })
    expect(loadA11y()).toEqual(saved)
  })

  it('desteklenmeyen ölçeği 1 yapar', () => {
    const saved = setA11y({ fontScale: 3 as never, highContrast: true, reduceMotion: false })
    expect(saved.fontScale).toBe(1)
    expect(loadA11y().fontScale).toBe(1)
  })

  it('document yokken uygulama hata vermez', () => {
    expect(() => applyA11y(defaultA11y)).not.toThrow()
  })
})

describe('normalizeA11y', () => {
  it('eksik alanları varsayılanla tamamlar', () => {
    expect(normalizeA11y({ fontScale: 1.125 })).toEqual({ fontScale: 1.125, highContrast: false, reduceMotion: false })
  })

  it('nesne olmayan girdide varsayılanı döndürür', () => {
    expect(normalizeA11y(null)).toEqual(defaultA11y)
    expect(normalizeA11y('x')).toEqual(defaultA11y)
  })
})
