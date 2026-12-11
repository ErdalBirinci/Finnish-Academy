// Odak zamanlayıcısı yardımcıları. Saf fonksiyonlar; bileşen bunları kullanır.
// Ayar localStorage'da "fa.focus.v1" anahtarıyla tutulur.

export const FOCUS_KEY = 'fa.focus.v1'
export const FOCUS_PRESETS = [15, 25, 45] as const
export type FocusPreset = (typeof FOCUS_PRESETS)[number]

export interface StoredFocus {
  preset: FocusPreset
  /** Bitiş zamanı (ms). Koşmuyorsa null. */
  endsAt: number | null
  /** Bitişte kısa ses çalsın mı. */
  sound: boolean
}

export const DEFAULT_FOCUS: StoredFocus = { preset: 25, endsAt: null, sound: false }

/** Dakikayı en yakın izin verilen süreye çeker. */
export function clampPreset(minutes: number): FocusPreset {
  if (!Number.isFinite(minutes)) return 25
  const clamped = Math.min(45, Math.max(15, Math.round(minutes)))
  return FOCUS_PRESETS.reduce(
    (best, preset) => (Math.abs(preset - clamped) < Math.abs(best - clamped) ? preset : best),
    25 as FocusPreset,
  )
}

/** Kalan süre; geçmiş bitişte 0 döner. */
export function remainingMs(endsAt: number | null, now: number): number {
  if (!endsAt || !Number.isFinite(endsAt)) return 0
  return Math.max(0, endsAt - now)
}

/** mm:ss biçimi. Saniye yukarı yuvarlanır ki 0 görünmeden bitmesin. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil((Number.isFinite(ms) ? ms : 0) / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

/** Toplam süreye göre ilerleme oranı (0–1). */
export function progressRatio(remaining: number, totalMs: number): number {
  if (!Number.isFinite(totalMs) || totalMs <= 0) return 0
  return Math.min(1, Math.max(0, 1 - Math.max(0, remaining) / totalMs))
}

/** Bozuk veya eksik kaydı güvenli varsayılana çevirir. */
export function parseStoredFocus(raw: string | null): StoredFocus {
  if (!raw) return { ...DEFAULT_FOCUS }
  try {
    const data = JSON.parse(raw) as Partial<StoredFocus>
    const preset = clampPreset(typeof data.preset === 'number' ? data.preset : 25)
    const endsAt =
      typeof data.endsAt === 'number' && Number.isFinite(data.endsAt) && data.endsAt > 0 ? data.endsAt : null
    return { preset, endsAt, sound: data.sound === true }
  } catch {
    return { ...DEFAULT_FOCUS }
  }
}
