import { useSyncExternalStore } from 'react'
import { grammarLessons as baseLessons } from '../data/grammar'
import type { GrammarLesson } from '../types'
import { applyDraftLesson, readDrafts, type DraftMap } from './content-drafts'

// Ders duzenlemeleri sunucuda saklanir; ogrenciye yalnizca yayindaki icerik gosterilir.
// Sunucu yoksa uygulama paketlenen temel icerikle calismaya devam eder.

interface ContentState {
  overrides: Record<string, GrammarLesson>
  loading: boolean
  saving: boolean
  error: string | null
  savedAt: string | null
}

let state: ContentState = { overrides: {}, loading: false, saving: false, error: null, savedAt: null }
let drafts: DraftMap = readDrafts()
const listeners = new Set<() => void>()

function set(next: Partial<ContentState>) {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function snapshot() {
  return state
}

export function allLessons(): GrammarLesson[] {
  return baseLessons.map((lesson) => {
    // Sunucu düzenlemesi varsa o kazanır; yoksa yerel taslak uygulanır.
    if (state.overrides[lesson.id]) return state.overrides[lesson.id]
    const draft = drafts[lesson.id]
    return draft ? applyDraftLesson(lesson, draft) : lesson
  })
}

/** Yerel taslaklar değiştikten sonra içerik abonelerini tazeler. */
export function refreshDrafts(): void {
  drafts = readDrafts()
  listeners.forEach((listener) => listener())
}

export function localDraftCount(): number {
  return Object.keys(drafts).length
}

export function publishedLessons(): GrammarLesson[] {
  return allLessons()
    .filter((lesson) => lesson.status !== 'draft')
    .map((lesson) => ({ ...lesson, exercises: lesson.exercises.filter((exercise) => exercise.status !== 'draft') }))
}

let loadStarted = false

export async function loadContent(): Promise<void> {
  if (loadStarted) return
  loadStarted = true
  set({ loading: true })
  try {
    const response = await fetch('/api/content')
    if (!response.ok) throw new Error(`Sunucu ${response.status} döndü`)
    const payload = await response.json()
    set({ overrides: payload.lessons ?? {}, loading: false, error: null })
  } catch (error) {
    set({ loading: false, error: `İçerik sunucusuna ulaşılamadı: ${String(error).slice(0, 120)}` })
  }
}

export async function saveLesson(lesson: GrammarLesson): Promise<boolean> {
  set({ saving: true, error: null })
  try {
    const response = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lesson }),
    })
    const payload = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(payload.error ?? `Sunucu ${response.status} döndü`)
    const saved: GrammarLesson = payload.lesson
    set({ overrides: { ...state.overrides, [saved.id]: saved }, saving: false, savedAt: saved.updatedAt ?? new Date().toISOString() })
    return true
  } catch (error) {
    set({ saving: false, error: `Kaydedilemedi: ${String(error).slice(0, 140)}` })
    return false
  }
}

export function useContent() {
  const current = useSyncExternalStore(subscribe, snapshot)
  return { ...current, lessons: publishedLessons(), all: allLessons() }
}
