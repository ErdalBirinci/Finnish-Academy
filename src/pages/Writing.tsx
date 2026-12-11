import { useMemo, useRef, useState } from 'react'
import { Bot, CheckCircle2, ChevronDown, FileText, Loader2, Send, Sparkles } from 'lucide-react'
import { writingTasks } from '../data/writing'
import { useAcademy } from '../lib/store'
import type { CEFR, WritingAnalysis, WritingTask } from '../types'
import { analyzeWritingLocal, countWords } from '../lib/writing'
import { evaluateWritingWithAi } from '../lib/tutor'
import { insertChar } from '../lib/typing'
import { FiCharBar } from '../components/FiCharBar'
import { Card, EmptyState, LevelBadge, PageHeader, ProgressBar, SuccessNote, Tabs } from '../components/ui'

const levels: (CEFR | 'all')[] = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

function parseAiAnalysis(raw: string): WritingAnalysis | null {
  try {
    const start = raw.indexOf('{')
    const end = raw.lastIndexOf('}')
    if (start === -1 || end === -1) return null
    const obj = JSON.parse(raw.slice(start, end + 1)) as WritingAnalysis
    if (typeof obj.score !== 'number') return null
    return { ...obj, source: 'ai' }
  } catch {
    return null
  }
}

export default function Writing() {
  const { data, saveWriting } = useAcademy()
  const [level, setLevel] = useState<CEFR | 'all'>('all')
  const [taskId, setTaskId] = useState<string | null>(null)

  const filtered = useMemo(() => writingTasks.filter((t) => level === 'all' || t.level === level), [level])
  const task = writingTasks.find((t) => t.id === taskId)

  if (task) return <WritingWorkspace task={task} onExit={() => setTaskId(null)} onSubmit={saveWriting} />

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Modül F"
        title="Yazma Akademisi"
        subtitle="Kısa mesajdan resmî dilekçeye kadar 22 görev. Yazdığınız metin dilbilgisi, kelime, yapı ve tutarlılık açısından değerlendirilir; her hata Türkçe açıklanır."
      />

      <Tabs tabs={levels.map((l) => ({ id: l, label: l === 'all' ? 'Tümü' : l }))} active={level} onChange={setLevel} />

      {filtered.length === 0 ? (
        <EmptyState title="Görev yok" text="Bu seviyede görev bulunmuyor." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((t) => {
            const subs = data.writingSubmissions.filter((s) => s.taskId === t.id)
            const best = subs.length ? Math.max(...subs.map((s) => s.analysis.score)) : null
            return (
              <button key={t.id} onClick={() => setTaskId(t.id)} className="card p-5 text-left transition-shadow hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <LevelBadge level={t.level} />
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{t.kind}</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-finland-950">{t.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{t.brief}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-500">{t.minWords}–{t.maxWords} kelime</span>
                  {best !== null ? (
                    <span className="text-finland-700">En iyi: {best}/100</span>
                  ) : (
                    <span className="text-slate-400">Başlanmadı</span>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      )}

      {data.writingSubmissions.length > 0 && (
        <Card className="mt-6">
          <h2 className="text-sm font-bold">Yazma geçmişi</h2>
          <ul className="mt-2 divide-y divide-frost">
            {data.writingSubmissions.slice(0, 6).map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs">
                <span className="font-medium text-slate-700">{s.taskTitle}</span>
                <span className="text-slate-500">
                  {s.wordCount} kelime · {s.analysis.score}/100 · {s.analysis.source === 'ai' ? 'AI' : 'yerel analiz'} ·{' '}
                  {new Date(s.date).toLocaleDateString('tr-TR')}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}

function WritingWorkspace({
  task,
  onExit,
  onSubmit,
}: {
  task: WritingTask
  onExit: () => void
  onSubmit: (sub: {
    id: string
    taskId: string
    taskTitle: string
    date: string
    text: string
    wordCount: number
    analysis: WritingAnalysis
  }) => void
}) {
  const [text, setText] = useState('')
  const [analysis, setAnalysis] = useState<WritingAnalysis | null>(null)
  const [showModel, setShowModel] = useState(false)
  const [aiBusy, setAiBusy] = useState(false)
  const [aiNote, setAiNote] = useState<string | null>(null)
  const textRef = useRef<HTMLTextAreaElement | null>(null)
  const words = countWords(text)

  /** Fince harfi imleç konumuna ekler; imleç harften sonra kalır. */
  const insert = (char: string) => {
    const el = textRef.current
    const result = insertChar(text, el?.selectionStart ?? null, el?.selectionEnd ?? null, char)
    setText(result.value)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(result.caret, result.caret)
    })
  }
  const inRange = words >= task.minWords && words <= task.maxWords

  const submit = () => {
    const local = analyzeWritingLocal(text, task)
    setAnalysis(local)
    onSubmit({
      id: `w-${Date.now()}`,
      taskId: task.id,
      taskTitle: task.title,
      date: new Date().toISOString(),
      text,
      wordCount: words,
      analysis: local,
    })
  }

  const askAi = async () => {
    setAiBusy(true)
    setAiNote(null)
    const raw = await evaluateWritingWithAi(text, task.level, task.brief)
    if (!raw) {
      setAiNote('AI değerlendirmesi kullanılamadı: sunucuda AI_API_KEY ayarlı değil veya servise ulaşılamıyor. Yerel analiz sonucu geçerli.')
      setAiBusy(false)
      return
    }
    const parsed = parseAiAnalysis(raw)
    if (!parsed) {
      setAiNote('AI yanıtı beklenen biçimde değildi. Yerel analiz gösteriliyor.')
      setAiBusy(false)
      return
    }
    setAnalysis(parsed)
    setAiNote('Bu değerlendirme AI tarafından üretildi. Puan, resmî bir sınav sonucu değildir.')
    setAiBusy(false)
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        backTo="/yazma"
        kicker={`${task.level} · ${task.kind}`}
        title={task.title}
        subtitle={task.brief}
        action={<LevelBadge level={task.level} size="lg" />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-finland-950">Metniniz</h2>
              <span className={`text-xs font-semibold ${inRange ? 'text-emerald-600' : 'text-slate-500'}`}>
                {words} kelime · hedef {task.minWords}–{task.maxWords}
              </span>
            </div>
            <textarea
              ref={textRef}
              className="input min-h-[240px] fi-text leading-7"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Fince metninizi buraya yazın…"
              aria-label="Fince yazma metni"
            />
            <FiCharBar onInsert={insert} className="mt-2" />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button className="btn-primary text-xs" onClick={submit} disabled={words < 5}>
                <Send size={13} /> Değerlendir ve kaydet
              </button>
              <button className="btn-secondary text-xs" onClick={askAi} disabled={aiBusy || words < 5}>
                {aiBusy ? <Loader2 size={13} className="animate-spin" /> : <Bot size={13} />} AI ile değerlendir
              </button>
              <span className="text-[11px] text-slate-400">Yerel analiz her zaman çalışır; AI isteğe bağlıdır.</span>
            </div>
            {aiNote && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">{aiNote}</p>}
          </Card>

          {analysis && (
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-finland-950">Değerlendirme raporu</h2>
                <span className={`chip ${analysis.source === 'ai' ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : ''}`}>
                  {analysis.source === 'ai' ? 'AI değerlendirmesi' : 'Kural tabanlı yerel analiz (AI değil)'}
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-finland-900 p-4 text-white">
                  <p className="text-xs text-finland-200">Puan</p>
                  <p className="text-4xl font-extrabold">{analysis.score}<span className="text-base font-medium text-finland-300">/100</span></p>
                  <p className="mt-1 text-xs text-finland-200">Tahmini yazma seviyesi: {analysis.estimatedLevel}</p>
                </div>
                <div className="space-y-2">
                  {[
                    ['Dilbilgisi', analysis.grammar],
                    ['Kelime', analysis.vocabulary],
                    ['Yapı', analysis.structure],
                    ['Yazım', analysis.spelling],
                    ['Tutarlılık', analysis.coherence],
                  ].map(([label, value]) => (
                    <div key={String(label)}>
                      <div className="mb-0.5 flex justify-between text-[11px]">
                        <span className="text-slate-600">{label}</span>
                        <span className="font-semibold">{value}</span>
                      </div>
                      <ProgressBar value={Number(value)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Metniniz ve düzeltmeler</h3>
                <p className="mt-2 rounded-xl border border-frost bg-snow p-3 text-sm leading-relaxed text-slate-700">{text}</p>
                {analysis.issues.length === 0 ? (
                  <div className="mt-3">
                    <SuccessNote>Kural tabanlı kontrolde belirgin hata bulunmadı. Yine de doğal ifade için model cevapla karşılaştırın.</SuccessNote>
                  </div>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {analysis.issues.map((issue, i) => (
                      <li key={i} className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs">
                        <p className="font-bold text-amber-900">
                          {issue.type}: “{issue.fragment}”
                        </p>
                        <p className="mt-1 leading-relaxed text-amber-900/90">{issue.explanation}</p>
                        {issue.suggestion && <p className="mt-1 text-[11px] font-medium text-amber-800">Öneri: {issue.suggestion}</p>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="text-xs font-bold text-emerald-800">Güçlü yönler</p>
                  <ul className="mt-1 space-y-1 text-[11px] text-emerald-900">
                    {analysis.strengths.map((s) => (
                      <li key={s} className="flex gap-1"><CheckCircle2 size={12} className="mt-0.5 shrink-0" />{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-finland-200 bg-finland-50 p-3">
                  <p className="text-xs font-bold text-finland-800">Sonraki adımlar</p>
                  <ul className="mt-1 space-y-1 text-[11px] text-finland-900">
                    {analysis.nextSteps.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                Önemli: Puanlar eğitim amaçlı tahminlerdir. Resmî YKI değerlendirmesi farklı ölçütlerle yapılır ve bu platform resmî sonuç
                vermez.
              </p>
            </Card>
          )}
        </div>

        <aside className="space-y-4">
          <Card>
            <p className="section-title">Görev kontrol listesi</p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              {task.checklist.map((c) => (
                <li key={c} className="flex gap-1.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-finland-400" />
                  {c}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <p className="section-title">Faydalı kalıplar</p>
            <ul className="mt-2 space-y-2">
              {task.usefulPhrases.map((p) => (
                <li key={p.fi} className="text-xs">
                  <p className="font-semibold text-finland-900">{p.fi}</p>
                  <p className="text-slate-500">{p.tr}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <button className="flex w-full items-center justify-between text-sm font-bold text-finland-950" onClick={() => setShowModel((s) => !s)}>
              <span className="flex items-center gap-1.5"><FileText size={14} /> Model cevap</span>
              <ChevronDown size={15} className={showModel ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            {showModel && (
              <div className="mt-3 border-t border-frost pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Fince</p>
                <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-finland-900">{task.modelAnswerFi}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Türkçe</p>
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-600">{task.modelAnswerTr}</p>
                <p className="mt-2 text-[11px] text-slate-400">Model cevabı kopyalamayın; kendi cümlelerinizle benzer yapıyı kurun.</p>
              </div>
            )}
          </Card>

          <Card>
            <p className="flex items-center gap-1.5 text-xs font-bold text-finland-800"><Sparkles size={13} /> İpucu</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Önce Türkçe plan yapın: kime, neden, ne istiyorum? Sonra Fince yazın. Finca'de kısa cümleler daha doğal görünür.
            </p>
            <button className="btn-secondary mt-3 w-full text-xs" onClick={onExit}>Görev listesine dön</button>
          </Card>
        </aside>
      </div>
    </div>
  )
}
