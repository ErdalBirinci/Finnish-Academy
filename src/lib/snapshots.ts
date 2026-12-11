// Otomatik yerel yedekler: her hesap için son 5 kopya.
// Bir kopya günde en fazla bir kez yazılır (etiket: "günlük").
// Riskli işlemlerden önce (yedek yükleme, sıfırlama) anında kopya alınır.
// Veri tarayıcıda kalır; sunucu yoktur.
import type { UserData } from '../types'

const PREFIX = 'fa.snapshots.v1.'
export const MAX_SNAPSHOTS = 5
/** Toplam yedek boyutu üst sınırı (yaklaşık 2 MB). */
const MAX_BYTES = 2_000_000

export interface Snapshot {
  id: string
  /** ISO zaman damgası */
  at: string
  /** "günlük", "giriş" veya "sıfırlamadan önce" gibi kısa etiket */
  label: string
  data: UserData
}

export interface SnapshotSummary {
  count: number
  bytes: number
  lastAt: string
}

function key(email: string): string {
  return PREFIX + email.trim().toLowerCase()
}

function isValid(value: unknown): value is Snapshot {
  if (!value || typeof value !== 'object') return false
  const snap = value as Partial<Snapshot>
  return (
    typeof snap.id === 'string' &&
    typeof snap.at === 'string' &&
    typeof snap.label === 'string' &&
    !!snap.data &&
    typeof snap.data === 'object' &&
    !!snap.data.profile &&
    typeof snap.data.xp === 'number'
  )
}

function sameLocalDay(a: string, b: string): boolean {
  return new Date(a).toDateString() === new Date(b).toDateString()
}

/** Kopyaları en yeniden eskiye doğru döndürür. Bozuk kayıt yok sayılır. */
export function readSnapshots(email: string): Snapshot[] {
  if (!email) return []
  try {
    const raw = localStorage.getItem(key(email))
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(isValid)
      .sort((a, b) => b.at.localeCompare(a.at))
      .slice(0, MAX_SNAPSHOTS)
  } catch {
    return []
  }
}

/** Yeni kopya yazar. Aynı günün "günlük" kopyası yenisiyle değiştirilir. */
export function writeSnapshot(email: string, data: UserData, label = 'günlük'): Snapshot | null {
  if (!email || !data) return null
  try {
    const now = new Date().toISOString()
    const existing = readSnapshots(email)
    const newest = existing[0]

    // Kısa süre içinde aynı durum tekrar yazılmasın.
    if (
      newest &&
      label === 'günlük' &&
      newest.data.xp === data.xp &&
      Date.now() - new Date(newest.at).getTime() < 30_000
    ) {
      return newest
    }

    const filtered = existing.filter(
      (snap) => !(label === 'günlük' && snap.label === 'günlük' && sameLocalDay(snap.at, now)),
    )

    const snapshot: Snapshot = {
      id: `snap-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      at: now,
      label,
      data,
    }

    let next = [snapshot, ...filtered].slice(0, MAX_SNAPSHOTS)

    // Boyut sınırı: en eski kopyalardan başlayarak düşür.
    while (next.length > 1 && JSON.stringify(next).length > MAX_BYTES) {
      next = next.slice(0, -1)
    }

    localStorage.setItem(key(email), JSON.stringify(next))
    return snapshot
  } catch {
    return null
  }
}

/** Yedekteki veriyi döndürür. Hesap e-postası eşleşmezse null. */
export function restoreSnapshotData(email: string, id: string): UserData | null {
  const snap = readSnapshots(email).find((s) => s.id === id)
  if (!snap) return null
  try {
    return JSON.parse(JSON.stringify(snap.data)) as UserData
  } catch {
    return null
  }
}

export function clearSnapshots(email: string) {
  try {
    localStorage.removeItem(key(email))
  } catch {
    // Depo erişimi yoksa yapacak bir şey yok.
  }
}

export function snapshotSummary(email: string): SnapshotSummary {
  const list = readSnapshots(email)
  let bytes = 0
  try {
    bytes = JSON.stringify(list).length
  } catch {
    bytes = 0
  }
  return { count: list.length, bytes, lastAt: list[0]?.at ?? '' }
}
