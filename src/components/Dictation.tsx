import { useRef, useState } from 'react'
import { CheckCircle2, Keyboard, Play, RotateCcw, Turtle, XCircle } from 'lucide-react'
import type { ListeningTrack } from '../types'
import { shuffle } from '../lib/srs'
import {
  blankWord,
  dictationScore,
  dictationSummary,
  diffSentence,
  isPerfectDictation,
  matchStudyWord,
  type CharPart,
  type WordDiff,
} from '../lib/dictation'
import { useAcademy } from '../lib/store'
import { allStudyWords } from '../lib/vocab'
import { speak } from '../lib/speech'
import { insertChar } from '../lib/typing'
import { FiCharBar } from './FiCharBar'

const LINE_COUNT = 5

/** En az üç kelimeli satırlardan rastgele dikte listesi. */
function pickLines(track: ListeningTrack): number[] {
  const pool = track.transcript
    .map((line, index) => ({ index, words: line.fi.trim().split(/\s+/).filter(Boolean).length }))
    .filter((line) => line.words >= 3)
    .map((line) => line.index)
  const usable = pool.length ? pool : track.transcript.map((_, index) => index)
  return shuffle(usable).slice(0, LINE_COUNT)
}

/** Farklı harfleri sarı zeminle işaretler. */
function CharLine({ parts }: { parts: CharPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.diff ? (
          <mark key={index} className="rounded-sm bg-amber-200 px-0.5 text-amber-950">
            {part.char}
          </mark>
        ) : (
          <span key={index}>{part.char}</span>
        ),
      )}
    </>
  )
}

function wordClass(word: WordDiff, line: 'typed' | 'target'): string {
  if (word.status === 'ok') return 'text-emerald-700'
  if (word.status === 'missing') return 'text-amber-800 underline decoration-dotted decoration-2 underline-offset-2'
  if (word.status === 'extra') return 'text-rose-500 line-through'
  return line === 'typed' ? 'text-rose-700' : 'text-amber-900'
}

/**
 * Dikte: cümle sesli okunur, kullanıcı yazar, harf ve ek farkları işaretlenir.
 * Ses, tarayıcının Fince seslendirmesiyle üretilir; kayıt gerekmez.
 */
