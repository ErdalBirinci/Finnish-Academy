// Tema tercihi: açık, koyu veya sistem. Tercih bu cihazda saklanır ve
// <html data-theme="..."> üzerinden CSS'e uygulanır. Varsayılan açık temadır;
// böylece mevcut görünüm değişmez.

export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const KEY = 'fa.theme.v1'
let systemListenerBound = false

/** Dışarıdan gelen değeri güvenli moda çevirir. */
export function normalizeTheme(raw: unknown): ThemeMode {
  return raw === 'dark' || raw === 'system' ? raw : 'light'
}

/** Kayıtlı tercihi okur; bozuk kayıtta açık temaya döner. */
export function loadTheme(): ThemeMode {
  try {
    if (typeof localStorage === 'undefined') return 'light'
    const raw = localStorage.getItem(KEY)
    if (!raw) return 'light'
    return normalizeTheme(JSON.parse(raw))
  } catch {
    return 'light'
  }
}

export function saveTheme(mode: ThemeMode): void {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(KEY, JSON.stringify(normalizeTheme(mode)))
  } catch {
    // Gizli sekme veya dolu depo: tercih yalnızca bu oturumda geçerli olur.
  }
}

/** Sistem tercihini okur; tarayıcı desteklemiyorsa açık tema sayılır. */
export function prefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  } catch {
    return false
  }
}

export function resolveTheme(mode: ThemeMode, systemDark = prefersDark()): ResolvedTheme {
  if (mode === 'dark') return 'dark'
  if (mode === 'system') return systemDark ? 'dark' : 'light'
  return 'light'
}

/** Tercihi sayfaya uygular. Sunucu tarafında veya testte belge yoksa geçer. */
export function applyTheme(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  const clean = normalizeTheme(mode)
  const resolved = resolveTheme(clean)
  const root = document.documentElement
  root.dataset.theme = resolved
  root.dataset.themeMode = clean
  root.style.colorScheme = resolved

  // Sistem modunda işletim sistemi teması değişince yeniden uygula.
  if (clean === 'system' && !systemListenerBound && typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    try {
      const query = window.matchMedia('(prefers-color-scheme: dark)')
      const listener = () => applyTheme('system')
      if (typeof query.addEventListener === 'function') query.addEventListener('change', listener)
      systemListenerBound = true
    } catch {
      // Dinleyici kurulamazsa tema yalnızca sayfa açılışında uygulanır.
    }
  }
}

/** Doğrular, kaydeder ve uygular. */
export function setTheme(mode: ThemeMode): ThemeMode {
  const clean = normalizeTheme(mode)
  saveTheme(clean)
  applyTheme(clean)
  return clean
}

// Sayfa açılışında kayıtlı tercihi uygula.
if (typeof document !== 'undefined') {
  applyTheme(loadTheme())
}
