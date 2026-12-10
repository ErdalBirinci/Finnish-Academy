import { useMemo, useState } from 'react'
import { CheckCircle2, Info, RotateCcw, TriangleAlert, XCircle } from 'lucide-react'
import { puhekieliEntries, puhekieliIntro, puhekieliPitfalls } from '../data/puhekieli'
import { shuffle } from '../lib/srs'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, LevelBadge, PageHeader, ProgressBar, Tabs } from '../components/ui'
import type { CEFR, PuhekieliEntry } from '../types'

type View = 'karsilastirma' | 'alistirma' | 'notlar'
type LevelFilter = CEFR | 'all'

const QUIZ_SIZE = 10

const levelOptions: { id: LevelFilter; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
]

const categoryLabels: Record<PuhekieliEntry['category'], string> = {
  zamir: 'Zamir',
  fiil: 'Fiil',
  ifade: 'İfade',
  ek: 'Ek',
  edat: 'Edat',
}

export default function Puhekieli() {
  const [view, setView] = useState<View>('karsilastirma')
  const [level, setLevel] = useState<LevelFilter>('all')
  const [quizKey, setQuizKey] = useState(0)

  const shown = useMemo(
    () => puhekieliEntries.filter((entry) => level === 'all' || entry.level === level),
    [level],
  )

  const introParagraphs = puhekieliIntro.split('\n\n')

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Konuşma dili"
        title="Puhekieli — sokakta duyulan Fince"
        subtitle="Ders kitapları yazılı Finceyi öğretir; günlük hayatta konuşma dilini duyarsınız. İki biçimi yan yana görün, farkı tanıyın."
        action={<span className="chip">{puhekieliEntries.length} karşılaştırma</span>}
      />

      <Card className="mb-5">
        <div className="space-y-2 text-sm leading-relaxed text-slate-600">
          {introParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          <TriangleAlert size={15} className="mt-0.5 shrink-0" />
          <span>
            Bu biçimler resmî yazıda kullanılmaz. Dilekçe, resmî e-posta ve YKI yazma bölümünde yleiskieli (yazılı Fince) gerekir.
          </span>
        </div>
      </Card>

      <Tabs
        tabs={[
          { id: 'karsilastirma', label: 'Karşılaştırma', count: shown.length },
          { id: 'alistirma', label: 'Alıştırma' },
          { id: 'notlar', label: 'Notlar', count: puhekieliPitfalls.length },
        ]}
        active={view}
        onChange={setView}
      />

      {view !== 'notlar' && (
        <div className="mb-4 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-slate-500">Seviye</span>
          {levelOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setLevel(option.id)}
              aria-pressed={level === option.id}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                level === option.id
                  ? 'border-finland-600 bg-finland-700 text-white'
                  : 'border-frost bg-white text-slate-600 hover:bg-finland-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {view === 'karsilastirma' && (
        <>
          <div className="mb-4 hidden grid-cols-[1fr_1fr_1.4fr] gap-3 rounded-xl bg-finland-50/70 px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-finland-700 sm:grid">
            <span>Yazılı Fince</span>
            <span>Konuşma dili</span>
            <span>Türkçe</span>
          </div>
          <div className="space-y-3">
            {shown.map((entry) => (
              <Card key={entry.id} className="!p-4">
                <div className="grid gap-2 sm:grid-cols-[1fr_1fr_1.4fr] sm:gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 sm:hidden">Yazılı Fince</p>
                    <div className="flex flex-wrap items-center gap-1">
                      <p className="fi-text break-words text-sm font-semibold text-slate-700">{entry.formal}</p>
                      <SpeakButton text={entry.formal} label="" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 sm:hidden">Konuşma dili</p>
                    <div className="flex flex-wrap items-center gap-1">
                      <p className="fi-text break-words text-base font-extrabold text-finland-900">{entry.spoken}</p>
                      <SpeakButton text={entry.spoken} label="" />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 sm:hidden">Türkçe</p>
                    <p className="text-sm text-slate-700">{entry.tr}</p>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <LevelBadge level={entry.level} />
                  <span className="chip border border-frost bg-slate-50 text-slate-600">{categoryLabels[entry.category]}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{entry.note}</p>

                <div className="mt-2 rounded-xl bg-finland-50/60 p-2.5">
                  <p className="fi-text text-xs text-slate-500 line-through decoration-slate-300">{entry.example.formal}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1">
                    <p className="fi-text text-sm font-semibold text-finland-900">{entry.example.spoken}</p>
                    <SpeakButton text={entry.example.spoken} label="" />
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">{entry.example.tr}</p>
                </div>
              </Card>
            ))}
          </div>
          {shown.length === 0 && (
            <Card>
              <p className="text-sm text-slate-600">Bu seviyede karşılaştırma yok.</p>
            </Card>
          )}
        </>
      )}

      {view === 'alistirma' && (
        <PuhekieliQuiz
          key={`${level}-${quizKey}`}
          entries={shown}
          onRestart={() => setQuizKey((key) => key + 1)}
        />
      )}

      {view === 'notlar' && (
        <Card>
          <h2 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
            <Info size={14} /> Dikkat edilecek noktalar
          </h2>
          <ul className="mt-3 space-y-2">
            {puhekieliPitfalls.map((item) => (
              <li key={item} className="flex gap-2 text-xs leading-relaxed text-slate-600">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-finland-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
            Sesler tarayıcının Fince konuşma sesidir; insan kaydı değildir. Konuşma dili biçimleri bölgeye göre değişir, tek doğru biçim
            yoktur. Buradaki alıştırma puanı resmî bir değerlendirme değildir.
          </p>
        </Card>
      )}
    </div>
  )
}

function PuhekieliQuiz({ entries, onRestart }: { entries: PuhekieliEntry[]; onRestart: () => void }) {
  const questions = useMemo(() => shuffle(entries).slice(0, Math.min(QUIZ_SIZE, entries.length)), [entries])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[index]

  const options = useMemo(() => {
    if (!question) return []
    const others = shuffle(entries.filter((entry) => entry.spoken !== question.spoken))
      .slice(0, 3)
      .map((entry) => entry.spoken)
    return shuffle([question.spoken, ...others])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, entries])

  if (!questions.length) {
    return (
      <Card>
        <p className="text-sm text-slate-600">Bu seviyede alıştırma için yeterli karşılaştırma yok. Başka bir seviye seçin.</p>
      </Card>
    )
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <Card>
        <h2 className="text-sm font-bold text-finland-950">Alıştırma sonucu</h2>
        <p className="mt-2 text-4xl font-extrabold text-finland-800">{pct}%</p>
        <p className="text-sm text-slate-600">
          {score}/{questions.length} doğru
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          {pct >= 80
            ? 'Konuşma dili biçimlerini iyi tanıyorsunuz. Yine de resmî yazıda yazılı biçimi kullanmayı unutmayın.'
            : 'Biçimler kulağa yabancı geliyor olabilir. Karşılaştırma sekmesinde örnekleri dinleyip tekrar deneyin.'}
        </p>
        <p className="mt-2 text-[11px] text-slate-400">Bu puan yalnızca alıştırma sonucudur; resmî dil seviyesi değildir.</p>
        <button className="btn-secondary mt-3 text-xs" onClick={onRestart}>
          <RotateCcw size={13} /> Yeniden dene
        </button>
      </Card>
    )
  }

  const correct = question.spoken

  return (
    <Card>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-finland-950">Konuşma dilinde nasıl söylenir?</h2>
        <span className="shrink-0 text-xs font-semibold text-slate-500">
          {index + 1}/{questions.length}
        </span>
      </div>
      <ProgressBar value={index} max={questions.length} className="mb-4" />

      <div className="rounded-xl bg-finland-50/70 p-3">
        <p className="text-[10px] font-bold uppercase tracking-wide text-finland-600">Yazılı biçim</p>
        <div className="mt-1 flex flex-wrap items-center gap-1">
          <p className="fi-text break-words text-lg font-bold text-finland-950">{question.formal}</p>
          <SpeakButton text={question.formal} label="" />
        </div>
        <p className="mt-1 text-xs text-slate-500">{question.tr}</p>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label="Seçenekler">
        {options.map((option) => {
          const isRight = option === correct
          const show = picked !== null
          return (
            <div
              key={option}
              className={`flex items-center gap-1 rounded-xl border p-1 transition-colors ${
                show && isRight
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : show && picked === option
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-finland-100 bg-white text-finland-900'
              }`}
            >
              <button
                disabled={picked !== null}
                onClick={() => {
                  setPicked(option)
                  if (isRight) setScore((value) => value + 1)
                }}
                aria-pressed={picked === option}
                className="min-w-0 flex-1 rounded-lg p-2 text-left text-sm font-semibold hover:bg-white/60 disabled:cursor-default"
              >
                <span className="fi-text break-words">{option}</span>
              </button>
              <SpeakButton text={option} label="" />
            </div>
          )
        })}
      </div>

      <div role="status" aria-live="polite" className="min-h-[1px]">
        {picked !== null && (
          <div
            className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
              picked === correct ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            <p className="flex items-center gap-1.5 font-bold">
              {picked === correct ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              {picked === correct ? 'Doğru' : `Doğru cevap: ${correct}`}
            </p>
            <p className="mt-1">{question.note}</p>
            <p className="fi-text mt-2 font-medium">{question.example.spoken}</p>
            <p className="text-[11px] opacity-80">
              {question.example.tr} · Yazılı biçim: <span className="fi-text">{question.example.formal}</span>
            </p>
          </div>
        )}
      </div>

      {picked !== null && (
        <div className="mt-3 flex justify-end">
          <button
            className="btn-primary text-xs"
            onClick={() => {
              if (index + 1 >= questions.length) {
                setFinished(true)
                return
              }
              setIndex((value) => value + 1)
              setPicked(null)
            }}
          >
            {index + 1 >= questions.length ? 'Bitir' : 'Sonraki'}
          </button>
        </div>
      )}
    </Card>
  )
}
