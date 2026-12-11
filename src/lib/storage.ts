import type { Account, UserData, CEFR } from '../types'

const ACCOUNTS_KEY = 'fa.accounts.v1'
const SESSION_KEY = 'fa.session.v1'
const DATA_PREFIX = 'fa.user.v1.'

// ---- Yardimcilar ----

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function randomId(prefix = ''): string {
  const id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
  return prefix ? `${prefix}-${id}` : id
}

/** PBKDF2-SHA256 ile sifre ozeti. Sifre asla duz metin saklanmaz. */
async function hashPassword(password: string, salt: string): Promise<string> {
  const enc = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 120000, hash: 'SHA-256' },
    keyMaterial,
    256,
  )
  return toHex(bits)
}

function makeSalt(): string {
  const arr = new Uint8Array(16)
  crypto.getRandomValues(arr)
  return toHex(arr.buffer)
}

// ---- Hesaplar ----

export function listAccounts(): Account[] {
  return readJson<Account[]>(ACCOUNTS_KEY, [])
}

export function currentAccount(): Account | null {
  const email = localStorage.getItem(SESSION_KEY)
  if (!email) return null
  return listAccounts().find((a) => a.email === email) ?? null
}

export interface AuthResult {
  ok: boolean
  error?: string
}

export async function registerUser(name: string, email: string, password: string): Promise<AuthResult> {
  const cleanEmail = email.trim().toLowerCase()
  if (!cleanEmail.includes('@') || cleanEmail.length < 5) return { ok: false, error: 'Geçerli bir e-posta adresi girin.' }
  if (password.length < 8) return { ok: false, error: 'Şifre en az 8 karakter olmalı.' }
  const accounts = listAccounts()
  if (accounts.some((a) => a.email === cleanEmail)) return { ok: false, error: 'Bu e-posta ile bir hesap zaten var.' }
  const salt = makeSalt()
  const hash = await hashPassword(password, salt)
  const account: Account = {
    id: randomId('usr'),
    name: name.trim() || 'Öğrenci',
    email: cleanEmail,
    salt,
    hash,
    createdAt: new Date().toISOString(),
  }
  accounts.push(account)
  writeJson(ACCOUNTS_KEY, accounts)
  writeJson(DATA_PREFIX + cleanEmail, createDefaultUser(account.name, cleanEmail))
  localStorage.setItem(SESSION_KEY, cleanEmail)
  return { ok: true }
}

export async function loginUser(email: string, password: string): Promise<AuthResult> {
  const cleanEmail = email.trim().toLowerCase()
  const account = listAccounts().find((a) => a.email === cleanEmail)
  if (!account) return { ok: false, error: 'Bu e-posta ile hesap bulunamadı.' }
  const hash = await hashPassword(password, account.salt)
  if (hash !== account.hash) return { ok: false, error: 'Şifre doğru değil.' }
  localStorage.setItem(SESSION_KEY, cleanEmail)
  // Veri kaydi yoksa hesap adiyla olustur (ornek demo hesaplari icin).
  if (!localStorage.getItem(DATA_PREFIX + cleanEmail)) {
    writeJson(DATA_PREFIX + cleanEmail, createDefaultUser(account.name, cleanEmail))
  }
  return { ok: true }
}

