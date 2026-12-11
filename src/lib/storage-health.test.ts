import { beforeEach, describe, expect, it, vi } from 'vitest'
import { inspectData, measureStorage, repairData } from './storage-health'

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

const goodData = (email: string, xp: number) =>
  JSON.stringify({
    profile: { name: 'Deneme', email, level: 'A1', startLevel: 'A0', placed: true, dailyGoal: 30 },
    xp,
    wordStates: {},
  })

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', memoryStorage)
})

describe('inspectData', () => {
  it('bozuk JSON kaydını bulur, iyi kayda dokunmaz', () => {
    store.set('fa.user.v1.iyi@ornek.com', goodData('iyi@ornek.com', 10))
    store.set('fa.user.v1.bozuk@ornek.com', '{bozuk')

    const report = inspectData()
    expect(report.broken).toHaveLength(1)
    expect(report.broken[0].key).toBe('fa.user.v1.bozuk@ornek.com')
    expect(report.broken[0].email).toBe('bozuk@ornek.com')
    expect(report.ok).toContain('fa.user.v1.iyi@ornek.com')
  })

  it('eksik alanları bozuk sayar', () => {
    store.set('fa.user.v1.eksik@ornek.com', JSON.stringify({ profile: { email: 'eksik@ornek.com' } }))
    const report = inspectData()
    expect(report.broken[0].reason).toMatch(/XP|Kelime/)
  })

  it('tanınmayan fa.* anahtarını bozuk saymaz', () => {
    store.set('fa.yeni.ozellik', 'serbest metin')
    const report = inspectData()
    expect(report.broken).toHaveLength(0)
    expect(report.ok).toContain('fa.yeni.ozellik')
  })

  it('oturumdaki hesap listede yoksa işaretler', () => {
    store.set(
      'fa.accounts.v1',
      JSON.stringify([{ id: '1', name: 'A', email: 'a@ornek.com', salt: 's', hash: 'h', createdAt: '' }]),
    )
    store.set('fa.session.v1', 'yok@ornek.com')
    const report = inspectData()
    expect(report.sessionMissing).toBe(true)
  })
})

describe('repairData', () => {
  it('bozuk kaydı karantinaya kopyalar ve temizler', () => {
    store.set('fa.user.v1.bozuk@ornek.com', '{bozuk')
    const result = repairData(new Date('2026-12-11T10:00:00Z'))

    expect(result.repaired).toBe(1)
    expect(result.quarantined).toBe(1)
    expect(result.errors).toHaveLength(0)

    const quarantineKeys = [...store.keys()].filter((key) => key.startsWith('fa.quarantine.'))
    expect(quarantineKeys).toHaveLength(1)
    expect(store.get(quarantineKeys[0])).toBe('{bozuk')
    expect(store.has('fa.user.v1.bozuk@ornek.com')).toBe(false)
    expect(inspectData().broken).toHaveLength(0)
  })

  it('iyi kaydı değiştirmez', () => {
    const value = goodData('iyi@ornek.com', 42)
    store.set('fa.user.v1.iyi@ornek.com', value)
    repairData()
    expect(store.get('fa.user.v1.iyi@ornek.com')).toBe(value)
  })
})

describe('measureStorage', () => {
  it('hesap başına boyut ve toplam alan verir', async () => {
    store.set(
      'fa.accounts.v1',
      JSON.stringify([
        { id: '1', name: 'A', email: 'a@ornek.com', salt: 's', hash: 'h', createdAt: '' },
        { id: '2', name: 'B', email: 'b@ornek.com', salt: 's', hash: 'h', createdAt: '' },
      ]),
    )
    store.set('fa.user.v1.a@ornek.com', goodData('a@ornek.com', 1))
    store.set('fa.user.v1.b@ornek.com', goodData('b@ornek.com', 2))

    const measure = await measureStorage()
    expect(measure.accounts.map((a) => a.email).sort()).toEqual(['a@ornek.com', 'b@ornek.com'])
    expect(measure.usedBytes).toBeGreaterThan(0)
    expect(measure.keys).toBe(3)
  })
})
