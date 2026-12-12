import { useMemo, useState } from 'react'
import { BookText, Bookmark, Languages, Printer, Search } from 'lucide-react'
import { readingTexts } from '../data/reading'
import { useAcademy } from '../lib/store'
import type { CEFR, ReadingText } from '../types'
import { Quiz } from '../components/Quiz'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, EmptyState, LevelBadge, PageHeader, ScoreBadge, Tabs } from '../components/ui'
import { PrintPages, PrintQuestionBlock, type PrintBlock } from '../components/PrintPages'

const levels: (CEFR | 'all')[] = ['all', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

function findGloss(text: string, glossary: ReadingText['glossary']) {
  const clean = text.toLowerCase().replace(/[^a-zäöå'’-]/g, '')
  return (
    glossary.find((g) => g.fi.toLowerCase() === clean) ??
    glossary.find((g) => clean.startsWith(g.fi.toLowerCase().split(' ')[0]) && clean.length > 2) ??
    null
  )
}

export default function Reading() {
  const { data, completeContent, recordMistake, recordMistakeItem } = useAcademy()
  const [level, setLevel] = useState<CEFR | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showTranslation, setShowTranslation] = useState(false)
  const [query, setQuery] = useState('')
  const [lookup, setLookup] = useState<{ word: string; tr: string; note?: string } | null>(null)

  const filtered = useMemo(
    () =>
      readingTexts.filter(
        (t) =>
          (level === 'all' || t.level === level) &&
          (!query.trim() || t.title.toLowerCase().includes(query.toLowerCase()) || t.kind.toLowerCase().includes(query.toLowerCase())),
      ),
    [level, query],
  )
  const text = readingTexts.find((t) => t.id === selectedId)

  if (text) {
    const result = data.completedReading[text.id]

    // Kâğıt: başlık, metin, sözlük, çeviri ve sorular ayrı parçalardır.
    const printBlocks: PrintBlock[] = [
      {
        key: 'head',
        node: (
          <div className="print-head">
            <p className="print-brand">Finnish Academy</p>
            <h1>{text.title}</h1>
            <p className="print-meta">
              {text.level} · {text.kind} · {new Date().toLocaleDateString('tr-TR')}
            </p>
            <p className="print-meta">Kaynak: Finnish Academy — Okuma Akademisi</p>
            <p className="print-note">Metin ve sorular öğrenci kâğıdındadır; cevap anahtarı ayrı verilir.</p>
          </div>
        ),
      },
      {
        key: 'text',
        tag: 'Metin',
        node: (
          <>
            <h2>Metin</h2>
            {text.paragraphs.map((p, i) => (
              <p key={i}>{p.fi}</p>
            ))}
          </>
        ),
      },
      {
        key: 'glossary',
        tag: 'Sözlük',
        node: (
          <>
            <h2>Sözlük</h2>
            <ul>
              {text.glossary.map((g) => (
                <li key={g.fi}>
                  <strong>{g.fi}</strong> — {g.tr}
                  {g.note && <span className="print-explanation"> ({g.note})</span>}
                </li>
              ))}
            </ul>
          </>
        ),
      },
      {
        key: 'translation',
        tag: 'Türkçe çeviri',
        node: (
          <>
            <h2>Türkçe çeviri</h2>
            {text.paragraphs.map((p, i) => (
              <p key={i} className="print-meta">
                {p.tr}
              </p>
            ))}
          </>
        ),
      },
      ...text.questions.map((question, index) => ({
        key: `q-${question.id}`,
        tag: 'Sorular',
        node: (
          <PrintQuestionBlock
            question={question}
            number={index + 1}
            heading={index === 0 ? <h2>Sorular ({text.questions.length})</h2> : undefined}
          />
        ),
      })),
    ]

    return (
      <>
        <PrintPages title={text.title} blocks={printBlocks} />
        <div className="animate-soft-in no-print">
        <PageHeader
          backTo="/okuma"
          kicker={`${text.level} · ${text.kind}`}
          title={text.title}
          action={
            <div className="flex items-center gap-2">
              <LevelBadge level={text.level} size="lg" />
              <button
                type="button"
                className="btn-secondary text-xs"
                onClick={() => window.print()}
                aria-label={`${text.title} metnini yazdır`}
              >
                <Printer size={14} /> Yazdır
              </button>
            </div>
          }
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-finland-950">Metin</h2>
                <div className="flex items-center gap-2">
                  <button
                    className="text-xs font-semibold text-finland-700 hover:underline"
                    onClick={() => setShowTranslation((s) => !s)}
                  >
                    <Languages size={13} className="mr-1 inline" />
                    {showTranslation ? 'Türkçeyi gizle' : 'Türkçeyi göster'}
                  </button>
                  <SpeakButton text={text.paragraphs.map((p) => p.fi).join(' ')} label="Metni dinle" />
                </div>
              </div>
              <div className="mt-4 space-y-5">
                {text.paragraphs.map((p, i) => (
                  <div key={i}>
                    <p className="fi-text text-[15px] leading-7 text-finland-950">
                      {p.fi.split(/\s+/).map((word, wi) => {
                        const g = findGloss(word, text.glossary)
                        return (
                          <button
                            key={`${word}-${wi}`}
                            className={`mr-1 rounded px-0.5 text-left transition-colors ${g ? 'hover:bg-finland-100 underline decoration-finland-300 decoration-dotted underline-offset-4' : 'hover:bg-slate-100'}`}
                            onClick={() => {
                              if (g) setLookup({ word: g.fi, tr: g.tr, note: g.note })
                              else setLookup(null)
                            }}
                            title={g ? `${g.fi}: ${g.tr}` : 'Sözlükte yok'}
                          >
                            {word}
                          </button>
                        )
                      })}
                    </p>
                    {showTranslation && <p className="mt-1.5 border-l-2 border-finland-100 pl-3 text-xs leading-relaxed text-slate-500">{p.tr}</p>}
                  </div>
                ))}
              </div>
              {lookup && (
                <div className="mt-4 rounded-xl border border-finland-200 bg-finland-50 p-3 text-xs">
                  <p className="font-bold text-finland-900">{lookup.word} — {lookup.tr}</p>
                  {lookup.note && <p className="mt-1 text-slate-600">{lookup.note}</p>}
                  <button className="mt-1 text-[11px] font-semibold text-finland-600" onClick={() => setLookup(null)}>Kapat</button>
                </div>
              )}
              <p className="mt-3 text-[11px] text-slate-400">Altı çizili kelimelere dokunun: sözlük anlamı ve dilbilgisi notu görünür.</p>
            </Card>

            <div>
              <h2 className="mb-2 text-sm font-bold text-finland-950">Okuma soruları</h2>
              <Quiz
                exercises={text.questions}
                title="Okuma alıştırması"
                finishLabel="Sonucu kaydet"
                onMistake={(tag) => recordMistake(`Okuma (${tag})`)}
                onWrong={(exercise) => recordMistakeItem(`Okuma · ${text.title}`, '/okuma', exercise)}
                onComplete={(score, total) => completeContent('reading', text.id, score, total)}
              />
              {result && <p className="mt-3 text-xs text-slate-500">En iyi sonuç: {result.score}/{result.total}</p>}
            </div>
          </div>

          <aside className="space-y-4">
            <Card>
              <p className="section-title flex items-center gap-1"><Bookmark size={12} /> Sözlük</p>
              <ul className="mt-2 divide-y divide-frost">
                {text.glossary.map((g) => (
                  <li key={g.fi} className="py-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-finland-900">{g.fi}</p>
                      <SpeakButton text={g.fi} label="" />
                    </div>
                    <p className="text-xs text-slate-500">{g.tr}</p>
                    {g.note && <p className="mt-0.5 text-[11px] text-finland-600">{g.note}</p>}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <p className="section-title">Okuma stratejisi</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Önce metni baştan sona okuyun, anlamadığınız kelimelerde durmayın. Sonra sözlükle ikinci kez okuyun. En son Türkçe
                çeviriyle karşılaştırın.
              </p>
            </Card>
          </aside>
        </div>
        </div>
      </>
    )
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Modül E"
        title="Okuma Akademisi"
        subtitle="Kısa mesajlardan akademik metinlere. Her metin Türkçe çeviri, tıklanabilir sözlük ve anlama soruları içerir."
        action={<span className="chip"><BookText size={13} /> {readingTexts.length} metin</span>}
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <Tabs tabs={levels.map((l) => ({ id: l, label: l === 'all' ? 'Tümü' : l }))} active={level} onChange={setLevel} />
        <div className="relative sm:ml-auto sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9" placeholder="Metin ara" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Metin ara" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Metin yok" text="Bu seviyede henüz metin yok. Başka bir seviye deneyin." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((t) => {
            const result = data.completedReading[t.id]
            return (
              <button
                key={t.id}
                onClick={() => {
                  setSelectedId(t.id)
                  setShowTranslation(false)
                  setLookup(null)
                }}
                className="card p-5 text-left transition-shadow hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={t.level} />
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{t.kind}</span>
                  </div>
                  {result ? <ScoreBadge score={result.score} total={result.total} /> : <span className="text-[11px] text-slate-400">Yeni</span>}
                </div>
                <h3 className="mt-2 text-base font-bold text-finland-950">{t.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{t.paragraphs[0]?.tr}</p>
                <p className="mt-3 text-[11px] font-semibold text-finland-700">{t.questions.length} soru · sözlük · çeviri</p>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
