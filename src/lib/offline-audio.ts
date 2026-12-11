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
  /** Cihaz depolama alanı dolduğu için indirme durdu. */
  quota?: boolean
}

export interface AudioCacheInfo {
  cached: boolean
  bytes: number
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
  } catch (err) {
    const quota =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED')
    return {
      ok: false,
      bytes: 0,
      quota,
      error: quota
        ? 'Cihaz depolama alanı doldu. Yer açıp yeniden deneyin.'
        : 'Ses dosyası indirilemedi. Bağlantınızı kontrol edin.',
    }
  }
}

/** Tek bir kaydın önbellek durumu ve bilinen boyutu. */
export async function audioCacheInfo(src: string): Promise<AudioCacheInfo> {
  if (!audioDownloadSupported()) return { cached: false, bytes: 0 }
  try {
    const cache = await caches.open(AUDIO_CACHE)
    const hit = await cache.match(cacheKey(src))
    if (!hit) return { cached: false, bytes: 0 }
    return { cached: true, bytes: (await hit.clone().blob()).size }
  } catch {
    return { cached: false, bytes: 0 }
  }
}

/** Uygulamanın indirdiği tüm sesleri siler. */
export async function clearAudioCache(): Promise<boolean> {
  if (!audioDownloadSupported()) return false
  try {
    return await caches.delete(AUDIO_CACHE)
  } catch {
    return false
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
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`
}
