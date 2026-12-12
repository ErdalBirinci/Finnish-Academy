import { describe, expect, it } from 'vitest'
import { hashText, isFileSyncFresh, type SyncMeta } from './filesync'

describe('hashText', () => {
  it('aynı metin için aynı özeti verir', () => {
    expect(hashText('{"xp":1}')).toBe(hashText('{"xp":1}'))
  })

  it('farklı metin için farklı özet verir', () => {
    expect(hashText('{"xp":1}')).not.toBe(hashText('{"xp":2}'))
  })

  it('boş metni de özetler', () => {
    expect(hashText('')).toContain('-0')
  })
})

describe('isFileSyncFresh', () => {
  const now = new Date('2026-12-12T12:00:00Z')
  const meta = (savedAt: string): SyncMeta => ({ fileName: 'yedek.json', hash: 'abc', savedAt })

  it('bağlı dosya yoksa taze değildir', () => {
    expect(isFileSyncFresh(null, now)).toBe(false)
  })

  it('son yazma 7 günden yeniyse tazedir', () => {
    expect(isFileSyncFresh(meta('2026-12-10T12:00:00Z'), now)).toBe(true)
  })

  it('son yazma 7 günden eskiyse taze değildir', () => {
    expect(isFileSyncFresh(meta('2026-12-01T12:00:00Z'), now)).toBe(false)
  })

  it('bozuk tarihi yok sayar', () => {
    expect(isFileSyncFresh(meta('gecersiz'), now)).toBe(false)
  })
})
