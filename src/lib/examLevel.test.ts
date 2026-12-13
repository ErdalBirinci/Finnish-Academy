import { describe, expect, it } from 'vitest'
import { citizenshipReady, levelLabel, levelToCefr, skillLevel } from './examLevel'

describe('examLevel', () => {
  it('yuzdeyi 1-6 araligina cevirir', () => {
    expect(skillLevel(0)).toBe(0)
    expect(skillLevel(10)).toBe(1)
    expect(skillLevel(34)).toBe(1)
    expect(skillLevel(35)).toBe(2)
    expect(skillLevel(50)).toBe(3)
    expect(skillLevel(64)).toBe(3)
    expect(skillLevel(70)).toBe(4)
    expect(skillLevel(85)).toBe(5)
    expect(skillLevel(95)).toBe(6)
  })

  it('gecersiz yuzdede 0 doner', () => {
    expect(skillLevel(Number.NaN)).toBe(0)
    expect(skillLevel(-5)).toBe(0)
  })

  it('CEFR karsiligini verir', () => {
    expect(levelToCefr(3)).toBe('B1')
    expect(levelToCefr(0)).toBe('—')
    expect(levelLabel(4)).toBe('Seviye 4 · B2')
    expect(levelLabel(0)).toBe('Henüz ölçülmedi')
  })

  it('vatandaslik esigi 3. seviyedir', () => {
    expect(citizenshipReady(2)).toBe(false)
    expect(citizenshipReady(3)).toBe(true)
    expect(citizenshipReady(6)).toBe(true)
  })
})
