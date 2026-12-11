// Tarayıcı içi içerik taslakları. Yönetici bir dersi bu cihazda düzenler;
// değişiklik hemen görünür. Repoya işlemek için yama JSON'u indirilir.
// Sunucu düzenlemesi varsa o kazanır; yerel taslak yalnızca sunucuda
// düzenlenmemiş derslere uygulanır.
import type { GrammarLesson } from '../types'

const KEY = 'fa.drafts.v1'
const PATCH_KIND = 'finnish-academy-content-patch'

export interface ExerciseDraft {
  id: string
  prompt?: string
  answer?: string | string[]
  explanation?: string
}

export interface ContentDraft {
  title?: string
  summary?: string
  exercises?: ExerciseDraft[]
  savedAt: string
}

export type DraftMap = Record<string, ContentDraft>

export interface DraftResult {
  ok: boolean
  error?: string
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

/** Taslağı doğrular; geçersiz alan varsa nedeniyle birlikte döner. */
export function validateDraft(draft: unknown): DraftResult {
  if (!draft || typeof draft !== 'object') return { ok: false, error: 'Taslak nesne değil.' }
  const raw = draft as Partial<ContentDraft>
  if (raw.title === undefined && raw.summary === undefined && raw.exercises === undefined) {
    return { ok: false, error: 'Taslakta düzenlenecek alan yok.' }
  }
  if (raw.title !== undefined && typeof raw.title !== 'string') return { ok: false, error: 'Başlık metin olmalı.' }
  if (raw.summary !== undefined && typeof raw.summary !== 'string') return { ok: false, error: 'Özet metin olmalı.' }
  if (raw.exercises !== undefined) {
    if (!Array.isArray(raw.exercises)) return { ok: false, error: 'Alıştırmalar liste olmalı.' }
    if (raw.exercises.length > 100) return { ok: false, error: 'Bir derste en fazla 100 alıştırma düzenlenebilir.' }
    for (const exercise of raw.exercises) {
      if (!exercise || typeof exercise !== 'object' || typeof exercise.id !== 'string' || !exercise.id) {
        return { ok: false, error: 'Bir alıştırmanın kimliği eksik.' }
      }
      if (exercise.prompt !== undefined && typeof exercise.prompt !== 'string') {
        return { ok: false, error: `${exercise.id}: soru metni olmalı.` }
      }
      if (exercise.explanation !== undefined && typeof exercise.explanation !== 'string') {
        return { ok: false, error: `${exercise.id}: açıklama metin olmalı.` }
      }
      if (exercise.answer !== undefined && typeof exercise.answer !== 'string' && !isStringArray(exercise.answer)) {
        return { ok: false, error: `${exercise.id}: cevap metin veya metin listesi olmalı.` }
      }
    }
  }
  return { ok: true }
}

export function readDrafts(): DraftMap {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as unknown
    if (!raw || typeof raw !== 'object') return {}
    const out: DraftMap = {}
    for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
      if (!id || typeof value !== 'object' || value === null) continue
      if (!validateDraft(value).ok) continue
      const draft = value as ContentDraft
      out[id] = { ...draft, savedAt: typeof draft.savedAt === 'string' ? draft.savedAt : new Date().toISOString() }
    }
    return out
  } catch {
    return {}
  }
}

function writeDrafts(drafts: DraftMap) {
  try {
    localStorage.setItem(KEY, JSON.stringify(drafts))
  } catch {
    // Depolama doluysa taslak yazılmaz; çağıran tarafta hata gösterilir.
  }
}

export function saveDraft(lessonId: string, draft: Omit<ContentDraft, 'savedAt'>): DraftResult {
  if (!lessonId) return { ok: false, error: 'Ders kimliği eksik.' }
  const check = validateDraft(draft)
  if (!check.ok) return check
  const drafts = readDrafts()
  drafts[lessonId] = { ...draft, savedAt: new Date().toISOString() }
  writeDrafts(drafts)
  return { ok: true }
}

export function deleteDraft(lessonId: string): boolean {
  const drafts = readDrafts()
  if (!(lessonId in drafts)) return false
  delete drafts[lessonId]
  writeDrafts(drafts)
  return true
}

export function clearDrafts() {
  writeDrafts({})
}

/** Tek derse taslağı uygular; taslakta olmayan alanlar temel içerikten gelir. */
export function applyDraftLesson(lesson: GrammarLesson, draft: ContentDraft): GrammarLesson {
  const title = draft.title?.trim() ? draft.title : lesson.title
  const summary = draft.summary?.trim() ? draft.summary : lesson.summary
  const exercises = lesson.exercises.map((exercise) => {
    const change = draft.exercises?.find((item) => item.id === exercise.id)
    if (!change) return exercise
    return {
      ...exercise,
      prompt: change.prompt ?? exercise.prompt,
      answer: change.answer ?? exercise.answer,
      explanation: change.explanation ?? exercise.explanation,
    }
  })
  return { ...lesson, title, summary, exercises }
}

/** Sunucuda düzenlenmiş dersleri atlar; onlar her zaman kazanır. */
export function applyDrafts(lessons: GrammarLesson[], drafts: DraftMap, skipIds: string[] = []): GrammarLesson[] {
  const skip = new Set(skipIds)
  return lessons.map((lesson) => {
    const draft = drafts[lesson.id]
    return draft && !skip.has(lesson.id) ? applyDraftLesson(lesson, draft) : lesson
  })
}

export interface ContentPatch {
  kind: string
  version: number
  generatedAt: string
  lessons: {
    id: string
    title?: string
    summary?: string
    exercises: { id: string; prompt?: string; answer?: string | string[]; explanation?: string }[]
  }[]
}

/** Repoya commit edilecek yamayı üretir. Yalnızca taslakta değişen alanlar girer. */
export function exportPatch(drafts: DraftMap, now = new Date()): ContentPatch {
  return {
    kind: PATCH_KIND,
    version: 1,
    generatedAt: now.toISOString(),
    lessons: Object.entries(drafts)
      .filter(([id]) => Boolean(id))
      .map(([id, draft]) => ({
        id,
        ...(typeof draft.title === 'string' ? { title: draft.title } : {}),
        ...(typeof draft.summary === 'string' ? { summary: draft.summary } : {}),
        exercises: (draft.exercises ?? []).map((exercise) => ({
          id: exercise.id,
          ...(exercise.prompt !== undefined ? { prompt: exercise.prompt } : {}),
          ...(exercise.answer !== undefined ? { answer: exercise.answer } : {}),
          ...(exercise.explanation !== undefined ? { explanation: exercise.explanation } : {}),
        })),
      })),
  }
}

export function patchJson(patch: ContentPatch): string {
  return JSON.stringify(patch, null, 2)
}

export function downloadPatch(content: string, fileName = 'finnish-academy-icerik-yamasi.json'): boolean {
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