export async function requestPasswordReset(email: string, newPassword: string): Promise<AuthResult> {
  const cleanEmail = email.trim().toLowerCase()
  const accounts = listAccounts()
  const idx = accounts.findIndex((a) => a.email === cleanEmail)
  if (idx === -1) return { ok: false, error: 'Bu e-posta ile hesap bulunamadı.' }
  if (newPassword.length < 8) return { ok: false, error: 'Şifre en az 8 karakter olmalı.' }
  const salt = makeSalt()
  accounts[idx] = { ...accounts[idx], salt, hash: await hashPassword(newPassword, salt) }
  writeJson(ACCOUNTS_KEY, accounts)
  return { ok: true }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export function deleteAccountData(email: string) {
  const accounts = listAccounts().filter((a) => a.email !== email)
  writeJson(ACCOUNTS_KEY, accounts)
  localStorage.removeItem(DATA_PREFIX + email)
  if (localStorage.getItem(SESSION_KEY) === email) localStorage.removeItem(SESSION_KEY)
}

export function updateAccountName(email: string, name: string) {
  const accounts = listAccounts()
  const next = accounts.map((a) => (a.email === email ? { ...a, name } : a))
  writeJson(ACCOUNTS_KEY, next)
}

// ---- Kullanici verisi ----

export function createDefaultUser(name: string, email: string): UserData {
  return {
    profile: {
      name: name || 'Öğrenci',
      email,
      level: 'A0',
      startLevel: 'A0',
      placed: false,
      dailyGoal: 30,
    },
    xp: 0,
    totalMinutes: 0,
    streakCount: 0,
    lastActiveDate: '',
    completedGrammar: {},
    completedReading: {},
    completedListening: {},
    wordStates: {},
    examResults: [],
    writingSubmissions: [],
    speakingSessions: [],
    citizenshipDone: {},
    achievements: [],
    activity: {},
    skillMistakes: {},
    mistakeLog: [],
    customWords: [],
    lastBackupAt: '',
    streakFreezeUsedAt: '',
    examDate: '',
    dailySessions: [],
  }
}

/** Demo hesaplarina ornek ilerleme ekler (yalnizca ilk olusumda). */
export async function seedDemoAccounts(): Promise<void> {
  const demoEmail = 'demo@finnishacademy.fi'
  const adminEmail = 'admin@finnishacademy.fi'
  const accounts = listAccounts()
  if (accounts.some((a) => a.email === demoEmail) && accounts.some((a) => a.email === adminEmail)) return

  const demoPasswords: { name: string; email: string; password: string; admin?: boolean }[] = [
    { name: 'Demo Öğrenci', email: demoEmail, password: 'demo1234' },
    { name: 'Yönetici', email: adminEmail, password: 'admin1234', admin: true },
  ]

  for (const d of demoPasswords) {
    if (accounts.some((a) => a.email === d.email)) continue
    const salt = makeSalt()
    const account: Account = {
      id: randomId('usr'),
      name: d.name,
      email: d.email,
      salt,
      hash: await hashPassword(d.password, salt),
      createdAt: new Date().toISOString(),
      isAdmin: d.admin,
    }
    accounts.push(account)
    writeJson(ACCOUNTS_KEY, accounts)

    if (d.admin) {
      writeJson(DATA_PREFIX + d.email, createDefaultUser(d.name, d.email))
      continue
    }

    // Ornek ogrenme gecmisi: seviye A2, birkac tamamlanmis ders, kelime durumlari
    const seed = createDefaultUser(d.name, d.email)
    seed.profile.level = 'A2'
    seed.profile.startLevel = 'A0'
    seed.profile.placed = true
    seed.xp = 1240
    seed.streakCount = 5
    seed.lastActiveDate = todayKey()
    seed.totalMinutes = 640
    seed.completedGrammar = {
      'gr-a0-alphabet': { score: 6, total: 6, date: new Date().toISOString() },
      'gr-a0-vowels': { score: 5, total: 6, date: new Date().toISOString() },
      'gr-a1-present': { score: 4, total: 6, date: new Date().toISOString() },
    }
    seed.completedReading = { 're-a1-1': { score: 4, total: 5, date: new Date().toISOString() } }
    seed.completedListening = { 'li-a1-1': { score: 5, total: 5, date: new Date().toISOString() } }
    seed.skillMistakes = { 'Partitiivi (fill-blank)': 3, 'Dinleme (multiple-choice)': 2 }
    const now = new Date()
    for (let i = 6; i >= 0; i--) {
      const day = new Date(now)
      day.setDate(day.getDate() - i)
      seed.activity[day.toISOString().slice(0, 10)] = Math.max(0, 25 + ((i * 13) % 30))
    }
    writeJson(DATA_PREFIX + d.email, seed)
  }
}

/** Kayitli veriyi varsayilan degerlerle birlestirir; kayit yoksa null doner. */
export function peekUserData(email: string): UserData | null {
  const stored = readJson<Partial<UserData> | null>(DATA_PREFIX + email, null)
  if (!stored) return null
  const accountName = listAccounts().find((a) => a.email === email)?.name
  const base = createDefaultUser(stored.profile?.name ?? accountName ?? email.split('@')[0], email)
  return {
    ...base,
    ...stored,
    profile: { ...base.profile, ...(stored.profile ?? {}) },
  }
}

export function loadUserData(email: string): UserData {
  const stored = peekUserData(email)
  if (stored) return stored
  const accountName = listAccounts().find((a) => a.email === email)?.name
  return createDefaultUser(accountName ?? email.split('@')[0], email)
}

/** Hesap kaydini ekler veya ayni e-postayla olani gunceller. */
export function saveAccount(account: Account) {
  const accounts = listAccounts()
  const index = accounts.findIndex((a) => a.email === account.email)
  if (index === -1) accounts.push(account)
  else accounts[index] = account
  writeJson(ACCOUNTS_KEY, accounts)
}

export function saveUserData(email: string, data: UserData) {
  writeJson(DATA_PREFIX + email, data)
}

export function exportUserData(data: UserData): string {
  return JSON.stringify(data, null, 2)
}

export function todayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10)
}

export function yesterdayKey(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return todayKey(d)
}

export function levelAfter(data: UserData): CEFR {
  return data.profile.level
}


