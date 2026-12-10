import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buildCaseDrillSession } from '../data/case-drills'
import { Card, PageHeader, ProgressBar } from '../components/ui'

const SESSION_SIZE = 10

export default function CaseDrills() {
  const [sessionKey, setSessionKey] = useState(0)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const questions = useMemo(() => buildCaseDrillSession(SESSION_SIZE), [sessionKey])
  const question = questions[index]

  const restart = () => {
    setSessionKey((key) => key + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
  }

  if (!questions.length) {
    return (
      <div className="animate-soft-in space-y-5">
        <PageHeader
          kicker="Dilbilgisi laboratuvarı"
          title="Hâl alıştırmaları"
          subtitle="Hâl biçimlerini cümle içinde çalışın."
          backTo="/hal-ekleri"
        />
        <Card>
          <p className="text-sm text-slate-600">Alıştırma hazırlanamadı. Sayfayı yenileyip yeniden deneyin.</p>
        </Card>
      </div>
    )
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    const message =
      pct >= 85
        ? 'Hâl ekleri oturmuş. Daha seyrek kullanılan fiillerin istediği hâllere bakabilirsiniz.'
        : pct >= 55
          ? 'Temel oturmuş, ama bazı ekler karışıyor. Yanlış yaptığınız hâlin tablosuna dönün.'
          : 'Önce hâl tablolarını ve soru sözcüklerini tekrar edin; sonra alıştırmayı yeniden çözün.'
    return (
      <div className="animate-soft-in space-y-5">
        <PageHeader
          kicker="Dilbilgisi laboratuvarı"
          title="Hâl alıştırmaları"
          subtitle="Hâl biçimlerini cümle içinde çalışın."
          backTo="/hal-ekleri"
        />
        <Card className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-wide text-finland-500">Oturum sonucu</h2>
          <p className="my-2 text-5xl font-extrabold text-finland-800">{pct}%</p>
          <p className="text-sm text-slate-600">
            {score} / {questions.length} doğru
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">{message}</p>
          <div className="mt-5 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <button className="btn-primary text-xs" onClick={restart}>
              <RotateCcw size={14} /> Yeniden başla
            </button>
            <Link to="/hal-ekleri" className="btn-secondary text-xs">
              Hâl ekleri atölyesine dön
            </Link>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            Bu puan yalnızca bu oturumdaki doğru cevap sayısıdır. Resmî seviye veya sınav sonucu değildir.
          </p>
        </Card>
      </div>
    )
  }

  const answered = picked !== null
  const isCorrect = picked === question.answer
  const blankParts = question.sentenceFi ? question.sentenceFi.split('___') : []

  return (
    <div className="animate-soft-in space-y-5">
      <PageHeader
        kicker="Dilbilgisi laboratuvarı"
        title="Hâl alıştırmaları"
        subtitle="Fince ismin hâlini cümlede seçin. Her cevaptan sonra kısa bir açıklama görürsünüz."
        backTo="/hal-ekleri"
        action={<span className="chip">{SESSION_SIZE} soru · 10 hâl</span>}
      />

      <Card className="mx-auto max-w-2xl">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span>
            Soru {index + 1}/{questions.length}
          </span>
          <span>Doğru: {score}</span>
        </div>
        <ProgressBar value={index} max={questions.length} className="mb-5" />

        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <span className="chip border border-frost bg-slate-50 text-slate-600">fi: {question.nounFi}</span>
          {question.nounTr ? <span className="text-[11px] text-slate-500">{question.nounTr}</span> : null}
          {answered ? (
            <>
              <span className="chip border border-finland-200 bg-finland-50 text-finland-800">{question.caseName}</span>
              <span className="chip border border-frost bg-slate-50 text-slate-600">{question.caseTrName}</span>
            </>
          ) : null}
        </div>

        <p className="text-sm font-semibold text-finland-950">{question.prompt}</p>

        {question.sentenceFi ? (
          <p className="fi-text mt-2 rounded-xl bg-finland-50/70 px-3 py-3 text-base font-medium leading-relaxed text-finland-900">
            {blankParts.map((part, partIndex) => (
              <span key={`${question.id}-part-${partIndex}`}>
                {part}
                {partIndex < blankParts.length - 1 ? (
                  answered ? (
                    <span
                      className={`mx-1 rounded px-1 font-bold ${isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}
                    >
                      {question.answer}
                    </span>
                  ) : (
                    <span
                      className="mx-1 inline-block min-w-16 border-b-2 border-finland-400 align-baseline"
                      aria-label="boşluk"
                    />
                  )
                ) : null}
              </span>
            ))}
          </p>
        ) : null}

        {question.hintTr && question.sentenceFi ? (
          <p className="mt-1 text-[11px] text-slate-500">{question.hintTr}</p>
        ) : null}

        <div className="mt-4 space-y-2" role="group" aria-label="Hâl biçimi seçenekleri">
          {question.options.map((option, optionIndex) => {
            const selected = picked === option
            const correctOption = option === question.answer
            const tone = !answered
              ? 'border-finland-100 bg-white hover:bg-finland-50/60'
              : correctOption
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : selected
                  ? 'border-rose-300 bg-rose-50 text-rose-900'
                  : 'border-finland-100 bg-white text-slate-500'
            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                aria-label={`${String.fromCharCode(65 + optionIndex)} seçeneği: ${option}`}
                onClick={() => {
                  setPicked(option)
                  if (option === question.answer) setScore((value) => value + 1)
                }}
                className={`flex min-h-11 w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-finland-600 disabled:cursor-default ${tone}`}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-current/20 text-xs font-bold">
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className="fi-text">{option}</span>
              </button>
            )
          })}
        </div>

        <div role="status" aria-live="polite">
          {answered && (
            <div
              className={`mt-4 rounded-xl border p-3 text-sm ${
                isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              <p className="mb-1 flex items-center gap-1.5 font-bold">
                {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                {isCorrect ? 'Doğru' : `Doğru cevap: ${question.answer}`}
              </p>
              <p className="text-xs leading-relaxed">{question.explanation}</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-end">
          {answered ? (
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
          ) : (
            <p className="text-[11px] text-slate-400">Bir seçenek seçin.</p>
          )}
        </div>
      </Card>
    </div>
  )
}
