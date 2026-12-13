import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { Exercise } from '../types'
import { normalizeAnswer, shuffle, similarity } from '../lib/srs'
import { exerciseSignature } from '../lib/quiz'
import { ProgressBar } from './ui'
import { ReportProblemButton } from './ReportProblemButton'

interface QuizProps {
  exercises: Exercise[]
  title?: string
  onComplete: (score: number, total: number) => void
  onMistake?: (tag: string) => void
  /** Yanlis cevaplanan alistirmanin tamamini bildirir (hata defteri icin). */
  onWrong?: (exercise: Exercise) => void
  finishLabel?: string
}

export function Quiz({ exercises, title, onComplete, onMistake, onWrong, finishLabel }: QuizProps) {
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [ordered, setOrdered] = useState<string[]>([])
  const [checked, setChecked] = useState<null | boolean>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  // Alıştırma kümesi değişince (başka ders/oturum adımı) eski sonuç ekranı kalmasın.
  const signature = exerciseSignature(exercises)
  const [activeSignature, setActiveSignature] = useState(signature)
  if (signature !== activeSignature) {
    setActiveSignature(signature)
    setIndex(0)
    setInput('')
    setSelected(null)
    setOrdered([])
    setChecked(null)
    setScore(0)
    setFinished(false)
  }

  const ex = exercises[index]
  const tokenPool = useMemo(() => {
    if (!ex || ex.type !== 'order') return []
    const answer = Array.isArray(ex.answer) ? ex.answer : String(ex.answer).split(' ')
    return shuffle(answer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, exercises])

  if (!exercises.length) {
    return <p className="text-sm text-slate-500">Bu bölümde alıştırma yok.</p>
  }

  if (finished) {
    const pct = Math.round((score / exercises.length) * 100)
    return (
      <div className="card p-6 text-center">
        <p className="text-sm font-semibold text-slate-500">{title ?? 'Alıştırma sonucu'}</p>
        <p className="my-2 text-5xl font-extrabold text-finland-800">{pct}%</p>
        <p className="text-sm text-slate-600">
          {score} / {exercises.length} doğru
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
          {pct >= 80
            ? 'Bu konu sizin için sağlam. Bir sonraki derse geçebilirsiniz.'
            : pct >= 50
              ? 'Temel oturmuş, ama hataları tekrar edin. Açıklamaları yeniden okuyun.'
              : 'Konuyu tekrar çalışmak iyi olur. Ders metnine dönüp örnekleri inceleyin.'}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <button
            className="btn-secondary"
            onClick={() => {
              setIndex(0)
              setInput('')
              setSelected(null)
              setOrdered([])
              setChecked(null)
              setScore(0)
              setFinished(false)
            }}
          >
            <RotateCcw size={15} /> Tekrar çöz
          </button>
          <button className="btn-primary" onClick={() => onComplete(score, exercises.length)}>
            {finishLabel ?? 'Sonucu kaydet'}
          </button>
        </div>
      </div>
    )
  }

  const correctAnswer = Array.isArray(ex.answer) ? ex.answer.join(' ') : ex.answer

  const isCorrect = (): boolean => {
    if (ex.type === 'multiple-choice' || ex.type === 'true-false') {
      return selected === String(ex.answer)
    }
    if (ex.type === 'order') {
      return normalizeAnswer(ordered.join(' ')) === normalizeAnswer(correctAnswer)
    }
    return similarity(input, correctAnswer) >= 0.82
  }

  const check = () => {
    const ok = isCorrect()
    setChecked(ok)
    if (ok) setScore((s) => s + 1)
    else {
      onMistake?.(ex.type)
      onWrong?.(ex)
    }
  }

  const next = () => {
    if (index + 1 >= exercises.length) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setInput('')
    setSelected(null)
    setOrdered([])
    setChecked(null)
  }

  const canCheck =
    checked === null &&
    (ex.type === 'multiple-choice' || ex.type === 'true-false'
      ? selected !== null
      : ex.type === 'order'
        ? ordered.length > 0
        : input.trim().length > 0)

  return (
    <div className="card p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-wider text-finland-500">
          {title ?? 'Alıştırma'} · {index + 1}/{exercises.length}
        </p>
        <span className="text-xs font-semibold text-slate-500">Doğru: {score}</span>
      </div>
      <ProgressBar value={index} max={exercises.length} className="mb-5" />

      <p className="mb-2 text-sm font-semibold text-finland-950">{ex.prompt}</p>
      {ex.finnish && (
        <p className="mb-4 rounded-xl bg-finland-50/70 px-3 py-2.5 text-base font-medium text-finland-900">{ex.finnish}</p>
      )}

      {(ex.type === 'multiple-choice' || ex.type === 'true-false') && (
        <div className="space-y-2">
          {(ex.options ?? []).map((opt) => {
            const isSel = selected === opt
            const showState = checked !== null
            const isRight = opt === String(ex.answer)
            return (
              <button
                key={opt}
                disabled={checked !== null}
                onClick={() => setSelected(opt)}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${
                  showState && isRight
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : showState && isSel
                      ? 'border-rose-300 bg-rose-50 text-rose-900'
                      : isSel
                        ? 'border-finland-500 bg-finland-50 text-finland-900'
                        : 'border-finland-100 bg-white hover:bg-finland-50/60'
                }`}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-current/20 text-xs font-bold">
                  {String.fromCharCode(65 + (ex.options ?? []).indexOf(opt))}
                </span>
                {opt}
              </button>
            )
          })}
        </div>
      )}

      {ex.type === 'order' && (
        <div>
          <div className="mb-2 min-h-[52px] rounded-xl border border-dashed border-finland-200 bg-finland-50/40 p-2">
            {ordered.length === 0 ? (
              <p className="p-1 text-xs text-slate-500">Kelimelere sırayla dokunun.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {ordered.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    disabled={checked !== null}
                    onClick={() => setOrdered(ordered.filter((_, idx) => idx !== i))}
                    className="rounded-lg bg-finland-700 px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    {w}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tokenPool
              .filter((w) => ordered.filter((o) => o === w).length < tokenPool.filter((t) => t === w).length)
              .map((w, i) => (
                <button
                  key={`${w}-${i}`}
                  disabled={checked !== null}
                  onClick={() => setOrdered([...ordered, w])}
                  className="rounded-lg border border-finland-200 bg-white px-2.5 py-1 text-xs font-medium text-finland-800 hover:bg-finland-50"
                >
                  {w}
                </button>
              ))}
          </div>
        </div>
      )}

      {(ex.type === 'fill-blank' || ex.type === 'translate' || ex.type === 'match') && (
        <input
          className="input fi-text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={checked !== null}
          placeholder={ex.type === 'translate' ? 'Fince yazın…' : 'Eksik kelimeyi yazın…'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && checked === null && canCheck) check()
          }}
          aria-label="Cevap"
        />
      )}

      {checked !== null && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 rounded-xl border p-3 text-sm ${
            checked ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <p className="mb-1 flex items-center gap-1.5 font-bold">
            {checked ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
            {checked ? 'Doğru' : 'Doğru cevap: ' + correctAnswer}
          </p>
          <p className="text-xs leading-relaxed">{ex.explanation}</p>
        </div>
      )}

      <div className="mt-4 flex justify-end gap-2">
        {checked === null ? (
          <button className="btn-primary" disabled={!canCheck} onClick={check}>
            Kontrol et
          </button>
        ) : (
          <button className="btn-primary" onClick={next}>
            {index + 1 >= exercises.length ? 'Bitir' : 'Sonraki'}
          </button>
        )}
      </div>
      <ReportProblemButton exercise={ex} source={title ?? 'Alıştırma'} />
    </div>
  )
}
