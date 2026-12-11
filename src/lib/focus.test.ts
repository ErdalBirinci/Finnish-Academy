import { describe, expect, it } from 'vitest'
import { clampPreset, formatClock, parseStoredFocus, progressRatio, remainingMs } from './focus'

describe('clampPreset', () => {
  it('izin verilen süreleri korur', () => {
    expect(clampPreset(15)).toBe(15)
    expect(clampPreset(25)).toBe(25)
    expect(clampPreset(45)).toBe(45)
  })

  it('aralık dışını en yakın süreye çeker', () => {
    expect(clampPreset(0)).toBe(15)
    expect(clampPreset(120)).toBe(45)
    expect(clampPreset(26)).toBe(25)
  })

  it('geçersiz sayıda 25 döner', () => {
    expect(clampPreset(Number.NaN)).toBe(25)
  })
})

describe('remainingMs', () => {
  it('kalan süreyi hesaplar', () => {
    expect(remainingMs(10_000, 4_000)).toBe(6_000)
  })

  it('bitmiş veya boş zamanlayıcıda 0 döner', () => {
    expect(remainingMs(1_000, 5_000)).toBe(0)
    expect(remainingMs(null, 5_000)).toBe(0)
  })
})

describe('formatClock', () => {
  it('mm:ss yazar', () => {
    expect(formatClock(25 * 60_000)).toBe('25:00')
    expect(formatClock(61_000)).toBe('01:01')
    expect(formatClock(900)).toBe('00:01')
    expect(formatClock(0)).toBe('00:00')
  })
})

describe('progressRatio', () => {
  it('başta 0, sonda 1 olur', () => {
    expect(progressRatio(1_500_000, 1_500_000)).toBe(0)
    expect(progressRatio(0, 1_500_000)).toBe(1)
  })

  it('sıfır toplamda 0 döner', () => {
    expect(progressRatio(0, 0)).toBe(0)
  })
})

describe('parseStoredFocus', () => {
  it('geçerli kaydı okur', () => {
    expect(parseStoredFocus(JSON.stringify({ preset: 45, endsAt: 99, sound: true }))).toEqual({
      preset: 45,
      endsAt: 99,
      sound: true,
    })
  })

  it('bozuk kayıtta varsayılana döner', () => {
    expect(parseStoredFocus('{bozuk')).toEqual({ preset: 25, endsAt: null, sound: false })
    expect(parseStoredFocus(null)).toEqual({ preset: 25, endsAt: null, sound: false })
  })

  it('geçersiz alanları temizler', () => {
    expect(parseStoredFocus(JSON.stringify({ preset: 99, endsAt: -5, sound: 'evet' }))).toEqual({
      preset: 45,
      endsAt: null,
      sound: false,
    })
  })
})
