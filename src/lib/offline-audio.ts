// Ses kayitlarini cihaza indirir (Cache Storage). Boylece kayit cevrimdisi calar.
// Sunucu tarafi gerekmez; dosyalar tarayici onbelleginde kalir.

export const AUDIO_CACHE = 'fa-audio-v1'

export function audioDownloadSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && typeof fetch === 'function'
}

function cacheKey(src: string): string {
  return new URL(src, window.location.origin).toString()
}

export async function isAudioCached(src: string): Promise<boolean> {
  if (!audioDownloadSupported()) return false
  try {
    const cache = await caches.open(AUDIO_CACHE)
    return Boolean(await cache.match(cacheKey(src)))
  } catch {
    return false
  }
}

export interface DownloadResult {
  ok: boolean
  bytes: number
  error?: string
}

export async function downloadAudio(src: string): Promise<DownloadResult> {
  if (!audioDownloadSupported()) {
    return { ok: false, bytes: 0, error: 'Bu tarayıcı çevrimdışı kaydı desteklemiyor.' }
  }
  try {
    const cache = await caches.open(AUDIO_CACHE)
    const key = cacheKey(src)
    const existing = await cache.match(key)
    if (existing) {
      const size = (await existing.clone().blob()).size
      return { ok: true, bytes: size }
    }
    const response = await fetch(key, { cache: 'no-store' })
    if (!response.ok) {
      return { ok: false, bytes: 0, error: `Ses dosyası indirilemedi (${response.status}).` }
    }
    const copy = response.clone()
    const size = (await copy.clone().blob()).size
    await cache.put(key, copy)
    return { ok: true, bytes: size }
  } catch {
    return { ok: false, bytes: 0, error: 'Ses dosyası indirilemedi. Bağlantınızı kontrol edin.' }
  }
}

export async function removeCachedAudio(src: string): Promise<boolean> {
  if (!audioDownloadSupported()) return false
  try {
    const cache = await caches.open(AUDIO_CACHE)
    return await cache.delete(cacheKey(src))
  } catch {
    return false
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
