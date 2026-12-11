import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  currentAccount,
  listAccounts,
  loadUserData,
  loginUser,
  registerUser,
  saveAccount,
  saveUserData,
} from './storage'
import { exportVault, importVault, parseVault, VAULT_KIND } from './vault'

// Tarayıcı deposunun küçük bir kopyası: testler Node ortamında çalışır.
const store = new Map<string, string>()

const memoryStorage = {
  get length() {
    return store.size
  },
  clear: () => store.clear(),
  getItem: (key: string) => store.get(key) ?? null,
  key: (index: number) => Array.from(store.keys())[index] ?? null,
  removeItem: (key: string) => {
    store.delete(key)
  },
  setItem: (key: string, value: string) => {
    store.set(key, String(value))
  },
}

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', memoryStorage)
})

async function makeUsers() {
  await registerUser('Ayşe', 'ayse@ornek.com', 'parola1234')
  const a = loadUserData('ayse@ornek.com')
  a.xp = 120
  a.profile.level = 'A2'
  saveUserData('ayse@ornek.com', a)

  await registerUser('Bora', 'bora@ornek.com', 'parola5678')
  const b = loadUserData('bora@ornek.com')
  b.xp = 5
  saveUserData('bora@ornek.com', b)
}

describe('yerel hesap ayrımı', () => {
  it('iki hesabın ilerlemesi birbirine karışmaz', async () => {
    await makeUsers()

    expect(currentAccount()?.email).toBe('bora@ornek.com')
    expect(loadUserData('ayse@ornek.com').xp).toBe(120)
    expect(loadUserData('bora@ornek.com').xp).toBe(5)

    await loginUser('ayse@ornek.com', 'parola1234')
    expect(currentAccount()?.email).toBe('ayse@ornek.com')
    expect(loadUserData('ayse@ornek.com').xp).toBe(120)
    expect(loadUserData('bora@ornek.com').xp).toBe(5)
  })

  it('hesap değişince oturum doğru hesabı gösterir', async () => {
    await makeUsers()
    await loginUser('ayse@ornek.com', 'parola1234')
    const first = currentAccount()
    await loginUser('bora@ornek.com', 'parola5678')
    const second = currentAccount()
    expect(first?.email).not.toBe(second?.email)
    expect(second?.name).toBe('Bora')
  })
})

describe('çok hesaplı yedek', () => {
  it('tüm hesapları tek dosyaya yazar ve geri yükler', async () => {
    await makeUsers()
    const file = exportVault()
    const parsed = JSON.parse(file) as { kind: string; accounts: unknown[] }
    expect(parsed.kind).toBe(VAULT_KIND)
    expect(parsed.accounts).toHaveLength(2)

    store.clear()
    const result = importVault(JSON.parse(file), 'replace')
    expect(result.ok).toBe(true)
    expect(result.summary).toEqual({ added: 2, updated: 0, skipped: 0 })
    expect(listAccounts()).toHaveLength(2)
    expect(loadUserData('ayse@ornek.com').xp).toBe(120)
    expect(loadUserData('bora@ornek.com').xp).toBe(5)

    const login = await loginUser('ayse@ornek.com', 'parola1234')
    expect(login.ok).toBe(true)
  })

  it('birleştirmede mevcut şifreyi korur ve ileri veriyi tutar', async () => {
    await makeUsers()
    const file = exportVault()
    const payload = JSON.parse(file) as { accounts: { account: { email: string; hash: string }; data: { xp: number } }[] }

    // Cihazdaki Bora daha ileride; dosyadaki Ayşe 120 XP, Bora 5 XP.
    const bora = loadUserData('bora@ornek.com')
    bora.xp = 300
    saveUserData('bora@ornek.com', bora)
    const oldHash = listAccounts().find((a) => a.email === 'bora@ornek.com')?.hash

    // Yeni cihaz gibi davran: yalnızca Bora'nın daha ileri kaydı cihazda kalsın.
    const boraAccount = listAccounts().find((a) => a.email === 'bora@ornek.com')
    const boraData = loadUserData('bora@ornek.com')
    store.clear()
    saveAccount(boraAccount!)
    saveUserData('bora@ornek.com', boraData)

    const result = importVault(payload, 'merge')
    expect(result.ok).toBe(true)
    expect(result.summary).toEqual({ added: 1, updated: 0, skipped: 1 })
    expect(loadUserData('ayse@ornek.com').xp).toBe(120)
    expect(loadUserData('bora@ornek.com').xp).toBe(300)
    expect(listAccounts().find((a) => a.email === 'bora@ornek.com')?.hash).toBe(oldHash)
  })

  it('geçersiz dosyayı reddeder ve veriyi değiştirmez', async () => {
    await makeUsers()
    const before = loadUserData('ayse@ornek.com').xp
    const bad = parseVault({ kind: VAULT_KIND, version: 1, accounts: [{ account: { email: 'x' }, data: {} }] })
    expect(bad.ok).toBe(false)
    expect(loadUserData('ayse@ornek.com').xp).toBe(before)
    expect(listAccounts()).toHaveLength(2)
  })
})
