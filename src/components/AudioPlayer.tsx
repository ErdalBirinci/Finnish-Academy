import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2 } from 'lucide-react'
import { hasFinnishVoice, isSpeechSupported, speak, stopSpeaking } from '../lib/speech'

export function SpeakButton({ text, label, rate = 0.9 }: { text: string; label?: string; rate?: number }) {
  const [playing, setPlaying] = useState(false)
  if (!isSpeechSupported()) return null
  return (
    <button
      type="button"
      onClick={() => {
        if (playing) {
          stopSpeaking()
          setPlaying(false)
        } else {
          speak(text, { rate, onStart: () => setPlaying(true), onEnd: () => setPlaying(false), onError: () => setPlaying(false) })
        }
      }}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-semibold text-finland-600 hover:bg-finland-50"
      aria-label={label ?? 'Fince telaffuzu dinle'}
      title={hasFinnishVoice() ? 'Telaffuzu dinle' : 'Fince ses paketi bulunamadı'}
    >
      {playing ? <Pause size={12} /> : <Volume2 size={12} />}
      {label ?? 'Dinle'}
    </button>
  )
}

export function AudioPlayer({
  text,
  title = 'Sesli dinle',
  compact = false,
}: {
  text: string
  title?: string
  compact?: boolean
}) {
  const [rate, setRate] = useState(0.9)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const textRef = useRef(text)
  textRef.current = text

  useEffect(() => {
    return () => stopSpeaking()
  }, [])

  useEffect(() => {
    setError(null)
  }, [text])

  const play = (overrideRate?: number) => {
    const r = overrideRate ?? rate
    setError(null)
    const ok = speak(textRef.current, {
      rate: r,
      onStart: () => setPlaying(true),
      onEnd: () => setPlaying(false),
      onError: (msg) => {
        setPlaying(false)
        setError(msg)
      },
    })
    if (!ok) setPlaying(false)
    if (textRef.current.length > 1500 && ok) setPlaying(true)
  }

  const stop = () => {
    stopSpeaking()
    setPlaying(false)
  }

  if (!isSpeechSupported()) {
    return <p className="text-xs text-amber-700">Bu tarayıcı sesli okumayı desteklemiyor. Chrome, Edge veya Safari deneyin.</p>
  }

  const noVoice = !hasFinnishVoice()

  return (
    <div className={`rounded-xl border border-finland-100 bg-finland-50/50 p-3 ${compact ? '' : 'sm:p-4'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-primary px-3 py-2" onClick={() => (playing ? stop() : play())} aria-label={playing ? 'Durdur' : 'Dinle'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? 'Durdur' : title}
        </button>
        <button className="btn-secondary px-3 py-2 text-xs" onClick={() => play(0.65)} title="Yavaş oynat">
          Yavaş (0.65x)
        </button>
        <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
          Hız
          <select
            className="rounded-lg border border-finland-200 bg-white px-2 py-1 text-xs"
            value={rate}
            onChange={(e) => {
              const r = Number(e.target.value)
              setRate(r)
              if (playing) play(r)
            }}
          >
            <option value={0.65}>0.65x</option>
            <option value={0.9}>0.9x</option>
            <option value={1.0}>1.0x</option>
            <option value={1.15}>1.15x</option>
          </select>
        </label>
        <span className="ml-auto flex items-center gap-1 text-[11px] text-slate-500">
          <Volume2 size={13} />
          {noVoice ? 'Sistemde Fince ses paketi bulunamadı' : 'Fince ses (fi-FI)'}
        </span>
      </div>
      {noVoice && (
        <p className="mt-2 text-[11px] leading-relaxed text-amber-800">
          Tarayıcı ayarlarından veya işletim sisteminden Fince (Suomi) ses paketi ekleyin. Ayarlar → Erişilebilirlik → Konuşulan içerik → Sesler yolunu kullanabilirsiniz.
        </p>
      )}
      {error && <p className="mt-2 text-[11px] text-rose-700">{error}</p>}
    </div>
  )
}
