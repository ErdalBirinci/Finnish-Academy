import { useMemo, useState } from 'react'
import { CheckCircle2, Info, RotateCcw, XCircle } from 'lucide-react'
import { minimalPairs, type PairGroup } from '../data/minimal-pairs'
import { shuffle } from '../lib/srs'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, PageHeader, ProgressBar, Tabs } from '../components/ui'

type Group = 'all' | PairGroup

const groups: { id: Group; label: string }[] = [
  { id: 'all', label: 'Tümü' },
  { id: 'ünlü uzunluğu', label: 'Ünlü uzunluğu' },
  { id: 'ünsüz uzunluğu', label: 'Ünsüz uzunluğu' },
]

const QUIZ_SIZE = 5

export default function Pronunciation() {
  const [group, setGroup] = useState<Group>('all')
  const [quizKey, setQuizKey] = useState(0)

  const shown = minimalPairs.filter((p) => group === 'all' || p.group === group)
  const quizPairs = useMemo(() => shuffle(minimalPairs).slice(0, QUIZ_SIZE), [quizKey])

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Telaffuz Laboratuvarı"
        title="Uzun ve kısa sesler"
        subtitle="Fince seslerin uzunluğu anlamı değiştirir. Aşağıdaki çiftler gerçek Fince kelimelerdir: yalnızca bir harf daha uzun seslendirilir. Her iki kelimeyi dinleyin ve farkı yüksek sesle tekrar edin."
        action={<span className="chip">{minimalPairs.length} çift</span>}
      />

      <Tabs tabs={groups} active={group} onChange={setGroup} />

      {shown.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-600">Bu grupta çift yok.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((pair) => (
            <Card key={pair.id}>
              <p className="text-[10px] font-bold uppercase tracking-wide text-finland-500">{pair.group}</p>
              <ul className="mt-2 divide-y divide-frost">
                <li className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="fi-text break-words text-base font-bold text-finland-950">{pair.short.fi}</p>
                    <p className="text-xs text-slate-500">{pair.short.tr}</p>
                  </div>
                  <SpeakButton text={pair.short.fi} label="" />
                </li>
                <li className="flex items-center justify-between gap-2 py-2">
                  <div className="min-w-0">
                    <p className="fi-text break-words text-base font-bold text-finland-950">{pair.long.fi}</p>
                    <p className="text-xs text-slate-500">{pair.long.tr}</p>
                  </div>
                  <SpeakButton text={pair.long.fi} label="" />
                </li>
              </ul>
              <p className="mt-3 rounded-xl bg-finland-50/70 p-2.5 text-xs leading-relaxed text-finland-900">{pair.hint}</p>
              <div className="mt-2">
                <p className="fi-text text-sm font-medium text-finland-900">{pair.example.fi}</p>
                <p className="text-xs text-slate-500">{pair.example.tr}</p>
                <SpeakButton text={pair.example.fi} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-5">
        <PronunciationQuiz
          key={quizKey}
          pairs={quizPairs}
          onRestart={() => setQuizKey((k) => k + 1)}
        />
      </div>

      <Card className="mt-5">
        <h2 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
          <Info size={14} /> Nasıl çalışılır?
        </h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
          <li>• Önce kısa kelimeyi dinleyin, sonra uzun kelimeyi. Aradaki süre farkını duymaya çalışın.</li>
          <li>• Uzun sesi abartarak söyleyin: “tuu-li”, “kuk-ka”. Sonra normal hıza dönün.</li>
          <li>• Yalnızca harf sayısına bakmayın; iki kelimeyi yan yana duymak farkı gösterir.</li>
          <li>• Günde 5 dakika yeterlidir. Tekrar, tek seferlik uzun çalışmadan daha etkilidir.</li>
        </ul>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
          Bu sayfadaki ses, tarayıcının Fince konuşma sesidir; insan kaydı değildir. Cihazınızda Fince (Suomi) ses paketi yoksa
          “Dinle” düğmesi sessiz kalır. Gerçek konuşmacı kayıtları için Dinleme Akademisi'ne bakın.
        </p>
      </Card>
    </div>
  )
}

function PronunciationQuiz({ pairs, onRestart }: { pairs: typeof minimalPairs; onRestart: () => void }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const pair = pairs[index]
  const options = useMemo(
    () => shuffle([pair.short.fi, pair.long.fi]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index],
  )

  if (finished) {
    const pct = Math.round((score / Math.max(1, pairs.length)) * 100)
    return (
      <Card>
        <h2 className="text-sm font-bold text-finland-950">Küçük sınav sonucu</h2>
        <p className="mt-2 text-3xl font-extrabold text-finland-800">{pct}%</p>
        <p className="text-sm text-slate-600">
          {score}/{pairs.length} doğru
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          {pct >= 80
            ? 'Ses uzunluğunu iyi ayırt ediyorsunuz. Arada bir tekrar edin.'
            : 'Farkı duymak zaman alır. Çiftleri tek tek dinleyip yüksek sesle tekrar edin.'}
        </p>
        <button className="btn-secondary mt-3 text-xs" onClick={onRestart}>
          <RotateCcw size={13} /> Yeniden dene
        </button>
      </Card>
    )
  }

  const correct = pair.long.fi

  return (
    <Card>
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-finland-950">Hangi kelimede ses daha uzun?</h2>
        <span className="shrink-0 text-xs font-semibold text-slate-500">
          {index + 1}/{pairs.length}
        </span>
      </div>
      <ProgressBar value={index} max={pairs.length} className="mb-4" />
      <p className="text-xs text-slate-500">
        Anlam: “{pair.short.tr}” ve “{pair.long.tr}”. İsterseniz kelimeleri dinleyerek karar verin.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {options.map((word) => {
          const isRight = word === correct
          const show = picked !== null
          return (
            <div
              key={word}
              className={`flex items-center gap-1 rounded-xl border p-1 text-sm font-semibold transition-colors ${
                show && isRight
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : show && picked === word
                    ? 'border-rose-300 bg-rose-50 text-rose-900'
                    : 'border-finland-100 bg-white text-finland-900'
              }`}
            >
              <button
                disabled={picked !== null}
                onClick={() => {
                  setPicked(word)
                  if (isRight) setScore((s) => s + 1)
                }}
                className="min-w-0 flex-1 rounded-lg p-2 text-left hover:bg-white/60 disabled:cursor-default"
                aria-pressed={picked === word}
              >
                <span className="fi-text break-words">{word}</span>
              </button>
              <SpeakButton text={word} label="" />
            </div>
          )
        })}
      </div>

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
          <p className="mt-1">{pair.hint}</p>
          <button
            className="btn-primary mt-3 text-xs"
            onClick={() => {
              if (index + 1 >= pairs.length) {
                setFinished(true)
                return
              }
              setIndex((i) => i + 1)
              setPicked(null)
            }}
          >
            {index + 1 >= pairs.length ? 'Bitir' : 'Sonraki'}
          </button>
        </div>
      )}
    </Card>
  )
}
