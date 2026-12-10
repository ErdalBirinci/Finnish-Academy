// Firebase istemcisi: e-posta/şifre girişi ve cihazlar arası ilerleme eşitlemesi.
// Yapılandırma yoksa uygulama yerel (localStorage) modda çalışmaya devam eder.
// Buradaki değerler gizli değildir; Firebase web yapılandırması herkese açıktır.
// Gizli anahtar (servis hesabı) bu dosyaya konmaz.
import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type Auth,
  type User,
} from 'firebase/auth'
import { doc, getDoc, getFirestore, serverTimestamp, setDoc, deleteDoc, type Firestore } from 'firebase/firestore'
import type { UserData } from '../types'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
}

/** Dört temel alan doluysa bulut modu açılır. */
export const cloudEnabled = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId)

export interface CloudUser {
  uid: string
  email: string
  name: string
}

export interface CloudResult {
  ok: boolean
  error?: string
  user?: CloudUser
}

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null

function init(): { auth: Auth; db: Firestore } | null {
  if (!cloudEnabled) return null
  if (!app) {
    app = initializeApp({
      apiKey: config.apiKey,
      authDomain: config.authDomain,
      projectId: config.projectId,
      appId: config.appId,
      messagingSenderId: config.messagingSenderId,
    })
    auth = getAuth(app)
    void setPersistence(auth, browserLocalPersistence).catch(() => undefined)
    db = getFirestore(app)
  }
  return auth && db ? { auth, db } : null
}

function toCloudUser(user: User): CloudUser {
  return {
    uid: user.uid,
    email: (user.email ?? '').toLowerCase(),
    name: user.displayName?.trim() || (user.email ?? '').split('@')[0],
  }
}

/** Firebase hata kodlarını Türkçe, eyleme dönük mesajlara çevirir. */
function authError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? ''
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Bu e-posta ile bir hesap zaten var. Giriş yapmayı deneyin.'
    case 'auth/invalid-email':
      return 'E-posta adresi geçerli değil.'
    case 'auth/weak-password':
      return 'Şifre en az 8 karakter olmalı.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-posta veya şifre doğru değil.'
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar deneyin.'
    case 'auth/network-request-failed':
      return 'Ağ hatası. İnternet bağlantınızı kontrol edin.'
    case 'auth/operation-not-allowed':
      return 'E-posta/şifre girişi Firebase konsolunda açık değil.'
    case 'permission-denied':
      return 'Bulut verisine erişim reddedildi. Firestore kurallarını kontrol edin.'
    default:
      return 'İşlem tamamlanamadı. Bağlantınızı ve Firebase ayarlarını kontrol edin.'
  }
}

export async function cloudSignUp(name: string, email: string, password: string): Promise<CloudResult> {
  const conn = init()
  if (!conn) return { ok: false, error: 'Bulut yapılandırması yok.' }
  try {
    const cred = await createUserWithEmailAndPassword(conn.auth, email.trim(), password)
    const clean = name.trim()
    if (clean) await updateProfile(cred.user, { displayName: clean }).catch(() => undefined)
    return { ok: true, user: toCloudUser(cred.user) }
  } catch (err) {
    return { ok: false, error: authError(err) }
  }
}

export async function cloudSignIn(email: string, password: string): Promise<CloudResult> {
  const conn = init()
  if (!conn) return { ok: false, error: 'Bulut yapılandırması yok.' }
  try {
    const cred = await signInWithEmailAndPassword(conn.auth, email.trim(), password)
    return { ok: true, user: toCloudUser(cred.user) }
  } catch (err) {
    return { ok: false, error: authError(err) }
  }
}

export async function cloudSignOut(): Promise<void> {
  const conn = init()
  if (!conn) return
  await signOut(conn.auth).catch(() => undefined)
}

export async function cloudPasswordReset(email: string): Promise<CloudResult> {
  const conn = init()
  if (!conn) return { ok: false, error: 'Bulut yapılandırması yok.' }
  try {
    await sendPasswordResetEmail(conn.auth, email.trim())
    return { ok: true }
  } catch (err) {
    return { ok: false, error: authError(err) }
  }
}

export interface CloudSnapshot {
  payload: UserData
  xp: number
  updatedAt: string
}

function docRef(uid: string) {
  const conn = init()
  if (!conn) return null
  return doc(conn.db, 'users', uid)
}

/** Kullanıcının bulut kopyasını okur. Kayıt yoksa null döner. */
export async function cloudPull(uid: string): Promise<CloudSnapshot | null> {
  const ref = docRef(uid)
  if (!ref) return null
  try {
    const snap = await getDoc(ref)
    if (!snap.exists()) return null
    const raw = snap.data() as { payload?: string; xp?: number; updatedAt?: { toDate?: () => Date } | string }
    if (typeof raw.payload !== 'string') return null
    const payload = JSON.parse(raw.payload) as UserData
    const updatedAt =
      typeof raw.updatedAt === 'string'
        ? raw.updatedAt
        : raw.updatedAt?.toDate
          ? raw.updatedAt.toDate().toISOString()
          : ''
    return { payload, xp: typeof raw.xp === 'number' ? raw.xp : (payload.xp ?? 0), updatedAt }
  } catch {
    return null
  }
}

/** İlerlemeyi tek belge olarak yazar. Tüm alanlar JSON dizesinde tutulur. */
export async function cloudPush(uid: string, email: string, name: string, data: UserData): Promise<CloudResult> {
  const ref = docRef(uid)
  if (!ref) return { ok: false, error: 'Bulut yapılandırması yok.' }
  try {
    await setDoc(ref, {
      email,
      name,
      xp: data.xp,
      payload: JSON.stringify(data),
      updatedAt: serverTimestamp(),
      version: 1,
    })
    return { ok: true }
  } catch (err) {
    return { ok: false, error: authError(err) }
  }
}

export async function cloudDeleteData(uid: string): Promise<CloudResult> {
  const ref = docRef(uid)
  if (!ref) return { ok: false, error: 'Bulut yapılandırması yok.' }
  try {
    await deleteDoc(ref)
    return { ok: true }
  } catch (err) {
    return { ok: false, error: authError(err) }
  }
}

/** Sayfa açılışında Firebase oturumunu dinler. */
export function cloudWatchAuth(cb: (user: CloudUser | null) => void): () => void {
  const conn = init()
  if (!conn) return () => undefined
  return onAuthStateChanged(conn.auth, (user) => cb(user ? toCloudUser(user) : null))
}
