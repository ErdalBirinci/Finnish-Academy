// Cihazlar arası aktarım kodu. Sunucu yok: ilerleme JSON'u sıkıştırılır,
// istenirse kullanıcı şifresiyle şifrelenir ve tek bir metin kodu olur.
// Telefonda kod kopyalanır, bilgisayarda yapıştırılır.

const PREFIX_GZIP = 'FA1G.'
const PREFIX_PASS = 'FA1P.'
const PREFIX_RAW = 'FA1R.'

const SALT_BYTES = 16
const IV_BYTES = 12
const PBKDF2_ITERATIONS = 100000

/** Kısa ve güvenli metin kodu için base64url alfabesi. */
export function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function base64UrlToBytes(text: string): Uint8Array {
  const clean = text.replace(/-/g, '+').replace(/_/g, '/')
  const padded = clean + '='.repeat((4 - (clean.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

/** ArrayBuffer görünümü: Blob ve WebCrypto BufferSource için. */
function asBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer
}

async function gzipBytes(bytes: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null
  try {
    const stream = new Blob([asBuffer(bytes)]).stream().pipeThrough(new CompressionStream('gzip'))
    const buffer = await new Response(stream).arrayBuffer()
    return new Uint8Array(buffer)
  } catch {
    return null
  }
}

async function gunzipBytes(bytes: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null
  try {
    const stream = new Blob([asBuffer(bytes)]).stream().pipeThrough(new DecompressionStream('gzip'))
    const buffer = await new Response(stream).arrayBuffer()
    return new Uint8Array(buffer)
  } catch {
    return null
  }
}

async function deriveKey(passphrase: string, salt: BufferSource): Promise<CryptoKey> {
  const material = await crypto.subtle.importKey('raw', asBuffer(encoder.encode(passphrase)), 'PBKDF2', false, [
    'deriveKey',
  ])
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
}

/** Veriyi şifreler: [16 bayt tuz][12 bayt IV][şifreli gövde]. */
async function encryptBytes(bytes: Uint8Array, passphrase: string): Promise<Uint8Array> {
  if (!globalThis.crypto?.subtle) throw new Error('Bu tarayıcı şifrelemeyi desteklemiyor.')
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES))
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES))
  const key = await deriveKey(passphrase, salt)
  const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, asBuffer(bytes)))
  const out = new Uint8Array(SALT_BYTES + IV_BYTES + cipher.length)
  out.set(salt, 0)
  out.set(iv, SALT_BYTES)
  out.set(cipher, SALT_BYTES + IV_BYTES)
  return out
}

async function decryptBytes(bytes: Uint8Array, passphrase: string): Promise<Uint8Array | null> {
  if (!globalThis.crypto?.subtle) return null
  if (bytes.length <= SALT_BYTES + IV_BYTES) return null
  const salt = asBuffer(bytes.subarray(0, SALT_BYTES))
  const iv = asBuffer(bytes.subarray(SALT_BYTES, SALT_BYTES + IV_BYTES))
  const body = asBuffer(bytes.subarray(SALT_BYTES + IV_BYTES))
  try {
    const key = await deriveKey(passphrase, salt)
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, body))
  } catch {
    return null
  }
}

/**
 * İlerleme verisini tek metin koda çevirir.
 * Şifre verilirse kod AES-GCM ile şifrelenir; verilmezse yalnızca sıkıştırılır.
 */
export async function encodeTransferCode(data: unknown, passphrase = ''): Promise<string> {
  const json = encoder.encode(JSON.stringify(data))
  const gzipped = await gzipBytes(json)
  const payload = gzipped ?? json
  if (passphrase.trim()) {
    const encrypted = await encryptBytes(payload, passphrase)
    return PREFIX_PASS + bytesToBase64Url(encrypted)
  }
  return (gzipped ? PREFIX_GZIP : PREFIX_RAW) + bytesToBase64Url(payload)
}

export type TransferDecodeResult = { ok: true; data: unknown } | { ok: false; error: string }

/** Metin kodu çözer. Bozuk kod veya yanlış şifrede hata döndürür, fırlatmaz. */
export async function decodeTransferCode(code: string, passphrase = ''): Promise<TransferDecodeResult> {
  const clean = code.replace(/\s+/g, '')
  const prefix = clean.slice(0, 5)
  if (![PREFIX_GZIP, PREFIX_PASS, PREFIX_RAW].includes(prefix)) {
    return { ok: false, error: 'Kod tanınmadı. Kodu eksiksiz kopyalayın.' }
  }

  let bytes: Uint8Array
  try {
    bytes = base64UrlToBytes(clean.slice(5))
  } catch {
    return { ok: false, error: 'Kod okunamadı. Kod eksik veya bozuk olabilir.' }
  }
  if (!bytes.length) return { ok: false, error: 'Kod okunamadı. Kod eksik veya bozuk olabilir.' }

  let payload = bytes
  if (prefix === PREFIX_PASS) {
    if (!passphrase.trim()) return { ok: false, error: 'Bu kod şifreli. Şifreyi girin.' }
    const decrypted = await decryptBytes(bytes, passphrase)
    if (!decrypted) return { ok: false, error: 'Şifre yanlış veya kod bozuk.' }
    payload = decrypted
  }

  if (prefix !== PREFIX_RAW) {
    // Sıkıştırma desteklenmeyen tarayıcıda kod sıkıştırılmadan yazılmış olabilir.
    const inflated = await gunzipBytes(payload)
    if (inflated) payload = inflated
  }

  try {
    return { ok: true, data: JSON.parse(decoder.decode(payload)) as unknown }
  } catch {
    return { ok: false, error: 'Kod okunamadı. Kod eksik veya bozuk olabilir.' }
  }
}
