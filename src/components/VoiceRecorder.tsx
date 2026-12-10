import { useEffect, useRef, useState } from 'react'
import { Mic, Square, Trash2 } from 'lucide-react'

const MAX_SECONDS = 60

function isRecorderSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.mediaDevices?.getUserMedia === 'function'
  )
}

function pickMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') return undefined
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4']
  return candidates.find((type) => MediaRecorder.isTypeSupported(type))
}

function errorMessage(err: unknown): string {
  const name = err instanceof DOMException ? err.name : err instanceof Error ? err.name : ''
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return 'Mikrofon izni verilmedi. Tarayıcı adres çubuğundaki izinlerden mikrofonu açın.'
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
    return 'Mikrofon bulunamadı. Bir mikrofon bağlayıp yeniden deneyin.'
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'Mikrofon başka bir uygulama tarafından kullanılıyor. Diğer uygulamayı kapatıp yeniden deneyin.'
  }
  return 'Kayıt başlatılamadı. Tarayıcınızı yenileyip yeniden deneyin.'
}

export function VoiceRecorder({ label = 'Kendi sesinizi kaydedin' }: { label?: string }) {
  const [supported] = useState(isRecorderSupported)
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<number | null>(null)
  const startedAtRef = useRef(0)
  const urlRef = useRef<string | null>(null)
  const mountedRef = useRef(true)

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  const replaceUrl = (next: string | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = next
    setAudioUrl(next)
  }

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      clearTimer()
      const recorder = recorderRef.current
      if (recorder && recorder.state !== 'inactive') recorder.stop()
      recorderRef.current = null
      releaseStream()
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
  }, [])

  const stop = () => {
    clearTimer()
    const recorder = recorderRef.current
    if (recorder && recorder.state !== 'inactive') recorder.stop()
    recorderRef.current = null
    releaseStream()
    setRecording(false)
  }

  const start = async () => {
    setError(null)
    replaceUrl(null)
    setSeconds(0)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }
      streamRef.current = stream
      const mimeType = pickMimeType()
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream)
      chunksRef.current = []

      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        chunksRef.current = []
        if (!mountedRef.current) return
        if (blob.size > 0) replaceUrl(URL.createObjectURL(blob))
        else setError('Kayıt boş geldi. Mikrofonunuzu kontrol edip yeniden deneyin.')
      }
      recorder.onerror = () => {
        if (mountedRef.current) setError('Kayıt sırasında bir hata oluştu. Yeniden deneyin.')
        stop()
      }

      recorderRef.current = recorder
      recorder.start()
      startedAtRef.current = Date.now()
      setRecording(true)
      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000)
        if (!mountedRef.current) return
        setSeconds(Math.min(elapsed, MAX_SECONDS))
        if (elapsed >= MAX_SECONDS) stop()
      }, 250)
    } catch (err) {
      releaseStream()
      setRecording(false)
      setError(errorMessage(err))
    }
  }

  const clear = () => {
    replaceUrl(null)
    setSeconds(0)
    setError(null)
  }

  if (!supported) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3">
        <p className="text-xs font-semibold text-amber-900">Bu tarayıcı ses kaydını desteklemiyor.</p>
        <p className="mt-1 text-[11px] leading-relaxed text-amber-800">
          Chrome, Edge veya Safari ile deneyin. Cevabınızı yazarak da pratik yapabilirsiniz.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-finland-100 bg-finland-50/50 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold text-finland-900">
          <Mic size={13} /> {label}
        </p>
        {recording ? (
          <button type="button" className="btn-danger text-xs" onClick={stop}>
            <Square size={13} /> Kaydı durdur
          </button>
        ) : (
          <button type="button" className="btn-secondary text-xs" onClick={() => void start()}>
            <Mic size={13} /> Kaydı başlat
          </button>
        )}
        {recording && (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-600">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" aria-hidden />
            Kaydediliyor… {seconds}/{MAX_SECONDS} sn
          </span>
        )}
        {!recording && audioUrl && (
          <button type="button" className="btn-ghost text-xs" onClick={clear}>
            <Trash2 size={13} /> Kaydı sil
          </button>
        )}
      </div>

      {audioUrl && !recording && (
        <div className="mt-3">
          <p className="mb-1 text-[11px] font-semibold text-slate-600">Kendi kaydınız</p>
          <audio controls preload="metadata" src={audioUrl} className="w-full">
            Tarayıcınız ses oynatmayı desteklemiyor.
          </audio>
        </div>
      )}

      {recording && (
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
          Yüksek sesle ve net konuşun. Kayıt {MAX_SECONDS} saniyede kendiliğinden durur.
        </p>
      )}
      {error && <p className="mt-2 text-[11px] font-medium text-rose-700">{error}</p>}
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        Kayıt yalnızca bu sayfada kalır; sunucuya gönderilmez.
      </p>
    </div>
  )
}
