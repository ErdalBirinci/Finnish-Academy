import { beforeEach, describe, expect, it, vi } from 'vitest'
import { clearPin, lockConfig, setPin, verifyPin, validPin } from './applock'

const store = new Map<string, string>()
const memoryStorage = {
  get length() {
    return store.size
  },
  clear: () => store.clear(),
  getItem: (k: string) => store.get(k) ?? null,
  key: (i: number) => Array.from(store.keys())[i] ?? null,
  removeItem: (k: string) => {
    store.delete(k)
  },
  setItem: (k: string, v: string) => {
    store.set(k, String(v))
  },
}

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', memoryStorage)
})

describe('app lock', () => {
  it('geçerli PIN kurulur ve doğrulanır', async () => {
    const set = await setPin('a@x.com', '1234')
    expect(set.ok).toBe(true)
    expect(lockConfig('a@x.com').enabled).toBe(true)
    expect((await verifyPin('a@x.com', '1234')).ok).toBe(true)
  })

  it('yanlış PIN reddedilir', async () => {
    await setPin('a@x.com', '1234')
    const res = await verifyPin('a@x.com', '9999')
    expect(res.ok).toBe(false)
    expect(res.error).toBe('PIN doğru değil.')
  })

  it('kısa veya harfli PIN kabul edilmez', async () => {
    expect(validPin('123')).toBe(false)
    expect(validPin('abcd')).toBe(false)
    expect((await setPin('a@x.com', '12')).ok).toBe(false)
    expect(lockConfig('a@x.com').enabled).toBe(false)
  })

  it('kilit kaldırılınca PIN sorulmaz', async () => {
    await setPin('a@x.com', '1234')
    clearPin('a@x.com')
    expect(lockConfig('a@x.com').enabled).toBe(false)
    expect((await verifyPin('a@x.com', '0000')).ok).toBe(true)
  })

  it('hesap başına ayrı PIN tutulur', async () => {
    await setPin('a@x.com', '1234')
    await setPin('b@x.com', '5678')
    expect((await verifyPin('a@x.com', '5678')).ok).toBe(false)
    expect((await verifyPin('b@x.com', '5678')).ok).toBe(true)
    clearPin('a@x.com')
    expect(lockConfig('b@x.com').enabled).toBe(true)
  })
})
