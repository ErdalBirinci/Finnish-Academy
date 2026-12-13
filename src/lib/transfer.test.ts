import { describe, expect, it } from 'vitest'
import { decodeTransferCode, encodeTransferCode } from './transfer'

const sample = {
  profile: { name: 'Ayşe Yılmaz', level: 'A2', placed: true },
  xp: 120,
  wordStates: { 'w-1': { box: 2, due: '2026-12-13', correct: 3, wrong: 1, favorite: false, difficult: false } },
}

describe('aktarım kodu', () => {
  it('şifresiz kodu aynı veriyle çözer', async () => {
    const code = await encodeTransferCode(sample)
    expect(code.startsWith('FA1G.') || code.startsWith('FA1R.')).toBe(true)
    const result = await decodeTransferCode(code)
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.data).toEqual(sample)
  })

  it('şifreli kodu doğru şifreyle çözer', async () => {
    const code = await encodeTransferCode(sample, 'gizli123')
    expect(code.startsWith('FA1P.')).toBe(true)
    const result = await decodeTransferCode(code, 'gizli123')
    expect(result.ok).toBe(true)
    if (result.ok) expect(result.data).toEqual(sample)
  })

  it('yanlış şifrede hata döndürür ve fırlatmaz', async () => {
    const code = await encodeTransferCode(sample, 'gizli123')
    const result = await decodeTransferCode(code, 'yanlis456')
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toContain('Şifre yanlış')
  })

  it('şifresiz kodu şifreli sanmaz, boş şifrede açık hata verir', async () => {
    const code = await encodeTransferCode(sample, 'gizli123')
    const result = await decodeTransferCode(code, '')
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toContain('şifreli')
  })

  it('bozuk veya tanınmayan girdide hata döndürür', async () => {
    const unknown = await decodeTransferCode('merhaba')
    expect(unknown.ok).toBe(false)
    const broken = await decodeTransferCode('FA1G.###')
    expect(broken.ok).toBe(false)
  })

  it('boşluklu yapıştırılan kodu kabul eder', async () => {
    const code = await encodeTransferCode(sample)
    const spaced = `${code.slice(0, 5)} ${code.slice(5, 20)}\n${code.slice(20)}`
    const result = await decodeTransferCode(spaced)
    expect(result.ok).toBe(true)
  })
})
