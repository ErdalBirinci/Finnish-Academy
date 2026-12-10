import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bot, CheckCircle2, Mic, MicOff, Square, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { speakingScenarios } from '../data/speaking'
import { useAcademy } from '../lib/store'
import type { CEFR, SpeakingScenario } from '../types'
import { isRecognitionSupported, isSpeechSupported, listenFinnish, speak, stopSpeaking, type ListenController } from '../lib/speech'
import { similarity } from '../lib/srs'
import { Card, EmptyState, LevelBadge, PageHeader, ProgressBar, Tabs } from '../components/ui'
import { VoiceRecorder } from '../components/VoiceRecorder'

const levels: (CEFR | 'all')[] = ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export default function Speaking() {
  const { data, addSpeakingSession } = useAcademy()
  const [level, setLevel] = useState<CEFR | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const scenario = speakingScenarios.find((s) => s.id === selectedId)
  const list = speakingScenarios.filter((s) => level === 'all' || s.level === level)
  const todayScenarios = data.speakingSessions.slice(0, 3)

  if (scenario) {
    return (
      <ConversationSession
        scenario={scenario}
        onExit={() => setSelectedId(null)}
        onFinish={(score, turns) => addSpeakingSession(scenario.id, turns, score)}
      />
    )
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Modül C"
        title="Konuşma Akademisi"
        subtitle="Gerçek hayattan 24 senaryo: Kela, Migri, iş görüşmesi, doktor, komşu… Rehberli diyalogda cevabınızı söyleyin, tahmini benzerlik puanı alın."
        action={
          <Link to="/ogretmen" className="btn-secondary text-xs">
            <Bot size={15} /> Serbest konuşma
          </Link>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Card className="!p-4">
          <p className="section-title">Konuşma oturumu</p>
          <p className="mt-1 text-2xl font-extrabold">{data.speakingSessions.length}</p>
        </Card>
        <Card className="!p-4">
          <p className="section-title">Ortalama puan</p>
          <p className="mt-1 text-2xl font-extrabold">
            {data.speakingSessions.length
              ? Math.round(data.speakingSessions.reduce((s, x) => s + x.score, 0) / data.speakingSessions.length)
              : '—'}
          </p>
        </Card>
        <Card className="!p-4">
          <p className="section-title">Tarayıcı desteği</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">
            Sesli okuma: {isSpeechSupported() ? 'var' : 'yok'} · Konuşma tanıma: {isRecognitionSupported() ? 'var' : 'yok'}
          </p>
        </Card>
      </div>

      <Tabs tabs={levels.map((l) => ({ id: l, label: l === 'all' ? 'Tümü' : l }))} active={level} onChange={setLevel} />

      {list.length === 0 ? (
        <EmptyState title="Senaryo yok" text="Bu seviyede senaryo bulunmuyor." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((s) => {
            const done = data.speakingSessions.some((x) => x.scenarioId === s.id)
            return (
              <button key={s.id} onClick={() => setSelectedId(s.id)} className="card p-5 text-left transition-shadow hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <LevelBadge level={s.level} />
                  {done ? <span className="chip border-emerald-200 bg-emerald-50 text-emerald-700">Çalışıldı</span> : <span className="text-[11px] text-slate-400">{s.steps.length} tur</span>}
                </div>
                <h3 className="mt-2 text-base font-bold text-finland-950">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.setting}</p>
                <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-finland-700">
                  <Mic size={12} /> Konuşmaya başla
                </p>
              </button>
            )
          })}
        </div>
      )}

      {todayScenarios.length > 0 && (
        <Card className="mt-6">
          <h2 className="text-sm font-bold">Son konuşma oturumları</h2>
          <ul className="mt-2 divide-y divide-frost">
            {todayScenarios.map((s, i) => {
              const sc = speakingScenarios.find((x) => x.id === s.scenarioId)
              return (
                <li key={i} className="flex items-center justify-between py-2 text-xs">
                  <span className="font-medium text-slate-700">{sc?.title ?? s.scenarioId}</span>
                  <span className="text-slate-500">
                    {s.turns} tur · {s.score}% · {new Date(s.date).toLocaleDateString('tr-TR')}
                  </span>
                </li>
              )
            })}
          </ul>
        </Card>
      )}
    </div>
  )
}

