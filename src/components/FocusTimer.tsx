// Üst çubukta küçük odak zamanlayıcısı. Sayfa yenilenirse koşan oturum
// localStorage'daki bitiş zamanından geri yüklenir. Bitince otomatik kayıt
// yapılmaz; kullanıcı "Günlük oturuma ekle" düğmesine basar.
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw, Timer, Volume2, VolumeX, X } from 'lucide-react'
import { useAcademy } from '../lib/store'
import {
  DEFAULT_FOCUS,
  FOCUS_KEY,
  FOCUS_PRESETS,
  clampPreset,
  formatClock,
  parseStoredFocus,
  progressRatio,
  remainingMs,
  type FocusPreset,
} from '../lib/focus'

function beep() {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = 880
    gain.gain.value = 0.04
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.15)
    window.setTimeout(() => void ctx.close(), 600)
  } catch {
    // Ses desteklenmiyorsa sessiz devam et.
  }
}

export function FocusTimer() {
  const { logDailySession } = useAcademy()
  const [preset, setPreset] = useState<FocusPreset>(DEFAULT_FOCUS.preset)
  const [remaining, setRemaining] = useState(DEFAULT_FOCUS.preset * 60_000)
  const [endsAt, setEndsAt] = useState<number | null>(null)
  const [sound, setSound] = useState(false)
  const [finished, setFinished] = useState(false)
  const [logged, setLogged] = useState(false)
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const doneRef = useRef(false)

  const running = endsAt !== null
  const total = preset * 60_000

  const persist = (next: { preset: FocusPreset; endsAt: number | null; sound: boolean }) => {
    try {
      localStorage.setItem(FOCUS_KEY, JSON.stringify(next))
    } catch {
      // Depolama kapalıysa zamanlayıcı yine çalışır.
    }
  }

  // İlk açılış: yarım kalan veya bitmiş oturumu geri yükle.
  useEffect(() => {
    const stored = parseStoredFocus(localStorage.getItem(FOCUS_KEY))
    setPreset(stored.preset)
    setSound(stored.sound)
    if (stored.endsAt && stored.endsAt > Date.now()) {
      setEndsAt(stored.endsAt)
      setRemaining(remainingMs(stored.endsAt, Date.now()))
      return
    }
    if (stored.endsAt) {
      doneRef.current = true
      setRemaining(0)
      setFinished(true)
      setOpen(true)
      return
    }
    setRemaining(stored.preset * 60_000)
  }, [])

  // Koşarken saniyede bir güncelle; bitince bir kez sonuç üret.
  useEffect(() => {
    if (!endsAt) return
    const tick = () => {
      const left = remainingMs(endsAt, Date.now())
      setRemaining(left)
      if (left <= 0 && !doneRef.current) {
        doneRef.current = true
        setEndsAt(null)
        setFinished(true)
        setLogged(false)
        setOpen(true)
        persist({ preset, endsAt: null, sound })
        if (sound) beep()
      }
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [endsAt, preset, sound])

  // Escape ile kapat; dışına tıklanınca da kapan.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node
      if (panelRef.current?.contains(target) || toggleRef.current?.contains(target)) return
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onPointer)
    }
  }, [open])

  const start = () => {
    const base = finished || remaining <= 0 ? preset * 60_000 : remaining
    const end = Date.now() + base
    doneRef.current = false
    setFinished(false)
    setLogged(false)
    setRemaining(base)
    setEndsAt(end)
    persist({ preset, endsAt: end, sound })
  }

  const pause = () => {
    const left = remainingMs(endsAt, Date.now())
    setEndsAt(null)
    setRemaining(left)
    persist({ preset, endsAt: null, sound })
  }

  const reset = () => {
    doneRef.current = false
    setEndsAt(null)
    setFinished(false)
    setLogged(false)
    setRemaining(preset * 60_000)
    persist({ preset, endsAt: null, sound })
  }

  const choosePreset = (next: number) => {
    const value = clampPreset(next)
    if (running) return
    setPreset(value)
    setRemaining(value * 60_000)
    setFinished(false)
    setLogged(false)
    persist({ preset: value, endsAt: null, sound })
  }

  const toggleSound = () => {
    const next = !sound
    setSound(next)
    persist({ preset, endsAt, sound: next })
  }

  const addToDaily = () => {
    if (logged) return
    logDailySession(['focus'])
    setLogged(true)
  }

  const progress = progressRatio(remaining, total)

  return (
    <div className="relative shrink-0">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Odak zamanlayıcısı"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-lg border border-frost px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
      >
        <Timer size={14} />
        {running ? <span className="tabular-nums">{formatClock(remaining)}</span> : <span className="hidden sm:inline">Odak</span>}
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Odak zamanlayıcısı"
          className="fixed right-3 top-[4.25rem] z-40 w-[min(18rem,calc(100vw-1.5rem))] rounded-2xl border border-frost bg-white p-4 shadow-lg"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-finland-950">Odak modu</p>
              <p className="mt-0.5 text-[11px] text-slate-500">Kesintisiz çalışma için kısa sayaç.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Zamanlayıcıyı kapat" className="rounded-md p-1 text-slate-400 hover:bg-slate-100">
              <X size={15} />
            </button>
          </div>

          <p className="mt-3 text-center text-3xl font-extrabold tabular-nums text-finland-950">{formatClock(remaining)}</p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-finland-50" aria-hidden="true">
            <div className="h-full rounded-full bg-finland-600 transition-all duration-500" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {FOCUS_PRESETS.map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => choosePreset(minutes)}
                disabled={running}
                aria-pressed={preset === minutes}
                className={`rounded-lg border py-1.5 text-xs font-semibold ${
                  preset === minutes ? 'border-finland-600 bg-finland-50 text-finland-800' : 'border-frost text-slate-600 hover:bg-slate-50'
                } disabled:opacity-60`}
              >
                {minutes} dk
              </button>
            ))}
          </div>

          <div className="mt-2 flex gap-1.5">
            <button type="button" onClick={running ? pause : start} className="btn-primary flex-1 !px-3 !py-2 text-xs">
              {running ? <Pause size={14} /> : <Play size={14} />}
              {running ? 'Duraklat' : 'Başlat'}
            </button>
            <button type="button" onClick={reset} className="btn-secondary !px-3 !py-2 text-xs" aria-label="Zamanlayıcıyı sıfırla">
              <RotateCcw size={14} />
            </button>
          </div>

          <label className="mt-3 flex items-center gap-2 text-[11px] font-medium text-slate-600">
            <input type="checkbox" checked={sound} onChange={toggleSound} />
            {sound ? <Volume2 size={13} /> : <VolumeX size={13} />}
            Bitişte kısa ses çal
          </label>

          <div aria-live="polite" className="mt-3">
            {finished && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-[11px] text-emerald-900">
                <p className="font-semibold">Oturum tamamlandı.</p>
                <button
                  type="button"
                  onClick={addToDaily}
                  disabled={logged}
                  className="mt-1.5 w-full rounded-lg bg-emerald-700 px-2 py-1.5 text-[11px] font-semibold text-white disabled:opacity-60"
                >
                  {logged ? 'Günlük oturuma eklendi' : 'Günlük oturuma ekle'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
