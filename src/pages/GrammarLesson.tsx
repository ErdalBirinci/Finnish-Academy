import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react'
import { useContent } from '../lib/content'
import { useAcademy } from '../lib/store'
import { Quiz } from '../components/Quiz'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, EmptyState, LevelBadge, PageHeader, ProgressBar, ScoreBadge } from '../components/ui'
import { levelOrder, roadmapLevels } from '../data/roadmap'

export default function GrammarLesson() {
  const { id } = useParams()
  const { data, completeContent, recordMistake, recordMistakeItem } = useAcademy()
  const { lessons: grammarLessons, all } = useContent()
  const [tab, setTab] = useState<'ders' | 'alis' | 'ornek'>('ders')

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

  return (
    <div className="animate-soft-in">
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
  )
}
