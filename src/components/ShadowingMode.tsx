import { useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Eye, EyeOff, Play, Repeat2, SkipBack, SkipForward, XCircle } from 'lucide-react'
import type { ListeningTrack } from '../types'
import { normalizeAnswer } from '../lib/srs'
import { assetUrl } from '../lib/paths'

type Mode = 'shadow' | 'gap'

interface Token {
  text: string
  blank: boolean
}

function cleanWord(word: string): string {
  return word.replace(/[.,!?;:»«"“”()]/g, '')
}

/** Satirdaki bosluk birakilacak kelimeleri belirler. Ayni satir her zaman ayni bosluklari verir. */
function blankTokens(line: string): Token[] {
  const tokens = line.split(/\s+/).filter(Boolean)
  const usable = tokens
    .map((token, index) => ({ index, clean: cleanWord(token) }))
    .filter((item) => item.clean.length >= 4)
  const picks = new Set<number>()
  if (usable.length <= 3) {
    usable.forEach((item) => picks.add(item.index))
  } else {
    // Uc bosluk: basta, ortada ve sonda. Ayni satir her zaman ayni bosluklari verir.
    picks.add(usable[0].index)
    picks.add(usable[Math.floor(usable.length / 2)].index)
    picks.add(usable[usable.length - 1].index)
  }
  return tokens.map((text, index) => ({ text, blank: picks.has(index) }))
}

function expectedAnswers(tokens: Token[]): string[] {
  return tokens.filter((token) => token.blank).map((token) => cleanWord(token.text))
}

function mmss(value: number): string {
  // Kisa satirlarda saniye alti fark gorunmeli; "0:00–0:00" kafa karistiriyor.
  if (value < 10) return value.toFixed(1).replace('.', ',') + ' sn'
  return `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}`
}

/**
 * Golgeleme ve bosluk doldurma. Yalnizca satir zamanlamasi olan kayitlarda calisir.
 * Golgeleme: dinle, tekrar et, sonra metni ac. Bosluk doldurma: eksik kelimeleri yaz.
 */
export function ShadowingMode({ track }: { track: ListeningTrack }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const stopAt = useRef(0)
  const [mode, setMode] = useState<Mode>('shadow')
  const [position, setPosition] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [gapPosition, setGapPosition] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [checked, setChecked] = useState<null | { correct: number; total: number }>(null)

  const cues = useMemo(
    () => (track.cues && track.cues.length === track.transcript.length ? track.cues : null),
    [track.cues, track.transcript.length],
  )
  const usable = useMemo(() => (cues ? cues.map((cue, index) => (cue ? index : -1)).filter((index) => index >= 0) : []), [cues])

  // Bosluk doldurma icin en az uc kelimeli satirlar secilir; tek kelimelik satir anlamsiz kalir.
  const gapLines = useMemo(() => {
    const multi = usable.filter((index) => track.transcript[index].fi.trim().split(/\s+/).filter(Boolean).length >= 3)
    return multi.length ? multi : usable
  }, [track.transcript, usable])

  const tokens = useMemo(() => {
    const line = track.transcript[gapLines[gapPosition] ?? -1]
    return line ? blankTokens(line.fi) : []
  }, [track.transcript, gapLines, gapPosition])
  const expected = useMemo(() => expectedAnswers(tokens), [tokens])

  useEffect(() => {
    setMode('shadow')
    setPosition(0)
    setRevealed(false)
    setGapPosition(0)
    setAnswers([])
    setChecked(null)
    stopAt.current = 0
  }, [track.id])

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

  if (!cues || !usable.length) {
    return (
      <section className="card p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <Repeat2 size={15} /> Gölgeleme ve boşluk doldurma
        </h2>
        <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          Bu kayıt için satır zamanlaması yok; gölgeleme ve boşluk doldurma kullanılamaz. Transkripti açıp kaydı elle durdurabilirsiniz.
        </p>
      </section>
    )
  }

  const lineIndex = usable[position] ?? usable[0]
  const gapLineIndex = gapLines[Math.min(gapPosition, gapLines.length - 1)] ?? usable[0]
  const line = track.transcript[lineIndex]
  const gapLine = track.transcript[gapLineIndex]
  const cue = cues[lineIndex]
  const gapCue = cues[gapLineIndex]

  const playRange = (start?: number, end?: number) => {
    const audio = audioRef.current
    if (!audio || start === undefined || end === undefined) return
    audio.pause()
    audio.currentTime = start
    stopAt.current = end
    void audio.play().catch(() => undefined)
  }

  const step = (delta: number) => {
    setPosition((value) => Math.min(usable.length - 1, Math.max(0, value + delta)))
    setRevealed(false)
    audioRef.current?.pause()
    stopAt.current = 0
  }

  const checkGaps = () => {
    const correct = tokens.filter((token) => token.blank).reduce((count, token, index) => {
      const given = normalizeAnswer(answers[index] ?? '')
      return count + (given === normalizeAnswer(cleanWord(token.text)) ? 1 : 0)
    }, 0)
    setChecked({ correct, total: expected.length })
  }

  const resetGaps = () => {
    setAnswers([])
    setChecked(null)
  }

  const nextGapLine = () => {
    setGapPosition((value) => (value + 1) % gapLines.length)
    resetGaps()
    audioRef.current?.pause()
    stopAt.current = 0
  }

  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <Repeat2 size={15} /> Gölgeleme ve boşluk doldurma
        </h2>
        <div className="flex rounded-lg border border-frost p-0.5" role="tablist" aria-label="Çalışma modu">
          {(
            [
              { id: 'shadow' as Mode, label: 'Gölgeleme' },
              { id: 'gap' as Mode, label: 'Boşluk doldurma' },
            ]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${mode === tab.id ? 'bg-finland-700 text-white' : 'text-slate-600 hover:bg-finland-50'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <audio ref={audioRef} src={assetUrl(track.audio.src)} preload="none" />

      {mode === 'shadow' ? (
        <div className="mt-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              Satır {position + 1}/{usable.length}
              {cue && <span className="ml-2 text-slate-400">{mmss(cue.start)}–{mmss(cue.end)}</span>}
            </span>
            <span>Dinle → tekrar et → metni aç</span>
          </div>

          <div className="mt-3 rounded-xl border border-finland-100 bg-finland-50/40 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-finland-600">
              {track.transcript[lineIndex]?.speaker ?? 'Konuşmacı'}
            </p>
            {revealed ? (
              <div aria-live="polite">
                <p className="fi-text mt-1 text-base font-semibold text-finland-950">{line?.fi}</p>
                <p className="mt-1 text-xs text-slate-600">{line?.tr}</p>
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Önce yalnızca dinleyin. Duyduğunuz cümleyi yüksek sesle tekrar edin. Sonra metni açıp karşılaştırın.
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" className="btn-primary text-xs" onClick={() => playRange(cue?.start, cue?.end)}>
                <Play size={13} /> Satırı çal
              </button>
              <button
                type="button"
                className="btn-secondary text-xs"
                onClick={() => setRevealed((value) => !value)}
                aria-pressed={revealed}
              >
                {revealed ? <EyeOff size={13} /> : <Eye size={13} />}
                {revealed ? 'Metni gizle' : 'Metni göster'}
              </button>
              <div className="ml-auto flex items-center gap-1">
                <button type="button" className="btn-secondary px-2 py-1 text-[11px]" onClick={() => step(-1)} disabled={position === 0}>
                  <SkipBack size={13} /> Önceki
                </button>
                <button
                  type="button"
                  className="btn-secondary px-2 py-1 text-[11px]"
                  onClick={() => step(1)}
                  disabled={position >= usable.length - 1}
                >
                  Sonraki <SkipForward size={13} />
                </button>
              </div>
            </div>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
            Gölgeleme, duyduğunuz cümleyi aynı anda söyleme alıştırmasıdır. Anlamı bilmeden de tekrar edebilirsiniz; amaç ağzın Fince ritme alışması.
          </p>
        </div>
      ) : (
        <div className="mt-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              Satır {gapPosition + 1}/{gapLines.length}
              {gapCue && <span className="ml-2 text-slate-400">{mmss(gapCue.start)}–{mmss(gapCue.end)}</span>}
            </span>
            <button type="button" className="btn-secondary px-2 py-1 text-[11px]" onClick={nextGapLine}>
              Başka satır <SkipForward size={12} />
            </button>
          </div>

          <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-2 text-base leading-relaxed text-finland-950">
            {tokens.map((token, index) => {
              if (!token.blank) {
                return (
                  <span key={`${token.text}-${index}`} className="fi-text">
                    {token.text}
                  </span>
                )
              }
              const blankIndex = tokens.slice(0, index).filter((item) => item.blank).length
              return (
                <input
                  key={`blank-${index}`}
                  className="input fi-text inline-block w-28 px-2 py-1 text-sm sm:w-32"
                  value={answers[blankIndex] ?? ''}
                  onChange={(event) => {
                    const next = [...answers]
                    next[blankIndex] = event.target.value
                    setAnswers(next)
                    setChecked(null)
                  }}
                  aria-label={`Boşluk ${blankIndex + 1}`}
                  disabled={checked !== null}
                  autoComplete="off"
                  spellCheck={false}
                />
              )
            })}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className="btn-primary text-xs" onClick={() => playRange(gapCue?.start, gapCue?.end)}>
              <Play size={13} /> Satırı çal
            </button>
            {checked === null ? (
              <button
                type="button"
                className="btn-primary text-xs"
                onClick={checkGaps}
                disabled={answers.filter((a) => a.trim()).length === 0}
              >
                Kontrol et
              </button>
            ) : (
              <>
                <button type="button" className="btn-secondary text-xs" onClick={resetGaps}>
                  Yeniden dene
                </button>
                <button type="button" className="btn-primary text-xs" onClick={nextGapLine}>
                  Sonraki satır
                </button>
              </>
            )}
            <span className="text-[11px] text-slate-400">
              {expected.length > 0 ? `${expected.length} boşluk` : 'Bu satırda boşluk yok; başka satır seçin.'}
            </span>
          </div>

          <div aria-live="polite" className="mt-3">
            {checked && (
              <div
                className={`rounded-xl border p-3 text-xs ${
                  checked.correct === checked.total
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                <p className="flex items-center gap-1.5 font-bold">
                  {checked.correct === checked.total ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  {checked.correct}/{checked.total} doğru
                </p>
                <p className="fi-text mt-1 font-semibold">{gapLine?.fi}</p>
                <p className="mt-1 opacity-80">{gapLine?.tr}</p>
              </div>
            )}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
            Boşlukları duyduğunuz kelimelerle doldurun. Noktalama ve büyük harf önemli değil. Cevabı kontrol ettikten sonra tam cümleyi ve Türkçesini görürsünüz.
          </p>
        </div>
      )}
    </section>
  )
}
