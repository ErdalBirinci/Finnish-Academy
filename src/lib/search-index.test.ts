import { describe, expect, it } from 'vitest'
import { buildIndex, search } from './search-index'

const index = buildIndex()

describe('arama dizini', () => {
  it('ders, kelime, dinleme ve vatandaşlık içeriğini toplar', () => {
    expect(index.length).toBeGreaterThan(500)
    const kinds = new Set(index.map((row) => row.kind))
    for (const kind of ['Dilbilgisi', 'Kelime', 'Dinleme', 'Okuma', 'Vatandaşlık', 'YKI']) {
      expect(kinds.has(kind as never)).toBe(true)
    }
  })

  it('transkript içindeki Fince kelimeyi bulur', () => {
    const hits = search(index, 'kahdeksan')
    expect(hits.length).toBeGreaterThan(0)
    expect(hits[0].kind).toBe('Dinleme')
  })

  it('Türkçe büyük harf ve aksan farkını yok sayar', () => {
    expect(search(index, 'MERHABA').length).toBeGreaterThan(0)
    expect(search(index, 'öğretmen').length).toBeGreaterThan(0)
    expect(search(index, 'ogretmen').length).toBeGreaterThan(0)
  })

  it('Fince aksanları katlar (ä → a)', () => {
    expect(search(index, 'yhdeksan').length).toBeGreaterThan(0)
    expect(search(index, 'Yhdeksän').length).toBeGreaterThan(0)
  })

  it('tek karakterlik sorgu ve eşleşmeyen sorgu boş döner', () => {
    expect(search(index, 'a')).toEqual([])
    expect(search(index, 'zzzzqqq')).toEqual([])
  })

  it('limiti uygular ve başlık eşleşmesini üste alır', () => {
    const hits = search(index, 'partitiivi', 10)
    expect(hits.length).toBeLessThanOrEqual(10)
    expect(hits[0].title.toLocaleLowerCase('tr')).toContain('partitiivi')
    expect(search(index, 'e', 5)).toEqual([])
    expect(search(index, 'e', 5).length).toBe(0)
  })
})
