import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Keyboard,
  Languages,
  RotateCcw,
  Trophy,
} from 'lucide-react'
import { useAcademy } from '../lib/store'
import { publishedLessons } from '../lib/content'
import { listeningTracks } from '../data/listening'
import { vocabWords } from '../data/vocabulary'
import { levelOrder } from '../data/roadmap'
import { isDue, shuffle } from '../lib/srs'
import { isMistakeDue } from '../lib/mistakes'
import { Quiz } from '../components/Quiz'
import { ListeningPlayer } from '../components/ListeningPlayer'
import { Dictation } from '../components/Dictation'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, PageHeader, ProgressBar } from '../components/ui'
import type { CEFR, Exercise, GrammarLesson, ListeningTrack, MistakeItem, UserData, VocabWord } from '../types'

// Günlük oturum: tek akışta kelime, dilbilgisi, dinleme, hata tekrarı ve dikte.
// Tüm adımlar atlanabilir; veri yoksa o adım açıklamayla kapanır.

const WORD_COUNT = 8
const GRAMMAR_QUESTIONS = 5
const MISTAKE_COUNT = 3

type StepId = 'warmup' | 'grammar' | 'listening' | 'mistakes' | 'dictation'

interface Step {
  id: StepId
  label: string
  hint: string
  available: boolean
  reason?: string
}

interface DailyPlan {
  words: VocabWord[]
  lesson: GrammarLesson | null
  exercises: Exercise[]
  listening: ListeningTrack | null
  mistakes: MistakeItem[]
  steps: Step[]
}

function customToWord(entry: { id?: string; fi: string; tr: string }, level: CEFR): VocabWord {
  return {
    id: entry.id ?? `custom-${entry.fi}`,
    fi: entry.fi,
    tr: entry.tr,
    pronunciation: '—',
    type: 'ifade',
    level,
    topic: 'custom',
    exampleFi: '',
    exampleTr: '',
  }
}

function pickWords(data: UserData): VocabWord[] {
  const level = data.profile.level
  const custom = data.customWords.map((entry) => customToWord(entry, level))
  const pool = [...custom, ...vocabWords]
  const atLevel = pool.filter((word) => word.level === level)
  const dueAtLevel = atLevel.filter((word) => isDue(data.wordStates[word.id]))
  const dueOther = pool.filter((word) => word.level !== level && isDue(data.wordStates[word.id]))
  const ordered = [
    ...shuffle(dueAtLevel),
    ...shuffle(dueOther),
    ...shuffle(atLevel),
    ...shuffle(pool),
  ]
  const seen = new Set<string>()
  const words: VocabWord[] = []
  for (const word of ordered) {
    if (seen.has(word.id)) continue
    seen.add(word.id)
    words.push(word)
    if (words.length >= WORD_COUNT) break
  }
  return words
}

function pickGrammar(data: UserData): { lesson: GrammarLesson | null; exercises: Exercise[] } {
  const lessons = publishedLessons().filter((lesson) => lesson.exercises.length > 0)
  if (!lessons.length) return { lesson: null, exercises: [] }
  const atLevel = lessons.filter((lesson) => lesson.level === data.profile.level)
  const lesson = atLevel.find((item) => !data.completedGrammar[item.id]) ?? atLevel[0] ?? lessons[0]
  return { lesson, exercises: lesson.exercises.slice(0, GRAMMAR_QUESTIONS) }
}

function pickListening(data: UserData): ListeningTrack | null {
  const withCues = listeningTracks.filter(
    (track) => track.cues && track.cues.length === track.transcript.length && track.cues.some(Boolean),
  )
  if (!withCues.length) return null
  const target = levelOrder.indexOf(data.profile.level)
  const distance = (track: ListeningTrack) => {
    const index = levelOrder.indexOf(track.level)
    return Math.abs((index === -1 ? target : index) - target) * 10 + (data.completedListening[track.id] ? 1 : 0)
  }
  return [...withCues].sort((a, b) => distance(a) - distance(b))[0]
}

