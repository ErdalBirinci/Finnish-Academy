import { describe, expect, it } from 'vitest'
import { compareSpoken } from './pronunciation'

describe('compareSpoken', () => {
  it('birebir eşleşmede 100 verir', () => {
    const result = compareSpoken('Tuli on kuuma.', 'tuli on kuuma')
    expect(result.score).toBe(100)
    expect(result.words).toHaveLength(3)
    expect(result.words.every((w) => w.ok)).toBe(true)
  })

  it('eksik kelimeyi işaretler ve puanı düşürür', () => {
    const result = compareSpoken('Tuli on kuuma', 'tuli kuuma')
    expect(result.score).toBeLessThan(100)
    expect(result.words.find((w) => w.expected === 'on')?.ok).toBe(false)
    expect(result.words.find((w) => w.expected === 'on')?.heard).toBeNull()
    expect(result.tips.join(' ')).toContain('duyulmadı')
  })

  it('y/ü karışmasında Türkçe ipucu verir', () => {
    const result = compareSpoken('kylmä', 'külmä')
    expect(result.words[0].nearMiss).toBe(true)
    expect(result.tips.join(' ')).toMatch(/y sesi|yuvarlak/)
  })

  it('kısa söylenen uzun ünlü için ipucu verir', () => {
    const result = compareSpoken('tuuli', 'tuli')
    expect(result.tips.join(' ')).toContain('Uzun ünlüyü')
    expect(result.words[0].nearMiss).toBe(true)
  })

  it('boş hedefte sıfır döner', () => {
    const result = compareSpoken('   ', 'tuli')
    expect(result.score).toBe(0)
    expect(result.words).toHaveLength(0)
    expect(result.tips[0]).toContain('hedef')
  })

  it('hiç ses yoksa tüm kelimeleri eksik sayar', () => {
    const result = compareSpoken('kissa on kotona', '')
    expect(result.score).toBe(0)
    expect(result.words).toHaveLength(3)
    expect(result.tips[0]).toContain('Ses algılanmadı')
  })
})
