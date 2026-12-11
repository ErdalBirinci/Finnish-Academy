import { useMemo, useState } from 'react'
import { Database, FileText, ListChecks, Save, Search, Shield, Users } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { listAccounts } from '../lib/storage'
import { refreshDrafts, saveLesson, useContent } from '../lib/content'
import { deleteDraft, downloadPatch, exportPatch, patchJson, readDrafts, saveDraft } from '../lib/content-drafts'
import { vocabWords, vocabTopics } from '../data/vocabulary'
import { listeningTracks } from '../data/listening'
import { readingTexts } from '../data/reading'
import { speakingScenarios } from '../data/speaking'
import { writingTasks } from '../data/writing'
import { ykiExams } from '../data/yki'
import { citizenTopics } from '../data/citizenship-topics'
import { citizenQuestions } from '../data/citizenship-questions'
import { Card, EmptyState, PageHeader, Tabs } from '../components/ui'
import type { Exercise, GrammarLesson } from '../types'

type View = 'overview' | 'lessons' | 'questions' | 'users'

const statusLabel = (status?: 'draft' | 'published') => (status === 'draft' ? 'Taslak' : 'Yayında')

const statusClass = (status?: 'draft' | 'published') =>
  status === 'draft' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'

export default function Admin() {
  const { account, data } = useAcademy()
  const content = useContent()
  const [view, setView] = useState<View>('overview')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [lessonQuery, setLessonQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [draft, setDraft] = useState<GrammarLesson | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [draftMsg, setDraftMsg] = useState<string | null>(null)

  const civic = useMemo(() => citizenQuestions, [])
  const accounts = useMemo(() => listAccounts(), [])
  const lessons = content.all

  if (!account?.isAdmin) {
    return (
      <EmptyState
        title="Yönetici erişimi gerekli"
        text="Bu panel yalnızca yönetici hesapları içindir. Demo yönetici: admin@finnishacademy.fi / admin1234"
      />
    )
  }

  const civicFiltered = civic.filter((x) => (cat === 'all' || x.category === cat) && (!q.trim() || x.question.toLowerCase().includes(q.toLowerCase())))
  const lessonsFiltered = lessons.filter((l) => {
    const query = lessonQuery.trim().toLowerCase()
    return !query || l.title.toLowerCase().includes(query) || l.id.includes(query) || l.level.toLowerCase().includes(query)
  })

  const openLesson = (lesson: GrammarLesson) => {
    setSelectedId(lesson.id)
    setDraft(structuredClone(lesson))
    setMessage(null)
    setDraftMsg(null)
  }

  const saveLocalDraft = () => {
    if (!draft) return
    setDraftMsg(null)
    const result = saveDraft(draft.id, {
      title: draft.title,
      summary: draft.summary,
      exercises: draft.exercises.map((exercise) => ({
        id: exercise.id,
        prompt: exercise.prompt,
        answer: exercise.answer,
        explanation: exercise.explanation,
      })),
    })
    if (!result.ok) {
      setDraftMsg(result.error ?? 'Taslak kaydedilemedi.')
      return
    }
    refreshDrafts()
    setDraftMsg('Yerel taslak kaydedildi. Bu cihazda hemen görünür; repoya işlemek için yamayı indirin.')
  }

  const removeLocalDraft = () => {
    if (!draft) return
    deleteDraft(draft.id)
    refreshDrafts()
    setDraftMsg('Yerel taslak silindi. Ders paketlenen içeriğe döndü.')
  }

  const downloadLocalPatch = () => {
    const drafts = readDrafts()
    if (!Object.keys(drafts).length) {
      setDraftMsg('Yama için önce en az bir yerel taslak kaydedin.')
      return
    }
    const ok = downloadPatch(patchJson(exportPatch(drafts)))
    setDraftMsg(
      ok
        ? `${Object.keys(drafts).length} derslik yama indirildi. Dosyayı repoya ekleyip yayınlayın.`
        : 'Yama indirilemedi. Tarayıcı indirme iznini kontrol edin.',
    )
  }

  const patchDraft = (patch: Partial<GrammarLesson>) => setDraft((current) => (current ? { ...current, ...patch } : current))

  const patchExercise = (index: number, patch: Partial<Exercise>) =>
    setDraft((current) => {
      if (!current) return current
      const exercises = current.exercises.map((exercise, i) => (i === index ? { ...exercise, ...patch } : exercise))
      return { ...current, exercises }
    })

  const save = async () => {
    if (!draft) return
    setMessage(null)
    const ok = await saveLesson(draft)
    if (ok) {
      setMessage('Kaydedildi. Değişiklik sunucuda saklandı ve öğrenci ekranlarına yansıdı.')
      setDraft(structuredClone(content.all.find((l) => l.id === draft.id) ?? draft))
    } else {
      setMessage(content.error ?? 'Kaydedilemedi.')
    }
  }

  const inventory = [
    { label: 'Dilbilgisi dersi', count: lessons.length, detail: `${lessons.reduce((s, l) => s + l.exercises.length, 0)} alıştırma · ${lessons.filter((l) => l.status === 'draft').length} taslak` },
    { label: 'Kelime', count: vocabWords.length, detail: `${vocabTopics.length} konu` },
    { label: 'Dinleme', count: listeningTracks.length, detail: 'Gerçek ses kaydı + transkript' },
    { label: 'Okuma', count: readingTexts.length, detail: `${readingTexts.reduce((s, t) => s + t.questions.length, 0)} soru` },
    { label: 'Konuşma senaryosu', count: speakingScenarios.length, detail: `${speakingScenarios.reduce((s, x) => s + x.steps.length, 0)} tur` },
    { label: 'Yazma görevi', count: writingTasks.length, detail: 'Model cevap + kontrol listesi' },
    { label: 'YKI denemesi', count: ykiExams.length, detail: `${ykiExams.reduce((s, e) => s + e.sections.reduce((a, b) => a + b.questions.length, 0), 0)} görev` },
    { label: 'Vatandaşlık konusu', count: citizenTopics.length, detail: `${civic.length} soru (${citizenQuestions.length - 514} elle yazılmış)` },
  ]

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Yönetim"
        title="Yönetici Paneli"
        subtitle="Ders ve soru düzenleme, taslak/yayın durumu, içerik envanteri ve kullanıcı özeti."
        action={<span className="chip"><Shield size={13} /> {account.email}</span>}
      />

      <Tabs
        tabs={[
          { id: 'overview', label: 'Genel bakış' },
          { id: 'lessons', label: 'Dersler', count: lessons.length },
          { id: 'questions', label: 'Soru bankası', count: civic.length },
          { id: 'users', label: 'Kullanıcılar', count: accounts.length },
        ]}
        active={view}
        onChange={(next) => setView(next as View)}
      />

      {content.error && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          {content.error} Ders düzenleme için sunucuyu çalıştırın: <code>npm run server</code>
        </div>
      )}

      {view === 'overview' && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {inventory.map((i) => (
              <Card key={i.label} className="!p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{i.label}</p>
                <p className="mt-1 text-2xl font-extrabold text-finland-900">{i.count}</p>
                <p className="text-[11px] text-slate-400">{i.detail}</p>
              </Card>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Card>
              <h2 className="flex items-center gap-1.5 text-sm font-bold"><Database size={15} /> İçerik durumu</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Ders ve alıştırma düzenlemeleri normalde sunucuda <code>data/content-overrides.json</code> dosyasında saklanır. Sunucu
                çalışmıyorsa “Yerel taslak kaydet” ile düzenleme bu cihazda uygulanır ve “Yama indir” ile repoya taşınır. Taslak dersler
                ve taslak sorular öğrenci ekranlarında görünmez; yayınladığınızda görünür.
              </p>
              <ul className="mt-3 space-y-1 text-[11px] text-slate-500">
                <li>• Son kaydetme: {content.savedAt ? new Date(content.savedAt).toLocaleString('tr-TR') : 'bu oturumda yok'}</li>
                <li>• Yayında: {lessons.filter((l) => l.status !== 'draft').length} ders · Taslak: {lessons.filter((l) => l.status === 'draft').length} ders</li>
                <li>• YKI soruları özgün alıştırmadır; resmî soru değildir.</li>
              </ul>
            </Card>
            <Card>
              <h2 className="flex items-center gap-1.5 text-sm font-bold"><FileText size={15} /> İçerik kalite kontrolü</h2>
              <ul className="mt-2 space-y-1.5 text-[11px] text-slate-600">
                {[
                  'Her dilbilgisi dersinde 6 alıştırma ve Türkçe açıklama var.',
                  'Dinleme kayıtlarında transkript, çeviri ve soru seti var.',
                  'Okuma metinlerinde sözlük ve 5 soru var.',
                  'Yazma görevlerinde model cevap ve kontrol listesi var.',
                  'Vatandaşlık konularında resmî kaynak ve doğrulama tarihi var.',
                ].map((t) => (
                  <li key={t} className="flex gap-1.5"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />{t}</li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                Not: Fince içeriğin ana dili konuşuru tarafından yayın öncesi son okuması önerilir.
              </p>
            </Card>
          </div>
        </>
      )}

      {view === 'lessons' && (
        <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
          <Card className="!p-0">
            <div className="border-b border-frost p-3">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="input pl-9" placeholder="Ders ara…" value={lessonQuery} onChange={(e) => setLessonQuery(e.target.value)} />
              </div>
            </div>
            <ul className="max-h-[600px] overflow-y-auto p-2">
              {lessonsFiltered.map((lesson) => (
                <li key={lesson.id}>
                  <button
                    onClick={() => openLesson(lesson)}
                    className={`w-full rounded-lg px-2.5 py-2 text-left text-xs ${selectedId === lesson.id ? 'bg-finland-50 text-finland-900' : 'hover:bg-slate-50'}`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{lesson.level} · {lesson.title}</span>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${statusClass(lesson.status)}`}>{statusLabel(lesson.status)}</span>
                    </span>
                    <span className="text-[11px] text-slate-400">{lesson.exercises.length} alıştırma · {lesson.id}</span>
                  </button>
                </li>
              ))}
              {!lessonsFiltered.length && <li className="p-3 text-xs text-slate-500">Ders bulunamadı.</li>}
            </ul>
          </Card>

          {!draft ? (
            <Card><p className="text-sm text-slate-500">Düzenlemek için soldan bir ders seçin.</p></Card>
          ) : (
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-1.5 text-sm font-bold"><ListChecks size={15} /> {draft.level} · {draft.title}</h2>
                  <p className="mt-1 text-[11px] text-slate-400">{draft.id} · son kayıt {draft.updatedAt ? new Date(draft.updatedAt).toLocaleString('tr-TR') : 'yok'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select className="input w-32" value={draft.status ?? 'published'} onChange={(e) => patchDraft({ status: e.target.value as 'draft' | 'published' })}>
                    <option value="published">Yayında</option>
                    <option value="draft">Taslak</option>
                  </select>
                  <button className="btn-primary text-xs" onClick={save} disabled={content.saving}>
                    <Save size={14} /> {content.saving ? 'Kaydediliyor…' : 'Kaydet'}
                  </button>
                </div>
              </div>

              {message && <p className="mt-3 rounded-lg bg-slate-50 p-2 text-xs text-slate-700">{message}</p>}

              <div className="mt-3 flex flex-wrap gap-2 border-t border-frost pt-3">
                <button className="btn-secondary text-xs" onClick={saveLocalDraft}>Yerel taslak kaydet</button>
                {readDrafts()[draft.id] && (
                  <button className="btn-secondary text-xs" onClick={removeLocalDraft}>Taslağı sil</button>
                )}
                <button className="btn-secondary text-xs" onClick={downloadLocalPatch}>Yama indir</button>
                <span className="self-center text-[11px] text-slate-400">
                  Yerel taslak sunucu çalışmadan da anında uygulanır.
                </span>
              </div>
              {draftMsg && <p className="mt-2 rounded-lg bg-emerald-50 p-2 text-xs text-emerald-800">{draftMsg}</p>}

              <div className="mt-4 grid gap-3">
                <label className="text-xs font-semibold text-slate-600">
                  Başlık
                  <input className="input mt-1" value={draft.title} onChange={(e) => patchDraft({ title: e.target.value })} />
                </label>
                <label className="text-xs font-semibold text-slate-600">
                  Özet
                  <textarea className="input mt-1 min-h-[70px]" value={draft.summary} onChange={(e) => patchDraft({ summary: e.target.value })} />
                </label>
              </div>

              <h3 className="mt-6 text-sm font-bold">Alıştırmalar ({draft.exercises.length})</h3>
              <ul className="mt-2 space-y-3">
                {draft.exercises.map((exercise, index) => (
                  <li key={exercise.id} className="rounded-xl border border-frost p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">#{index + 1} · {exercise.id} · {exercise.type}</span>
                      <select className="input w-28 !py-1 text-xs" value={exercise.status ?? 'published'} onChange={(e) => patchExercise(index, { status: e.target.value as 'draft' | 'published' })}>
                        <option value="published">Yayında</option>
                        <option value="draft">Taslak</option>
                      </select>
                    </div>
                    <label className="mt-2 block text-[11px] font-semibold text-slate-500">
                      Soru
                      <input className="input mt-1" value={exercise.prompt} onChange={(e) => patchExercise(index, { prompt: e.target.value })} />
                    </label>
                    <label className="mt-2 block text-[11px] font-semibold text-slate-500">
                      Cevap
                      <input
                        className="input mt-1"
                        value={Array.isArray(exercise.answer) ? exercise.answer.join(' | ') : exercise.answer}
                        onChange={(e) => patchExercise(index, { answer: Array.isArray(exercise.answer) ? e.target.value.split('|').map((p) => p.trim()) : e.target.value })}
                      />
                    </label>
                    <label className="mt-2 block text-[11px] font-semibold text-slate-500">
                      Açıklama
                      <textarea className="input mt-1 min-h-[54px]" value={exercise.explanation} onChange={(e) => patchExercise(index, { explanation: e.target.value })} />
                    </label>
                    {exercise.options && (
                      <label className="mt-2 block text-[11px] font-semibold text-slate-500">
                        Seçenekler (her satır bir seçenek)
                        <textarea
                          className="input mt-1 min-h-[74px]"
                          value={exercise.options.join('\n')}
                          onChange={(e) => patchExercise(index, { options: e.target.value.split('\n') })}
                        />
                      </label>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}

      {view === 'questions' && (
        <Card>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input pl-9" placeholder="Soru ara…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <select className="input sm:w-56" value={cat} onChange={(e) => setCat(e.target.value)}>
              <option value="all">Tüm kategoriler</option>
              {Array.from(new Set(civic.map((c) => c.category))).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <p className="mt-2 text-[11px] text-slate-500">{civicFiltered.length} soru gösteriliyor (toplam {civic.length}).</p>
          <ul className="mt-3 space-y-2">
            {civicFiltered.slice(0, 40).map((c) => (
              <li key={c.id} className="rounded-xl border border-frost p-3">
                <p className="text-xs font-semibold text-finland-900">{c.question}</p>
                <p className="mt-1 text-[11px] text-emerald-700">Cevap: {c.answer}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{c.explanation}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {view === 'users' && (
        <Card>
          <h2 className="flex items-center gap-1.5 text-sm font-bold"><Users size={15} /> Kayıtlı hesaplar ({accounts.length})</h2>
          <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] uppercase tracking-wide text-slate-400">
              <tr>
                <th className="py-1.5">Ad</th>
                <th>E-posta</th>
                <th>Rol</th>
                <th>Kayıt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-frost">
              {accounts.map((a) => (
                <tr key={a.id}>
                  <td className="py-2 font-medium text-slate-700">{a.name}</td>
                  <td className="text-slate-500">{a.email}</td>
                  <td className="text-slate-500">{a.isAdmin ? 'Yönetici' : 'Öğrenci'}</td>
                  <td className="text-slate-500">{new Date(a.createdAt).toLocaleDateString('tr-TR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
            Hesap verileri bu cihazda yerel olarak tutulur. Yönetici paneli başka kullanıcıların öğrenme kayıtlarını (yazma metinleri,
            sınav cevapları) göstermez. Kendi hesabınızın istatistikleri: {data.xp} XP, {data.profile.level} seviyesi.
          </p>
        </Card>
      )}
    </div>
  )
}
