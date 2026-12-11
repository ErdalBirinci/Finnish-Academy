import { describe, expect, it } from 'vitest'
import { parseCards, toCsv } from './anki'

describe('parseCards', () => {
  it('virgüllü CSV okur', () => {
    const result = parseCards('kirja,kitap\nvesi,su')
    expect(result.ok).toBe(true)
    expect(result.cards).toEqual([
      { fi: 'kirja', tr: 'kitap' },
      { fi: 'vesi', tr: 'su' },
    ])
  })

  it('sekmeli TSV okur ve üçüncü sütunu örnek sayar', () => {
    const result = parseCards('kirja\tkitap\tKirja on pöydällä.\nvesi\tsu')
    expect(result.cards).toHaveLength(2)
    expect(result.cards[0]).toEqual({ fi: 'kirja', tr: 'kitap', example: 'Kirja on pöydällä.' })
    expect(result.cards[1].example).toBeUndefined()
  })

  it('noktalı virgül ve tırnak içi ayırıcıyı okur', () => {
    const result = parseCards('"moi; hei";"selam; merhaba"\n"hän";"o"')
    expect(result.ok).toBe(true)
    expect(result.cards[0]).toEqual({ fi: 'moi; hei', tr: 'selam; merhaba' })
    expect(result.cards[1].fi).toBe('hän')
  })

  it('tırnak içindeki satır sonunu korur', () => {
    const result = parseCards('"kirja";"kitap\n(kirja on hyvä)"')
    expect(result.cards[0].tr).toBe('kitap\n(kirja on hyvä)')
  })

  it('başlık satırını atlar', () => {
    const result = parseCards('fi;tr;ornek\nkirja;kitap;Kirja on uusi.')
    expect(result.cards).toEqual([{ fi: 'kirja', tr: 'kitap', example: 'Kirja on uusi.' }])
  })

  it('eksik satırları sayar, geçerli olanları alır', () => {
    const result = parseCards('kirja,kitap\nsadece_fince\n,kitap\nvesi,su')
    expect(result.ok).toBe(true)
    expect(result.cards).toHaveLength(2)
    expect(result.skipped).toBe(2)
  })

  it('boş metinde hata vermez', () => {
    expect(parseCards('   ')).toEqual({ ok: true, cards: [], skipped: 0 })
  })

  it('geçersiz metinde hata döner', () => {
    const result = parseCards('sadece bir satır')
    expect(result.ok).toBe(false)
    expect(result.error).toBeTruthy()
  })
})

describe('toCsv', () => {
  it('başlık yazar ve ayırıcıları kaçırır', () => {
    const csv = toCsv([{ fi: 'moi; hei', tr: 'selam "merhaba"' }])
    expect(csv.split('\n')[0]).toBe('fi;tr;ornek')
    expect(csv).toContain('"moi; hei";"selam ""merhaba"""')
  })

  it('dışa aktarılan dosya yeniden okunabilir (tur)', () => {
    const cards = [
      { fi: 'kirja', tr: 'kitap' },
      { fi: 'moi; hei', tr: 'selam; merhaba', example: 'Moi; hei!' },
      { fi: 'hän', tr: 'o' },
    ]
    const parsed = parseCards(toCsv(cards))
    expect(parsed.ok).toBe(true)
    expect(parsed.cards).toEqual(cards)
  })
})
