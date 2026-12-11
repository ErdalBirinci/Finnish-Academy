import { beforeEach, describe, expect, it, vi } from 'vitest'

const store = new Map<string, string>()
const memoryStorage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => {
    store.set(key, String(value))
  },
  removeItem: (key: string) => {
    store.delete(key)
  },
  clear: () => store.clear(),
}

function stubDocument() {
  const dataset: Record<string, string> = {}
  const style: Record<string, string> = {}
  const documentStub = { documentElement: { dataset, style } }
  vi.stubGlobal('document', documentStub)
  return { dataset, style }
}

beforeEach(() => {
  store.clear()
  vi.unstubAllGlobals()
  vi.stubGlobal('localStorage', memoryStorage)
})

describe('tema tercihi', () => {
  it('kayıt yoksa açık tema döner', async () => {
    const { loadTheme } = await import('./theme')
    expect(loadTheme()).toBe('light')
  })

  it('kaydedilen mod okunur', async () => {
    const { loadTheme, saveTheme } = await import('./theme')
    saveTheme('dark')
    expect(store.get('fa.theme.v1')).toBe('"dark"')
    expect(loadTheme()).toBe('dark')
    saveTheme('system')
    expect(loadTheme()).toBe('system')
  })

  it('bozuk kayıt ve geçersiz değer açık temaya döner', async () => {
    const { loadTheme, normalizeTheme } = await import('./theme')
    store.set('fa.theme.v1', '{bozuk')
    expect(loadTheme()).toBe('light')
    expect(normalizeTheme('mavi')).toBe('light')
    expect(normalizeTheme(null)).toBe('light')
    expect(normalizeTheme('dark')).toBe('dark')
  })

  it('sistem modu işletim sistemi tercihine göre çözülür', async () => {
    const { resolveTheme } = await import('./theme')
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
    expect(resolveTheme('light', true)).toBe('light')
  })

  it('applyTheme html özniteliğini ve renk şemasını yazar', async () => {
    const { applyTheme } = await import('./theme')
    const { dataset, style } = stubDocument()
    applyTheme('dark')
    expect(dataset.theme).toBe('dark')
    expect(dataset.themeMode).toBe('dark')
    expect(style.colorScheme).toBe('dark')
    applyTheme('system')
    expect(dataset.themeMode).toBe('system')
    expect(dataset.theme).toBe('light')
  })

  it('setTheme kaydeder ve uygular', async () => {
    const { setTheme } = await import('./theme')
    const { dataset } = stubDocument()
    expect(setTheme('dark')).toBe('dark')
    expect(dataset.theme).toBe('dark')
    expect(store.get('fa.theme.v1')).toBe('"dark"')
  })
})