function ConversationSession({
  scenario,
  onExit,
  onFinish,
}: {
  scenario: SpeakingScenario
  onExit: () => void
  onFinish: (score: number, turns: number) => void
}) {
  const [step, setStep] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const [showSample, setShowSample] = useState(false)
  const [score, setScore] = useState<number | null>(null)
  const [attempts, setAttempts] = useState<{ turn: number; text: string; score: number }[]>([])
  const [error, setError] = useState<string | null>(null)
  const controllerRef = useRef<ListenController | null>(null)

  const current = scenario.steps[step]
  const finished = step >= scenario.steps.length

  useEffect(() => {
    return () => {
      stopSpeaking()
      controllerRef.current?.stop()
    }
  }, [])

  useEffect(() => {
    setTranscript('')
    setShowSample(false)
    setScore(null)
    setError(null)
  }, [step])

  const playAi = () => speak(current.ai, { rate: 0.85 })

  const startListening = () => {
    setError(null)
    setTranscript('')
    controllerRef.current = listenFinnish(
      (text) => setTranscript(text),
      (msg) => {
        setError(msg)
        setListening(false)
      },
      () => setListening(false),
    )
    setListening(true)
  }

  const stopListening = () => {
    controllerRef.current?.stop()
    setListening(false)
  }

  const evaluate = () => {
    const sim = similarity(transcript, current.sampleAnswerFi)
    setScore(Math.round(sim * 100))
    setAttempts((a) => [...a.filter((x) => x.turn !== step), { turn: step, text: transcript, score: Math.round(sim * 100) }])
  }

  const next = () => {
    if (step + 1 >= scenario.steps.length) {
      const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : 0
      onFinish(avg, scenario.steps.length)
    }
    setStep((s) => s + 1)
  }

  if (finished) {
    const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : 0
    return (
      <div className="animate-soft-in mx-auto max-w-2xl">
        <PageHeader backTo="/konusma" kicker={scenario.level} title="Senaryo tamamlandı" subtitle={scenario.title} />
        <Card>
          <p className="text-center text-4xl font-extrabold text-finland-800">{avg}%</p>
          <p className="mt-1 text-center text-xs text-slate-500">Tahmini konuşma benzerliği (ortalama)</p>
          <div className="mt-5 space-y-3">
            {scenario.steps.map((s, i) => (
              <div key={i} className="rounded-xl border border-frost p-3">
                <p className="text-xs font-semibold text-finland-800">AI: {s.ai}</p>
                <p className="mt-1 text-xs text-slate-600">Örnek cevap: {s.sampleAnswerFi}</p>
                <p className="text-[11px] text-slate-400">{s.sampleAnswerTr}</p>
                <p className="mt-1 text-[11px] font-semibold text-slate-500">
                  Sizin cevabınız: {attempts.find((a) => a.turn === i)?.text || 'kayıt yok'}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex gap-2">
            <button className="btn-secondary flex-1 text-xs" onClick={onExit}>Senaryo listesine dön</button>
            <button
              className="btn-primary flex-1 text-xs"
              onClick={() => {
                setStep(0)
                setAttempts([])
              }}
            >
              Tekrar dene
            </button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        backTo="/konusma"
        kicker={`${scenario.level} · Rehberli konuşma`}
        title={scenario.title}
        subtitle={scenario.setting}
        action={<LevelBadge level={scenario.level} size="lg" />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Tur {step + 1}/{scenario.steps.length}</span>
              <span>Hedef: {scenario.goal}</span>
            </div>
            <ProgressBar value={step} max={scenario.steps.length} className="mb-5" />

            <div className="rounded-2xl bg-finland-50 p-4">
              <p className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-finland-600">
                <Bot size={13} /> Karşı taraf
              </p>
              <p className="fi-text text-base font-semibold text-finland-950">{current.ai}</p>
              <button className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-finland-700 hover:underline" onClick={playAi}>
                <Volume2 size={12} /> Tekrar dinle
              </button>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-slate-500">{current.hintTr}</p>
              <textarea
                className="input mt-2 min-h-[90px]"
                placeholder="Cevabınızı Fince yazın veya mikrofonla söyleyin…"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                aria-label="Fince cevabınız"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {isRecognitionSupported() && (
                  <button className={listening ? 'btn-danger text-xs' : 'btn-secondary text-xs'} onClick={listening ? stopListening : startListening}>
                    {listening ? <Square size={13} /> : <Mic size={13} />}
                    {listening ? 'Dinlemeyi durdur' : 'Mikrofonla konuş'}
                  </button>
                )}
                <button className="btn-secondary text-xs" onClick={evaluate} disabled={!transcript.trim()}>
                  <CheckCircle2 size={13} /> Değerlendir (tahmini)
                </button>
                <button className="btn-ghost text-xs" onClick={() => setShowSample((s) => !s)}>
                  {showSample ? 'Örneği gizle' : 'Örnek cevabı göster'}
                </button>
                <button className="btn-primary ml-auto text-xs" onClick={next}>
                  {step + 1 >= scenario.steps.length ? 'Bitir' : 'Sonraki tur'} <ArrowRight size={13} />
                </button>
              </div>
              {!isRecognitionSupported() && (
                <p className="mt-2 text-[11px] text-amber-700">
                  Bu tarayıcı konuşma tanımayı desteklemiyor. Cevabınızı yazabilir veya Chrome/Edge kullanabilirsiniz.
                </p>
              )}
              {listening && (
                <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                  <MicOff size={12} /> Dinleniyor… konuşmayı bitirince durdurun.
                </p>
              )}
              {error && <p className="mt-2 text-[11px] text-rose-700">{error}</p>}
              {score !== null && (
                <div className={`mt-3 rounded-xl border p-3 text-xs ${score >= 70 ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>
                  <p className="font-bold">Tahmini benzerlik: {score}%</p>
                  <p className="mt-1 leading-relaxed">
                    {score >= 85
                      ? 'Örnek cevaba çok yakın. Doğal Fince kullanıyorsunuz.'
                      : score >= 60
                        ? 'Anlam yakın, ama kelime veya ek farkı var. Örnek cevapla karşılaştırın.'
                        : 'Cevap örnekten uzak. Önce örneği dinleyin, sonra tekrar söyleyin.'}
                  </p>
                  <p className="mt-1 text-[11px] opacity-80">
                    Bu puan konuşma tanıma metninin örnek cümleye benzerliğidir; telaffuzunuzun resmi değerlendirmesi değildir.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 rounded-xl border border-frost p-3">
              <p className="text-[11px] font-semibold text-slate-500">Kendi telaffuzunuzu dinleyin</p>
              <div className="mt-2">
                <VoiceRecorder />
              </div>
            </div>

            {showSample && (
              <div className="mt-4 rounded-xl border border-finland-200 bg-white p-3">
                <p className="fi-text text-sm font-semibold text-finland-900">{current.sampleAnswerFi}</p>
                <p className="mt-1 text-xs text-slate-500">{current.sampleAnswerTr}</p>
                <button className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-finland-700 hover:underline" onClick={() => speak(current.sampleAnswerFi, { rate: 0.85 })}>
                  <Volume2 size={12} /> Örneği dinle
                </button>
              </div>
            )}
          </Card>
        </div>

        <aside className="space-y-4">
          <Card>
            <p className="section-title">Anahtar kalıplar</p>
            <ul className="mt-2 space-y-2">
              {scenario.keyPhrases.map((p) => (
                <li key={p.fi} className="text-xs">
                  <p className="fi-text font-semibold text-finland-900">{p.fi}</p>
                  <p className="text-slate-500">{p.tr}</p>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <p className="section-title">Tüm turlar</p>
            <ol className="mt-2 space-y-1.5 text-[11px]">
              {scenario.steps.map((s, i) => (
                <li key={i} className={`rounded-lg px-2 py-1.5 ${i === step ? 'bg-finland-50 font-semibold text-finland-900' : 'text-slate-500'}`}>
                  {i + 1}. {s.sampleAnswerFi.slice(0, 46)}…
                </li>
              ))}
            </ol>
          </Card>
          <Card>
            <p className="section-title">Puanlama hakkında</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Benzerlik puanı, konuşma tanımanın ürettiği metnin örnek cevaba yakınlığıdır. Ağız, tonlama ve telaffuz doğruluğu bu
              yöntemle güvenilir biçimde ölçülemez. Resmi YKI konuşma değerlendirmesi bu puanla eşdeğer değildir.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
