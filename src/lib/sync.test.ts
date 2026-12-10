import { describe, expect, it } from 'vitest'
import { chooseSnapshot } from './sync'

describe('chooseSnapshot', () => {
  it('bulutta kayıt yoksa yerel kopyayı seçer', () => {
    expect(chooseSnapshot({ xp: 10 }, null)).toBe('local')
  })

  it('yerelde kayıt yoksa bulut kopyasını seçer', () => {
    expect(chooseSnapshot(null, { xp: 10 })).toBe('remote')
  })

  it('daha çok XP biriktiren kopyayı seçer', () => {
    expect(chooseSnapshot({ xp: 40 }, { xp: 10 })).toBe('local')
    expect(chooseSnapshot({ xp: 10 }, { xp: 40 })).toBe('remote')
  })

  it('eşitlikte bulut kopyasını seçer', () => {
    expect(chooseSnapshot({ xp: 10 }, { xp: 10 })).toBe('remote')
  })

  it('iki taraf da yoksa none döner', () => {
    expect(chooseSnapshot(null, null)).toBe('none')
  })
})
