import { useEffect, useMemo, useRef, useState } from 'react'
import { Bot, Info, Loader2, Mic, Send, Sparkles, Square, User } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { askTutor, checkAiStatus, type TutorMessage } from '../lib/tutor'
import { useContent } from '../lib/content'
import { isRecognitionSupported, listenFinnish, speak, type ListenController } from '../lib/speech'
import { Card, PageHeader, SuccessNote } from '../components/ui'
import { FiCharBar } from '../components/FiCharBar'
import { insertChar } from '../lib/typing'

const quickPrompts = [
  'Partitiivi konusunu Türkçe anlat.',
  'Bu cümlede neden -ssa kullanılıyor: Toimisto on Helsingissä?',
  'Benimle A2 seviyesinde Fince konuş.',
  'Bana 20 yeni B1 kelimesi öğret.',
  'Bu yazımı YKI B1 seviyesine göre değerlendir.',
  'Fince puhekieli ile yleiskieli arasındaki farkı örneklerle açıkla.',
]

export default function Tutor() {
  const { data } = useAcademy()
  const { lessons: grammarLessons } = useContent()
  const [configured, setConfigured] = useState<boolean | null>(null)
  const [mode, setMode] = useState<'tutor' | 'conversation'>('tutor')
  const [messages, setMessages] = useState<TutorMessage[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [listening, setListening] = useState(false)
  const [search, setSearch] = useState('')
  const recRef = useRef<ListenController | null>(null)
  const endRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)

  /** Fince harfi mesaj alanındaki imleç konumuna ekler. */
  const insert = (char: string) => {
    const el = inputRef.current
    const result = insertChar(input, el?.selectionStart ?? null, el?.selectionEnd ?? null, char)
    setInput(result.value)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(result.caret, result.caret)
    })
  }

  useEffect(() => {
    void checkAiStatus().then((s) => setConfigured(s.configured))
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending])

  const send = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim()
    if (!text || sending) return
    setError(null)
    const nextMessages: TutorMessage[] = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setSending(true)
    const res = await askTutor(nextMessages, data.profile.level, mode)
    setSending(false)
    if (!res.ok) {
      setError(res.error ?? 'Yanıt alınamadı.')
      setConfigured(res.configured)
      return
    }
    setMessages([...nextMessages, { role: 'assistant', content: res.reply ?? '' }])
    if (mode === 'conversation') speak(res.reply ?? '', { rate: 0.85 })
  }

  const startMic = () => {
    recRef.current = listenFinnish(
      (text) => setInput(text),
      (msg) => {
        setError(msg)
        setListening(false)
      },
      () => setListening(false),
    )
    setListening(true)
  }

  const offlineResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return []
    return grammarLessons
      .filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.finnishTerm.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.sections.some((s) => s.body.toLowerCase().includes(q)),
      )
      .slice(0, 4)
  }, [search])

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="AI destekli öğrenme"
        title="Yapay Zekâ Öğretmenim"
        subtitle="Türkçe açıklama, Fince örnek. Seviyenize göre konuşur, hataları nedenleriyle düzeltir."
        action={
          <div className="flex gap-1.5 rounded-xl border border-frost bg-white p-1.5">
            <button
              onClick={() => setMode('tutor')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'tutor' ? 'bg-finland-700 text-white' : 'text-slate-600'}`}
            >
              Rehberli öğretmen
            </button>
            <button
              onClick={() => setMode('conversation')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${mode === 'conversation' ? 'bg-finland-700 text-white' : 'text-slate-600'}`}
            >
              Serbest konuşma
            </button>
          </div>
        }
      />

      {configured === false && (
        <div className="mb-5 space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <p className="flex items-center gap-1.5 font-bold"><Info size={14} /> AI servisi yapılandırılmadı</p>
            <p className="mt-1">
              Sohbet özelliği gerçek bir dil modeli kullanır. Anahtar tarayıcıya gömülmez; sunucuda <code className="rounded bg-white/70 px-1">AI_API_KEY</code> olarak
              tanımlanır. Kurulum: <code className="rounded bg-white/70 px-1">.env.example</code> dosyasını <code className="rounded bg-white/70 px-1">.env</code> olarak kopyalayın,
              anahtarı yazın ve <code className="rounded bg-white/70 px-1">npm run build &amp;&amp; npm run server</code> komutunu çalıştırın.
            </p>
            <p className="mt-1">
              Bu ekran sahte AI cevabı üretmez. Aşağıdaki çevrimdışı dilbilgisi rehberi, platformdaki doğrulanmış ders içeriğinde arama yapar.
            </p>
          </div>

          <Card>
            <h2 className="text-sm font-bold text-finland-950">Çevrimdışı dilbilgisi rehberi <span className="ml-1 font-normal text-slate-400">(AI değil)</span></h2>
            <input
              className="input mt-3"
              placeholder="Konu ara: partitiivi, geçmiş zaman, ünlü uyumu…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Ders içinde ara"
            />
            {search.trim() && offlineResults.length === 0 && (
              <p className="mt-3 text-xs text-slate-500">Eşleşen ders bulunamadı. Farklı bir anahtar kelime deneyin.</p>
            )}
            <div className="mt-3 space-y-2">
              {offlineResults.map((l) => (
                <div key={l.id} className="rounded-xl border border-frost p-3">
                  <p className="text-sm font-bold text-finland-900">{l.level} · {l.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{l.summary}</p>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{l.sections[0]?.body.split('\n\n')[0]}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Card className="flex h-[62vh] min-h-[420px] flex-col !p-0">
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.length === 0 && (
                <div className="rounded-2xl bg-finland-50/70 p-4 text-sm leading-relaxed text-finland-900">
                  <p className="flex items-center gap-2 font-bold"><Bot size={16} /> Merhaba {data.profile.name}!</p>
                  <p className="mt-2 text-xs">
                    Seviyeniz <strong>{data.profile.level}</strong>. Sorularınızı Türkçe sorabilirsiniz. Fince alıştırma, dilbilgisi açıklaması,
                    kelime listesi veya yazma değerlendirmesi isteyebilirsiniz.
                  </p>
                  <p className="mt-2 text-[11px] text-finland-700">
                    {mode === 'conversation'
                      ? 'Serbest konuşma modu: öğretmen Fince konuşur, yanıtınızı mikrofonla verebilirsiniz.'
                      : 'Rehberli mod: açıklamalar Türkçe, örnekler Fince.'}
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : ''}`}>
                  {m.role !== 'user' && (
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-finland-700 text-white"><Bot size={16} /></span>
                  )}
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user' ? 'bg-finland-700 text-white' : 'bg-finland-50 text-finland-950'
                    }`}
                  >
                    {m.content}
                    {m.role === 'assistant' && (
                      <button className="mt-1 block text-[11px] font-semibold text-finland-600 hover:underline" onClick={() => speak(m.content, { rate: 0.85 })}>
                        Sesli dinle
                      </button>
                    )}
                  </div>
                  {m.role === 'user' && (
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-200 text-slate-600"><User size={15} /></span>
                  )}
                </div>
              ))}
              {sending && (
                <p className="flex items-center gap-2 text-xs text-slate-500"><Loader2 size={14} className="animate-spin" /> Öğretmen yanıt hazırlıyor…</p>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-frost p-3">
              {error && <p className="mb-2 rounded-lg bg-rose-50 px-3 py-2 text-[11px] text-rose-700">{error}</p>}
              <form
                className="flex items-end gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  void send()
                }}
              >
                <textarea
                  ref={inputRef}
                  className="input min-h-[46px] flex-1 resize-none"
                  rows={1}
                  placeholder={mode === 'conversation' ? 'Fince yazın veya mikrofonu kullanın…' : 'Sorunuzu Türkçe yazın…'}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      void send()
                    }
                  }}
                  aria-label="Mesaj"
                />
                {isRecognitionSupported() && (
                  <button
                    type="button"
                    className={listening ? 'btn-danger' : 'btn-secondary'}
                    onClick={() => {
                      if (listening) {
                        recRef.current?.stop()
                        setListening(false)
                      } else startMic()
                    }}
                    aria-label="Mikrofon"
                  >
                    {listening ? <Square size={15} /> : <Mic size={15} />}
                  </button>
                )}
                <button className="btn-primary" disabled={sending || !input.trim()} aria-label="Gönder">
                  <Send size={15} />
                </button>
              </form>
              <FiCharBar onInsert={insert} className="mt-1.5" />
              <p className="mt-1.5 text-[10px] text-slate-400">
                AI cevapları hata yapabilir. Dilbilgisi kurallarını ders içeriğiyle doğrulayın. Resmî sınav/vatandaşlık bilgisi için resmi kaynaklara bakın.
              </p>
            </div>
          </Card>
        </div>

        <aside className="space-y-4">
          <Card>
            <p className="section-title flex items-center gap-1"><Sparkles size={12} /> Hızlı sorular</p>
            <div className="mt-2 space-y-1.5">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  className="w-full rounded-lg border border-frost p-2 text-left text-[11px] leading-relaxed text-slate-600 hover:bg-finland-50"
                  onClick={() => {
                    setInput(p)
                    void send(p)
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </Card>
          <Card>
            <p className="section-title">Seviye</p>
            <p className="mt-1 text-sm font-bold text-finland-900">{data.profile.level}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Öğretmen dil karmaşıklığını bu seviyeye uyarlar. Seviyeyi Ayarlar veya Öğrenme Yolum sayfasından değiştirebilirsiniz.
            </p>
          </Card>
          <Card>
            <p className="section-title">Durum</p>
            <p className="mt-1 text-xs font-semibold text-slate-700">
              {configured === null ? 'Kontrol ediliyor…' : configured ? 'AI bağlı' : 'AI yapılandırılmadı'}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              {configured ? 'İstekler sunucu üzerinden gider; API anahtarı tarayıcıda görünmez.' : 'Anahtar yokken sahte cevap üretilmez.'}
            </p>
          </Card>
          <SuccessNote>
            Öğrenme ipucu: öğretmene “neden” diye sorun. Kuralın adını değil, mantığını öğrenmek kalıcı öğrenme sağlar.
          </SuccessNote>
        </aside>
      </div>
    </div>
  )
}
