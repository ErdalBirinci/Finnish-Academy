import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb, Printer } from 'lucide-react'
import { useContent } from '../lib/content'
import { useAcademy } from '../lib/store'
import { Quiz } from '../components/Quiz'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, EmptyState, LevelBadge, PageHeader, ProgressBar, ScoreBadge } from '../components/ui'
import { PrintPages, type PrintBlock } from '../components/PrintPages'
import { levelOrder, roadmapLevels } from '../data/roadmap'

export default function GrammarLesson() {
  const { id } = useParams()
  const { data, completeContent, recordMistake, recordMistakeItem } = useAcademy()
  const { lessons: grammarLessons, all } = useContent()
  const [tab, setTab] = useState<'ders' | 'alis' | 'ornek'>('ders')
  const [printAnswers, setPrintAnswers] = useState(false)

  // Başka derse geçilince sekme ve sayfa konumu başa döner; eski dersin ekranı kalmaz.
  useEffect(() => {
    setTab('ders')
    window.scrollTo(0, 0)
  }, [id])

  const lesson = useMemo(() => grammarLessons.find((l) => l.id === id), [grammarLessons, id])
  const index = useMemo(() => grammarLessons.findIndex((l) => l.id === id), [grammarLessons, id])
  const nextLesson = grammarLessons[index + 1]
  const result = lesson ? data.completedGrammar[lesson.id] : undefined
  const hidden = !lesson && all.some((l) => l.id === id)

  if (!lesson) {
    return (
      <EmptyState
        title={hidden ? 'Ders yayında değil' : 'Ders bulunamadı'}
        text={hidden ? 'Bu ders taslak durumunda. Yönetici yayınlayınca öğrencilere görünür.' : 'Bağlantı geçersiz olabilir. Dilbilgisi listesine dönün.'}
        action={<Link to="/dilbilgisi" className="btn-primary text-xs">Dilbilgisi Akademisi</Link>}
      />
    )
  }

  const levelRoadmap = roadmapLevels.find((r) => r.level === lesson.level)
  const printDate = new Date().toLocaleDateString('tr-TR')
  const answerText = (answer: string | string[]) => (Array.isArray(answer) ? answer.join(' → ') : answer)

  // Kâğıt: başlık, bölümler ve her alıştırma ayrı parçadır; numaralar devam eder.
  const printBlocks: PrintBlock[] = [
    {
      key: 'head',
      node: (
        <div className="print-head">
          <p className="print-brand">Finnish Academy</p>
          <h1>{lesson.title}</h1>
          <p className="print-meta">
            {lesson.level} · {lesson.finnishTerm} · {printDate}
          </p>
          <p className="print-meta">Kaynak: Finnish Academy — Dilbilgisi Akademisi</p>
          <p className="print-note">Öğrenci kâğıdında cevap anahtarı yoktur. Cevaplar öğretmen/öğrenci için ayrı verilir.</p>
        </div>
      ),
    },
    {
      key: 'summary',
      node: (
        <>
          <h2>Ders özeti</h2>
          <p>{lesson.summary}</p>
        </>
      ),
    },
    ...lesson.sections.map((section) => ({
      key: `section-${section.heading}`,
      node: (
        <>
          <h3>{section.heading}</h3>
          {section.body.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </>
      ),
    })),
    ...lesson.exercises.map((exercise, index) => ({
      key: `ex-${exercise.id}`,
      tag: 'Alıştırmalar',
      node: (
        <>
          {index === 0 && <h2>Alıştırmalar ({lesson.exercises.length})</h2>}
          <ol start={index + 1}>
            <li className="print-exercise">
              <p className="print-prompt">{exercise.prompt}</p>
              {exercise.finnish && <p className="print-fi">{exercise.finnish}</p>}
              {exercise.options && exercise.options.length > 0 && (
                <ol className="print-options">
                  {exercise.options.map((option) => (
                    <li key={option}>{option}</li>
                  ))}
                </ol>
              )}
            </li>
          </ol>
        </>
      ),
    })),
  ]

  if (printAnswers) {
    printBlocks.push({
      key: 'key-head',
      newPage: true,
      tag: 'Cevap anahtarı',
      node: <h2>Cevap anahtarı</h2>,
    })
    lesson.exercises.forEach((exercise, index) => {
      printBlocks.push({
        key: `key-${exercise.id}`,
        tag: 'Cevap anahtarı',
        node: (
          <ol start={index + 1}>
            <li className="print-exercise">
              <strong>{answerText(exercise.answer)}</strong>
              {exercise.explanation && <span className="print-explanation"> — {exercise.explanation}</span>}
            </li>
          </ol>
        ),
      })
    })
  }

  return (
    <>
      {/* Yalnızca kâğıt çıktısında görünen çalışma kâğıdı. Cevaplar varsayılan olarak yoktur. */}
      <PrintPages title={lesson.title} blocks={printBlocks} />

      <div className="animate-soft-in no-print">
        <PageHeader
        backTo="/dilbilgisi"
        kicker={`${lesson.level} · ${lesson.finnishTerm}`}
        title={lesson.title}
        subtitle={lesson.summary}
        action={
          <div className="flex items-center gap-2">
            <LevelBadge level={lesson.level} size="lg" />
            {result && <ScoreBadge score={result.score} total={result.total} />}
          </div>
        }
        />

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-frost bg-white px-3 py-2">
          <p className="text-xs text-slate-500">Çalışma kâğıdı: ders özeti ve alıştırmalar yazdırılır.</p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600" htmlFor="print-answers">
              <input
                id="print-answers"
                type="checkbox"
                className="h-4 w-4 rounded border-frost"
                checked={printAnswers}
                onChange={(event) => setPrintAnswers(event.target.checked)}
              />
              Cevapları da yazdır
            </label>
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() => window.print()}
              aria-label={`${lesson.title} dersini yazdır`}
            >
              <Printer size={14} /> Yazdır
            </button>
          </div>
        </div>

        <div className="mb-4 flex flex-nowrap gap-1.5 overflow-x-auto rounded-xl border border-frost bg-white p-1.5 sm:flex-wrap">
        {[
          { id: 'ders', label: 'Ders anlatımı', icon: BookOpen },
          { id: 'ornek', label: 'Örnekler', icon: Lightbulb },
          { id: 'alis', label: 'Alıştırmalar', icon: CheckCircle2 },
        ].map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold ${
                tab === t.id ? 'bg-finland-700 text-white' : 'text-slate-600 hover:bg-finland-50'
              }`}
            >
              <Icon size={14} /> {t.label}
            </button>
          )
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {tab === 'ders' && (
            <div className="space-y-4">
              {lesson.sections.map((s) => (
                <Card key={s.heading}>
                  <h2 className="text-base font-bold text-finland-950">{s.heading}</h2>
                  <div className="prose-fi mt-2 text-sm leading-relaxed text-slate-700">
                    {s.body.split('\n\n').map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </Card>
              ))}

              <Card>
                <h2 className="flex items-center gap-2 text-sm font-bold text-rose-700">
                  <AlertTriangle size={15} /> Türkçe konuşanların sık hataları
                </h2>
                <ul className="mt-2 space-y-2">
                  {lesson.turkishPitfalls.map((p) => (
                    <li key={p} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {tab === 'ornek' && (
            <Card>
              <h2 className="text-sm font-bold text-finland-950">Fince örnekler ve Türkçe karşılıkları</h2>
              <ul className="mt-3 divide-y divide-frost">
                {lesson.examples.map((ex) => (
                  <li key={ex.fi} className="py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="fi-text text-base font-semibold text-finland-900">{ex.fi}</p>
                      <SpeakButton text={ex.fi} />
                    </div>
                    <p className="text-sm text-slate-600">{ex.tr}</p>
                    {ex.note && <p className="mt-1 text-xs text-finland-600">{ex.note}</p>}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {tab === 'alis' && (
            <div>
              <Quiz
                exercises={lesson.exercises}
                title="Ders alıştırmaları"
                finishLabel="Dersi tamamla"
                onMistake={(tag) => recordMistake(`${lesson.finnishTerm} (${tag})`)}
                onWrong={(exercise) =>
                  recordMistakeItem(`Dilbilgisi · ${lesson.title}`, `/dilbilgisi/${lesson.id}`, exercise)
                }
                onComplete={(score, total) => completeContent('grammar', lesson.id, score, total)}
              />
              {result && (
                <p className="mt-3 text-xs text-slate-500">
                  En iyi sonuç: {result.score}/{result.total} · {new Date(result.date).toLocaleDateString('tr-TR')}
                </p>
              )}
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <Card>
            <p className="section-title">Bu derste</p>
            <ul className="mt-2 space-y-2 text-xs text-slate-600">
              <li>{lesson.sections.length} anlatım bölümü</li>
              <li>{lesson.examples.length} Fince örnek</li>
              <li>{lesson.turkishPitfalls.length} sık hata notu</li>
              <li>{lesson.exercises.length} alıştırma</li>
            </ul>
            {levelRoadmap && (
              <div className="mt-4">
                <p className="section-title mb-2">Seviye hedefi</p>
                <ProgressBar
                  value={Object.keys(data.completedGrammar).length}
                  max={grammarLessons.length}
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  {levelRoadmap.level} hedefi: {levelRoadmap.grammarTarget} ders · şu an {levelOrder.indexOf(lesson.level) + 1}/7. seviye
                </p>
              </div>
            )}
          </Card>

          {nextLesson && (
            <Card>
              <p className="section-title">Sonraki ders</p>
              <p className="mt-1 text-sm font-bold text-finland-950">{nextLesson.title}</p>
              <p className="mt-1 text-xs text-slate-500">{nextLesson.finnishTerm} · {nextLesson.level}</p>
              <Link to={`/dilbilgisi/${nextLesson.id}`} className="btn-secondary mt-3 w-full text-xs">
                Sonraki derse geç <ArrowRight size={14} />
              </Link>
            </Card>
          )}

          <Card>
            <p className="section-title">Öğrenme ipucu</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Fince ekleri Türkçe eklerle birebir eşleşmez. Bir ekin işlevini öğrenirken Türkçe çevirisini değil, cümledeki rolünü
              sorun: “kim?”, “neyi?”, “nerede?”, “nereye?”.
            </p>
            <Link to="/kelime" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-finland-700 hover:underline">
              <ArrowLeft size={13} /> Kelime pratiğine dön
            </Link>
          </Card>
        </aside>
      </div>
      </div>
    </>
  )
}
