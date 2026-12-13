import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { ClozeQuestion } from '../lib/cloze'
import { ProgressBar } from './ui'

interface ClozeDrillProps {
  questions: ClozeQuestion[]
  onAnswer: (wordId: string, correct: boolean) => void
  onFinish: (score: number, total: number) => void
}

// Bağlam alıştırması: kelimeyi çevirisinden değil, cümledeki yerinden sorar.
export function ClozeDrill({ questions, onAnswer, onFinish }: ClozeDrillProps) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = questions.length
  const question = questions[index]

  if (!total) {
    return <p className="text-sm text-slate-500">Bu oturum için uygun örnek cümle bulunamadı.</p>
  }

  if (finished || !question) {
    return (
      <div className="card p-6 text-center">
        <p className="text-sm font-semibold text-slate-500">Bağlam oturumu bitti</p>
        <p className="my-2 text-4xl font-extrabold text-finland-800">
          {score}/{total}
        </p>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600">
          {score === total
            ? 'Kelimeleri cümle içinde doğru kullandınız.'
            : 'Yanlış cevaplar kart oturumunda yarın yeniden sorulur. Cümleyi bir kez sesli okuyun.'}
        </p>
        <button
          className="btn-secondary mt-4 text-xs"
          onClick={() => {
            setIndex(0)
            setPicked(null)
            setScore(0)
            setFinished(false)
          }}
        >
          <RotateCcw size={14} /> Tekrar
        </button>
      </div>
    )
  }

  const correct = picked !== null && picked === question.answer

  const choose = (option: string) => {
    if (picked !== null) return
    const isCorrect = option === question.answer
    setPicked(option)
    if (isCorrect) setScore((value) => value + 1)
    onAnswer(question.wordId, isCorrect)
  }

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true)
      onFinish(score, total)
      return
    }
    setIndex((value) => value + 1)
    setPicked(null)
  }

  return (
    <div className="card mx-auto max-w-2xl p-5">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
        <span>
          Soru {index + 1}/{total}
        </span>
        <span>Doğru: {score}</span>
      </div>
      <ProgressBar value={index} max={total} className="mb-5" />

      <p className="text-xs font-semibold uppercase tracking-wide text-finland-500">Cümleyi tamamlayın</p>
      <p className="fi-text mt-2 text-lg font-semibold leading-relaxed text-finland-950">{question.sentence}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.options.map((option) => {
          const isAnswer = option === question.answer
          const isPicked = option === picked
          const tone =
            picked === null
              ? 'border-frost bg-white text-finland-900 hover:bg-finland-50'
              : isAnswer
                ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                : isPicked
                  ? 'border-rose-300 bg-rose-50 text-rose-900'
                  : 'border-frost bg-white text-slate-400'
          return (
            <button
              key={option}
              type="button"
              onClick={() => choose(option)}
              disabled={picked !== null}
              aria-pressed={isPicked}
              className={`fi-text rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default ${tone}`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {picked !== null && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 rounded-xl border p-3 text-xs leading-relaxed ${
            correct ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <p className="flex items-center gap-1.5 font-bold">
            {correct ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
            {correct ? 'Doğru.' : `Doğru cevap: ${question.answer}`}
          </p>
          {!correct && <p className="mt-1">Cümlenin tamamını okuyun; kelimenin yerini ve ekini fark edin.</p>}
          {question.translation && <p className="mt-1 text-slate-600">Türkçe: {question.translation}</p>}
        </div>
      )}

      <div className="mt-4 flex justify-end">
        <button className="btn-primary text-xs" onClick={next} disabled={picked === null}>
          {index + 1 >= total ? 'Sonucu gör' : 'Sonraki soru'}
        </button>
      </div>
    </div>
  )
}
