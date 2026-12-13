// Icerik hata bildirimleri bu cihazda tutulur. Sunucu yoktur.
// Bildirim ayrica GitHub konusu olarak acilabilir; boylece gelistiriciye ulasir.

const KEY = 'fa.content-reports.v1'
const REPO_ISSUES = 'https://github.com/ErdalBirinci/Finnish-Academy/issues/new'

export interface ContentReport {
  id: string
  exerciseId: string
  prompt: string
  finnish?: string
  source: string
  path: string
  note: string
  createdAt: string
}

function newId(): string {
  return `rep-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function readReports(): ContentReport[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((row): row is ContentReport => Boolean(row) && typeof row === 'object' && 'exerciseId' in row)
  } catch {
    return []
  }
}

export function addReport(input: Omit<ContentReport, 'id' | 'createdAt'>): ContentReport[] {
  const entry: ContentReport = { ...input, id: newId(), createdAt: new Date().toISOString() }
  const next = [entry, ...readReports()].slice(0, 200)
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Depolama doluysa bildirim sessizce kaybolmasin; cagiran taraf mesaji gosterir.
  }
  return next
}

export function removeReport(id: string): ContentReport[] {
  const next = readReports().filter((row) => row.id !== id)
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* yoksay */
  }
  return next
}

export function clearReports(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* yoksay */
  }
}

/** Bildirimleri okunur metne cevirir. */
export function reportsToText(rows: ContentReport[], now: Date = new Date()): string {
  const head = `Finnish Academy — içerik bildirimleri (${now.toLocaleDateString('tr-TR')})`
  if (!rows.length) return `${head}\n\nKayıtlı bildirim yok.`
  return [
    head,
    '',
    ...rows.map((row, i) =>
      [
        `${i + 1}. ${row.source} · ${row.exerciseId}`,
        `   Soru: ${row.prompt}`,
        row.finnish ? `   Fince: ${row.finnish}` : '',
        `   Sayfa: ${row.path}`,
        row.note ? `   Not: ${row.note}` : '   Not: —',
        `   Tarih: ${new Date(row.createdAt).toLocaleString('tr-TR')}`,
      ]
        .filter(Boolean)
        .join('\n'),
    ),
  ].join('\n')
}

/** GitHub konusu taslagi. Kullanici baglantiyi kendi acar. */
export function githubIssueUrl(report: Omit<ContentReport, 'id' | 'createdAt'>): string {
  const title = `İçerik bildirimi: ${report.exerciseId}`
  const body = [
    `Sayfa: ${report.path}`,
    `Kaynak: ${report.source}`,
    `Soru kimliği: ${report.exerciseId}`,
    '',
    `Soru: ${report.prompt}`,
    report.finnish ? `Fince: ${report.finnish}` : '',
    '',
    `Not: ${report.note || '—'}`,
    '',
    'Bu bildirim Finnish Academy içindeki "Sorun bildir" düğmesiyle oluşturuldu.',
  ]
    .filter(Boolean)
    .join('\n')
  return `${REPO_ISSUES}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`
}
