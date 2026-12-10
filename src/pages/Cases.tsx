import { useMemo, useState } from 'react'
import { CheckCircle2, Info, RotateCcw, Search, XCircle } from 'lucide-react'
import { caseById, caseGovernments, nounCases } from '../data/cases'
import { shuffle } from '../lib/srs'
import { SpeakButton } from '../components/AudioPlayer'
import { Card, PageHeader, ProgressBar, Tabs } from '../components/ui'

type Tab = 'haller' | 'rektio' | 'quiz'

interface QuizQuestion {
  id: string
  kind: 'muoto' | 'rektio'
  prompt: string
  finnish: string
  options: string[]
  answer: string
  explanation: string
}

/** Kelime -> o kelimenin farklı hâllerdeki biçimleri. */
function buildFormIndex() {
  const index = new Map<string, { caseId: string; form: string }[]>()
  for (const nounCase of nounCases) {
    for (const item of nounCase.forms) {
      const list = index.get(item.word) ?? []
      list.push({ caseId: nounCase.id, form: item.form })
      index.set(item.word, list)
    }
  }
  return index
}

function buildQuiz(size = 20): QuizQuestion[] {
  const index = buildFormIndex()
  const formPool = nounCases.flatMap((nounCase) =>
    nounCase.forms
      .filter((item) => (index.get(item.word)?.length ?? 0) >= 5)
      .map((item) => ({ nounCase, item })),
  )

  const formQuestions: QuizQuestion[] = []
  for (const { nounCase, item } of shuffle(formPool)) {
    if (formQuestions.length >= 12) break
    const allForms = index.get(item.word) ?? []
    const distractors = shuffle(allForms.filter((f) => f.form !== item.form))
      .map((f) => f.form)
      .filter((form, i, list) => list.indexOf(form) === i)
      .slice(0, 3)
    if (distractors.length < 3) continue
    formQuestions.push({
      id: `muoto-${item.word}-${nounCase.id}`,
      kind: 'muoto',
      prompt: `“${item.word}” kelimesinin ${nounCase.name} (${nounCase.trName}) biçimi hangisi?`,
      finnish: `${item.word} → ?`,
      options: shuffle([item.form, ...distractors]),
      answer: item.form,
      explanation: `Doğru biçim: ${item.form}. ${nounCase.name} eki ${nounCase.suffix}. ${nounCase.usage[0] ?? ''}`.trim(),
    })
  }

  const rektioPool = shuffle(caseGovernments).slice(0, 8)
  const caseNames = nounCases.map((c) => c.name)
  const rektioQuestions: QuizQuestion[] = rektioPool.map((gov) => {
    const correct = caseById(gov.caseId)
    const wrong = shuffle(caseNames.filter((name) => name !== correct?.name)).slice(0, 3)
    const example = gov.examples[0]
    return {
      id: `rektio-${gov.id}`,
      kind: 'rektio',
      prompt: `“${gov.verb}” (${gov.tr}) fiili hangi hâli ister?`,
      finnish: example.fi,
      options: shuffle([correct?.name ?? 'Partitiivi', ...wrong]),
      answer: correct?.name ?? 'Partitiivi',
      explanation: `${gov.verb} + ${correct?.name ?? ''} (${correct?.trName ?? ''}). Örnek: ${example.fi} — ${example.tr}${gov.pitfall ? ` ${gov.pitfall}` : ''}`,
    }
  })

  return shuffle([...formQuestions, ...rektioQuestions]).slice(0, size)
}

