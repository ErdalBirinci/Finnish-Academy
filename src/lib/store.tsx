import { useSyncExternalStore } from 'react'
import type { Account, CEFR, ExamResult, Exercise, MistakeItem, UserData, WritingSubmission } from '../types'
import {
  createDefaultUser,
  currentAccount,
  loadUserData,
  loginUser,
  logoutUser,
  registerUser,
  requestPasswordReset,
  saveUserData,
  deleteAccountData,
  updateAccountName,
  seedDemoAccounts,
  randomId,
} from './storage'
import {
  cloudEnabled,
  cloudSignIn,
  cloudSignUp,
  cloudSignOut,
  cloudPasswordReset,
  cloudPull,
  cloudPush,
  cloudDeleteData,
  cloudWatchAuth,
  type CloudUser,
} from './firebase'
import { chooseSnapshot } from './sync'
import { badges } from '../data/badges'
import { newWordState, scheduleNext } from './srs'
import { validateBackupPayload } from './backup'
import { advanceStreak } from './streak'
import { nextReview, todayKey } from './mistakes'

// ---------------------------------------------------------------------------
// Hafif küresel mağaza. React dışında tutulur, useSyncExternalStore ile okunur.
// Tüm kullanıcı verisi hesaba bağlı olarak bu cihazda saklanır.
// ---------------------------------------------------------------------------

interface CloudState {
  enabled: boolean
  status: 'idle' | 'syncing' | 'error'
  error: string | null
  lastSyncAt: string
}

interface Snapshot {
  account: Account | null
  data: UserData
  ready: boolean
  newBadges: string[]
  cloud: CloudState
}

type ContentKind = 'grammar' | 'reading' | 'listening' | 'citizenship'

// Bulut modunda oturumun sahibi Firebase'dir; yerel oturum anahtarı kullanılmaz.
const initAccount = typeof window === 'undefined' || cloudEnabled ? null : currentAccount()

let state: Snapshot = {
  account: initAccount,
  data: initAccount ? loadUserData(initAccount.email) : createDefaultUser('Misafir', ''),
  ready: false,
  newBadges: [],
  cloud: { enabled: cloudEnabled, status: 'idle', error: null, lastSyncAt: '' },
}

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return state
}

let pushTimer: number | undefined
let pushing = false

function setCloud(patch: Partial<CloudState>) {
  state = { ...state, cloud: { ...state.cloud, ...patch } }
  emit()
}

function cloudAccount(user: CloudUser): Account {
  return {
    id: user.uid,
    name: user.name,
    email: user.email,
    salt: '',
    hash: '',
    createdAt: new Date().toISOString(),
  }
}

/** Yerel veriyi buluta yazar. Aynı anda tek istek gider. */
async function pushCurrent(): Promise<boolean> {
  if (!cloudEnabled || !state.account || pushing) return false
  pushing = true
  setCloud({ status: 'syncing', error: null })
  const res = await cloudPush(state.account.id, state.account.email, state.account.name, state.data)
  pushing = false
  if (res.ok) {
    setCloud({ status: 'idle', error: null, lastSyncAt: new Date().toISOString() })
    return true
  }
  setCloud({ status: 'error', error: res.error ?? 'Eşitleme başarısız.' })
  return false
}

/** Her değişiklikten sonra 1,5 saniye bekleyip tek yazma yapar. */
function schedulePush() {
  if (!cloudEnabled || !state.account) return
  if (pushTimer) window.clearTimeout(pushTimer)
  pushTimer = window.setTimeout(() => {
    pushTimer = undefined
    void pushCurrent()
  }, 1500)
}

/** Giriş sonrası: bulut kopyası ile yerel kopyadan daha ileri olanı seçer. */
async function adoptCloudUser(user: CloudUser) {
  const acc = cloudAccount(user)
  setCloud({ status: 'syncing', error: null })
  const local = loadUserData(acc.email)
  const remote = await cloudPull(user.uid)
  const choice = chooseSnapshot(local, remote)
  const data = choice === 'remote' && remote ? remote.payload : local
  state = {
    ...state,
    account: acc,
    data,
    newBadges: [],
    cloud: { ...state.cloud, status: 'idle', error: null, lastSyncAt: new Date().toISOString() },
  }
  emit()
  if (choice === 'local') await pushCurrent()
}

function persist() {
  if (!state.account) return
  saveUserData(state.account.email, state.data)
  schedulePush()
}

function activeToday(data: UserData): UserData {
  const next = advanceStreak(data)
  if (next.lastActiveDate === data.lastActiveDate && next.streakCount === data.streakCount) return data
  return {
    ...data,
    streakCount: next.streakCount,
    lastActiveDate: next.lastActiveDate,
    streakFreezeUsedAt: next.streakFreezeUsedAt,
  }
}

