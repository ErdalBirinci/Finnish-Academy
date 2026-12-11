// Erişilebilirlik tercihleri: yazı boyutu, yüksek karşıtlık, hareket azaltma.
// Tercihler bu cihazda saklanır ve <html> öğesine veri özniteliği olarak uygulanır.
// CSS bu öznitelikleri okur; uygulama mantığı değişmez.

export type FontScale = 1 | 1.125 | 1.25

export interface A11yPrefs {
  fontScale: FontScale
  highContrast: boolean
  reduceMotion: boolean
}

const KEY = 'fa.a11y.v1'

export const defaultA11y: A11yPrefs = {
  fontScale: 1,
  highContrast: false,
  reduceMotion: false,
}

/** Kayıtlı tercihi okur. Bozuk veya eksik kayıtta varsayılana döner. */
export function loadA11y(): A11yPrefs {
  try {
    if (typeof localStorage === 'undefined') return { ...defaultA11y }
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...defaultA11y }
    return normalizeA11y(JSON.parse(raw))
  } catch {
    return { ...defaultA11y }
  }
}

/** Dışarıdan gelen değeri güvenli aralığa getirir. */
export function normalizeA11y(raw: unknown): A11yPrefs {
  const value = raw && typeof raw === 'object' ? (raw as Partial<A11yPrefs>) : {}
  const allowed: FontScale[] = [1, 1.125, 1.25]
  const scale = allowed.includes(value.fontScale as FontScale) ? (value.fontScale as FontScale) : 1
  return {
    fontScale: scale,
    highContrast: value.highContrast === true,
    reduceMotion: value.reduceMotion === true,
  }
}

/** Tercihi tarayıcı deposuna yazar. Depo kapalıysa sessizce geçer. */
export function saveA11y(prefs: A11yPrefs): void {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    // Gizli sekme veya dolu depo: tercih yalnızca bu oturumda geçerli olur.
  }
}

/** Tercihi sayfaya uygular. Sunucu tarafında veya testte hiçbir şey yapmaz. */
export function applyA11y(prefs: A11yPrefs): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.fontScale = String(prefs.fontScale)
  root.dataset.contrast = prefs.highContrast ? 'high' : 'normal'
  root.dataset.motion = prefs.reduceMotion ? 'reduced' : 'normal'
}

/** Doğrular, kaydeder ve uygular. Geçerli tercihi döndürür. */
export function setA11y(prefs: A11yPrefs): A11yPrefs {
  const clean = normalizeA11y(prefs)
  saveA11y(clean)
  applyA11y(clean)
  return clean
}

// Sayfa açılışında kayıtlı tercihi uygula (tarayıcıda bir kez).
if (typeof document !== 'undefined') {
  applyA11y(loadA11y())
}
