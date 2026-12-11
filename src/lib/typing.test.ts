import { describe, expect, it } from 'vitest'
import { insertChar } from './typing'

describe('insertChar', () => {
  it('imleç konumuna harf ekler', () => {
    expect(insertChar('sauna', 2, 2, 'ä')).toEqual({ value: 'saäuna'.normalize(), caret: 3 })
  })

  it('seçili metnin üzerine yazar', () => {
    expect(insertChar('sana', 1, 3, 'ä')).toEqual({ value: 'säa', caret: 2 })
  })

  it('seçim yoksa metnin sonuna ekler', () => {
    expect(insertChar('hyv', null, null, 'ä')).toEqual({ value: 'hyvä', caret: 4 })
  })

  it('imleci eklenen harften sonra bırakır', () => {
    const result = insertChar('ä', 0, 0, 'ö')
    expect(result.caret).toBe(1)
    expect(result.value).toBe('öä')
  })

  it('sınır dışı konumu metnin sonuna çeker', () => {
    expect(insertChar('ab', 99, 99, 'å')).toEqual({ value: 'abå', caret: 3 })
  })
})
