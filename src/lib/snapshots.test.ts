import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { UserData } from '../types'
import { createDefaultUser } from './storage'
import {
  clearSnapshots,
  readSnapshots,
  restoreSnapshotData,
  snapshotSummary,
  writeSnapshot,
  MAX_SNAPSHOTS,
} from './snapshots'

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

function sample(xp: number): UserData {
  const data = createDefaultUser('Deneme', 'a@ornek.local')
  data.xp = xp
  return data
}

describe('otomatik yedekler', () => {
  it('en fazla 5 kopya tutar ve en yeniyi başa yazar', () => {
    for (let i = 1; i <= 7; i++) {
      writeSnapshot('a@ornek.local', sample(i), `riskli:${i}`)
    }
    const list = readSnapshots('a@ornek.local')
    expect(list).toHaveLength(MAX_SNAPSHOTS)
    expect(list[0].data.xp).toBe(7)
    expect(list[4].data.xp).toBe(3)
  })

  it('aynı günün günlük kopyasını değiştirir, ikinci kopya açmaz', () => {
    writeSnapshot('a@ornek.local', sample(10), 'günlük')
    writeSnapshot('a@ornek.local', sample(20), 'günlük')
    const list = readSnapshots('a@ornek.local')
    expect(list).toHaveLength(1)
    expect(list[0].data.xp).toBe(20)
  })

  it('hesapların yedeklerini ayrı tutar', () => {
    writeSnapshot('a@ornek.local', sample(100), 'giriş')
    const bList = readSnapshots('b@ornek.local')
    expect(bList).toHaveLength(0)
    expect(snapshotSummary('b@ornek.local').count).toBe(0)
    const aId = readSnapshots('a@ornek.local')[0].id
    expect(restoreSnapshotData('b@ornek.local', aId)).toBeNull()
  })

  it('geri yükleme tam veriyi döndürür', () => {
    const data = sample(42)
    data.profile.level = 'B1'
    data.wordStates = { 'w-1': { box: 2, due: '2027-01-01', correct: 3, wrong: 1, favorite: false, difficult: false } }
    const snap = writeSnapshot('a@ornek.local', data, 'giriş')
    expect(snap).not.toBeNull()
    const restored = restoreSnapshotData('a@ornek.local', snap!.id)
    expect(restored?.xp).toBe(42)
    expect(restored?.profile.level).toBe('B1')
    expect(restored?.wordStates['w-1'].correct).toBe(3)
  })

  it('temizleme hesabın kopyalarını siler', () => {
    writeSnapshot('a@ornek.local', sample(1), 'giriş')
    clearSnapshots('a@ornek.local')
    expect(readSnapshots('a@ornek.local')).toHaveLength(0)
  })
})
