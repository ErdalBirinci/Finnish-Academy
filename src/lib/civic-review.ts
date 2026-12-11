// Vatandaşlık soruları için aralıklı tekrar planı.
// Her hesabın durumu ayrı anahtarda tutulur; sunucu gerekmez.
import type { CitizenQuestion } from '../types'

const KEY_PREFIX = 'fa.civic.v1.'
const DAY_MS = 24 * 60 * 60 * 1000
/** Kutulara göre tekrar aralığı (gün). */
export const CIVIC_INTERVALS = [1, 2, 4, 7, 15] as const
export const MAX_BOX = CIVIC_INTERVALS.length - 1
export const CIVIC_LIMIT = 8

export interface CivicCard {
  box: number
  /** Sonraki tekrar tarihi (YYYY-MM-DD) */
  due: string
  correct: number
  wrong: number
}

export type CivicState = Record<string, CivicCard>

export interface CivicSchedule {
  box: number
  due: string
  correct: number
  wrong: number
}

export interface CivicSummary {
  due: number
  fresh: number
  learned: number
}

function todayKey(now = new Date()): string {
  return now.toISOString().slice(0, 10)
}

function storage(): Storage | null {
  if (typeof localStorage === 'undefined') return null
  return localStorage
}

export function civicKey(email: string): string {
  return KEY_PREFIX + (email || 'yerel')
}

export function loadCivicState(email: string): CivicState {
  const store = storage()
  if (!store) return {}
  try {
    const raw = store.getItem(civicKey(email))
    if (!raw) return {}
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const out: CivicState = {}
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      const card = value as Partial<CivicCard>
      if (!card || typeof card.due !== 'string') continue
      out[id] = {
        box: Math.min(MAX_BOX, Math.max(0, Number(card.box) || 0)),
        due: card.due,
        correct: Math.max(0, Number(card.correct) || 0),
        wrong: Math.max(0, Number(card.wrong) || 0),
      }
    }
    return out
  } catch {
    return {}
  }
}

export function saveCivicState(email: string, state: CivicState): boolean {
  const store = storage()
  if (!store) return false
  try {
    store.setItem(civicKey(email), JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

/** Doğru cevap kutuyu büyütür, yanlış cevap başa döndürür. */
export function nextCivic(
  previous: Pick<CivicCard, 'box' | 'correct' | 'wrong'> | undefined,
  correct: boolean,
  now = new Date(),
): CivicSchedule {
  const prevBox = previous?.box ?? -1
  const box = correct ? Math.min(MAX_BOX, prevBox + 1) : 0
  const days = CIVIC_INTERVALS[box]
  return {
    box,
    due: todayKey(new Date(now.getTime() + days * DAY_MS)),
    correct: (previous?.correct ?? 0) + (correct ? 1 : 0),
    wrong: (previous?.wrong ?? 0) + (correct ? 0 : 1),
  }
}

/**
 * Bugünün kuyruğu: önce tarihi gelmiş kayıtlar (en eski önce), sonra hiç
 * görülmemiş sorular. En fazla `limit` soru döner.
 */
export function buildCivicQueue(
  questions: CitizenQuestion[],
  state: CivicState,
  today = todayKey(),
  limit = CIVIC_LIMIT,
): CitizenQuestion[] {
  const seen = new Set<string>()
  const due: { q: CitizenQuestion; due: string }[] = []
  const fresh: CitizenQuestion[] = []
  for (const q of questions) {
    const card = state[q.id]
    if (!card) {
      fresh.push(q)
      continue
    }
    if (card.due <= today) {
      seen.add(q.id)
      due.push({ q, due: card.due })
    }
  }
  due.sort((a, b) => a.due.localeCompare(b.due) || a.q.id.localeCompare(b.q.id))
  return [...due.map((d) => d.q), ...fresh].slice(0, Math.max(0, limit))
}

/** Kart için kısa özet: bugün kaç soru var, kaçı yeni, kaçı öğrenildi. */
export function civicSummary(
  questions: CitizenQuestion[],
  state: CivicState,
  today = todayKey(),
): CivicSummary {
  let due = 0
  let fresh = 0
  let learned = 0
  for (const q of questions) {
    const card = state[q.id]
    if (!card) fresh += 1
    else if (card.due <= today) {
      due += 1
      learned += 1
    }
  }
  return { due, fresh, learned }
}
