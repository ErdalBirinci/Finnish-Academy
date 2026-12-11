import { useMemo, useState } from 'react'
import { AlertTriangle, BookOpen, CheckCircle2, ChevronRight, Clock, ExternalLink, Landmark, ListChecks, RotateCcw, XCircle } from 'lucide-react'
import { citizenTopics } from '../data/citizenship-topics'
import { citizenCategories, citizenQuestions as allCitizenQuestions } from '../data/citizenship-questions'
import { useAcademy } from '../lib/store'
import type { CitizenQuestion, CitizenTopic } from '../types'
import { Quiz } from '../components/Quiz'
import { shuffle } from '../lib/srs'
import { estimatedExamLevel } from '../lib/stats'
import { Card, EmptyState, PageHeader, ProgressBar, Tabs, LevelBadge } from '../components/ui'
import {
  buildCivicQueue,
  civicSummary,
  loadCivicState,
  nextCivic,
  saveCivicState,
  type CivicState,
} from '../lib/civic-review'

const questions = allCitizenQuestions

export default function Citizenship() {
  const { data, recordMistake, saveExam } = useAcademy()
  const [view, setView] = useState<'topics' | 'exam' | 'progress'>('topics')
  const [category, setCategory] = useState<string>('all')
  const [topicId, setTopicId] = useState<string | null>(null)
  const [examConfig, setExamConfig] = useState<{ count: number; minutes: number } | null>(null)
  const [examQuestions, setExamQuestions] = useState<CitizenQuestion[] | null>(null)
  const [examStart, setExamStart] = useState<number>(0)
  const [examResult, setExamResult] = useState<{ score: number; total: number; minutes: number } | null>(null)

  const topic = citizenTopics.find((t) => t.id === topicId)
  const filteredTopics = citizenTopics.filter((t) => category === 'all' || t.category === category)
  const doneCount = Object.keys(data.citizenshipDone).length

  const startExam = (count: number, minutes: number) => {
    const pool = shuffle(questions)
    let picked: CitizenQuestion[] = []
    // Her kategoriden dengeli secim
    const perCat = Math.max(1, Math.floor(count / citizenCategories.length))
    citizenCategories.forEach((c) => {
      picked.push(...pool.filter((q) => q.category === c.id).slice(0, perCat))
    })
    if (picked.length < count) {
      picked = [...picked, ...pool.filter((q) => !picked.includes(q)).slice(0, count - picked.length)]
    }
    setExamQuestions(shuffle(picked))
    setExamConfig({ count, minutes })
    setExamStart(Date.now())
    setExamResult(null)
  }

  if (topic) return <TopicDetail topic={topic} onBack={() => setTopicId(null)} />

  if (examQuestions) {
    const elapsed = Math.round((Date.now() - examStart) / 60000)
    return (
      <div className="animate-soft-in">
        <PageHeader
          backTo="/vatandaslik"
          kicker="Vatandaşlık bilgisi denemesi"
          title="Bilgi denemesi"
          subtitle={`${examQuestions.length} soru · önerilen süre ${examConfig?.minutes} dakika · kalan süre: ${Math.max(0, (examConfig?.minutes ?? 0) - elapsed)} dk`}
        />
        {examResult ? (
          <Card>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs text-slate-500">Sonuç</p>
                <p className="text-4xl font-extrabold text-finland-900">
                  {examResult.score}/{examResult.total}
                </p>
                <p className="text-xs text-slate-500">
                  %{Math.round((examResult.score / Math.max(1, examResult.total)) * 100)} · {examResult.minutes} dakika
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Tahmini bilgi düzeyi</p>
                <div className="mt-1 flex items-center gap-2">
                  <LevelBadge level={estimatedExamLevel((examResult.score / Math.max(1, examResult.total)) * 100)} size="lg" />
                  <span className="text-[11px] text-slate-400">Resmî bir sonuç değildir</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              Yanlış cevaplarınız ilgili konuları tekrar etmeniz için işaretlendi. Konu listesinden zayıf olduğunuz başlığı açıp “Konu
              testi”ni yeniden çözün.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                className="btn-primary text-xs"
                onClick={() => {
                  setExamQuestions(null)
                  setExamResult(null)
                }}
              >
                Yeni deneme
              </button>
              <button className="btn-secondary text-xs" onClick={() => { setExamQuestions(null); setView('topics') }}>
                Konulara dön
              </button>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              Finlandiya'da vatandaşlık için genel bir bilgi sınavı yoktur. Bu deneme, toplumu anlamanıza yardımcı olmak için hazırlanmış
              eğitim alıştırmasıdır; resmî bir gereklilik veya sınav değildir.
            </p>
          </Card>
        ) : (
          <Quiz
            exercises={examQuestions.map((q) => ({
              id: q.id,
              type: 'multiple-choice',
              prompt: q.question,
              options: q.options,
              answer: q.answer,
              explanation: q.explanation,
            }))}
            title="Vatandaşlık bilgisi"
            finishLabel="Sonucu gör"
            onMistake={() => recordMistake('Vatandaşlık bilgisi')}
            onComplete={(score, total) => {
              const minutes = Math.max(1, Math.round((Date.now() - examStart) / 60000))
              setExamResult({ score, total, minutes })
              saveExam({
                id: `civic-${Date.now()}`,
                examId: 'citizenship-mock',
                examName: 'Vatandaşlık bilgisi denemesi',
                date: new Date().toISOString(),
                totalScore: score,
                maxScore: total,
                bySkill: { listening: { score: 0, total: 0 }, reading: { score: 0, total: 0 }, writing: { score: 0, total: 0 }, speaking: { score: 0, total: 0 } },
                estimatedLevel: estimatedExamLevel((score / Math.max(1, total)) * 100),
              })
            }}
          />
        )}
      </div>
    )
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Finlandiya Vatandaşlık Hazırlığı"
        title="Fin Toplumu ve Vatandaşlık Bilgisi"
        subtitle="Fin tarihi, siyaseti, hukuku, coğrafyası ve kamu kurumları. Her konu Türkçe anlatım, Fince terimler, resmî kaynak bağlantısı ve konu testi içerir."
        action={<span className="chip"><Landmark size={13} /> {citizenTopics.length} konu · {questions.length} soru</span>}
      />

      <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <p className="flex items-center gap-1.5 font-bold"><AlertTriangle size={14} /> Önce bunu okuyun</p>
        <p className="mt-1">
          Finlandiya'da vatandaşlık için <strong>genel bir vatandaşlık bilgi sınavı yoktur</strong>. Vatandaşlık başvurusunda dil
          yeterliliği ayrı bir koşuldur ve kabul edilen belgeler/kurallar değişebilir. Bu bölümdeki sorular resmî sınav sorusu değildir;
          toplumu tanımanız için hazırlanmış eğitim içeriğidir. Güncel koşullar için <a className="underline" href="https://migri.fi" target="_blank" rel="noreferrer">migri.fi</a> adresini doğrulayın (bilgi doğrulama: 2026-12).
        </p>
      </div>

      <Tabs
        tabs={[
          { id: 'topics', label: 'Konular', count: citizenTopics.length },
          { id: 'exam', label: 'Bilgi denemesi' },
          { id: 'progress', label: `İlerlemem (${doneCount}/${citizenTopics.length})` },
        ]}
        active={view}
        onChange={setView}
      />

      {view === 'topics' && (
        <>
          <CivicReviewCard email={data.profile.email} />
          <div className="mb-4 flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategory('all')}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${category === 'all' ? 'border-finland-700 bg-finland-700 text-white' : 'border-frost bg-white text-slate-600'}`}
            >
              Tümü
            </button>
            {citizenCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${category === c.id ? 'border-finland-700 bg-finland-700 text-white' : 'border-frost bg-white text-slate-600'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredTopics.map((t) => {
              const res = data.citizenshipDone[t.id]
              const qCount = questions.filter((q) => q.topicId === t.id).length
              return (
                <button key={t.id} onClick={() => setTopicId(t.id)} className="card p-5 text-left transition-shadow hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="chip">{citizenCategories.find((c) => c.id === t.category)?.label}</span>
                    {res ? (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                        <CheckCircle2 size={13} /> {res.score}/{res.total}
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">{qCount} soru</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-finland-950">{t.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{t.keyFacts[0]}</p>
                  <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-finland-700">
                    Konuyu oku <ChevronRight size={13} />
                  </p>
                </button>
              )
            })}
          </div>
        </>
      )}

      {view === 'exam' && (
        <Card>
          <h2 className="text-sm font-bold text-finland-950">Bilgi denemesi yapılandır</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Tüm kategorilerden dengeli soru seçilir. Bu bir eğitim denemesidir; resmî vatandaşlık sınavı değildir.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="qcount">Soru sayısı</label>
              <select id="qcount" className="input" value={examConfig?.count ?? 20} onChange={(e) => setExamConfig({ count: Number(e.target.value), minutes: examConfig?.minutes ?? 20 })}>
                <option value={10}>10 soru</option>
                <option value={20}>20 soru</option>
                <option value={40}>40 soru</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="qmins">Süre</label>
              <select id="qmins" className="input" value={examConfig?.minutes ?? 20} onChange={(e) => setExamConfig({ count: examConfig?.count ?? 20, minutes: Number(e.target.value) })}>
                <option value={10}>10 dakika</option>
                <option value={20}>20 dakika</option>
                <option value={40}>40 dakika</option>
              </select>
            </div>
          </div>
          <button className="btn-primary mt-4 text-xs" onClick={() => startExam(examConfig?.count ?? 20, examConfig?.minutes ?? 20)}>
            <Clock size={14} /> Denemeyi başlat
          </button>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {citizenCategories.map((c) => {
              const n = questions.filter((q) => q.category === c.id).length
              return (
                <div key={c.id} className="rounded-xl border border-frost p-3">
                  <p className="text-xs font-semibold text-finland-900">{c.label}</p>
                  <p className="text-[11px] text-slate-500">{n} soru</p>
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {view === 'progress' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h2 className="text-sm font-bold">Kategori ilerlemesi</h2>
            <div className="mt-3 space-y-3">
              {citizenCategories.map((c) => {
                const topics = citizenTopics.filter((t) => t.category === c.id)
                const done = topics.filter((t) => data.citizenshipDone[t.id]).length
                return (
                  <div key={c.id}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium text-slate-600">{c.label}</span>
                      <span className="font-semibold">{done}/{topics.length}</span>
                    </div>
                    <ProgressBar value={done} max={topics.length} />
                  </div>
                )
              })}
            </div>
          </Card>
          <Card>
            <h2 className="text-sm font-bold">Tamamlanan konular</h2>
            {doneCount === 0 ? (
              <p className="mt-2 text-xs text-slate-500">Henüz konu testi tamamlamadınız. Bir konu seçip testini çözün.</p>
            ) : (
              <ul className="mt-2 divide-y divide-frost">
                {Object.entries(data.citizenshipDone).map(([id, r]) => (
                  <li key={id} className="flex items-center justify-between py-2 text-xs">
                    <span className="text-slate-700">{citizenTopics.find((t) => t.id === id)?.title ?? id}</span>
                    <span className="font-semibold text-slate-500">{r.score}/{r.total}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}

function CivicReviewCard({ email }: { email: string }) {
  const today = new Date().toISOString().slice(0, 10)
  const [state, setState] = useState<CivicState>(() => loadCivicState(email))
  const [session, setSession] = useState<CitizenQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const summary = useMemo(() => civicSummary(questions, state, today), [state, today])
  const queue = useMemo(() => buildCivicQueue(questions, state, today), [state, today])

  const start = () => {
    const next = buildCivicQueue(questions, state, today)
    if (!next.length) return
    setSession(next)
    setIndex(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
  }

  const answer = (option: string) => {
    if (picked || !session) return
    const question = session[index]
    const correct = option === question.answer
    setPicked(option)
    if (correct) setScore((s) => s + 1)
    setState((prev) => {
      const nextState: CivicState = { ...prev, [question.id]: nextCivic(prev[question.id], correct) }
      saveCivicState(email, nextState)
      return nextState
    })
  }

  const next = () => {
    if (!session) return
    if (index + 1 >= session.length) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setPicked(null)
  }

  const current = session && !finished ? session[index] : null

  return (
    <Card className="mb-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-1.5 text-sm font-bold text-finland-950"><RotateCcw size={15} /> Bugünün vatandaşlık tekrarı</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Doğru cevaplar daha seyrek, yanlış cevaplar yarın yeniden sorulur. Bugün {summary.due} tekrar ve {summary.fresh} yeni soru var.
          </p>
        </div>
        {!session && queue.length > 0 && (
          <button className="btn-primary text-xs" onClick={start}>
            Tekrara başla ({queue.length} soru)
          </button>
        )}
      </div>

      {!session && queue.length === 0 && (
        <p className="mt-3 rounded-xl border border-frost bg-snow px-3 py-2 text-xs text-slate-600">
          Bugün tekrar yok. Yarın yeniden bakın; doğru cevaplar aralığı otomatik büyütür.
        </p>
      )}

      {current && (
        <div className="mt-4 rounded-xl border border-frost p-4">
          <p className="text-[11px] font-semibold text-slate-500">Soru {index + 1}/{session?.length ?? 0} · doğru: {score}</p>
          <p className="mt-1 text-sm font-semibold text-finland-950">{current.question}</p>
          <div className="mt-3 grid gap-2">
            {current.options.map((option) => {
              const isAnswer = option === current.answer
              const isPicked = option === picked
              const tone = !picked
                ? 'border-frost bg-white hover:bg-slate-50'
                : isAnswer
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : isPicked
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-frost bg-white text-slate-500'
              return (
                <button
                  key={option}
                  type="button"
                  disabled={!!picked}
                  onClick={() => answer(option)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-medium ${tone}`}
                >
                  {option}
                </button>
              )
            })}
          </div>
          {picked && (
            <div className="mt-3 text-xs leading-relaxed">
              <p className={`flex items-center gap-1 font-semibold ${picked === current.answer ? 'text-emerald-700' : 'text-rose-700'}`}>
                {picked === current.answer ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                {picked === current.answer ? 'Doğru.' : `Yanlış. Doğru cevap: ${current.answer}`}
              </p>
              <p className="mt-1 text-slate-600">{current.explanation}</p>
              <button className="btn-secondary mt-2 text-xs" onClick={next}>
                {index + 1 >= (session?.length ?? 0) ? 'Sonucu gör' : 'Sonraki soru'}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && session && (
        <div className="mt-4 rounded-xl border border-frost bg-snow p-4">
          <p className="text-sm font-bold text-finland-950">
            Tekrar tamamlandı: {score}/{session.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Doğru cevaplar {score} soruda aralığı büyüttü; yanlışlar yarın yeniden gelecek.
          </p>
          <div className="mt-2 flex gap-2">
            <button className="btn-primary text-xs" onClick={start} disabled={queue.length === 0}>
              Yeniden
            </button>
            <button className="btn-ghost text-xs" onClick={() => setSession(null)}>Kapat</button>
          </div>
        </div>
      )}
    </Card>
  )
}

function TopicDetail({ topic, onBack }: { topic: CitizenTopic; onBack: () => void }) {
  const { data, completeContent, recordMistake } = useAcademy()
  const [tab, setTab] = useState<'oku' | 'test'>('oku')
  const topicQuestions = useMemo(() => shuffle(questions.filter((q) => q.topicId === topic.id)).slice(0, 8), [topic.id])
  const result = data.citizenshipDone[topic.id]

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker={citizenCategories.find((c) => c.id === topic.category)?.label}
        title={topic.title}
        backTo="/vatandaslik"
        subtitle={topic.keyFacts[0]}
      />
      <div className="mb-4 flex gap-1.5 rounded-xl border border-frost bg-white p-1.5">
        <button onClick={() => setTab('oku')} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${tab === 'oku' ? 'bg-finland-700 text-white' : 'text-slate-600'}`}>
          <BookOpen size={14} /> Konu anlatımı
        </button>
        <button onClick={() => setTab('test')} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${tab === 'test' ? 'bg-finland-700 text-white' : 'text-slate-600'}`}>
          <ListChecks size={14} /> Konu testi ({topicQuestions.length})
        </button>
      </div>

      {tab === 'oku' ? (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {topic.content.map((s) => (
              <Card key={s.heading}>
                <h2 className="text-base font-bold text-finland-950">{s.heading}</h2>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-slate-700">
                  {s.body.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </Card>
            ))}
            <Card>
              <h2 className="text-sm font-bold">Kaynaklar ve gözden geçirme</h2>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Bu konu resmî sınav materyali değildir. Bilgiler aşağıdaki resmî kaynaklara dayanır; değişebilen kural ve ücretler için kaynağı
                kontrol edin.
              </p>
              {topic.sources && topic.sources.length > 0 ? (
                <ul className="mt-2 space-y-1.5">
                  {topic.sources.map((s) => (
                    <li key={s.url} className="flex flex-wrap items-center gap-1 text-xs">
                      <ExternalLink size={12} className="text-finland-500" />
                      <a href={s.url} className="font-medium text-finland-700 hover:underline" target="_blank" rel="noreferrer noopener">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-slate-500">Bu konu için kaynak bağlantısı yok.</p>
              )}
              <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                <Clock size={12} />
                {topic.reviewedAt
                  ? `Son gözden geçirme: ${new Date(topic.reviewedAt).toLocaleDateString('tr-TR')}`
                  : 'Gözden geçirme tarihi yok'}
              </p>
              {!topic.reviewedAt && (
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Bu konunun metni resmî kaynakla henüz karşılaştırılmadı. Kural ve rakamlar için kaynağı doğrulayın.
                </p>
              )}
            </Card>
          </div>
          <aside className="space-y-4">
            <Card>
              <p className="section-title">Anahtar bilgiler</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {topic.keyFacts.map((k) => (
                  <li key={k} className="flex gap-1.5"><CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-500" />{k}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <p className="section-title">Fince terimler</p>
              <ul className="mt-2 divide-y divide-frost">
                {topic.terms.map((t) => (
                  <li key={t.fi} className="py-1.5 text-xs">
                    <p className="font-semibold text-finland-900">{t.fi}</p>
                    <p className="text-slate-500">{t.tr}</p>
                  </li>
                ))}
              </ul>
            </Card>
            <button className="btn-primary w-full text-xs" onClick={() => setTab('test')}>
              Konu testini çöz
            </button>
            <button className="btn-ghost w-full text-xs" onClick={onBack}>Konu listesine dön</button>
          </aside>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          {result && <p className="mb-2 text-xs text-slate-500">En iyi sonuç: {result.score}/{result.total}</p>}
          <Quiz
            exercises={topicQuestions.map((q) => ({
              id: `t-${q.id}`,
              type: 'multiple-choice',
              prompt: q.question,
              options: q.options,
              answer: q.answer,
              explanation: q.explanation,
            }))}
            title={topic.title}
            finishLabel="Sonucu kaydet"
            onMistake={() => recordMistake(`Vatandaşlık: ${topic.title}`)}
            onComplete={(score, total) => completeContent('citizenship', topic.id, score, total)}
          />
        </div>
      )}
      {topicQuestions.length === 0 && <EmptyState title="Soru yok" text="Bu konu için soru bulunmuyor." />}
    </div>
  )
}
