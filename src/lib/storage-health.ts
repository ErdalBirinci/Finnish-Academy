// Depolama sağlığı: kullanılan alan, bozuk kayıtlar ve onarım.
// Tüm veri bu cihazda (localStorage) durur; sunucu yoktur.
import type { Account } from '../types'
import { formatBytes } from './offline-audio'

const ACCOUNTS_KEY = 'fa.accounts.v1'
const SESSION_KEY = 'fa.session.v1'
const DATA_PREFIX = 'fa.user.v1.'
const QUARANTINE_PREFIX = 'fa.quarantine.'

export { formatBytes }

export interface AccountUsage {
  email: string
  bytes: number
}

export interface StorageMeasure {
  usedBytes: number
  quotaBytes: number | null
  percent: number | null
  accounts: AccountUsage[]
  /** localStorage içindeki toplam anahtar sayısı */
  keys: number
}

function byteLength(text: string): number {
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(text).length
  return text.length * 2
}

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object'
}

/** localStorage kullanımını ve hesap başına boyutu ölçer. */
export async function measureStorage(): Promise<StorageMeasure> {
  const accounts: AccountUsage[] = []
  let usedBytes = 0
  let keys = 0

  if (typeof localStorage !== 'undefined') {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i)
      if (!key) continue
      keys += 1
      const value = safeGet(key) ?? ''
      usedBytes += byteLength(key) + byteLength(value)
      if (key.startsWith(DATA_PREFIX)) {
        accounts.push({ email: key.slice(DATA_PREFIX.length), bytes: byteLength(value) })
      }
    }
  }
  accounts.sort((a, b) => b.bytes - a.bytes)

  let quotaBytes: number | null = null
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      const estimate = await navigator.storage.estimate()
      if (typeof estimate.quota === 'number' && estimate.quota > 0) quotaBytes = estimate.quota
    }
  } catch {
    quotaBytes = null
  }

  const percent = quotaBytes ? Math.min(100, Math.round((usedBytes / quotaBytes) * 100)) : null
  return { usedBytes, quotaBytes, percent, accounts, keys }
}

export interface BrokenRecord {
  key: string
  email?: string
  reason: string
}

export interface HealthReport {
  ok: string[]
  broken: BrokenRecord[]
  accounts: number
  sessionEmail: string | null
  /** Oturumdaki e-posta hesap listesinde yoksa true. */
  sessionMissing: boolean
}

function accountShapeError(value: unknown): string | null {
  if (!Array.isArray(value)) return 'Hesap listesi bir dizi değil.'
  for (const item of value) {
    if (!isRecord(item)) return 'Hesap kaydı nesne değil.'
    if (typeof item.email !== 'string' || !item.email.includes('@')) return 'Hesapta geçerli e-posta yok.'
    if (typeof item.salt !== 'string' || typeof item.hash !== 'string' || !item.hash) {
      return `${String(item.email)}: şifre özeti eksik.`
    }
  }
  return null
}

function userDataShapeError(value: unknown): string | null {
  if (!isRecord(value)) return 'Kayıt nesne değil.'
  if (!isRecord(value.profile)) return 'Profil bilgisi yok.'
  if (typeof value.xp !== 'number' || !Number.isFinite(value.xp)) return 'XP sayısı geçersiz.'
  if (!isRecord(value.wordStates)) return 'Kelime durumları eksik.'
  return null
}

/**
 * Bilinen fa.* kayıtlarını denetler. Tanınmayan anahtarlar yok sayılır;
 * böylece başka özelliklerin kayıtları yanlışlıkla bozuk sayılmaz.
 */
export function inspectData(): HealthReport {
  const ok: string[] = []
  const broken: BrokenRecord[] = []
  let accounts = 0
  let sessionEmail: string | null = null

  if (typeof localStorage === 'undefined') {
    return { ok, broken, accounts, sessionEmail, sessionMissing: false }
  }

  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i)
    if (!key || !key.startsWith('fa.')) continue
    if (key.startsWith(QUARANTINE_PREFIX)) continue

    const raw = safeGet(key) ?? ''

    if (key === SESSION_KEY) {
      sessionEmail = raw || null
      continue
    }

    // Tanınmayan fa.* anahtarı: başka özelliklerin kaydı olabilir, dokunma.
    if (key !== ACCOUNTS_KEY && !key.startsWith(DATA_PREFIX)) {
      ok.push(key)
      continue
    }

    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    } catch {
      broken.push({ key, email: key.startsWith(DATA_PREFIX) ? key.slice(DATA_PREFIX.length) : undefined, reason: 'JSON okunamadı.' })
      continue
    }

    if (key === ACCOUNTS_KEY) {
      const error = accountShapeError(parsed)
      if (error) broken.push({ key, reason: error })
      else {
        accounts = (parsed as Account[]).length
        ok.push(key)
      }
      continue
    }

    if (key.startsWith(DATA_PREFIX)) {
      const error = userDataShapeError(parsed)
      if (error) broken.push({ key, email: key.slice(DATA_PREFIX.length), reason: error })
      else ok.push(key)
      continue
    }

  }

  const accountEmails = new Set<string>()
  try {
    const list = JSON.parse(safeGet(ACCOUNTS_KEY) ?? '[]') as unknown
    if (Array.isArray(list)) {
      for (const item of list) {
        if (isRecord(item) && typeof item.email === 'string') accountEmails.add(item.email)
      }
    }
  } catch {
    // Hesap listesi zaten bozuk olarak raporlanır.
  }

  return {
    ok,
    broken,
    accounts,
    sessionEmail,
    sessionMissing: Boolean(sessionEmail && !accountEmails.has(sessionEmail)),
  }
}

export interface RepairResult {
  repaired: number
  quarantined: number
  errors: string[]
}

/**
 * Bozuk kayıtları karantinaya taşır ve uygulamanın yeniden başlatabilmesi için
 * temizler. Karantina kopyası silinmez; elle kurtarma için saklanır.
 */
export function repairData(now = new Date()): RepairResult {
  const report = inspectData()
  const errors: string[] = []
  let repaired = 0
  let quarantined = 0
  const stamp = now.toISOString().replace(/[:.]/g, '-')

  for (const record of report.broken) {
    const raw = safeGet(record.key)
    if (raw === null) continue

    const quarantineKey = `${QUARANTINE_PREFIX}${stamp}.${record.key}`
    try {
      localStorage.setItem(quarantineKey, raw)
      quarantined += 1
    } catch {
      errors.push(`${record.key}: yedek kopya yazılamadı (depolama dolu olabilir). Kayıt silinmedi.`)
      continue
    }

    try {
      if (record.key === ACCOUNTS_KEY) localStorage.setItem(ACCOUNTS_KEY, '[]')
      else localStorage.removeItem(record.key)
      if (record.key === SESSION_KEY) localStorage.removeItem(SESSION_KEY)
      repaired += 1
    } catch {
      errors.push(`${record.key}: kayıt temizlenemedi.`)
    }
  }

  if (report.sessionMissing && report.sessionEmail) {
    try {
      localStorage.removeItem(SESSION_KEY)
      repaired += 1
    } catch {
      errors.push('Oturum kaydı temizlenemedi.')
    }
  }

  return { repaired, quarantined, errors }
}
