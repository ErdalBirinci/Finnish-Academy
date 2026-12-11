// Fince özel harfleri imleç konumuna ekler. Saf fonksiyon: test edilebilir.
export interface InsertResult {
  value: string
  caret: number
}

/**
 * `char` harfini `value` içinde seçim aralığına ekler.
 * Seçim varsa üzerine yazar; imleç eklenen harften sonra kalır.
 */
export function insertChar(
  value: string,
  start: number | null,
  end: number | null,
  char: string,
): InsertResult {
  const from = Math.max(0, Math.min(start ?? value.length, value.length))
  const to = Math.max(from, Math.min(end ?? from, value.length))
  return {
    value: value.slice(0, from) + char + value.slice(to),
    caret: from + char.length,
  }
}
