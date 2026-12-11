// Çok hesaplı yedek: bu cihazdaki tüm hesapları ve ilerlemelerini tek JSON
// dosyasında toplar. Geri yükleme "birleştir" (varsayılan) veya "değiştir"
// kipinde yapılır. Birleştirmede mevcut hesapların şifresi korunur; yalnızca
// daha çok XP biriktiren veri yazılır.
import type { Account, UserData } from '../types'
import {
  createDefaultUser,
  deleteAccountData,
  listAccounts,
  loadUserData,
  peekUserData,
  randomId,
  saveAccount,
  saveUserData,
} from './storage'
import { validateBackupPayload } from './backup'

export const VAULT_KIND = 'finnish-academy-vault'

export interface VaultEntry {
  account: Account
  data: UserData
}

export interface Vault {
  kind: string
  version: number
  exportedAt: string
  accounts: VaultEntry[]
}

export type VaultMode = 'merge' | 'replace'

export interface VaultSummary {
  /** Dosyadan eklenen yeni hesap sayısı */
  added: number
  /** Verisi güncellenen hesap sayısı */
  updated: number
  /** Daha ileri veri zaten cihazda olduğu için atlanan hesap sayısı */
  skipped: number
}

export interface VaultResult {
  ok: boolean
  error?: string
  summary?: VaultSummary
}

/** Bu cihazdaki tüm hesapları ve verilerini toplar. */
export function buildVault(now = new Date()): Vault {
  return {
    kind: VAULT_KIND,
    version: 1,
    exportedAt: now.toISOString(),
    accounts: listAccounts().map((account) => ({ account, data: loadUserData(account.email) })),
  }
}

export function exportVault(): string {
  return JSON.stringify(buildVault(), null, 2)
}

function normalizeData(account: Account, raw: Partial<UserData>): UserData {
  const base = createDefaultUser(raw.profile?.name ?? account.name, account.email)
  return {
    ...base,
    ...raw,
    profile: { ...base.profile, ...(raw.profile ?? {}), email: account.email },
    mistakeLog: Array.isArray(raw.mistakeLog) ? raw.mistakeLog : [],
  }
}

/** Dosyayı doğrular. Geçersiz dosyada hiçbir veri değişmez. */
export function parseVault(input: unknown): { ok: boolean; error?: string; vault?: Vault } {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Dosya bir Finnish Academy hesap yedeği değil.' }
  }
  const raw = input as Partial<Vault>
  if (raw.kind !== VAULT_KIND) {
    return { ok: false, error: 'Bu dosya çok hesaplı yedek biçiminde değil.' }
  }
  if (raw.version !== 1) {
    return { ok: false, error: 'Yedek sürümü desteklenmiyor.' }
  }
  if (!Array.isArray(raw.accounts) || raw.accounts.length === 0) {
    return { ok: false, error: 'Dosyada hesap bulunamadı.' }
  }
  if (raw.accounts.length > 50) {
    return { ok: false, error: 'Dosyada 50’den fazla hesap var; bu bir yedek dosyası olmayabilir.' }
  }

  const seen = new Set<string>()
  const accounts: VaultEntry[] = []
  for (const item of raw.accounts) {
    const entry = item as Partial<VaultEntry>
    const acc = entry.account
    if (!acc || typeof acc.email !== 'string' || !acc.email.includes('@')) {
      return { ok: false, error: 'Bir hesabın e-posta adresi geçersiz.' }
    }
    const email = acc.email.trim().toLowerCase()
    if (seen.has(email)) {
      return { ok: false, error: `Aynı e-posta dosyada iki kez var: ${email}` }
    }
    if (typeof acc.salt !== 'string' || typeof acc.hash !== 'string' || !acc.hash) {
      return { ok: false, error: `${email}: hesap bilgisi eksik, şifre doğrulanamaz.` }
    }
    const check = validateBackupPayload(entry.data)
    if (!check.ok) {
      return { ok: false, error: `${email}: ${check.error ?? 'öğrenme verisi eksik.'}` }
    }
    seen.add(email)
    accounts.push({
      account: {
        id: typeof acc.id === 'string' && acc.id ? acc.id : randomId('usr'),
        name: typeof acc.name === 'string' && acc.name.trim() ? acc.name.trim() : email.split('@')[0],
        email,
        salt: acc.salt,
        hash: acc.hash,
        createdAt: typeof acc.createdAt === 'string' ? acc.createdAt : new Date().toISOString(),
        isAdmin: Boolean(acc.isAdmin),
      },
      data: normalizeData({ ...acc, email } as Account, check.data ?? {}),
    })
  }

  return {
    ok: true,
    vault: {
      kind: VAULT_KIND,
      version: 1,
      exportedAt: typeof raw.exportedAt === 'string' ? raw.exportedAt : '',
      accounts,
    },
  }
}

/** Yedeği içe aktarır. Birleştirmede mevcut şifreler korunur. */
export function importVault(input: unknown, mode: VaultMode = 'merge'): VaultResult {
  const parsed = parseVault(input)
  if (!parsed.ok || !parsed.vault) return { ok: false, error: parsed.error }

  const vault = parsed.vault
  const byEmail = new Map(vault.accounts.map((entry) => [entry.account.email, entry]))
  const existing = listAccounts()
  let added = 0
  let updated = 0
  let skipped = 0

  if (mode === 'replace') {
    // Dosyada olmayan hesapların kaydını ve verisini kaldır.
    for (const old of existing) {
      if (!byEmail.has(old.email)) deleteAccountData(old.email)
    }
  }

  for (const entry of vault.accounts) {
    const incoming = entry.account
    const prior = existing.find((a) => a.email === incoming.email)

    if (!prior) {
      saveAccount(incoming)
      saveUserData(incoming.email, entry.data)
      added += 1
      continue
    }

    if (mode === 'replace') {
      saveAccount({ ...incoming, id: prior.id })
      saveUserData(incoming.email, entry.data)
      updated += 1
      continue
    }

    // Birleştirme: mevcut hesabın şifresi korunur, daha ileri veri kazanır.
    const current = peekUserData(prior.email)
    if (!current || entry.data.xp > current.xp) {
      saveUserData(prior.email, entry.data)
      updated += 1
    } else {
      skipped += 1
    }
  }

  return { ok: true, summary: { added, updated, skipped } }
}

/** Yedek dosyasını tarayıcıda indirir. */
export function downloadVault(content: string, fileName = 'finnish-academy-hesaplar.json'): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false
  try {
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    return true
  } catch {
    return false
  }
}