function evaluateBadges(data: UserData): UserData {
  const stats = {
    xp: data.xp,
    streak: data.streakCount,
    wordsLearned: Object.values(data.wordStates).filter((w) => w.correct > 0).length,
    grammarDone: Object.keys(data.completedGrammar).length,
    listeningDone: Object.keys(data.completedListening).length,
    readingDone: Object.keys(data.completedReading).length,
    conversations: data.speakingSessions.length,
    writings: data.writingSubmissions.length,
    exams: data.examResults.length,
    citizenshipDone: Object.keys(data.citizenshipDone).length,
    level: data.profile.level,
  }
  const earned = badges.filter((b) => b.test(stats))
  const fresh = earned.filter((b) => !data.achievements.includes(b.id))
  if (!fresh.length) return data
  state = { ...state, newBadges: fresh.map((b) => `${b.icon} ${b.name}`) }
  return { ...data, achievements: [...data.achievements, ...fresh.map((b) => b.id)] }
}

function mutate(fn: (d: UserData) => UserData) {
  if (!state.account) return
  const next = evaluateBadges(activeToday(fn(state.data)))
  state = { ...state, data: next }
  persist()
  emit()
}

function resetWords(): UserData['wordStates'] {
  return {}
}

const api = {
  async login(email: string, password: string) {
    if (cloudEnabled) {
      const res = await cloudSignIn(email, password)
      if (!res.ok) return { ok: false, error: res.error }
      if (res.user) await adoptCloudUser(res.user)
      return { ok: true }
    }
    let res = await loginUser(email, password)
    if (!res.ok) {
      await seedDemoAccounts()
      res = await loginUser(email, password)
    }
    if (!res.ok) return res
    const acc = currentAccount()
    state = { ...state, account: acc, data: acc ? loadUserData(acc.email) : state.data, newBadges: [] }
    emit()
    return res
  },

  async register(name: string, email: string, password: string) {
    if (cloudEnabled) {
      const res = await cloudSignUp(name, email, password)
      if (!res.ok) return { ok: false, error: res.error }
      if (res.user) await adoptCloudUser({ ...res.user, name: name.trim() || res.user.name })
      return { ok: true }
    }
    const res = await registerUser(name, email, password)
    if (!res.ok) return res
    const acc = currentAccount()
    state = { ...state, account: acc, data: acc ? loadUserData(acc.email) : state.data, newBadges: [] }
    emit()
    return res
  },

  async resetPassword(email: string, newPassword: string) {
    if (cloudEnabled) {
      const res = await cloudPasswordReset(email)
      return res.ok
        ? { ok: true, message: 'Şifre sıfırlama bağlantısı e-postanıza gönderildi.' }
        : { ok: false, error: res.error }
    }
    return requestPasswordReset(email, newPassword)
  },

  logout() {
    persist()
    if (cloudEnabled) void cloudSignOut()
    logoutUser()
    state = {
      account: null,
      data: createDefaultUser('Misafir', ''),
      ready: true,
      newBadges: [],
      cloud: { ...state.cloud, status: 'idle', error: null },
    }
    emit()
  },

  async deleteAccount() {
    if (!state.account) return
    if (cloudEnabled) await cloudDeleteData(state.account.id)
    deleteAccountData(state.account.email)
    if (cloudEnabled) await cloudSignOut()
    state = {
      account: null,
      data: createDefaultUser('Misafir', ''),
      ready: true,
      newBadges: [],
      cloud: { ...state.cloud, status: 'idle', error: null, lastSyncAt: '' },
    }
    emit()
  },

  /** Elle eşitleme: yerel veriyi buluta gönderir. */
  async syncNow() {
    if (pushTimer) {
      window.clearTimeout(pushTimer)
      pushTimer = undefined
    }
    return pushCurrent()
  },

  /** Buluttaki kopyayı bu cihaza getirir; yerel değişikliklerin üzerine yazar. */
  async pullFromCloud(): Promise<{ ok: boolean; error?: string }> {
    if (!cloudEnabled || !state.account) return { ok: false, error: 'Bulut eşitleme kapalı.' }
    const uid = state.account.id
    const email = state.account.email
    setCloud({ status: 'syncing', error: null })
    const remote = await cloudPull(uid)
    if (!remote) {
      setCloud({ status: 'idle', error: 'Bulutta kayıt bulunamadı.' })
      return { ok: false, error: 'Bulutta kayıt bulunamadı.' }
    }
    state = { ...state, data: remote.payload, newBadges: [] }
    saveUserData(email, remote.payload)
    setCloud({ status: 'idle', error: null, lastSyncAt: new Date().toISOString() })
    emit()
    return { ok: true }
  },

  renameProfile(name: string) {
    const clean = name.trim()
    if (!clean || !state.account) return
    updateAccountName(state.account.email, clean)
    state = { ...state, account: { ...state.account, name: clean } }
    mutate((d) => ({ ...d, profile: { ...d.profile, name: clean } }))
  },

  setLevel(level: CEFR, placed = true) {
    mutate((d) => ({
      ...d,
      profile: { ...d.profile, level, placed: placed ? true : d.profile.placed },
    }))
  },

  setDailyGoal(goal: 15 | 30 | 45 | 60) {
    mutate((d) => ({ ...d, profile: { ...d.profile, dailyGoal: goal } }))
  },

  /** YKI sinav tarihini kaydeder; null veya gecersiz deger tarihi temizler. */
  setExamDate(date: string | null) {
    const clean = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : ''
    mutate((d) => ({ ...d, examDate: clean }))
  },

  completeContent(kind: ContentKind, id: string, score: number, total: number) {
    mutate((d) => {
      const key =
        kind === 'grammar'
          ? 'completedGrammar'
          : kind === 'reading'
            ? 'completedReading'
            : kind === 'listening'
              ? 'completedListening'
              : 'citizenshipDone'
      const minutes = Math.max(2, Math.round(total * 0.8))
      return {
        ...d,
        [key]: { ...d[key], [id]: { score, total, date: new Date().toISOString() } },
        xp: d.xp + 15 + score * 3,
        totalMinutes: d.totalMinutes + minutes,
        activity: { ...d.activity, [todayKey()]: (d.activity[todayKey()] ?? 0) + minutes },
      }
    })
  },

  recordMistake(tag: string) {
    mutate((d) => ({ ...d, skillMistakes: { ...d.skillMistakes, [tag]: (d.skillMistakes[tag] ?? 0) + 1 } }))
  },

  /** Yanlis cevaplanan alistirmayi hata defterine ekler; ayni soru tekrar edilirse sayaci artar. */
  recordMistakeItem(source: string, path: string, exercise: Exercise) {
    mutate((d) => {
      const id = `${source}|${exercise.id}`
      const previous = d.mistakeLog.find((m) => m.id === id)
      const entry: MistakeItem = previous
        ? { ...previous, date: new Date().toISOString(), wrongCount: previous.wrongCount + 1 }
        : {
            id,
            source,
            path,
            exercise,
            date: new Date().toISOString(),
            wrongCount: 1,
            reviewedCount: 0,
            due: todayKey(),
            intervalDays: 0,
          }
      return { ...d, mistakeLog: [entry, ...d.mistakeLog.filter((m) => m.id !== id)].slice(0, 100) }
    })
  },

  /** Tekrar oturumundaki her kaydi kendi sonucuna gore yeniden zamanlar. */
  reviewMistakes(reviewed: { id: string; correct: boolean }[]) {
    if (!reviewed.length) return
    const results = new Map(reviewed.map((row) => [row.id, row.correct]))
    mutate((d) => ({
      ...d,
      mistakeLog: d.mistakeLog.map((m) =>
        results.has(m.id)
          ? {
              ...m,
              ...nextReview(
                { intervalDays: m.intervalDays ?? 1, reviewedCount: m.reviewedCount },
                results.get(m.id) ? 1 : 0,
              ),
            }
          : m,
      ),
    }))
  },

  removeMistake(id: string) {
    mutate((d) => ({ ...d, mistakeLog: d.mistakeLog.filter((m) => m.id !== id) }))
  },

  clearMistakes() {
    mutate((d) => ({ ...d, mistakeLog: [] }))
  },

  /** JSON yedegini bu hesaba yukler. Gecersiz dosya veriyi degistirmez. */
  importUserData(payload: unknown): { ok: boolean; error?: string } {
    if (!state.account) return { ok: false, error: 'Once giris yapin.' }
    const check = validateBackupPayload(payload)
    if (!check.ok) return { ok: false, error: check.error }
    const raw = check.data ?? {}
    const base = createDefaultUser(raw.profile?.name ?? state.data.profile.name, state.account.email)
    const merged: UserData = {
      ...base,
      ...raw,
      profile: { ...base.profile, ...raw.profile, email: state.account.email },
      mistakeLog: Array.isArray(raw.mistakeLog) ? raw.mistakeLog : [],
    }
    state = { ...state, data: merged, newBadges: [] }
    persist()
    emit()
    return { ok: true }
  },

  recordWord(wordId: string, correct: boolean) {
    mutate((d) => {
      const prev = d.wordStates[wordId] ?? newWordState()
      return {
        ...d,
        xp: d.xp + (correct ? 2 : 0),
        wordStates: { ...d.wordStates, [wordId]: scheduleNext(prev, correct) },
      }
    })
  },

  toggleFavorite(wordId: string) {
    mutate((d) => {
      const prev = d.wordStates[wordId] ?? {
        box: 0,
        due: todayKey(),
        correct: 0,
        wrong: 0,
        favorite: false,
        difficult: false,
      }
      return { ...d, wordStates: { ...d.wordStates, [wordId]: { ...prev, favorite: !prev.favorite } } }
    })
  },

  toggleDifficult(wordId: string) {
    mutate((d) => {
      const prev = d.wordStates[wordId] ?? {
        box: 0,
        due: todayKey(),
        correct: 0,
        wrong: 0,
        favorite: false,
        difficult: false,
      }
      return { ...d, wordStates: { ...d.wordStates, [wordId]: { ...prev, difficult: !prev.difficult } } }
    })
  },

  addCustomWord(fi: string, tr: string) {
    const cleanFi = fi.trim()
    const cleanTr = tr.trim()
    if (!cleanFi || !cleanTr) return
    mutate((d) => ({ ...d, customWords: [...d.customWords, { id: randomId('cw'), fi: cleanFi, tr: cleanTr }] }))
  },

  removeCustomWord(id: string) {
    mutate((d) => ({ ...d, customWords: d.customWords.filter((w) => w.id !== id) }))
  },

  /** Yedek indirildiginde zamani kaydeder; hatirlatma bu tarihe gore calisir. */
  markBackupDownloaded() {
    mutate((d) => ({ ...d, lastBackupAt: new Date().toISOString() }))
  },

  /** Gunluk oturumu kaydeder: XP, sure ve gunluk aktivite. */
  logDailySession(steps: string[]) {
    if (!steps.length) return
    const minutes = Math.max(5, Math.min(30, steps.length * 4))
    mutate((d) => ({
      ...d,
      xp: d.xp + steps.length * 12,
      totalMinutes: d.totalMinutes + minutes,
      activity: { ...d.activity, [todayKey()]: (d.activity[todayKey()] ?? 0) + minutes },
      dailySessions: [
        { date: todayKey(), completedAt: new Date().toISOString(), minutes, steps },
        ...(d.dailySessions ?? []),
      ].slice(0, 90),
    }))
  },

  addSpeakingSession(scenarioId: string, turns: number, score: number) {
    mutate((d) => ({
      ...d,
      speakingSessions: [...d.speakingSessions, { scenarioId, date: new Date().toISOString(), turns, score }].slice(-80),
      xp: d.xp + 20,
      totalMinutes: d.totalMinutes + Math.max(2, Math.round(turns * 0.8)),
      activity: { ...d.activity, [todayKey()]: (d.activity[todayKey()] ?? 0) + Math.max(2, Math.round(turns * 0.8)) },
    }))
  },

  saveWriting(submission: WritingSubmission) {
    mutate((d) => ({
      ...d,
      writingSubmissions: [submission, ...d.writingSubmissions].slice(0, 50),
      xp: d.xp + 25,
      totalMinutes: d.totalMinutes + 12,
      activity: { ...d.activity, [todayKey()]: (d.activity[todayKey()] ?? 0) + 12 },
    }))
  },

  saveExam(result: ExamResult) {
    mutate((d) => ({
      ...d,
      examResults: [result, ...d.examResults].slice(0, 50),
      xp: d.xp + 40,
      totalMinutes: d.totalMinutes + 20,
      activity: { ...d.activity, [todayKey()]: (d.activity[todayKey()] ?? 0) + 20 },
    }))
  },

  resetProgress() {
    mutate((d) => ({
      ...createDefaultUser(d.profile.name, d.profile.email),
      profile: { ...d.profile },
      wordStates: resetWords(),
      lastActiveDate: todayKey(),
    }))
  },

  clearNewBadges() {
    state = { ...state, newBadges: [] }
    emit()
  },
}

export function useAcademy() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return { ...snapshot, ...api }
}

// İlk yükleme: bulut açıksa Firebase oturumunu bekle, değilse demo hesapları hazırla.
if (typeof window !== 'undefined') {
  if (cloudEnabled) {
    cloudWatchAuth((user) => {
      if (!user) {
        state = {
          ...state,
          account: null,
          data: createDefaultUser('Misafir', ''),
          ready: true,
          cloud: { ...state.cloud, status: 'idle' },
        }
        emit()
        return
      }
      void adoptCloudUser(user).finally(() => {
        state = { ...state, ready: true }
        emit()
      })
    })
  } else {
    void seedDemoAccounts().finally(() => {
      if (!state.ready) {
        state = { ...state, ready: true }
        emit()
      }
    })
  }
}

export function weeklyActivity(data: UserData) {
  const labels = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']
  const out: { date: string; label: string; minutes: number }[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    out.push({ date: key, label: labels[d.getDay()], minutes: data.activity[key] ?? 0 })
  }
  return out
}
