import { useMemo, useRef, useState } from 'react'
import { Download, Flag, Plus, Printer, RotateCcw, Search, Star, Upload, X } from 'lucide-react'
import { vocabTopics, vocabWords } from '../data/vocabulary'
import { useAcademy } from '../lib/store'
import { isDue, masteryPercent, shuffle, similarity } from '../lib/srs'
import { allStudyWords, customWordId } from '../lib/vocab'
import { downloadCsv, parseCards } from '../lib/anki'
import type { CEFR, VocabWord } from '../types'
import { SpeakButton } from '../components/AudioPlayer'
import { ClozeDrill } from '../components/ClozeDrill'
import { buildClozeSession, type ClozeQuestion } from '../lib/cloze'
import { Card, EmptyState, LevelBadge, PageHeader, ProgressBar, Tabs } from '../components/ui'
import { PrintPages, type PrintBlock } from '../components/PrintPages'

type View = 'topics' | 'cards' | 'cloze' | 'favorites' | 'difficult'

export default function Vocabulary() {
  const { data, recordWord, toggleFavorite, toggleDifficult, addCustomWord, removeCustomWord } = useAcademy()
  const [view, setView] = useState<View>('topics')
  const [topic, setTopic] = useState<string | null>(null)
  const [level, setLevel] = useState<CEFR | 'all'>('all')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(60)
  const [customFi, setCustomFi] = useState('')
  const [customTr, setCustomTr] = useState('')
  const [ankiText, setAnkiText] = useState('')
  const [ankiMsg, setAnkiMsg] = useState<string | null>(null)
  const ankiFileRef = useRef<HTMLInputElement | null>(null)

  const [session, setSession] = useState<VocabWord[] | null>(null)
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [sessionStats, setSessionStats] = useState({ known: 0, unknown: 0 })
  const [direction, setDirection] = useState<'fi-tr' | 'tr-fi'>('fi-tr')
  const [typed, setTyped] = useState('')
  const [typedResult, setTypedResult] = useState<boolean | null>(null)
  const [clozeSession, setClozeSession] = useState<ClozeQuestion[] | null>(null)
  const [clozeSummary, setClozeSummary] = useState<{ score: number; total: number } | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return vocabWords.filter((w) => {
      if (topic && w.topic !== topic) return false
      if (level !== 'all' && w.level !== level) return false
      if (q && !w.fi.toLowerCase().includes(q) && !w.tr.toLowerCase().includes(q)) return false
      return true
    })
  }, [topic, level, query])

  // Kendi kelimeleri de calisma listesine ve tekrar oturumuna girer.
  const studyWords = useMemo(() => allStudyWords(data), [data])
  const favorites = studyWords.filter((w) => data.wordStates[w.id]?.favorite)
  const difficult = studyWords.filter((w) => data.wordStates[w.id]?.difficult)
  const dueList = studyWords.filter((w) => isDue(data.wordStates[w.id]) && w.level === data.profile.level)
  const startSession = (words: VocabWord[]) => {
    if (!words.length) return
    setSession(shuffle(words).slice(0, 20))
    setView('cards')
    setCardIndex(0)
    setFlipped(false)
    setTyped('')
    setTypedResult(null)
    setSessionStats({ known: 0, unknown: 0 })
  }

  const card = session?.[cardIndex]

  const answer = (known: boolean) => {
    if (!card) return
    recordWord(card.id, known)
    setSessionStats((s) => ({ known: s.known + (known ? 1 : 0), unknown: s.unknown + (known ? 0 : 1) }))
    setCardIndex((i) => i + 1)
    setFlipped(false)
    setTyped('')
    setTypedResult(null)
  }

  const checkTyped = () => {
    if (!card || !typed.trim()) return
    const ok = similarity(typed, card.fi) >= 0.85
    setTypedResult(ok)
    setFlipped(true)
  }

  // Bağlam oturumu: önce seviyedeki kelimeler, yetmezse tüm liste kullanılır.
  const startCloze = () => {
    const atLevel = studyWords.filter((w) => w.level === data.profile.level)
    const first = buildClozeSession(atLevel.length ? atLevel : studyWords, 10)
    setClozeSession(first.length ? first : buildClozeSession(studyWords, 10))
    setClozeSummary(null)
    setView('cloze')
  }

  const ankiPreview = useMemo(() => (ankiText.trim() ? parseCards(ankiText) : null), [ankiText])

  const importAnki = () => {
    const parsed = parseCards(ankiText)
    setAnkiMsg(null)
    if (!parsed.ok) {
      setAnkiMsg(parsed.error ?? 'Kartlar okunamadı.')
      return
    }
    const existing = new Set(data.customWords.map((w) => w.fi.trim().toLowerCase()))
    let added = 0
    let duplicate = 0
    for (const card of parsed.cards) {
      const key = card.fi.trim().toLowerCase()
      if (existing.has(key)) {
        duplicate += 1
        continue
      }
      addCustomWord(card.fi, card.tr)
      existing.add(key)
      added += 1
    }
    setAnkiMsg(
      `${added} kelime eklendi, ${duplicate} kelime listede vardı, ${parsed.skipped} satır atlandı.` +
        (added ? ' Kelimeler tekrar ve günlük oturumlara girer.' : ''),
    )
    setAnkiText('')
  }

  const exportAnki = () => {
    if (!data.customWords.length) {
      setAnkiMsg('Listede kelime yok. Önce kelime ekleyin veya içe aktarın.')
      return
    }
    const ok = downloadCsv(data.customWords.map((w) => ({ fi: w.fi, tr: w.tr })))
    setAnkiMsg(ok ? `${data.customWords.length} kelime CSV dosyasına indirildi.` : 'Dosya indirilemedi. Tarayıcı indirme iznini kontrol edin.')
  }

  const loadAnkiFile = async (file: File) => {
    setAnkiMsg(null)
    try {
      setAnkiText(await file.text())
    } catch {
      setAnkiMsg('Dosya okunamadı. UTF-8 metin veya CSV seçin.')
    }
  }

  const printDate = new Date().toLocaleDateString('tr-TR')
  const printTitle = topic ? (vocabTopics.find((t) => t.id === topic)?.title ?? 'Kelime listesi') : 'Kelime listesi'

  // Kâğıt: her kelime ayrı parçadır; numaralar sayfalar arasında devam eder.
  // Ekranda görünen liste basılır; konu seçili değilken de kâğıt boş çıkmaz.
  const printWords = filtered.slice(0, limit)
  const printBlocks: PrintBlock[] = []
  if (view === 'topics' && printWords.length > 0) {
    printBlocks.push({
      key: 'head',
      node: (
        <div className="print-head">
          <p className="print-brand">Finnish Academy</p>
          <h1>{printTitle}</h1>
          <p className="print-meta">
            {printWords.length} kelime · {printDate}
          </p>
          <p className="print-meta">Kaynak: Finnish Academy — Kelime Akademisi</p>
          <p className="print-note">Bu kâğıt yalnızca çalışma listesidir; cevap anahtarı ayrı verilir.</p>
        </div>
      ),
    })
    printWords.forEach((word, index) => {
      printBlocks.push({
        key: word.id,
        node: (
          <>
            {index === 0 && <h2>Kelimeler</h2>}
            <ol start={index + 1}>
              <li className="print-exercise">
                <p className="print-prompt">
                  <strong>{word.fi}</strong> — {word.tr}
                </p>
                <p className="print-meta">
                  [{word.pronunciation}] · {word.type} · {word.level}
                </p>
                {word.exampleFi && (
                  <p className="print-example">
                    {word.exampleFi} <span className="print-meta">— {word.exampleTr}</span>
                  </p>
                )}
              </li>
            </ol>
          </>
        ),
      })
    })
  }

  return (
    <>
      {printBlocks.length > 0 && <PrintPages title={printTitle} blocks={printBlocks} />}

      <div className="animate-soft-in no-print">
        <PageHeader
        kicker="Modül B"
        title="Kelime Akademisi"
        subtitle="30 konu, 480 kelime. Aralıklı tekrar (Spaced Repetition) ile kelimeler doğru zamanda karşınıza çıkar."
        action={
          <button
            className="btn-primary text-xs"
            onClick={() => startSession(dueList)}
            disabled={!dueList.length}
            title={dueList.length ? 'Vadesi gelen kelimelerle kart oturumu' : 'Bugün tekrar bekleyen kelime yok'}
          >
            <RotateCcw size={15} /> Tekrar oturumu ({Math.min(20, dueList.length)})
          </button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        <Card className="!p-4">
          <p className="section-title">Çalışılan kelime</p>
          <p className="mt-1 text-2xl font-extrabold">{Object.keys(data.wordStates).length}</p>
        </Card>
        <Card className="!p-4">
          <p className="section-title">Öğrenildi (kutu 2+)</p>
          <p className="mt-1 text-2xl font-extrabold">{Object.values(data.wordStates).filter((s) => s.box >= 2).length}</p>
        </Card>
        <Card className="!p-4">
          <p className="section-title">Tekrar bekleyen</p>
          <p className="mt-1 text-2xl font-extrabold">{dueList.length}</p>
        </Card>
      </div>

      <Tabs
        tabs={[
          { id: 'topics', label: 'Kelime listesi', count: vocabWords.length },
          { id: 'cards', label: 'Kart çalış' },
          { id: 'cloze', label: 'Bağlam' },
          { id: 'favorites', label: 'Favoriler', count: favorites.length },
          { id: 'difficult', label: 'Zor kelimeler', count: difficult.length },
        ]}
        active={view}
        onChange={(v) => setView(v)}
      />

      {session && card && view === 'cards' && (
        <Card className="mx-auto max-w-2xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
            <span>Kart {cardIndex + 1}/{session.length}</span>
            <span>Bilinen: {sessionStats.known} · Tekrar: {sessionStats.unknown}</span>
          </div>
          <ProgressBar value={cardIndex} max={session.length} className="mb-4" />
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="text-slate-500">Yön:</span>
            <button
              className={`rounded-lg px-2.5 py-1 ${direction === 'fi-tr' ? 'bg-finland-700 text-white' : 'border border-frost text-slate-600'}`}
              onClick={() => {
                setDirection('fi-tr')
                setFlipped(false)
                setTyped('')
                setTypedResult(null)
              }}
            >
              Fince → Türkçe
            </button>
            <button
              className={`rounded-lg px-2.5 py-1 ${direction === 'tr-fi' ? 'bg-finland-700 text-white' : 'border border-frost text-slate-600'}`}
              onClick={() => {
                setDirection('tr-fi')
                setFlipped(false)
                setTyped('')
                setTypedResult(null)
              }}
            >
              Türkçe → Fince (yaz)
            </button>
          </div>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[220px] w-full rounded-2xl border border-frost bg-gradient-to-b from-white to-finland-50/50 p-6 text-left transition-shadow hover:shadow-card"
            aria-label="Kartı çevir"
          >
            <div className="flex items-center justify-between">
              <LevelBadge level={card.level} />
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{card.type}</span>
            </div>
            <p className="mt-6 text-3xl font-extrabold text-finland-950">{direction === 'fi-tr' ? card.fi : card.tr}</p>
            {direction === 'fi-tr' && card.pronunciation && (
              <p className="mt-2 text-sm text-slate-500">[{card.pronunciation}]</p>
            )}
            {!flipped ? (
              <p className="mt-6 text-xs text-slate-400">
                {direction === 'fi-tr' ? 'Anlamı görmek için dokunun' : 'Fince karşılığını görmek için dokunun'}
              </p>
            ) : (
              <div className="mt-5 space-y-3 border-t border-frost pt-4">
                <p className={`text-lg font-bold ${direction === 'fi-tr' ? 'text-finland-800' : 'text-finland-950 fi-text'}`}>
                  {direction === 'fi-tr' ? card.tr : card.fi}
                </p>
                {card.exampleFi && (
                  <div>
                    <p className="text-sm font-medium text-finland-900">{card.exampleFi}</p>
                    <p className="text-xs text-slate-500">{card.exampleTr}</p>
                  </div>
                )}
                {card.expressions && card.expressions.length > 0 && (
                  <p className="text-xs text-slate-500">İfadeler: {card.expressions.join(' · ')}</p>
                )}
              </div>
            )}
          </button>

          {direction === 'tr-fi' && (
            <div className="mt-3">
              <label className="label" htmlFor="vocab-answer">Fince karşılığını yazın</label>
              <div className="flex gap-2">
                <input
                  id="vocab-answer"
                  className="input fi-text"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') checkTyped()
                  }}
                  placeholder="Fince yazın…"
                />
                <button className="btn-secondary shrink-0 text-xs" onClick={checkTyped} disabled={typedResult !== null || !typed.trim()}>
                  Kontrol et
                </button>
              </div>
              {typedResult !== null && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-2 text-xs font-semibold ${typedResult ? 'text-emerald-600' : 'text-rose-600'}`}
                >
                  {typedResult ? 'Doğru yazdınız.' : `Doğrusu: ${card.fi}`}
                </p>
              )}
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <SpeakButton text={card.fi} label="Telaffuz" />
            {direction === 'tr-fi' && typedResult !== null ? (
              <button className="btn-primary ml-auto text-xs" onClick={() => answer(typedResult)}>
                Sonraki kart
              </button>
            ) : (
              <>
                <button className="btn-secondary ml-auto text-xs" onClick={() => answer(false)}>
                  Bilmiyorum
                </button>
                <button className="btn-primary text-xs" onClick={() => answer(true)}>
                  Biliyorum
                </button>
              </>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
            <span>Kutu {data.wordStates[card.id]?.box ?? 0}/7 · ustalık {masteryPercent(data.wordStates[card.id])}%</span>
            <button className="font-semibold text-finland-600" onClick={() => setSession(null)}>
              Oturumu bitir
            </button>
          </div>
        </Card>
      )}

      {session && !card && view === 'cards' && (
        <Card className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-slate-500">Oturum tamamlandı</p>
          <p className="my-2 text-4xl font-extrabold text-finland-800">
            {sessionStats.known}/{session.length}
          </p>
          <p className="text-sm text-slate-600">Bildiğiniz kelimeler daha uzun aralıkla, bilemedikleriniz yarın tekrar sorulur.</p>
          <div className="mt-4 flex justify-center gap-2">
            <button className="btn-secondary text-xs" onClick={() => startSession(dueList)}>
              Yeni oturum
            </button>
            <button className="btn-primary text-xs" onClick={() => setSession(null)}>
              Listeye dön
            </button>
          </div>
        </Card>
      )}

      {view === 'cards' && !session && (
        <Card className="mx-auto max-w-2xl">
          <h2 className="text-sm font-bold text-finland-950">Kart çalışma oturumu</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Seviyenizde ({data.profile.level}) tekrar zamanı gelen {dueList.length} kelime var. Bir oturum en fazla 20 kart içerir.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn-primary text-xs" onClick={() => startSession(dueList)}>
              Tekrar edilecek kelimelerle başla
            </button>
            <button className="btn-secondary text-xs" onClick={() => startSession(studyWords.filter((w) => w.level === data.profile.level))}>
              Seviyemdeki kelimelerle başla
            </button>
            <button className="btn-secondary text-xs" onClick={() => startSession(studyWords)}>
              Rastgele karışık
            </button>
          </div>
        </Card>
      )}

      {view === 'cloze' && (
        <div className="mx-auto max-w-2xl">
          {clozeSession && clozeSession.length > 0 ? (
            <>
              {clozeSummary && (
                <p className="mb-3 text-center text-xs font-semibold text-slate-500">
                  Son oturum: {clozeSummary.score}/{clozeSummary.total} doğru
                </p>
              )}
              <ClozeDrill
                questions={clozeSession}
                onAnswer={(wordId, correct) => recordWord(wordId, correct)}
                onFinish={(score, total) => setClozeSummary({ score, total })}
              />
              <div className="mt-3 flex justify-center gap-2">
                <button className="btn-secondary text-xs" onClick={startCloze}>
                  Yeni sorular
                </button>
                <button className="btn-ghost text-xs" onClick={() => setClozeSession(null)}>
                  Oturumu bitir
                </button>
              </div>
            </>
          ) : (
            <Card className="text-center">
              <h2 className="text-sm font-bold text-finland-950">Cümle içinde kelime</h2>
              <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-slate-500">
                Kelimeyi Türkçe anlamından değil, Fince cümledeki yerinden tanıyın. Her soruda örnek cümlede bir boşluk
                var; doğru kelimeyi seçin.
              </p>
              {clozeSession && clozeSession.length === 0 && (
                <p className="mt-2 text-xs font-semibold text-rose-600">
                  Seçilen kelimelerde kullanılabilir örnek cümle bulunamadı.
                </p>
              )}
              <button className="btn-primary mt-4 text-xs" onClick={startCloze}>
                10 soruluk oturum başla
              </button>
            </Card>
          )}
        </div>
      )}

      {view === 'topics' && (
        <>
          <div className="mb-4 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="input pl-9"
                placeholder="Fince veya Türkçe kelime ara…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Kelime ara"
              />
            </div>
            <select
              className="input sm:w-36"
              value={level}
              onChange={(e) => setLevel(e.target.value as CEFR | 'all')}
              aria-label="Seviye filtresi"
            >
              <option value="all">Tüm seviyeler</option>
              {['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <select
              className="input sm:w-56"
              value={topic ?? ''}
              onChange={(e) => setTopic(e.target.value || null)}
              aria-label="Konu filtresi"
            >
              <option value="">Tüm konular</option>
              {vocabTopics.map((t) => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>
          </div>

          {!topic && !query && (
            <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vocabTopics.map((t) => {
                const words = vocabWords.filter((w) => w.topic === t.id)
                const studied = words.filter((w) => data.wordStates[w.id]).length
                return (
                  <button key={t.id} onClick={() => setTopic(t.id)} className="card p-4 text-left transition-shadow hover:shadow-lift">
                    <p className="text-sm font-bold text-finland-950">{t.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500">{t.description}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>{words.length} kelime</span>
                      <span>{studied} çalışıldı</span>
                    </div>
                    <ProgressBar value={studied} max={words.length} className="mt-1.5" />
                  </button>
                )
              })}
            </div>
          )}

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-500">
              {filtered.length} kelime {topic ? `· ${vocabTopics.find((t) => t.id === topic)?.title}` : ''}
            </p>
            <div className="flex items-center gap-3">
              {printWords.length > 0 && (
                <button
                  type="button"
                  className="btn-secondary text-xs"
                  onClick={() => window.print()}
                  aria-label={`${printTitle} kelime listesini yazdır`}
                >
                  <Printer size={14} /> Yazdır
                </button>
              )}
              {(topic || query || level !== 'all') && (
                <button
                  className="text-xs font-semibold text-finland-700 hover:underline"
                  onClick={() => {
                    setTopic(null)
                    setQuery('')
                    setLevel('all')
                  }}
                >
                  Filtreleri temizle
                </button>
              )}
            </div>
          </div>

          <div className="card divide-y divide-frost">
            {filtered.slice(0, limit).map((w) => {
              const state = data.wordStates[w.id]
              return (
                <div key={w.id} className="flex flex-wrap items-center gap-3 p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-finland-950">{w.fi}</p>
                      <LevelBadge level={w.level} />
                      <span className="text-[10px] uppercase tracking-wide text-slate-400">{w.type}</span>
                      <SpeakButton text={w.fi} label="" />
                    </div>
                    <p className="text-xs text-slate-600">{w.tr} · <span className="text-slate-400">[{w.pronunciation}]</span></p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{w.exampleFi}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleFavorite(w.id)}
                      className={`rounded-lg p-2 ${state?.favorite ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'}`}
                      aria-label="Favorilere ekle"
                      title="Favori"
                    >
                      <Star size={15} fill={state?.favorite ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => toggleDifficult(w.id)}
                      className={`rounded-lg p-2 ${state?.difficult ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'}`}
                      aria-label="Zor kelimelere ekle"
                      title="Zor kelime"
                    >
                      <Flag size={15} fill={state?.difficult ? 'currentColor' : 'none'} />
                    </button>
                    <span className="hidden w-16 text-right text-[10px] font-semibold text-slate-400 sm:block">
                      {masteryPercent(state)}% ustalık
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          {filtered.length > limit && (
            <button className="btn-secondary mt-4 w-full text-xs" onClick={() => setLimit((l) => l + 60)}>
              Daha fazla göster ({filtered.length - limit} kaldı)
            </button>
          )}
        </>
      )}

      {view === 'favorites' && (
        <Card>
          <h2 className="text-sm font-bold">Favori kelimeler</h2>
          {favorites.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">Henüz favori yok. Kelime listesindeki yıldıza dokunarak ekleyin.</p>
          ) : (
            <ul className="mt-3 divide-y divide-frost">
              {favorites.map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-2 py-2.5">
                  <div>
                    <p className="text-sm font-semibold">{w.fi} <span className="font-normal text-slate-500">— {w.tr}</span></p>
                    <p className="text-[11px] text-slate-400">{w.exampleFi}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <SpeakButton text={w.fi} label="" />
                    <button className="btn-ghost px-2 py-1 text-[11px]" onClick={() => toggleFavorite(w.id)}>Çıkar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {favorites.length > 0 && (
            <button className="btn-primary mt-4 text-xs" onClick={() => startSession(favorites)}>Favorilerle kart çalış</button>
          )}
        </Card>
      )}

      {view === 'difficult' && (
        <Card>
          <h2 className="text-sm font-bold">Zor kelimeler</h2>
          <p className="mt-1 text-xs text-slate-500">İki veya daha fazla kez yanlış cevapladığınız kelimeler otomatik olarak buraya eklenir.</p>
          {difficult.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">Şu an zor kelime yok. Kart oturumunda bilemedikleriniz burada birikir.</p>
          ) : (
            <ul className="mt-3 divide-y divide-frost">
              {difficult.map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-2 py-2.5">
                  <div>
                    <p className="text-sm font-semibold">{w.fi} <span className="font-normal text-slate-500">— {w.tr}</span></p>
                    <p className="text-[11px] text-slate-400">{w.exampleFi}</p>
                  </div>
                  <SpeakButton text={w.fi} label="" />
                </li>
              ))}
            </ul>
          )}
          {difficult.length > 0 && (
            <button className="btn-primary mt-4 text-xs" onClick={() => startSession(difficult)}>Zor kelimelerle çalış</button>
          )}
        </Card>
      )}

      <Card className="mt-6">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950"><Plus size={15} /> Kendi kelime listem</h2>
        <p className="mt-1 text-xs text-slate-500">
          Günlük hayatta duyduğunuz kelimeleri kendi listenize ekleyin. Eklediğiniz kelimeler de tekrar oturumlarına ve günlük oturuma girer.
        </p>
        <form
          className="mt-3 flex flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (!customFi.trim() || !customTr.trim()) return
            addCustomWord(customFi.trim(), customTr.trim())
            setCustomFi('')
            setCustomTr('')
          }}
        >
          <input className="input sm:flex-1" placeholder="Fince kelime" value={customFi} onChange={(e) => setCustomFi(e.target.value)} required />
          <input className="input sm:flex-1" placeholder="Türkçe anlamı" value={customTr} onChange={(e) => setCustomTr(e.target.value)} required />
          <button className="btn-primary text-xs">Ekle</button>
        </form>
        <div className="mt-4 rounded-xl border border-frost p-3">
          <h3 className="flex items-center gap-1.5 text-xs font-bold text-finland-950">
            <Upload size={13} /> Anki / CSV aktarımı
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Biçim: <code>fi;tr;ornek</code> — her satır bir kelime. Virgül veya sekme de olur. Dosya UTF-8 olmalı; ilk satır
            başlık olabilir. En fazla 500 kelime alınır.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="btn-secondary text-xs" onClick={() => ankiFileRef.current?.click()}>
              <Upload size={13} /> Dosya seç
            </button>
            <button type="button" className="btn-secondary text-xs" onClick={exportAnki}>
              <Download size={13} /> Dışa aktar (CSV)
            </button>
            <input
              ref={ankiFileRef}
              type="file"
              accept=".csv,.txt,text/csv,text/plain"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (file) void loadAnkiFile(file)
              }}
            />
          </div>
          <label className="mt-3 block text-[11px] font-semibold text-slate-600" htmlFor="anki-text">
            Ya da listeyi yapıştırın
          </label>
          <textarea
            id="anki-text"
            className="input mt-1 min-h-[84px] w-full font-mono text-xs"
            value={ankiText}
            onChange={(e) => setAnkiText(e.target.value)}
            placeholder={'kirja;kitap\nvesi;su;Vesi on kylmää.'}
            spellCheck={false}
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button type="button" className="btn-primary text-xs" onClick={importAnki} disabled={!ankiText.trim()}>
              İçe aktar
            </button>
            {ankiPreview && (
              <span className={ankiPreview.ok ? 'text-[11px] text-slate-500' : 'text-[11px] font-semibold text-rose-600'}>
                {ankiPreview.ok
                  ? `${ankiPreview.cards.length} kelime hazır${ankiPreview.skipped ? `, ${ankiPreview.skipped} satır atlanacak` : ''}.`
                  : ankiPreview.error}
              </span>
            )}
          </div>
          {ankiMsg && <p role="status" className="mt-2 text-[11px] font-semibold text-emerald-700">{ankiMsg}</p>}
        </div>

        {data.customWords.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {data.customWords.map((w) => (
              <li key={customWordId(w)} className="chip border border-frost bg-finland-50 text-finland-900">
                {w.fi} — {w.tr}
                <button
                  className="ml-1 rounded-full p-0.5 text-finland-500 hover:bg-white hover:text-rose-600"
                  onClick={() => removeCustomWord(customWordId(w))}
                  aria-label={`${w.fi} kelimesini listeden çıkar`}
                  title="Listeden çıkar"
                >
                  <X size={11} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {!favorites.length && !difficult.length && view === 'topics' && filtered.length === 0 && (
        <div className="mt-4">
          <EmptyState title="Kelime bulunamadı" text="Arama terimini kısaltın veya seviye filtresini kaldırın." />
        </div>
      )}
      </div>
    </>
  )
}
