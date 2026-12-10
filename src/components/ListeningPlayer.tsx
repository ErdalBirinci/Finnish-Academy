import { useEffect, useRef, useState } from 'react'
import { Gauge, Repeat, SkipBack, SkipForward } from 'lucide-react'
import type { ListeningTrack } from '../types'
import { SpeakButton } from './AudioPlayer'
import { assetUrl } from '../lib/paths'

const rates = [0.6, 0.75, 0.9, 1, 1.15, 1.3]

function mmss(value: number) {
  return `${Math.floor(value / 60)}:${String(Math.round(value % 60)).padStart(2, '0')}`
}

/** Gerçek kayıt oynatıcısı: hız, 5 saniyelik döngü, cümle cümle tekrar ve karaoke. */
export function ListeningPlayer({
  track,
  showTurkish,
  onToggleTurkish,
}: {
  track: ListeningTrack
  showTurkish: boolean
  onToggleTurkish: () => void
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [rate, setRate] = useState(1)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [focusIndex, setFocusIndex] = useState<number | null>(null)
  const [lineLoop, setLineLoop] = useState(false)
  const [loop, setLoop] = useState<{ start: number; end: number } | null>(null)

  const cues = track.cues && track.cues.length === track.transcript.length ? track.cues : null

  useEffect(() => {
    setActiveIndex(-1)
    setFocusIndex(null)
    setLineLoop(false)
    setLoop(null)
    setRate(1)
  }, [track.id])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.playbackRate = rate
  }, [rate])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => {
      const time = audio.currentTime
      if (loop && time >= loop.end) {
        audio.currentTime = loop.start
        return
      }
      if (!cues) return
      const index = cues.findIndex((cue) => !!cue && time >= cue.start && time < cue.end)
      setActiveIndex(index)
      if (lineLoop && focusIndex !== null) {
        const cue = cues[focusIndex]
        if (cue && time >= cue.end) audio.currentTime = cue.start
      }
    }
    audio.addEventListener('timeupdate', onTime)
    return () => audio.removeEventListener('timeupdate', onTime)
  }, [cues, loop, lineLoop, focusIndex])

  const playLine = (index: number) => {
    const audio = audioRef.current
    const cue = cues?.[index]
    if (!audio || !cue) return
    setFocusIndex(index)
    audio.currentTime = cue.start
    void audio.play().catch(() => undefined)
  }

  const stepLine = (delta: number) => {
    if (!cues) return
    const base = focusIndex ?? (activeIndex >= 0 ? activeIndex : 0)
    playLine(Math.min(cues.length - 1, Math.max(0, base + delta)))
  }

  const startLoop = () => {
    const audio = audioRef.current
    if (!audio) return
    const start = Math.max(0, audio.currentTime)
    setLoop({ start, end: Math.min(track.audio.durationSec, start + 5) })
    setLineLoop(false)
  }

  return (
    <section className="card p-5">
      <audio ref={audioRef} controls preload="metadata" src={assetUrl(track.audio.src)} className="w-full">
        Tarayıcınız ses oynatmayı desteklemiyor.
      </audio>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <Gauge size={13} />
          Hız
          <select
            className="rounded-lg border border-frost bg-white px-2 py-1 text-xs font-semibold text-finland-900"
            value={rate}
            onChange={(event) => setRate(Number(event.target.value))}
            aria-label="Oynatma hızı"
          >
            {rates.map((value) => (
              <option key={value} value={value}>
                {value}x
              </option>
            ))}
          </select>
        </label>

        {cues ? (
          <>
            <div className="flex items-center gap-1">
              <button className="btn-secondary px-2 py-1 text-[11px]" onClick={() => stepLine(-1)}>
                <SkipBack size={13} /> Önceki satır
              </button>
              <button className="btn-secondary px-2 py-1 text-[11px]" onClick={() => stepLine(1)}>
                Sonraki satır <SkipForward size={13} />
              </button>
            </div>
            <button
              className={`${lineLoop ? 'btn-primary' : 'btn-secondary'} px-2 py-1 text-[11px]`}
              aria-pressed={lineLoop}
              onClick={() => {
                if (!lineLoop && focusIndex === null) playLine(0)
                setLineLoop((value) => !value)
                setLoop(null)
              }}
            >
              <Repeat size={13} /> Cümle tekrarı
            </button>
          </>
        ) : (
          <span className="text-[11px] text-slate-400">Bu kayıtta satır zamanlaması yok.</span>
        )}

        <div className="ml-auto flex items-center gap-1">
          <button className="btn-secondary px-2 py-1 text-[11px]" onClick={startLoop} title="Şu andan itibaren 5 saniyeyi tekrarla">
            5 sn döngü
          </button>
          {loop && (
            <>
              <span className="text-[11px] tabular-nums text-slate-500">
                {mmss(loop.start)}–{mmss(loop.end)}
              </span>
              <button className="btn-ghost px-2 py-1 text-[11px]" onClick={() => setLoop(null)}>
                Kapat
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-frost pt-3">
        <h2 className="text-sm font-bold text-finland-950">Transkript ve çeviri</h2>
        <button className="text-xs font-semibold text-finland-700 hover:underline" onClick={onToggleTurkish}>
          {showTurkish ? 'Türkçeyi gizle' : 'Türkçeyi göster'}
        </button>
      </div>
      {track.transcriptNote && (
        <p className="mt-2 rounded-lg bg-slate-50 p-2 text-[11px] leading-relaxed text-slate-500">{track.transcriptNote}</p>
      )}
      {cues && (
        <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
          Bir satıra dokunun: ses o satırdan başlar. “Cümle tekrarı” açıkken satır kendi kendine tekrarlanır.
        </p>
      )}

      <ul className="mt-3 space-y-2">
        {track.transcript.map((line, index) => {
          const cue = cues?.[index]
          const isActive = index === activeIndex
          const isFocus = index === focusIndex
          const body = (
            <>
              {line.speaker && (
                <span className="mt-0.5 shrink-0 rounded-md bg-finland-100 px-1.5 py-0.5 text-[10px] font-bold text-finland-700">
                  {line.speaker}
                </span>
              )}
              <span className="min-w-0">
                <span className="fi-text block text-sm font-medium text-finland-950">{line.fi}</span>
                {showTurkish && <span className="mt-1 block text-xs text-slate-500">{line.tr}</span>}
              </span>
            </>
          )
          return (
            <li
              key={index}
              className={`rounded-xl border p-3 transition-colors ${
                isActive ? 'border-finland-400 bg-finland-50' : 'border-frost bg-white'
              } ${isFocus ? 'ring-1 ring-finland-300' : ''}`}
            >
              <div className="flex items-start gap-2">
                {cue ? (
                  <button
                    onClick={() => playLine(index)}
                    className="flex min-w-0 flex-1 items-start gap-2 text-left"
                    aria-label={`${index + 1}. satırı dinle`}
                  >
                    {body}
                  </button>
                ) : (
                  <div className="flex min-w-0 flex-1 items-start gap-2">{body}</div>
                )}
                <span className="ml-auto shrink-0">
                  <SpeakButton text={line.fi} label="" />
                </span>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
        Seslendiren: {track.audio.credit}. Lisans: {track.audio.license}.{' '}
        <a
          href={track.audio.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-finland-700 hover:underline"
        >
          Kaynağı aç
        </a>
      </p>
    </section>
  )
}
