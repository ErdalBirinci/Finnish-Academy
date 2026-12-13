import { describe, expect, it } from 'vitest'
import { buildCloze, buildClozeSession } from './cloze'
import type { VocabWord } from '../types'

const word = (id: string, fi: string, type: VocabWord['type'], exampleFi: string): VocabWord => ({
  id,
  fi,
  tr: `${fi} anlamı`,
  pronunciation: '—',
  type,
  level: 'A1',
  topic: 'test',
  exampleFi,
  exampleTr: `${fi} çevirisi`,
})

const pool: VocabWord[] = [
  word('w1', 'kirja', 'isim', 'Kirja on pöydällä.'),
  word('w2', 'vesi', 'isim', 'Vesi on kylmää.'),
  word('w3', 'talo', 'isim', 'Talo on suuri.'),
  word('w4', 'mennä', 'fiil', 'Haluan mennä kotiin.'),
  word('w5', 'kaunis', 'sıfat', 'Kaunis päivä tänään.'),
]

describe('buildCloze', () => {
  it('cümledeki kelimeyi boşluğa çevirir', () => {
    const question = buildCloze(pool[0], pool)
    expect(question).not.toBeNull()
    expect(question!.sentence).toBe('_____ on pöydällä.')
    expect(question!.answer).toBe('kirja')
    expect(question!.translation).toBe('kirja çevirisi')
  })

  it('seçenekler doğru cevabı içerir ve benzersizdir', () => {
    const question = buildCloze(pool[0], pool)!
    const keys = question.options.map((option) => option.toLowerCase())
    expect(question.options).toContain('kirja')
    expect(new Set(keys).size).toBe(keys.length)
    expect(question.options.length).toBeLessThanOrEqual(4)
    expect(question.options.length).toBeGreaterThan(1)
  })

  it('kelime cümlede geçmiyorsa null döner', () => {
    const mismatch = word('w6', 'koira', 'isim', 'Luen kirjaa kotona.')
    expect(buildCloze(mismatch, pool)).toBeNull()
  })

  it('örnek cümle boşsa null döner', () => {
    const empty = word('w7', 'kissa', 'isim', '')
    expect(buildCloze(empty, pool)).toBeNull()
  })

  it('kelimenin bir parçasını değil tam kelimeyi arar', () => {
    const partial = word('w8', 'kir', 'isim', 'Luen kirjaa kotona.')
    expect(buildCloze(partial, pool)).toBeNull()
  })
})

describe('buildClozeSession', () => {
  it('istenen sayıyı aşmaz ve yalnızca kullanılabilir kelimeleri alır', () => {
    const extra = word('w9', 'koira', 'isim', 'Koira nukkuu.')
    const questions = buildClozeSession([...pool, extra], 3)
    expect(questions.length).toBe(3)
    expect(new Set(questions.map((q) => q.wordId)).size).toBe(3)
  })

  it('örneği olmayan kelimeleri atlar', () => {
    const none = word('w10', 'kissa', 'isim', '')
    const questions = buildClozeSession([none], 10)
    expect(questions).toEqual([])
  })
})
