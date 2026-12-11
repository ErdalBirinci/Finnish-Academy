// Anki / CSV aktarımı: iki veya üç sütunlu kart listesini okur, dışa aktarır.
// Ayırıcı otomatik seçilir: sekme, noktalı virgül veya virgül. Tırnaklı alanlar
// (içinde ayırıcı veya satır sonu olan) desteklenir.

export interface AnkiCard {
  fi: string
  tr: string
  example?: string
}

export interface AnkiParseResult {
  ok: boolean
  cards: AnkiCard[]
  skipped: number
  error?: string
}

export const MAX_CARDS = 500

function detectDelimiter(firstLine: string): string {
  if (firstLine.includes('\t')) return '\t'
  if (firstLine.includes(';')) return ';'
  return ','
}

/** RFC 4180 benzeri ayrıştırma: tırnak içi ayırıcı ve satır sonu korunur. */
function parseRows(text: string, delimiter: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else {
          quoted = false
        }
      } else {
        field += ch
      }
      continue
    }
    if (ch === '"') {
      quoted = true
    } else if (ch === delimiter) {
      row.push(field)
      field = ''
    } else if (ch === '\n') {
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else if (ch !== '\r') {
      field += ch
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

function looksLikeHeader(cells: string[]): boolean {
  const first = (cells[0] ?? '').trim().toLowerCase()
  if (!first) return false
  return (
    first === 'front' ||
    first === 'fi' ||
    first === 'fince' ||
    first === 'kelime' ||
    first === 'word' ||
    first.startsWith('öğren') ||
    first.startsWith('ogren')
  )
}

export function parseCards(input: string): AnkiParseResult {
  const text = input.replace(/^\uFEFF/, '').trim()
  if (!text) return { ok: true, cards: [], skipped: 0 }

  const firstLine = text.split(/\r?\n/, 1)[0] ?? ''
  const delimiter = detectDelimiter(firstLine)
  const rows = parseRows(text, delimiter)
  const cards: AnkiCard[] = []
  let skipped = 0

  rows.forEach((cells, index) => {
    const values = cells.map((cell) => cell.trim())
    if (values.every((value) => !value)) return
    if (index === 0 && looksLikeHeader(values)) return

    if (!values[0] || !values[1]) {
      skipped += 1
      return
    }
    if (cards.length >= MAX_CARDS) {
      skipped += 1
      return
    }
    const card: AnkiCard = { fi: values[0], tr: values[1] }
    if (values[2]) card.example = values[2]
    cards.push(card)
  })

  if (!cards.length) {
    return {
      ok: false,
      cards: [],
      skipped,
      error: 'Geçerli kart bulunamadı. Her satırda Fince ve Türkçe anlam olmalı (fi;tr;ornek).',
    }
  }
  return { ok: true, cards, skipped }
}

function escapeField(value: string): string {
  if (/[";\n\r]/.test(value)) return `"${value.replace(/"/g, '""')}"`
  return value
}

/** Kartları noktalı virgüllü, başlıklı CSV olarak yazar. */
export function toCsv(cards: { fi: string; tr: string; example?: string }[]): string {
  const header = 'fi;tr;ornek'
  const lines = cards.map((card) =>
    [escapeField(card.fi), escapeField(card.tr), escapeField(card.example ?? '')].join(';'),
  )
  return [header, ...lines].join('\n') + '\n'
}

/** CSV dosyasını tarayıcıda indirir. */
export function downloadCsv(cards: { fi: string; tr: string; example?: string }[], fileName = 'finnish-academy-kelimeler.csv'): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  try {
    const blob = new Blob([toCsv(cards)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    return true
  } catch {
    return false
  }
}
