import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Keyboard, Play, RotateCcw, XCircle } from 'lucide-react'
import type { ListeningTrack } from '../types'
import { similarity } from '../lib/srs'
import { assetUrl } from '../lib/paths'

const LINE_COUNT = 3
const PASS = 0.85

function pickLines(track: ListeningTrack): number[] {
  if (!track.cues) return []
  const usable = track.cues.map((cue, index) => (cue ? index : -1)).filter((index) => index >= 0)
  for (let i = usable.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[usable[i], usable[j]] = [usable[j], usable[i]]
  }
  return usable.slice(0, LINE_COUNT)
}

/** Dikte: kısa bir satırı dinleyip yazma alıştırması. Yalnızca satır zamanlaması olan kayıtta çalışır. */
export function Dictation({ track }: { track: ListeningTrack }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const stopAt = useRef(0)
  const [queue, setQueue] = useState<number[]>(() => pickLines(track))
  const [position, setPosition] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<{ ok: boolean; score: number } | null>(null)
  const [correctCount, setCorrectCount] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => {
      if (stopAt.current && audio.currentTime >= stopAt.current) {
        audio.pause()
        stopAt.current = 0
      }
    }
    audio.addEventListener('timeupdate', onTime)
    return () => audio.removeEventListener('timeupdate', onTime)
  }, [])

  const cues = track.cues && track.cues.length === track.transcript.length ? track.cues : null
  const finished = queue.length > 0 && position >= queue.length
  const currentIndex = queue[position]
  const current = currentIndex === undefined ? null : track.transcript[currentIndex]
  const currentCue = cues && currentIndex !== undefined ? cues[currentIndex] : null

  if (!cues || !queue.length) {
    return (
      <section className="card p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <Keyboard size={15} /> Dikte
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Bu kayıtta satır zamanlaması yok. Dikte için transkripti açıp kısa bir satırı seçin ve kaydı elle durdurun.
        </p>
      </section>
    )
  }

  const play = () => {
    const audio = audioRef.current
    if (!audio || !currentCue) return
    audio.currentTime = currentCue.start
    stopAt.current = currentCue.end
    void audio.play().catch(() => undefined)
  }

  const check = () => {
    if (!current) return
    const score = similarity(input, current.fi)
    const ok = score >= PASS
    setResult({ ok, score: Math.round(score * 100) })
    if (ok) setCorrectCount((value) => value + 1)
  }

  const next = () => {
    setPosition((value) => value + 1)
    setInput('')
    setResult(null)
    stopAt.current = 0
  }

  const restart = () => {
    setQueue(pickLines(track))
    setPosition(0)
    setInput('')
    setResult(null)
    setCorrectCount(0)
    stopAt.current = 0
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
        Kısa bir satırı dinleyin ve duyduğunuz Finceyi yazın. Noktalama ve büyük harf önemli değil.
      </p>
      <audio ref={audioRef} src={assetUrl(track.audio.src)} preload="none" />

      {finished ? (
        <div className="mt-4 rounded-xl border border-finland-100 bg-finland-50/60 p-4 text-center">
          <p className="text-3xl font-extrabold text-finland-800">
            {correctCount}/{queue.length}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {correctCount === queue.length
              ? 'Üç satırı da doğru yazdınız. Kaydı bir hız yukarıda tekrar deneyin.'
              : 'Yanlış satırları tekrar dinleyin. Transkriptte karşılaştırma yapabilirsiniz.'}
          </p>
          <button className="btn-secondary mt-3 text-xs" onClick={restart}>
            <RotateCcw size={13} /> Yeni dikte
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <button className="btn-primary text-xs" onClick={play}>
            <Play size={13} /> Satırı dinle
          </button>
          <input
            className="input fi-text mt-3"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && result === null && input.trim()) check()
            }}
            placeholder="Duyduğunuz Fince cümleyi yazın…"
            aria-label="Dikte cevabı"
            disabled={result !== null}
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {result === null ? (
              <button className="btn-primary text-xs" onClick={check} disabled={!input.trim()}>
                Kontrol et
              </button>
            ) : (
              <button className="btn-primary text-xs" onClick={next}>
                {position + 1 >= queue.length ? 'Bitir' : 'Sonraki satır'}
              </button>
            )}
            {currentCue && (
              <span className="text-[11px] text-slate-400">
                Satır süresi {Math.max(1, Math.round(currentCue.end - currentCue.start))} saniye
              </span>
            )}
          </div>

          {result && current && (
            <div
              className={`mt-3 rounded-xl border p-3 text-xs ${
                result.ok ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              <p className="flex items-center gap-1.5 font-bold">
                {result.ok ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                {result.ok ? 'Doğru' : `Benzerlik %${result.score}`}
              </p>
              <p className="fi-text mt-1 font-semibold">{current.fi}</p>
              <p className="mt-1 opacity-80">{current.tr}</p>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
