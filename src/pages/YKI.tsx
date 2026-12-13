import { useEffect, useState } from 'react'
import { AlertCircle, Clock, GraduationCap, Play, Printer, RotateCcw, Trophy } from 'lucide-react'
import { ykiExams } from '../data/yki'
import { useAcademy } from '../lib/store'
import type { Exam, ExamResult, ExamSkill } from '../types'
import { Quiz } from '../components/Quiz'
import { AudioPlayer, SpeakButton } from '../components/AudioPlayer'
import { Card, LevelBadge, PageHeader, ProgressBar, SkillBars } from '../components/ui'
import { aggregateExam } from '../lib/exam'
import { citizenshipReady, levelAdvice, levelLabel, skillLevel } from '../lib/examLevel'
import { productionTasksFor } from '../data/yki-tasks'
import { ProductionSection } from '../components/ProductionSection'
import { PrintPages, type PrintBlock } from '../components/PrintPages'

const skillLabels: Record<ExamSkill, string> = {
  listening: 'Dinleme',
  reading: 'Okuma',
  writing: 'Yazma',
  speaking: 'Konuşma',
}

function mmss(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function YKI() {
  const { data, saveExam, recordMistakeItem } = useAcademy()
  const [activeExam, setActiveExam] = useState<Exam | null>(null)
  const [sectionIdx, setSectionIdx] = useState(0)
  const [results, setResults] = useState<Record<string, { score: number; total: number }>>({})
  const [report, setReport] = useState<ExamResult | null>(null)
  const [timeLeft, setTimeLeft] = useState(0)
  const [timeUp, setTimeUp] = useState(false)
  const [printExam, setPrintExam] = useState<Exam | null>(null)
  const [printAnswers, setPrintAnswers] = useState(false)

  // Yazdırma penceresi kapandıktan sonra gizli kâğıdı kaldır.
  useEffect(() => {
    const clear = () => setPrintExam(null)
    window.addEventListener('afterprint', clear)
    return () => window.removeEventListener('afterprint', clear)
  }, [])

  const section = activeExam?.sections[sectionIdx]

  useEffect(() => {
    if (!section || report) return
    setTimeLeft(section.timeLimitSec)
    setTimeUp(false)
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setTimeUp(true)
          clearInterval(timer)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section?.id, report])

  const finishExam = (final: Record<string, { score: number; total: number }>) => {
    if (!activeExam) return
    const result: ExamResult = {
      ...aggregateExam(activeExam, final),
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
    }
    saveExam(result)
    setReport(result)
  }

  const onSectionComplete = (score: number, total: number) => {
    if (!section) return
    const next = { ...results, [section.id]: { score, total } }
    setResults(next)
    if (sectionIdx + 1 >= (activeExam?.sections.length ?? 0)) {
      finishExam(next)
    } else {
      setSectionIdx((i) => i + 1)
    }
  }

  // Yazma ve konusma bolumlerine serbest uretim gorevlerini ekle.
  const withProductionTasks = (exam: Exam): Exam => ({
    ...exam,
    sections: exam.sections.map((s) =>
      s.skill === 'writing' || s.skill === 'speaking'
        ? { ...s, tasks: productionTasksFor(exam.id, s.skill) }
        : s,
    ),
  })

  const startExam = (exam: Exam) => {
    setActiveExam(withProductionTasks(exam))
    setSectionIdx(0)
    setResults({})
    setReport(null)
  }

  const reset = () => {
    setActiveExam(null)
    setReport(null)
    setResults({})
    setSectionIdx(0)
  }

  const printMock = (exam: Exam) => {
    setPrintExam(exam)
    // Kâğıt DOM'a girdikten sonra yazdırma penceresini aç.
    window.setTimeout(() => window.print(), 150)
  }

  const answerText = (answer: string | string[]) => (Array.isArray(answer) ? answer.join(' → ') : answer)
  const totalMinutes = printExam
    ? Math.round(printExam.sections.reduce((sum, s) => sum + s.timeLimitSec, 0) / 60)
    : 0

  // Kâğıt: her görev ayrı parçadır. Sayfa bölünmesi bölüm etiketiyle birlikte
  // hesaplanır; numaralar tek bir listede gibi devam eder.
  const printBlocks: PrintBlock[] = []
  if (printExam) {
    const exam = printExam
    const questionCount = exam.sections.reduce((sum, s) => sum + s.questions.length, 0)
    printBlocks.push({
      key: 'head',
      node: (
        <div className="print-head">
          <p className="print-brand">Finnish Academy</p>
          <h1>{exam.name} — deneme sınavı</h1>
          <p className="print-meta">
            {exam.level} · {new Date().toLocaleDateString('tr-TR')} · toplam ~{totalMinutes} dakika
          </p>
          <p className="print-meta">
            {exam.sections.length} bölüm · {questionCount} görev · 4 beceri
          </p>
          <p className="print-note">
            Bu deneme Finnish Academy tarafından üretilmiş özgün bir alıştırmadır; resmî YKI sınavı değildir ve resmî belge yerine
            geçmez. Dinleme bölümünün ses kaydı uygulamadadır; bu kâğıt sınav provası içindir. Yazma ve konuşma bölümlerinde kâğıt
            üzerindeki çoktan seçmeli görevler hızlı tekrar içindir; uygulamada serbest üretim görevi yapılır.
          </p>
        </div>
      ),
    })

    exam.sections.forEach((s, sectionIndex) => {
      const tag = `Bölüm ${sectionIndex + 1} · ${skillLabels[s.skill]}`
      s.questions.forEach((q, questionIndex) => {
        printBlocks.push({
          key: `q-${s.id}-${q.id}`,
          tag,
          node: (
            <>
              {questionIndex === 0 && (
                <>
                  <h2>
                    {sectionIndex + 1}. {s.title}
                  </h2>
                  <p className="print-meta">
                    Beceri: {skillLabels[s.skill]} · Süre: {Math.round(s.timeLimitSec / 60)} dk · {s.questions.length} görev
                  </p>
                  <p className="print-meta">{s.instructions}</p>
                </>
              )}
              <ol start={questionIndex + 1}>
                <li className="print-exercise">
                  <p className="print-prompt">{q.prompt}</p>
                  {q.finnish && <p className="print-fi">{q.finnish}</p>}
                  {q.options && q.options.length > 0 ? (
                    <ol className="print-options">
                      {q.options.map((option) => (
                        <li key={option}>{option}</li>
                      ))}
                    </ol>
                  ) : (
                    <div className="print-lines" aria-hidden="true">
                      {[0, 1, 2, 3].map((line) => (
                        <span key={line} />
                      ))}
                    </div>
                  )}
                </li>
              </ol>
            </>
          ),
        })
      })
    })

    if (printAnswers) {
      printBlocks.push({
        key: 'key-head',
        newPage: true,
        tag: 'Cevap anahtarı',
        node: (
          <>
            <h2>Cevap anahtarı</h2>
            <p className="print-meta">
              Yalnızca nesnel görevlerin cevabı yazılıdır. Açık uçlu görevlerde değerlendirme ölçütleri verilir; tek bir doğru cevap
              yoktur.
            </p>
          </>
        ),
      })
      exam.sections.forEach((s) => {
        const tag = `Cevap anahtarı · ${skillLabels[s.skill]}`
        s.questions.forEach((q, questionIndex) => {
          printBlocks.push({
            key: `key-${s.id}-${q.id}`,
            tag,
            node: (
              <>
                {questionIndex === 0 && <h3>{skillLabels[s.skill]}</h3>}
                <ol start={questionIndex + 1}>
                  <li className="print-exercise">
                    {q.options && q.options.length > 0 ? (
                      <>
                        <strong>{answerText(q.answer)}</strong>
                        {q.explanation && <span className="print-explanation"> — {q.explanation}</span>}
                      </>
                    ) : (
                      <span className="print-explanation">
                        Değerlendirme ölçütü: anlamın doğruluğu, dilbilgisi, uygun uzunluk ve tutarlılık.
                      </span>
                    )}
                  </li>
                </ol>
              </>
            ),
          })
        })
      })
    }
  }

  if (report) {
    const pct = Math.round((report.totalScore / Math.max(1, report.maxScore)) * 100)
    const weakest = (Object.entries(report.bySkill) as [ExamSkill, { score: number; total: number }][])
      .map(([k, v]) => ({ skill: k, pct: v.total ? Math.round((v.score / v.total) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct)
    return (
      <div className="animate-soft-in">
        <PageHeader
          kicker="Deneme raporu"
          title={`${report.examName} · sonuç`}
          subtitle="Bu rapor platform içi bir deneme sonucudur. Resmî YKI sonucu değildir ve resmî bir belge yerine geçmez."
          action={<button className="btn-secondary text-xs" onClick={reset}><RotateCcw size={14} /> Sınav merkezi</button>}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs text-slate-500">Toplam</p>
                <p className="text-4xl font-extrabold text-finland-900">{pct}%</p>
                <p className="text-xs text-slate-500">{report.totalScore}/{report.maxScore} puan</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Tahmini seviye</p>
                <div className="mt-1"><LevelBadge level={report.estimatedLevel ?? 'A1'} size="lg" /></div>
                <p className="mt-1 max-w-[220px] text-[11px] text-slate-400">Yalnızca bu denemedeki doğruluğa göre tahmindir.</p>
              </div>
            </div>
            <div className="mt-6">
              <h2 className="mb-3 text-sm font-bold">Beceri bazında</h2>
              <SkillBars
                scores={(Object.keys(report.bySkill) as ExamSkill[]).map((k) => ({
                  label: skillLabels[k],
                  value: report.bySkill[k].total ? Math.round((report.bySkill[k].score / report.bySkill[k].total) * 100) : 0,
                }))}
              />
            </div>
            <div className="mt-5">
              <h2 className="mb-3 text-sm font-bold">YKI beceri düzeyi (1–6)</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {(Object.keys(report.bySkill) as ExamSkill[]).map((k) => {
                  const row = report.bySkill[k]
                  const percent = row.total ? Math.round((row.score / row.total) * 100) : 0
                  const level = skillLevel(percent)
                  return (
                    <li key={k} className="rounded-xl border border-frost p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-700">{skillLabels[k]}</span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                            citizenshipReady(level) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
                          }`}
                        >
                          {levelLabel(level)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{levelAdvice(level)}</p>
                    </li>
                  )
                })}
              </ul>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                YKI her beceriye 1–6 arası düzey verir. Vatandaşlık için yaygın eşik B1 = 3'tür. Bu eşleme yüzdeye göre yapılan
                bir tahmindir; resmî YKI sonucu değildir.
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-finland-100 bg-finland-50/60 p-4">
              <h3 className="text-xs font-bold text-finland-900">Önerilen çalışma planı</h3>
              <ul className="mt-2 space-y-1 text-xs text-finland-900/90">
                <li>• En zayıf beceri: {skillLabels[weakest[0].skill]} ({weakest[0].pct}%). Bu modülde 2 kısa oturum yapın.</li>
                <li>• Günlük 15 kelime tekrarı + 1 dinleme kaydı ekleyin.</li>
                <li>• Yazma bölümünde her hafta bir B1 görevi tamamlayın.</li>
                {pct < 50 && <li>• Temel dilbilgisi (partitiivi, geçmiş zaman) derslerini yeniden çözün.</li>}
              </ul>
            </div>
          </Card>
          <Card>
            <h2 className="text-sm font-bold">Bölüm sonuçları</h2>
            <ul className="mt-3 space-y-2">
              {activeExam?.sections.map((s) => {
                const r = results[s.id]
                const p = r ? Math.round((r.score / Math.max(1, r.total)) * 100) : 0
                return (
                  <li key={s.id}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-medium">{skillLabels[s.skill]}</span>
                      <span className="font-semibold">{r ? `${r.score}/${r.total}` : '—'}</span>
                    </div>
                    <ProgressBar value={p} />
                  </li>
                )
              })}
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              Gerçek YKI sınavı OPH tarafından düzenlenir, ücretlidir ve ayrı kayıt gerektirir. Bu deneme puansal bir tahmin sunar;
              resmî YKI sonucu garantisi vermez.
            </p>
          </Card>
        </div>
      </div>
    )
  }

  if (activeExam && section) {
    return (
      <div className="animate-soft-in">
        <PageHeader
          backTo="/yki"
          kicker={`${activeExam.name} · Bölüm ${sectionIdx + 1}/${activeExam.sections.length}`}
          title={`${skillLabels[section.skill]} bölümü`}
          subtitle={
            section.tasks && section.tasks.length > 0
              ? `${section.tasks.length} görev · ${
                  section.skill === 'writing' ? 'yazılı cevap ve yerel değerlendirme' : 'en fazla 60 saniye kayıt ve kontrol listesi'
                } · Bu bölüm resmî YKI değildir.`
              : section.instructions
          }
          action={
            <div className="card flex items-center gap-2 px-4 py-2.5">
              <Clock size={16} className={timeLeft < 120 ? 'text-rose-500' : 'text-finland-600'} />
              <span className={`font-mono text-lg font-bold ${timeLeft < 120 ? 'text-rose-600' : 'text-finland-900'}`}>{mmss(timeLeft)}</span>
            </div>
          }
        />
        <div className="mb-4 flex items-center gap-2">
          {activeExam.sections.map((s, i) => (
            <div
              key={s.id}
              className={`h-1.5 flex-1 rounded-full ${i < sectionIdx ? 'bg-emerald-400' : i === sectionIdx ? 'bg-finland-600' : 'bg-finland-100'}`}
            />
          ))}
        </div>

        {timeUp && (
          <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
            <AlertCircle size={15} className="mt-0.5 shrink-0" />
            Süre doldu. Cevaplarınızı kontrol edip "Bölümü bitir" ile ilerleyin. Gerçek sınavda süre dolunca cevap kabul edilmez.
          </div>
        )}

        {section.skill === 'listening' && section.questions[0]?.finnish && (
          <Card className="mb-4">
            <p className="mb-2 text-xs font-semibold text-slate-500">Dinleme metni (sınavda bir kez veya iki kez çalınır)</p>
            <AudioPlayer
              text={section.questions.map((q) => q.finnish).filter(Boolean).join('. ')}
              title="Kaydı dinle"
            />
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-semibold text-finland-700">Transkripti göster (gerçek sınavda yok)</summary>
              <ul className="mt-2 space-y-1.5">
                {section.questions.map((q) => (
                  <li key={q.id} className="flex items-start gap-2 text-xs text-slate-600">
                    <SpeakButton text={q.finnish ?? ''} label="" />
                    <span>{q.finnish}</span>
                  </li>
                ))}
              </ul>
            </details>
          </Card>
        )}

        {section.tasks && section.tasks.length > 0 ? (
          <ProductionSection
            key={section.id}
            tasks={section.tasks}
            skill={section.skill === 'speaking' ? 'speaking' : 'writing'}
            onComplete={onSectionComplete}
          />
        ) : (
          <Quiz
            key={section.id}
            exercises={section.questions}
            title={`${skillLabels[section.skill]} bölümü`}
            finishLabel="Bölümü bitir"
            onWrong={(exercise) =>
              recordMistakeItem(`YKI · ${activeExam.name} · ${skillLabels[section.skill]}`, '/yki', exercise)
            }
            onComplete={onSectionComplete}
          />
        )}
      </div>
    )
  }

  return (
    <>
      {printExam && <PrintPages title={`${printExam.name} · deneme sınavı`} blocks={printBlocks} />}

      <div className="animate-soft-in no-print">
      <PageHeader
        kicker="Sınav hazırlığı"
        title="YKI Sınav Merkezi"
        subtitle="Yleinen kielitutkinto (YKI) biçimine göre hazırlanmış özgün deneme sınavları. Dört beceri, zamanlı bölümler ve Türkçe rapor."
        action={<span className="chip"><GraduationCap size={13} /> {ykiExams.length} deneme</span>}
      />

      <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <p className="font-bold">Önemli bilgi</p>
        <p className="mt-1">
          Bu sınavlar Finnish Academy tarafından üretilmiş <strong>özgün alıştırmalardır</strong>; resmî YKI sınavı veya resmî soru
          bankası değildir. YKI, OPH (Opetushallitus) tarafından düzenlenir; sınav tarihleri, ücretler ve kayıt koşulları için
          oph.fi / yki.fi adreslerini doğrulayın. Platform puanları resmî sertifika yerine geçmez.
        </p>
      </div>

      <label className="mb-4 flex items-start gap-2 rounded-xl border border-frost bg-white p-3 text-xs leading-relaxed text-slate-600">
        <input
          type="checkbox"
          className="mt-0.5"
          checked={printAnswers}
          onChange={(event) => setPrintAnswers(event.target.checked)}
        />
        <span>
          Yazdırırken cevap anahtarını da ekle. Nesnel görevlerin cevabı ayrı sayfada çıkar; yazma ve konuşma görevlerinde ölçütler
          yazılır.
        </span>
      </label>

      <div className="grid gap-4 md:grid-cols-3">
        {ykiExams.map((exam) => {
          const questions = exam.sections.reduce((s, x) => s + x.questions.length, 0)
          const mins = Math.round(exam.sections.reduce((s, x) => s + x.timeLimitSec, 0) / 60)
          return (
            <Card key={exam.id} className="flex flex-col">
              <div className="flex items-center justify-between">
                <span className="chip">{exam.level}</span>
                <Trophy size={16} className="text-finland-300" />
              </div>
              <h2 className="mt-2 text-base font-bold text-finland-950">{exam.name}</h2>
              <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-600">{exam.description}</p>
              <ul className="mt-3 space-y-1 text-[11px] text-slate-500">
                <li>4 bölüm · {questions} görev</li>
                <li>Toplam süre: ~{mins} dakika</li>
                <li>Dinleme, okuma, yazma, konuşma</li>
                <li>Yazma ve konuşma: serbest üretim görevi</li>
              </ul>
              <button className="btn-primary mt-4 w-full text-xs" onClick={() => startExam(exam)}>
                <Play size={13} /> Denemeyi başlat
              </button>
              <button
                className="btn-secondary mt-2 w-full text-xs"
                onClick={() => printMock(exam)}
                aria-label={`${exam.name} denemesini yazdır`}
              >
                <Printer size={13} /> Denemeyi yazdır
              </button>
            </Card>
          )
        })}
      </div>

      {data.examResults.length > 0 && (
        <Card className="mt-6">
          <h2 className="text-sm font-bold">Sınav geçmişi</h2>
          <ul className="mt-2 divide-y divide-frost">
            {data.examResults.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                <span className="font-medium text-slate-700">{r.examName}</span>
                <span className="text-slate-500">
                  {Math.round((r.totalScore / Math.max(1, r.maxScore)) * 100)}% · tahmini {r.estimatedLevel} ·{' '}
                  {new Date(r.date).toLocaleDateString('tr-TR')}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
      </div>
    </>
  )
}
