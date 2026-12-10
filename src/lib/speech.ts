// Tarayici konusma sentezi (TTS) ve konusma tanima (STT) sarmalayicilari.
// Not: STT ile olculen benzerlik TAHMINIDIR; resmi telaffuz degerlendirmesi degildir.

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function isRecognitionSupported(): boolean {
  const w = window as unknown as Record<string, unknown>
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition)
}

let cachedVoices: SpeechSynthesisVoice[] = []

export function loadVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return []
  const voices = window.speechSynthesis.getVoices()
  if (voices.length) cachedVoices = voices
  return cachedVoices
}

export function finnishVoice(): SpeechSynthesisVoice | null {
  const voices = loadVoices()
  return voices.find((v) => v.lang?.toLowerCase().startsWith('fi')) ?? null
}

export function hasFinnishVoice(): boolean {
  return finnishVoice() !== null
}

export interface SpeakOptions {
  rate?: number
  onEnd?: () => void
  onStart?: () => void
  onError?: (msg: string) => void
}

export function speak(text: string, opts: SpeakOptions = {}): boolean {
  if (!isSpeechSupported()) {
    opts.onError?.('Bu tarayıcı sesli okumayı desteklemiyor.')
    return false
  }
  window.speechSynthesis.cancel()
  const clean = text.replace(/\n/g, '. ')
  if (!clean.trim()) return false
  const u = new SpeechSynthesisUtterance(clean)
  const voice = finnishVoice()
  u.voice = voice ?? null
  u.lang = voice?.lang ?? 'fi-FI'
  u.rate = opts.rate ?? 0.9
  u.pitch = 1
  u.onstart = () => opts.onStart?.()
  u.onend = () => opts.onEnd?.()
  u.onerror = (e) => {
    if (e.error !== 'interrupted' && e.error !== 'canceled') {
      opts.onError?.(
        hasFinnishVoice()
          ? 'Ses oynatılamadı. Tarayıcı ses iznini kontrol edin.'
          : 'Sistemde Fince ses paketi yok. Cihaz ayarlarından Fince (Suomi) sesi ekleyin.',
      )
    }
  }
  window.speechSynthesis.speak(u)
  return true
}

export function stopSpeaking() {
  if (isSpeechSupported()) window.speechSynthesis.cancel()
}

export interface ListenController {
  stop: () => void
}

interface SpeechRecognitionLike {
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((ev: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

export function listenFinnish(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (msg: string) => void,
  onEnd?: () => void,
): ListenController | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike
    webkitSpeechRecognition?: new () => SpeechRecognitionLike
  }
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition
  if (!Ctor) {
    onError('Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome veya Edge kullanın.')
    return null
  }
  const rec = new Ctor()
  rec.lang = 'fi-FI'
  rec.continuous = false
  rec.interimResults = true
  rec.maxAlternatives = 1
  rec.onresult = (ev) => {
    const results = ev.results
    let text = ''
    let isFinal = false
    for (let i = 0; i < results.length; i++) {
      const alt = results[i][0]
      text += alt.transcript
      if (i === results.length - 1) {
        isFinal = true
      }
    }
    onResult(text.trim(), isFinal)
  }
  rec.onerror = (ev) => {
    if (ev.error === 'no-speech') onError('Ses algılanmadı. Mikrofona daha yakın konuşun.')
    else if (ev.error === 'not-allowed') onError('Mikrofon izni verilmedi. Tarayıcı ayarlarından izin verin.')
    else if (ev.error === 'aborted') return
    else onError('Konuşma tanıma hatası: ' + ev.error)
  }
  rec.onend = () => onEnd?.()
  try {
    rec.start()
  } catch {
    onError('Mikrofon başlatılamadı.')
    return null
  }
  return { stop: () => rec.stop() }
}
