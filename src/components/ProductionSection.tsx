import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Mic, RotateCcw, Square, Trash2 } from 'lucide-react'
import type { ProductionTask } from '../types'
import { analyzeWritingLocal } from '../lib/writing'
import { countWords } from '../lib/writing'
import { ProgressBar } from './ui'
import { SpeakButton } from './AudioPlayer'

const MAX_RECORD_SECONDS = 60

interface Props {
  tasks: ProductionTask[]
  skill: 'writing' | 'speaking'
  onComplete: (score: number, total: number) => void
}

/** YKI yazma ve konusma bolumleri icin serbest uretim calismasi. */
export function ProductionSection({ tasks, skill, onComplete }: Props) {
  const [index, setIndex] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const task = tasks[index]

  const advance = (score: number) => {
    const next = [...scores, Math.max(0, Math.min(100, Math.round(score)))]
    setScores(next)
    if (index + 1 >= tasks.length) {
      const total = next.reduce((sum, value) => sum + value, 0)
      onComplete(total, next.length * 100)
    } else {
      setIndex(index + 1)
    }
  }

  if (!task) return null

  return (
    <div className="space-y-3">
      <div className="card p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span>
            Görev {index + 1}/{tasks.length} · {skill === 'writing' ? 'Yazma' : 'Konuşma'}
          </span>
          <span>{scores.length > 0 ? `Önceki ortalama: ${Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)}/100` : 'Üretim görevi'}</span>
        </div>
        <ProgressBar value={index} max={tasks.length} />
        <h2 className="mt-3 text-base font-bold text-finland-950">{task.title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{task.promptTr}</p>
        {task.contextFi && <p className="mt-2 rounded-xl bg-finland-50/70 px-3 py-2 text-sm text-finland-900">{task.contextFi}</p>}
      </div>

      {skill === 'writing' ? (
        <WritingTask key={task.id} task={task} onSubmit={advance} />
      ) : (
        <SpeakingTask key={task.id} task={task} onSubmit={advance} />
      )}

      <p className="text-[11px] leading-relaxed text-slate-400">
        Bu bölümdeki cevaplar cihazınızda kalır. Konuşma kayıtları sunucuya gönderilmez. Puan, sizin kontrol listenize ve yerel
        metin analizine dayanır; resmî YKI değerlendirmesi değildir.
      </p>
    </div>
  )
}

function WritingTask({ task, onSubmit }: { task: ProductionTask; onSubmit: (score: number) => void }) {
  const [text, setText] = useState('')
  const [analysis, setAnalysis] = useState<ReturnType<typeof analyzeWritingLocal> | null>(null)
  const words = countWords(text)
  const min = task.minWords ?? 0
  const max = task.maxWords ?? 0
  const tooShort = min > 0 && words < min

  if (analysis) {
    return (
      <div className="card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-bold text-finland-950">Yerel değerlendirme</h3>
          <span className="text-3xl font-extrabold text-finland-800">{analysis.score}/100</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Tahmini seviye {analysis.estimatedLevel} · {words} kelime. Bu sonuç kural tabanlıdır, öğretmen değerlendirmesi değildir.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-bold text-finland-950">Neler iyi</p>
            <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600">
              {analysis.strengths.slice(0, 3).map((row) => (
                <li key={row}>{row}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 text-xs font-bold text-finland-950">Düzeltilecekler</p>
            {analysis.issues.length === 0 ? (
              <p className="text-xs text-emerald-700">Belirgin bir sorun bulunmadı.</p>
            ) : (
              <ul className="list-disc space-y-1 pl-4 text-xs text-slate-600">
                {analysis.issues.slice(0, 3).map((issue, i) => (
                  <li key={`${issue.fragment}-${i}`}>
                    <strong>{issue.type}:</strong> {issue.explanation}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <details className="mt-4 rounded-xl border border-frost p-3">
          <summary className="cursor-pointer text-xs font-semibold text-finland-700">Örnek cevabı göster</summary>
          <p className="fi-text mt-2 whitespace-pre-line text-sm text-finland-900">{task.modelAnswerFi}</p>
          {task.modelAnswerTr && <p className="mt-2 whitespace-pre-line text-xs text-slate-500">{task.modelAnswerTr}</p>}
        </details>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="btn-secondary text-xs" onClick={() => setAnalysis(null)}>
            <RotateCcw size={14} /> Yeniden yaz
          </button>
          <button className="btn-primary ml-auto text-xs" onClick={() => onSubmit(analysis.score)}>
            Sonucu kaydet ve devam et
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-5">
      <label className="label" htmlFor={`answer-${task.id}`}>
        Fince cevabınız
      </label>
      <textarea
        id={`answer-${task.id}`}
        className="input fi-text min-h-[180px] w-full"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Vastauksesi tähän…"
        spellCheck={false}
      />
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="text-slate-500">
          {words} kelime{min ? ` · en az ${min}` : ''}
          {max ? ` · en çok ${max}` : ''}
        </span>
        {tooShort && <span className="font-semibold text-amber-700">Metin önerilen uzunluğun altında.</span>}
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button className="btn-secondary text-xs" onClick={() => setText('')} disabled={!text.trim()}>
          <Trash2 size={14} /> Temizle
        </button>
        <button
          className="btn-primary text-xs"
          disabled={!text.trim()}
          onClick={() => setAnalysis(analyzeWritingLocal(text))}
        >
          Değerlendir
        </button>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        Değerlendirme tarayıcıda yapılır. Yazım, noktalama, bağlaç ve uzunluk kontrol edilir; anlam değerlendirmesi sınırlıdır.
      </p>
    </div>
  )
}

function SpeakingTask({ task, onSubmit }: { task: ProductionTask; onSubmit: (score: number) => void }) {
  const supported =
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function'
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [checked, setChecked] = useState<boolean[]>(() => task.checklist.map(() => false))
  const [saved, setSaved] = useState(false)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<number | null>(null)
  const urlRef = useRef<string | null>(null)

  const cleanupStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      cleanupStream()
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  const start = async () => {
    setError(null)
    setAudioUrl(null)
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      chunksRef.current = []
      const recorder = new MediaRecorder(stream)
      recorderRef.current = recorder
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        const url = URL.createObjectURL(blob)
        urlRef.current = url
        setAudioUrl(url)
      }
      recorder.start()
      setRecording(true)
      setSeconds(0)
      timerRef.current = window.setInterval(() => {
        setSeconds((value) => {
          if (value + 1 >= MAX_RECORD_SECONDS) {
            recorderRef.current?.stop()
            cleanupStream()
            setRecording(false)
            return MAX_RECORD_SECONDS
          }
          return value + 1
        })
      }, 1000)
    } catch (err) {
      const name = err instanceof Error ? err.name : ''
      setError(
        name === 'NotAllowedError'
          ? 'Mikrofon izni verilmedi. Tarayıcı ayarlarından izin verin.'
          : 'Kayıt başlatılamadı. Mikrofonun bağlı olduğunu kontrol edin.',
      )
    }
  }

  const stop = () => {
    recorderRef.current?.stop()
    cleanupStream()
    setRecording(false)
  }

  const score = task.checklist.length
    ? Math.round((checked.filter(Boolean).length / task.checklist.length) * 100)
    : 0

  return (
    <div className="card p-5">
      <div className="rounded-xl border border-frost bg-slate-50/60 p-3 text-xs leading-relaxed text-slate-600">
        <p className="font-semibold text-finland-900">Konuşma görevi</p>
        <p className="mt-1">Kısa bir hazırlık yapın, sonra en fazla 60 saniye kaydedin. Kaydı dinleyip kontrol listesini işaretleyin.</p>
      </div>

      {supported ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {recording ? (
            <button className="btn-danger text-xs" onClick={stop}>
              <Square size={14} /> Kaydı bitir ({MAX_RECORD_SECONDS - seconds} sn)
            </button>
          ) : (
            <button className="btn-primary text-xs" onClick={() => void start()}>
              <Mic size={14} /> {audioUrl ? 'Yeniden kaydet' : 'Kaydı başlat'}
            </button>
          )}
          {audioUrl && (
            <button
              className="btn-secondary text-xs"
              onClick={() => {
                setAudioUrl(null)
                setSeconds(0)
              }}
            >
              <Trash2 size={14} /> Kaydı sil
            </button>
          )}
          <span className="text-xs font-semibold text-slate-500">{seconds} / {MAX_RECORD_SECONDS} sn</span>
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          Bu tarayıcı ses kaydını desteklemiyor. Görevi yüksek sesle yapın ve kontrol listesini işaretleyin.
        </p>
      )}

      {error && <p className="mt-2 text-xs font-semibold text-rose-600">{error}</p>}
      {audioUrl && <audio className="mt-3 w-full" controls src={audioUrl} aria-label="Kendi kaydınız" />}

      <div className="mt-4">
        <p className="mb-2 text-xs font-bold text-finland-950">Kontrol listesi</p>
        <ul className="space-y-1.5">
          {task.checklist.map((row, i) => (
            <li key={row}>
              <label className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={checked[i]}
                  onChange={(event) =>
                    setChecked((prev) => prev.map((value, idx) => (idx === i ? event.target.checked : value)))
                  }
                />
                <span>{row}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs font-semibold text-finland-800">Kendi puanınız: {score}/100</p>
      </div>

      <details className="mt-4 rounded-xl border border-frost p-3">
        <summary className="cursor-pointer text-xs font-semibold text-finland-700">Örnek cevabı dinle ve oku</summary>
        <div className="mt-2 flex items-start gap-2">
          <SpeakButton text={task.modelAnswerFi} label="" />
          <p className="fi-text whitespace-pre-line text-sm text-finland-900">{task.modelAnswerFi}</p>
        </div>
        {task.modelAnswerTr && <p className="mt-2 whitespace-pre-line text-xs text-slate-500">{task.modelAnswerTr}</p>}
      </details>

      <div className="mt-4 flex justify-end">
        <button className="btn-primary text-xs" onClick={() => { setSaved(true); onSubmit(score) }} disabled={saved}>
          <CheckCircle2 size={14} /> Görevi bitir
        </button>
      </div>
    </div>
  )
}