export function Dictation({ track }: { track: ListeningTrack }) {
  const { data, recordMistakeItem, recordWord } = useAcademy()
  const lines = track.transcript
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [queue, setQueue] = useState<number[]>(() => pickLines(track))
  const [position, setPosition] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ words: WordDiff[]; score: number; perfect: boolean } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState<{ notebook: number; review: number } | null>(null)
  const [correctCount, setCorrectCount] = useState(0)

  const finished = queue.length > 0 && position >= queue.length
  const current = lines[queue[position]]

  const play = (rate: number) => {
    if (!current) return
    setError(null)
    const started = speak(current.fi, {
      rate,
      onError: (message) => setError(message),
    })
    if (!started) setError('Bu tarayıcı sesli okumayı desteklemiyor.')
  }

  const insert = (char: string) => {
    const element = inputRef.current
    const next = insertChar(input, element?.selectionStart ?? null, element?.selectionEnd ?? null, char)
    setInput(next.value)
    requestAnimationFrame(() => {
      element?.focus()
      element?.setSelectionRange(next.caret, next.caret)
    })
  }

  const check = () => {
    if (!current) return
    const words = diffSentence(current.fi, input)
    const perfect = isPerfectDictation(words)
    setResult({ words, score: dictationScore(words), perfect })
    if (perfect) {
      setCorrectCount((value) => value + 1)
      setSaved(null)
      return
    }

    // Yanlış yazılan kelimeler hata defterine ve kelime tekrarına girer.
    const study = allStudyWords(data)
    const wrong = words.filter((word) => word.status !== 'ok' && word.status !== 'extra' && word.target)
    const seen = new Set<string>()
    let review = 0
    for (const word of wrong) {
      if (seen.has(word.target)) continue
      seen.add(word.target)
      const blanked = blankWord(current.fi, word.target)
      // Cümle tek kelimeyse boşluk ipucu vermez; Türkçe karşılığı kullanılır.
      const clue = blanked.replace(/[_\s.,!?;:]/g, '').length > 0 ? blanked : `boşluk — ${current.tr}`
      recordMistakeItem(`Dinleme · Dikte · ${track.title}`, '/dinleme', {
        id: `dikte-${track.id}-${word.target}`,
        type: 'fill-blank',
        prompt: 'Dikte: eksik kelimeyi doğru yazın',
        finnish: clue,
        answer: word.target,
        explanation: `Doğrusu: ${word.target}. Cümle: ${current.fi} — ${current.tr}`,
      })
      const match = matchStudyWord(word.target, study)
      if (match) {
        recordWord(match.id, false)
        review += 1
      }
    }
    setSaved({ notebook: seen.size, review })
  }

  const next = () => {
    setPosition((value) => value + 1)
    setInput('')
    setResult(null)
    setError(null)
    setSaved(null)
  }

  const restart = () => {
    setQueue(pickLines(track))
    setPosition(0)
    setInput('')
    setResult(null)
    setError(null)
    setSaved(null)
    setCorrectCount(0)
  }

  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <Keyboard size={15} /> Dikte
        </h2>
        <span className="text-xs font-semibold text-slate-500">
          {finished ? 'Bitti' : `${position + 1}/${queue.length}`} · doğru {correctCount}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        Cümle sesli okunur. Duyduğunuz Finceyi yazın; harf ve ek farkları işaretlenir. Noktalama ve büyük harf önemli değil.
      </p>

      {finished ? (
        <div className="mt-4 rounded-xl border border-finland-100 bg-finland-50/60 p-4 text-center">
          <p className="text-3xl font-extrabold text-finland-800">
            {correctCount}/{queue.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {correctCount === queue.length
              ? 'Hepsi tam doğru. Yeni bir dikte turu deneyin.'
              : 'Yanlış cümleleri bir kez daha dinleyin. Harf işaretleri nerede kaybettiğinizi gösterir.'}
          </p>
          <button className="btn-secondary mt-3 text-xs" onClick={restart}>
            <RotateCcw size={13} /> Yeni dikte
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-primary text-xs" onClick={() => play(0.9)}>
              <Play size={13} /> Cümleyi dinle
            </button>
            <button className="btn-secondary text-xs" onClick={() => play(0.65)}>
              <Turtle size={13} /> Yavaş dinle
            </button>

          </div>

          <input
            ref={inputRef}
            className="input fi-text mt-3"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return
              if (result === null && input.trim()) check()
              else if (result !== null) next()
            }}
            placeholder="Duyduğunuz Fince cümleyi yazın…"
            aria-label="Dikte cevabı"
            disabled={result !== null}
            autoComplete="off"
            spellCheck={false}
          />
          <FiCharBar onInsert={insert} className="mt-1.5" />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {result === null ? (
              <button className="btn-primary text-xs" onClick={check} disabled={!input.trim()}>
                Kontrol et
              </button>
            ) : (
              <>
                <button
                  className="btn-secondary text-xs"
                  onClick={() => {
                    setResult(null)
                    setInput('')
                    setSaved(null)
                  }}
                >
                  <RotateCcw size={13} /> Tekrar dene
                </button>
                <button className="btn-primary text-xs" onClick={next}>
                  {position + 1 >= queue.length ? 'Bitir' : 'Sonraki cümle'}
                </button>
              </>
            )}
            {error && <span className="text-[11px] font-medium text-rose-700">{error}</span>}
          </div>

          <div aria-live="polite">
            {result && current && (
              <div
                className={`mt-3 rounded-xl border p-3 text-xs ${
                  result.perfect
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                <p className="flex flex-wrap items-center gap-1.5 font-bold">
                  {result.perfect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {result.perfect ? 'Tam doğru' : `Puan %${result.score}`}
                  <span className="font-normal opacity-80">· {dictationSummary(result.words)}</span>
                </p>

                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide opacity-70">Sizin yazdığınız</p>
                <p className="fi-text mt-0.5 text-sm leading-relaxed">
                  {result.words
                    .filter((word) => word.status !== 'missing')
                    .map((word, index) => (
                      <span key={`typed-${index}`}>
                        {index > 0 && ' '}
                        <span className={wordClass(word, 'typed')}>
                          {word.status === 'letter' ? <CharLine parts={word.typedChars} /> : word.typed}
                        </span>
                      </span>
                    ))}
                </p>

                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide opacity-70">Doğrusu</p>
                <p className="fi-text mt-0.5 text-sm font-semibold leading-relaxed">
                  {result.words
                    .filter((word) => word.status !== 'extra')
                    .map((word, index) => (
                      <span key={`target-${index}`}>
                        {index > 0 && ' '}
                        <span className={wordClass(word, 'target')}>
                          {word.status === 'letter' ? <CharLine parts={word.targetChars} /> : word.target}
                        </span>
                      </span>
                    ))}
                </p>

                <p className="mt-1 opacity-80">{current.tr}</p>
                <p className="mt-2 text-[11px] leading-relaxed opacity-70">
                  Sarı harf = farklı yazılmış harf veya ek. Üstü çizili kelime = fazla. Noktalı kelime = eksik.
                </p>
                {saved && saved.notebook > 0 && (
                  <p className="mt-1 text-[11px] font-semibold">
                    {saved.notebook} kelime hata defterine eklendi.
                    {saved.review > 0 && ` ${saved.review} kelime kelime tekrarına girdi.`}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
