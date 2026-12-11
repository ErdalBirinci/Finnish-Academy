import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Info, Mic, RotateCcw, Square, XCircle } from 'lucide-react'
import { minimalPairs, type PairGroup } from '../data/minimal-pairs'
import { shuffle } from '../lib/srs'
import { compareSpoken } from '../lib/pronunciation'
import { isRecognitionSupported, listenFinnish } from '../lib/speech'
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

      <SpeechPractice />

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

/** Konuşma tanıma ile kelime kelime geri bildirim. Puan tahminidir. */
function SpeechPractice() {
  const supported = useMemo(() => isRecognitionSupported(), [])
  const [target, setTarget] = useState('tuuli')
  const [heard, setHeard] = useState<string | null>(null)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const controller = useRef<{ stop: () => void } | null>(null)
  const latest = useRef('')

  useEffect(() => () => controller.current?.stop(), [])

  const start = () => {
    setError(null)
    setHeard(null)
    latest.current = ''
    const c = listenFinnish(
      (text, isFinal) => {
        latest.current = text
        if (isFinal && text.trim()) setHeard(text.trim())
      },
      (msg) => {
        setError(msg)
        setListening(false)
      },
      () => {
        setListening(false)
        setHeard((prev) => prev ?? (latest.current.trim() || null))
      },
    )
    controller.current = c
    setListening(Boolean(c))
  }

  const stop = () => {
    controller.current?.stop()
    setListening(false)
  }

  const result = heard ? compareSpoken(target, heard) : null
  const missed = result?.words.find((w) => !w.ok)?.expected?.toLocaleLowerCase('fi-FI')
  const pair = missed
    ? minimalPairs.find((p) => p.short.fi.toLowerCase() === missed || p.long.fi.toLowerCase() === missed)
    : null
  const tone =
    !result ? 'text-slate-500' : result.score >= 80 ? 'text-emerald-700' : result.score >= 55 ? 'text-amber-700' : 'text-rose-700'

  const targets = minimalPairs.slice(0, 4).flatMap((p) => [p.short.fi, p.long.fi])

  return (
    <Card className="mt-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
            <Mic size={15} /> Kelime kelime geri bildirim
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Bir kelime seçin veya yazın, mikrofona söyleyin. Uygulama duyduğu metni hedefle karşılaştırır ve hangi kelimede
            takıldığınızı gösterir.
          </p>
        </div>
        <span className="chip">tahmini puan</span>
      </div>

      {!supported ? (
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome, Edge veya Android Chrome deneyin. Çiftleri dinleyip yüksek sesle
          tekrar etmek yine de işe yarar.
        </p>
      ) : (
        <>
          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Hedef kelimeler">
            {targets.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => {
                  setTarget(word)
                  setHeard(null)
                }}
                aria-pressed={target === word}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  target === word ? 'border-finland-500 bg-finland-50 text-finland-900' : 'border-frost text-slate-600 hover:bg-slate-50'
                }`}
              >
                {word}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="label mb-0 shrink-0" htmlFor="pron-target">
              Hedef
            </label>
            <input
              id="pron-target"
              className="input"
              value={target}
              maxLength={80}
              onChange={(e) => {
                setTarget(e.target.value)
                setHeard(null)
              }}
            />
            <div className="flex shrink-0 gap-2">
              {listening ? (
                <button type="button" className="btn-secondary text-xs" onClick={stop}>
                  <Square size={13} /> Durdur
                </button>
              ) : (
                <button type="button" className="btn-primary text-xs" onClick={start} disabled={!target.trim()}>
                  <Mic size={14} /> Sesimi kaydet
                </button>
              )}
              <SpeakButton text={target} label="Dinle" />
            </div>
          </div>

          {listening && (
            <p role="status" className="mt-2 text-xs font-semibold text-finland-700">
              Dinleniyor… Kelimeyi net ve tek seferde söyleyin.
            </p>
          )}
          {error && (
            <p role="alert" className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </p>
          )}

          {result && (
            <div className="mt-4 rounded-xl border border-frost p-3" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`text-2xl font-extrabold ${tone}`}>{result.score}%</p>
                <p className="text-[11px] text-slate-500">{result.score >= 80 ? 'Anlaşılır' : result.score >= 55 ? 'Yakın' : 'Tekrar gerekli'}</p>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Duyulan: “{heard}”</p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {result.words.map((word, index) => (
                  <li
                    key={`${word.expected}-${index}`}
                    className={`rounded-lg border px-2 py-1 text-xs font-semibold ${
                      word.ok
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : word.nearMiss
                          ? 'border-amber-200 bg-amber-50 text-amber-800'
                          : 'border-rose-200 bg-rose-50 text-rose-800'
                    }`}
                  >
                    {word.expected}
                    {!word.ok && <span className="ml-1 font-normal opacity-80">{word.heard ? `(${word.heard})` : '(yok)'}</span>}
                  </li>
                ))}
              </ul>

              {result.tips.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs leading-relaxed text-slate-600">
                  {result.tips.map((tip) => (
                    <li key={tip}>• {tip}</li>
                  ))}
                </ul>
              )}

              {pair && (
                <div className="mt-3 rounded-lg bg-finland-50/70 p-2.5 text-xs leading-relaxed text-finland-900">
                  <p className="font-bold">Minimal çift: {pair.short.fi} — {pair.long.fi}</p>
                  <p className="mt-0.5">{pair.hint}</p>
                </div>
              )}

              <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                Bu puan tarayıcının konuşma tanımasına dayanır; resmî telaffuz değerlendirmesi değildir.
              </p>
            </div>
          )}
        </>
      )}
    </Card>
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