function buildPlan(data: UserData): DailyPlan {
  const words = pickWords(data)
  const { lesson, exercises } = pickGrammar(data)
  const listening = pickListening(data)
  const mistakes = data.mistakeLog.filter((item) => isMistakeDue(item)).slice(0, MISTAKE_COUNT)

  const nextMistakeDate = [...data.mistakeLog]
    .map((item) => item.due)
    .filter((due): due is string => Boolean(due))
    .sort()[0]

  return {
    words,
    lesson,
    exercises,
    listening,
    mistakes,
    steps: [
      {
        id: 'warmup',
        label: 'Kelime ısınması',
        hint: `${Math.min(WORD_COUNT, words.length)} kelime`,
        available: words.length > 0,
        reason: 'Kelime listesi boş.',
      },
      {
        id: 'grammar',
        label: 'Dilbilgisi',
        hint: lesson ? `${lesson.level} · ${lesson.title}` : '5 soru',
        available: exercises.length > 0,
        reason: 'Bu seviyede alıştırmalı ders bulunamadı.',
      },
      {
        id: 'listening',
        label: 'Dinleme',
        hint: listening ? `${listening.level} · ${listening.title}` : 'Kısa kayıt',
        available: Boolean(listening),
        reason: 'Satır zamanlaması olan dinleme kaydı yok.',
      },
      {
        id: 'mistakes',
        label: 'Hata tekrarı',
        hint: mistakes.length ? `${mistakes.length} soru` : 'Bugün yok',
        available: mistakes.length > 0,
        reason: nextMistakeDate
          ? `Bugün tekrar bekleyen hatanız yok. Sıradaki tekrar: ${new Date(nextMistakeDate).toLocaleDateString('tr-TR')}.`
          : 'Hata defteriniz boş. Yanlış cevapladığınız sorular deftere eklendiğinde bu adım açılır.',
      },
      {
        id: 'dictation',
        label: 'Dikte',
        hint: '1 kısa kayıt',
        available: Boolean(listening),
        reason: 'Dikte için satır zamanlaması olan kayıt gerekir.',
      },
    ],
  }
}

