import type { UserData } from '../types'
import { exportUserData } from './storage'

// Yedek dosyasi dogrulama ve indirme. Saf dogrulama fonksiyonu test edilebilir.

const DAY_MS = 24 * 60 * 60 * 1000
const BACKUP_REMINDER_DAYS = 7

export interface BackupValidation {
  ok: boolean
  error?: string
  /** Dogrulanmis ham veri (birlestirme cagirana kalir) */
  data?: Partial<UserData>
}

/** JSON yedegini dogrular; gecersiz dosyada veri degistirilmemeli. */
export function validateBackupPayload(payload: unknown): BackupValidation {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, error: 'Dosya bir Finnish Academy yedeği değil.' }
  }
  const raw = payload as Partial<UserData>
  if (!raw.profile || typeof raw.profile !== 'object') {
    return { ok: false, error: 'Dosyada profil bilgisi yok.' }
  }
  if (typeof raw.xp !== 'number' || !raw.wordStates || typeof raw.wordStates !== 'object') {
    return { ok: false, error: 'Dosyada öğrenme verisi eksik. Doğru yedek dosyasını seçin.' }
  }
  return { ok: true, data: raw }
}

export function daysSince(iso: string | undefined | null, now = new Date()): number | null {
  if (!iso) return null
  const time = Date.parse(iso)
  if (Number.isNaN(time)) return null
  return Math.max(0, Math.floor((now.getTime() - time) / DAY_MS))
}

/** Son yedek 7 gunden eskiyse ya da hic yedek alinmadiysa true. */
export function shouldRemindBackup(data: UserData, now = new Date()): boolean {
  const age = daysSince(data.lastBackupAt, now)
  return age === null || age >= BACKUP_REMINDER_DAYS
}

export function backupReminderText(data: UserData, now = new Date()): string {
  const age = daysSince(data.lastBackupAt, now)
  if (age === null) return 'Hiç yedek almadınız. İlerlemeniz yalnızca bu cihazda.'
  if (age === 0) return 'Yedek bugün alındı.'
  return `Son yedek ${age} gün önce alındı.`
}

/** Yedegi JSON dosyasi olarak indirir. Basarili olursa true. */
export function downloadBackup(data: UserData, email?: string, fileName?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  try {
    const blob = new Blob([exportUserData(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName ?? `finnish-academy-${email ?? 'veri'}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    return true
  } catch {
    return false
  }
}
