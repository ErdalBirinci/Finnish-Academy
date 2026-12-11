// İsteğe bağlı yerel kilit: hesap başına 4-8 haneli PIN.
// Bu bir kolaylık kilididir; veriyi şifrelemez. Tarayıcı deposuna erişen
// biri PIN'i atlayabilir. Şifre gibi kullanılmamalıdır.
const PIN_RE = /^\d{4,8}$/
const ITERATIONS = 120_000

export interface LockConfig {
  enabled: boolean
  salt: string
  hash: string
}

export interface LockResult {
  ok: boolean
  error?: string
}

function key(email: string): string {
  return `fa.lock.v1.${email}`
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function makeSalt(): string {
  const arr = new Uint8Array(16)
  crypto.getRandomValues(arr)
  return toHex(arr.buffer)
}

async function hashPin(pin: string, salt: string): Promise<string> {
  const enc = new TextEncoder()
  const material = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: ITERATIONS, hash: 'SHA-256' },
    material,
    256,
  )
  return toHex(bits)
}

export function validPin(pin: string): boolean {
  return PIN_RE.test(pin)
}

export function lockConfig(email: string): LockConfig {
  try {
    const raw = localStorage.getItem(key(email))
    if (!raw) return { enabled: false, salt: '', hash: '' }
    const parsed = JSON.parse(raw) as Partial<LockConfig>
    if (!parsed || typeof parsed.hash !== 'string' || typeof parsed.salt !== 'string' || !parsed.hash) {
      return { enabled: false, salt: '', hash: '' }
    }
    return { enabled: parsed.enabled !== false, salt: parsed.salt, hash: parsed.hash }
  } catch {
    return { enabled: false, salt: '', hash: '' }
  }
}

export async function setPin(email: string, pin: string): Promise<LockResult> {
  if (!validPin(pin)) return { ok: false, error: 'PIN 4-8 rakam olmalı.' }
  try {
    const salt = makeSalt()
    const hash = await hashPin(pin, salt)
    localStorage.setItem(key(email), JSON.stringify({ enabled: true, salt, hash }))
    return { ok: true }
  } catch {
    return { ok: false, error: 'Kilit kaydedilemedi. Tarayıcı depolama iznini kontrol edin.' }
  }
}

export async function verifyPin(email: string, pin: string): Promise<LockResult> {
  const config = lockConfig(email)
  if (!config.enabled) return { ok: true }
  if (!validPin(pin)) return { ok: false, error: 'PIN 4-8 rakam olmalı.' }
  try {
    const hash = await hashPin(pin, config.salt)
    if (hash !== config.hash) return { ok: false, error: 'PIN doğru değil.' }
    return { ok: true }
  } catch {
    return { ok: false, error: 'Kilit denetlenemedi.' }
  }
}

export function clearPin(email: string): void {
  try {
    localStorage.removeItem(key(email))
  } catch {
    // Depo kapalıysa yapılacak bir şey yok.
  }
}

/** Sekme oturumunda kilit açıldı mı? Sekme kapanınca kilit yeniden sorulur. */
export function sessionUnlocked(email: string): boolean {
  try {
    return sessionStorage.getItem(`fa.unlocked.${email}`) === '1'
  } catch {
    return false
  }
}

export function markSessionUnlocked(email: string): void {
  try {
    sessionStorage.setItem(`fa.unlocked.${email}`, '1')
  } catch {
    // Sekme deposu kapalıysa kilit her yüklemede sorulur.
  }
}

export function clearSessionUnlock(email: string): void {
  try {
    sessionStorage.removeItem(`fa.unlocked.${email}`)
  } catch {
    // yoksay
  }
}