export default function DailySession() {
  const { data, recordWord, recordMistakeItem, reviewMistakes, logDailySession } = useAcademy()
  const [plan, setPlan] = useState<DailyPlan>(() => buildPlan(data))
  const [stepIndex, setStepIndex] = useState(0)
  const [done, setDone] = useState<Partial<Record<StepId, boolean>>>({})
  const [skipped, setSkipped] = useState<Partial<Record<StepId, boolean>>>({})
  const [finished, setFinished] = useState(false)
  const [showTurkish, setShowTurkish] = useState(true)
  const [warmup, setWarmup] = useState({ index: 0, known: 0, revealed: false })
  const logged = useRef(false)
  const mistakeWrong = useRef(new Set<string>())

  const steps = plan.steps
  const current = steps[stepIndex]
  const completedIds = steps.filter((step) => done[step.id]).map((step) => step.id)
  const completedCount = completedIds.length
  const today = new Date().toISOString().slice(0, 10)
  const alreadyToday = (data.dailySessions ?? []).some((session) => session.date === today)

  useEffect(() => {
    if (!finished || logged.current) return
    if (completedIds.length) logDailySession(completedIds)
    logged.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const goNext = (completedId?: StepId) => {
    if (completedId) setDone((prev) => ({ ...prev, [completedId]: true }))
    if (stepIndex + 1 >= steps.length) setFinished(true)
    else setStepIndex((index) => index + 1)
  }

  const skipStep = () => {
    if (!current) return
    setSkipped((prev) => ({ ...prev, [current.id]: true }))
    goNext()
  }

  const restart = () => {
    setPlan(buildPlan(data))
    setStepIndex(0)
    setDone({})
    setSkipped({})
    setFinished(false)
    setWarmup({ index: 0, known: 0, revealed: false })
    setShowTurkish(true)
    logged.current = false
    mistakeWrong.current = new Set()
  }

  const answerWord = (known: boolean) => {
    const word = plan.words[warmup.index]
    if (!word) return
    recordWord(word.id, known)
    setWarmup((prev) => ({ index: prev.index + 1, known: prev.known + (known ? 1 : 0), revealed: false }))
  }

  if (finished) {
    const xp = completedCount * 12
    const minutes = completedCount ? Math.max(5, Math.min(30, completedCount * 4)) : 0
    return (
      <div className="animate-soft-in space-y-5">
        <p className="sr-only" role="status" aria-live="polite">
          Günlük oturum tamamlandı.
        </p>
        <PageHeader
          kicker="Günlük oturum"
          title="Bugünün oturumu bitti"
          subtitle="Yarın yine gelin. Kısa ama düzenli çalışma, uzun ve seyrek çalışmadan daha etkilidir."
        />

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-finland-950">
                <Trophy size={16} className="text-amber-500" /> {completedCount}/{steps.length} adım tamamlandı
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {completedCount
                  ? `Yaklaşık ${minutes} dakika çalıştınız. Oturum ödülü: ${xp} XP (kelime cevaplarının puanı ayrıca eklenir).`
                  : 'Hiçbir adımı tamamlamadınız; bu oturum için ilerleme kaydedilmedi.'}
              </p>
            </div>
            <ProgressBar value={completedCount} max={steps.length} className="w-full sm:w-56" />
          </div>

          <ul className="mt-4 divide-y divide-frost">
            {steps.map((step) => {
              const isDone = Boolean(done[step.id])
              const wasSkipped = Boolean(skipped[step.id])
              return (
                <li key={step.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="text-sm font-medium text-finland-950">{step.label}</span>
                  <span className={`text-xs font-semibold ${isDone ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {isDone ? 'Tamamlandı' : wasSkipped ? 'Atlandı' : step.available ? 'Yapılmadı' : 'Bugün yok'}
                  </span>
                </li>
              )
            })}
          </ul>

          <p className="mt-4 rounded-xl border border-finland-100 bg-finland-50/60 p-3 text-xs leading-relaxed text-finland-900">
            {completedCount
              ? 'Tamamladığınız adımlar bu cihazdaki hesabınıza işlendi. İlerlemenizi korumak için Ayarlar sayfasından yedek alabilirsiniz.'
              : 'Bu oturumda tamamlanan adım yok; ilerleme kaydedilmedi. Bir adım seçip yeniden başlayabilirsiniz.'}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn-primary text-xs" onClick={restart}>
              <RotateCcw size={14} /> Yeni oturum
            </button>
            <Link to="/" className="btn-secondary text-xs">
              Ana sayfaya dön
            </Link>
            <Link to="/ilerleme" className="btn-ghost text-xs">
              İlerlememi gör
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  if (!current) {
    return (
      <div className="animate-soft-in space-y-4">
        <PageHeader kicker="Günlük oturum" title="Bugünün 15 dakikası" />
        <Card>
          <p className="text-sm text-slate-600">Oturum planı yüklenemedi. Sayfayı yenileyip yeniden deneyin.</p>
          <button className="btn-primary mt-3 text-xs" onClick={restart}>
            <RotateCcw size={14} /> Yeniden dene
          </button>
        </Card>
      </div>
    )
  }

  const renderWarmup = () => {
    const word = plan.words[warmup.index]
    const stepDone = warmup.index >= plan.words.length

    if (stepDone || !word) {
      return (
        <Card>
          <p className="text-sm font-bold text-finland-950">Kelime ısınması bitti</p>
          <p className="mt-1 text-xs text-slate-500">
            {warmup.known}/{plan.words.length} kelimeyi bildiniz. Bilemedikleriniz yarın yeniden sorulur.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn-primary text-xs" onClick={() => goNext('warmup')}>
              Devam et <ArrowRight size={14} />
            </button>
            <button
              className="btn-secondary text-xs"
              onClick={() => setWarmup({ index: 0, known: 0, revealed: false })}
            >
              <RotateCcw size={13} /> Baştan
            </button>
          </div>
        </Card>
      )
    }

    return (
      <Card>
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span>
            Kart {warmup.index + 1}/{plan.words.length}
          </span>
          <span>Bilinen: {warmup.known}</span>
        </div>
        <ProgressBar value={warmup.index} max={plan.words.length} className="mb-5" />

        <div className="rounded-2xl border border-frost bg-gradient-to-b from-white to-finland-50/50 p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="chip border-frost bg-slate-50 text-slate-600">{word.level}</span>
            <SpeakButton text={word.fi} label="" />
          </div>
          <p className="fi-text mt-5 text-3xl font-extrabold text-finland-950">{word.fi}</p>
          <p className="mt-1 text-sm text-slate-500">[{word.pronunciation}]</p>

          {warmup.revealed ? (
            <div className="mt-4 space-y-2 border-t border-frost pt-4">
              <p className="text-lg font-bold text-finland-800">{word.tr}</p>
              {word.exampleFi && (
                <div>
                  <p className="fi-text text-sm font-medium text-finland-900">{word.exampleFi}</p>
                  <p className="text-xs text-slate-500">{word.exampleTr}</p>
                </div>
              )}
            </div>
          ) : (
            <button
              className="btn-secondary mt-5 text-xs"
              onClick={() => setWarmup((prev) => ({ ...prev, revealed: true }))}
            >
              Anlamı göster
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            className="btn-secondary ml-auto text-xs"
            disabled={!warmup.revealed}
            onClick={() => answerWord(false)}
          >
            Bilmiyorum
          </button>
          <button className="btn-primary text-xs" disabled={!warmup.revealed} onClick={() => answerWord(true)}>
            Biliyorum
          </button>
        </div>
        {!warmup.revealed && (
          <p className="mt-2 text-right text-[11px] text-slate-400">Önce anlamı görün, sonra kendinizi değerlendirin.</p>
        )}
        <button className="btn-ghost mt-3 px-0 text-[11px]" onClick={skipStep}>
          Bu adımı atla
        </button>
      </Card>
    )
  }

  const renderGrammar = () => {
    if (!plan.lesson) return null
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <BookOpen size={14} />
          <span className="font-semibold text-finland-900">{plan.lesson.title}</span>
          <Link to={`/dilbilgisi/${plan.lesson.id}`} className="font-semibold text-finland-700 hover:underline">
            Dersi aç
          </Link>
        </div>
        <Quiz
          exercises={plan.exercises}
          title={`Dilbilgisi · ${plan.lesson.title}`}
          finishLabel="Kaydet ve devam et"
          onWrong={(exercise) =>
            recordMistakeItem(`Günlük oturum · ${plan.lesson?.title ?? 'Dilbilgisi'}`, `/dilbilgisi/${plan.lesson?.id ?? ''}`, exercise)
          }
          onComplete={() => goNext('grammar')}
        />
        <button className="btn-ghost px-0 text-[11px]" onClick={skipStep}>
          Bu adımı atla
        </button>
      </div>
    )
  }

  const renderListening = () => {
    if (!plan.listening) return null
    return (
      <div className="space-y-3">
        <ListeningPlayer
          track={plan.listening}
          showTurkish={showTurkish}
          onToggleTurkish={() => setShowTurkish((value) => !value)}
        />
        <div className="flex flex-wrap items-center gap-2">
          <button className="btn-primary text-xs" onClick={() => goNext('listening')}>
            Dinledim, devam et <ArrowRight size={14} />
          </button>
          <Link to="/dinleme" className="btn-secondary text-xs">
            Dinleme Akademisi
          </Link>
          <button className="btn-ghost text-[11px]" onClick={skipStep}>
            Bu adımı atla
          </button>
        </div>
      </div>
    )
  }

  const renderMistakes = () => {
    if (!plan.mistakes.length) return null
    return (
      <div className="space-y-3">
        <p className="text-xs leading-relaxed text-slate-500">
          Daha önce yanlış cevapladığınız {plan.mistakes.length} soru. Açıklamayı okuyun; doğru cevabın nedenini kendinize
          anlatın.
        </p>
        <Quiz
          exercises={plan.mistakes.map((item) => item.exercise)}
          title="Hata tekrarı"
          finishLabel="Tekrarı bitir ve devam et"
          onWrong={(exercise) => mistakeWrong.current.add(exercise.id)}
          onComplete={() => {
            reviewMistakes(
              plan.mistakes.map((item) => ({
                id: item.id,
                correct: !mistakeWrong.current.has(item.exercise.id),
              })),
            )
            goNext('mistakes')
          }}
        />
        <button className="btn-ghost px-0 text-[11px]" onClick={skipStep}>
          Bu adımı atla
        </button>
      </div>
    )
  }

  const renderDictation = () => {
    if (!plan.listening) return null
    return (
      <div className="space-y-3">
        <Dictation key={`dictation-${plan.listening.id}`} track={plan.listening} />
        <div className="flex flex-wrap items-center gap-2">
          <button className="btn-primary text-xs" onClick={() => goNext('dictation')}>
            Dikteyi tamamladım <ArrowRight size={14} />
          </button>
          <button className="btn-ghost text-[11px]" onClick={skipStep}>
            Bu adımı atla
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-soft-in space-y-4">
      <p className="sr-only" role="status" aria-live="polite">
        Adım {stepIndex + 1}: {current.label}
      </p>

      <PageHeader
        kicker="Günlük oturum"
        title="Bugünün 15 dakikası"
        subtitle="Tek akış: kelime ısınması, dilbilgisi, dinleme, hata tekrarı ve dikte. Her adımı atlayabilirsiniz; kalanlar yarına kalır."
        action={
          <span className="chip border-frost bg-white text-slate-600">
            <Clock size={13} /> yaklaşık 15–20 dk
          </span>
        }
      />

      {alreadyToday && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
          Bugün bir oturumu tamamladınız. Bu ikinci oturum; istediğiniz an durabilirsiniz.
        </p>
      )}

      <Card className="!p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-xs font-bold uppercase tracking-wider text-finland-500">
            Adım {stepIndex + 1}/{steps.length}
          </p>
          <span className="text-xs font-semibold text-slate-500">{completedCount} tamamlandı</span>
        </div>
        <ProgressBar value={completedCount} max={steps.length} className="mb-3" />
        <ol className="flex flex-wrap gap-1.5" aria-label="Oturum adımları">
          {steps.map((step, index) => {
            const isDone = Boolean(done[step.id])
            const isCurrent = index === stepIndex
            return (
              <li key={step.id}>
                <span
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    isDone
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : isCurrent
                        ? 'border-finland-700 bg-finland-700 text-white'
                        : step.available
                          ? 'border-frost bg-white text-slate-500'
                          : 'border-frost bg-slate-50 text-slate-400'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 size={12} className="shrink-0" />
                  ) : (
                    <span className="tabular-nums">{index + 1}</span>
                  )}
                  <span>{step.label}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </Card>

      {!current.available ? (
        <Card>
          <p className="flex items-center gap-2 text-sm font-bold text-finland-950">
            <AlertCircle size={16} className="text-amber-500" /> {current.label} bugün atlanıyor
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{current.reason}</p>
          <button className="btn-primary mt-4 text-xs" onClick={skipStep}>
            Devam et <ArrowRight size={14} />
          </button>
        </Card>
      ) : current.id === 'warmup' ? (
        renderWarmup()
      ) : current.id === 'grammar' ? (
        renderGrammar()
      ) : current.id === 'listening' ? (
        renderListening()
      ) : current.id === 'mistakes' ? (
        renderMistakes()
      ) : (
        renderDictation()
      )}

      <p className="text-[11px] leading-relaxed text-slate-400">
        <Languages size={12} className="mr-1 inline" /> Kelimeler ve dilbilgisi seviyenize göre seçilir; dinleme en yakın seviyeden alınır.{' '}
        <Headphones size={12} className="mx-1 inline" /> Ses kayıtları açık lisanslıdır.{' '}
        <Keyboard size={12} className="mx-1 inline" /> Dikte yalnızca satır zamanlaması olan kayıtta çalışır.
      </p>
    </div>
  )
}