export default function Cases() {
  const [tab, setTab] = useState<Tab>('haller')

  return (
    <div className="animate-soft-in space-y-5">
      <PageHeader
        kicker="Dilbilgisi laboratuvarı"
        title="Hâl ekleri ve fiil rektio"
        subtitle="Finede ismin hâli cümlenin anlamını taşır. Aşağıda 11 hâlin ekleri ve en sık kullanılan fiillerin istediği hâller var. Türkçede nesne yalın kalır; Finede çoğu zaman bir ek gerekir."
        action={<span className="chip">{nounCases.length} hâl · {caseGovernments.length} fiil</span>}
      />

      <Tabs<Tab>
        tabs={[
          { id: 'haller', label: 'Hâller', count: nounCases.length },
          { id: 'rektio', label: 'Fiil + hâl', count: caseGovernments.length },
          { id: 'quiz', label: 'Alıştırma' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'haller' && <CaseCards />}
      {tab === 'rektio' && <GovernmentList />}
      {tab === 'quiz' && <CaseQuiz />}
    </div>
  )
}

function CaseCards() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {nounCases.map((nounCase) => (
          <Card key={nounCase.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-finland-950">{nounCase.name}</h2>
                <p className="text-xs font-semibold text-finland-600">{nounCase.trName}</p>
              </div>
              <span className="chip border border-frost bg-slate-50 font-mono text-slate-600">{nounCase.suffix}</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Soru: <span className="font-semibold text-finland-700">{nounCase.question}</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600">
              {nounCase.usage.map((line) => (
                <li key={line} className="flex gap-1.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-finland-400" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <caption className="pb-1 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Örnek çekimler
                </caption>
                <thead>
                  <tr className="text-[11px] uppercase tracking-wide text-slate-400">
                    <th scope="col" className="py-1 pr-2 font-semibold">Yalın</th>
                    <th scope="col" className="py-1 pr-2 font-semibold">{nounCase.name}</th>
                    <th scope="col" className="py-1 font-semibold">Dinle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-frost">
                  {nounCase.forms.map((item) => (
                    <tr key={`${nounCase.id}-${item.word}`}>
                      <td className="py-1.5 pr-2 text-slate-500">
                        {item.word}
                        {item.note ? <span className="ml-1 text-[10px] text-slate-400">({item.note})</span> : null}
                      </td>
                      <td className="fi-text py-1.5 pr-2 font-semibold text-finland-900">{item.form}</td>
                      <td className="py-1.5">
                        <SpeakButton text={item.form} label="" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
          <Info size={14} /> Nasıl çalışılır?
        </h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
          <li>• Önce soru sözcüğünü öğrenin: missä? mistä? mihin? Bu üçü yer hâllerinin temelidir.</li>
          <li>• Fiil + hâl çiftini birlikte ezberleyin: pitää + kahvista, rakastaa + sinua.</li>
          <li>• Bir cümleyi yüksek sesle söyleyin; hâl eki cümlenin ritmini bozar, bu yüzden duymak gerekir.</li>
          <li>• Alıştırmada yanlış yaptığınız hâli not edin ve tabloya dönün.</li>
        </ul>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-900">
          Ses, tarayıcının Fince konuşma sesidir; insan kaydı değildir. Cihazınızda Fince ses paketi yoksa düğme sessiz kalır. Alıştırma
          puanı yalnızca bu sayfadaki doğru/yanlış sayısıdır; resmî bir seviye değerlendirmesi değildir.
        </p>
      </Card>
    </>
  )
}

function GovernmentList() {
  const [query, setQuery] = useState('')
  const [caseFilter, setCaseFilter] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return caseGovernments.filter((gov) => {
      if (caseFilter !== 'all' && gov.caseId !== caseFilter) return false
      if (!q) return true
      return (
        gov.verb.toLowerCase().includes(q) ||
        gov.tr.toLowerCase().includes(q) ||
        gov.examples.some((example) => example.fi.toLowerCase().includes(q) || example.tr.toLowerCase().includes(q))
      )
    })
  }, [query, caseFilter])

  return (
    <>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Fiil, Türkçe anlam veya örnek cümle ara…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Fiil rektio ara"
          />
        </div>
        <select
          className="input sm:w-56"
          value={caseFilter}
          onChange={(event) => setCaseFilter(event.target.value)}
          aria-label="Hâl filtresi"
        >
          <option value="all">Tüm hâller</option>
          {nounCases.map((nounCase) => (
            <option key={nounCase.id} value={nounCase.id}>
              {nounCase.name} — {nounCase.trName}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-3 text-xs font-semibold text-slate-500">{filtered.length} fiil</p>

      {filtered.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-600">Aramanıza uygun fiil bulunamadı. Hâl filtresini kaldırıp yeniden deneyin.</p>
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((gov) => {
            const nounCase = caseById(gov.caseId)
            return (
              <Card key={gov.id} className="!p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="fi-text text-sm font-bold text-finland-950">{gov.verb}</p>
                    <p className="text-xs text-slate-500">{gov.tr}</p>
                  </div>
                  <span className="chip border border-finland-200 bg-finland-50 text-finland-800">
                    + {nounCase?.name ?? gov.caseId}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {gov.examples.map((example) => (
                    <li key={example.fi} className="rounded-xl bg-finland-50/50 px-2.5 py-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="fi-text text-sm font-medium text-finland-900">{example.fi}</p>
                        <SpeakButton text={example.fi} label="" />
                      </div>
                      <p className="text-xs text-slate-500">{example.tr}</p>
                      {example.note ? <p className="mt-0.5 text-[11px] text-slate-400">{example.note}</p> : null}
                    </li>
                  ))}
                </ul>
                {gov.pitfall ? (
                  <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-900">
                    {gov.pitfall}
                  </p>
                ) : null}
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}

function CaseQuiz() {
  const [quizKey, setQuizKey] = useState(0)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const questions = useMemo(() => buildQuiz(20), [quizKey])
  const question = questions[index]

  const restart = () => {
    setQuizKey((key) => key + 1)
    setIndex(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
  }

  if (!questions.length || !question) {
    return (
      <Card>
        <p className="text-sm text-slate-600">Alıştırma hazırlanamadı. Sayfayı yenileyin.</p>
      </Card>
    )
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <Card className="mx-auto max-w-2xl text-center">
        <h2 className="text-sm font-bold uppercase tracking-wide text-finland-500">Alıştırma sonucu</h2>
        <p className="my-2 text-5xl font-extrabold text-finland-800">{pct}%</p>
        <p className="text-sm text-slate-600">
          {score} / {questions.length} doğru
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
          {pct >= 85
            ? 'Hâller oturmuş görünüyor. Fiil + hâl listesinde daha az kullandığınız fiillere bakın.'
            : pct >= 55
              ? 'Temel oturmuş, ama bazı ekler karışıyor. Yanlış yaptığınız hâlin tablosuna dönün.'
              : 'Önce hâl tablolarını ve soru sözcüklerini tekrar edin; sonra alıştırmayı yeniden çözün.'}
        </p>
        <button className="btn-primary mt-5 text-xs" onClick={restart}>
          <RotateCcw size={14} /> Yeni sorularla tekrar çöz
        </button>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
          Bu puan yalnızca bu alıştırmadaki doğru cevap sayısıdır. Resmî seviye veya sınav sonucu değildir.
        </p>
      </Card>
    )
  }

  const answered = picked !== null
  const isCorrect = picked === question.answer

  return (
    <Card className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>
          {question.kind === 'muoto' ? 'Biçim' : 'Fiil + hâl'} · {index + 1}/{questions.length}
        </span>
        <span>Doğru: {score}</span>
      </div>
      <ProgressBar value={index} max={questions.length} className="mb-5" />

      <p className="text-sm font-semibold text-finland-950">{question.prompt}</p>
      <p className="fi-text mt-2 rounded-xl bg-finland-50/70 px-3 py-2 text-base font-medium text-finland-900">{question.finnish}</p>

      <div className="mt-4 space-y-2">
        {question.options.map((option, optionIndex) => {
          const selected = picked === option
          const correctOption = option === question.answer
          const tone = !answered
            ? 'border-finland-100 bg-white hover:bg-finland-50/60'
            : correctOption
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
              : selected
                ? 'border-rose-300 bg-rose-50 text-rose-900'
                : 'border-finland-100 bg-white text-slate-500'
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(option)
                if (option === question.answer) setScore((value) => value + 1)
              }}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors ${tone}`}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border border-current/20 text-xs font-bold">
                {String.fromCharCode(65 + optionIndex)}
              </span>
              <span className="fi-text">{option}</span>
            </button>
          )
        })}
      </div>

      <div role="status" aria-live="polite">
        {answered && (
          <div
            className={`mt-4 rounded-xl border p-3 text-sm ${
              isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-900' : 'border-rose-200 bg-rose-50 text-rose-900'
            }`}
          >
            <p className="mb-1 flex items-center gap-1.5 font-bold">
              {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
              {isCorrect ? 'Doğru' : `Doğru cevap: ${question.answer}`}
            </p>
            <p className="text-xs leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-end">
        {answered ? (
          <button
            className="btn-primary text-xs"
            onClick={() => {
              if (index + 1 >= questions.length) {
                setFinished(true)
                return
              }
              setIndex((value) => value + 1)
              setPicked(null)
            }}
          >
            {index + 1 >= questions.length ? 'Bitir' : 'Sonraki'}
          </button>
        ) : (
          <p className="text-[11px] text-slate-400">Bir seçenek seçin.</p>
        )}
      </div>
    </Card>
  )
}
