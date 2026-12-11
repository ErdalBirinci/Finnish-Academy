import { describe, expect, it } from 'vitest'
import { diffSentence, dictationScore, dictationSummary, isPerfectDictation } from './dictation'

const words = (diff: ReturnType<typeof diffSentence>) => diff.map((word) => word.status)

describe('dictationWords', () => {
  it('noktalama ve büyük harfi yok sayar', () => {
    expect(diffSentence('Minä olen Liisa.', 'minä olen liisa')).toHaveLength(3)
    expect(isPerfectDictation(diffSentence('Minä olen Liisa.', 'minä olen liisa'))).toBe(true)
  })
})

describe('diffSentence', () => {
  it('tam doğru cümlede puan 100', () => {
    const diff = diffSentence('Kirjasto on kiinni.', 'kirjasto on kiinni')
    expect(words(diff)).toEqual(['ok', 'ok', 'ok'])
    expect(dictationScore(diff)).toBe(100)
    expect(dictationSummary(diff)).toBe('3 doğru')
  })

  it('harf farkını işaretler', () => {
    const diff = diffSentence('Talo on talossa.', 'talo on talosta')
    const last = diff[2]
    expect(last.status).toBe('letter')
    expect(last.typedChars.filter((char) => char.diff).map((char) => char.char)).toContain('t')
    expect(last.targetChars.filter((char) => char.diff).map((char) => char.char)).toContain('s')
  })

  it('eksik kelimeyi bulur', () => {
    const diff = diffSentence('Minä olen kotona', 'minä olen')
    expect(words(diff)).toEqual(['ok', 'ok', 'missing'])
    expect(diff[2].target).toBe('kotona')
    expect(diff[2].typed).toBe('')
  })

  it('fazla kelimeyi bulur', () => {
    const diff = diffSentence('Minä olen kotona', 'minä olen nyt kotona')
    expect(words(diff)).toEqual(['ok', 'ok', 'extra', 'ok'])
    expect(diff[2].typed).toBe('nyt')
  })

  it('yanlış kelimeyi ayırır', () => {
    const diff = diffSentence('Kissa nukkuu', 'koira nukkuu')
    expect(diff[0].status).toBe('wrong')
    expect(dictationScore(diff)).toBe(50)
  })

  it('eksik harfi işaretler', () => {
    const diff = diffSentence('Hyvää päivää', 'hyvaa paivaa')
    expect(diff.map((word) => word.status)).toEqual(['letter', 'letter'])
    expect(diff[0].targetChars.filter((char) => char.diff).map((char) => char.char)).toEqual(['ä', 'ä'])
  })
})

describe('dictationScore', () => {
  it('harf farkını yarım sayar', () => {
    const diff = diffSentence('Talo on talossa', 'talo on talosta')
    expect(dictationScore(diff)).toBe(83)
  })

  it('boş cevapta 0 verir', () => {
    expect(dictationScore([])).toBe(0)
  })
})
