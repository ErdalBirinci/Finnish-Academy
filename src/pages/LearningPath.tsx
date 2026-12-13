import { useMemo, useState } from 'react'
import { CheckCircle2, ChevronRight, Compass, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAcademy } from '../lib/store'
import { publishedLessons } from '../lib/content'
import { roadmapLevels, levelOrder } from '../data/roadmap'
import type { Exercise, CEFR } from '../types'
import { Quiz } from '../components/Quiz'
import { randomId } from '../lib/storage'
import { Card, LevelBadge, LockedNotice, PageHeader, ProgressBar, SuccessNote } from '../components/ui'

const placementLevels: CEFR[] = ['A1', 'A2', 'B1', 'B2', 'C1']

function buildPlacementTest(): Exercise[] {
  const picked: Exercise[] = []
  for (const level of placementLevels) {
    const atLevel = publishedLessons().filter((l) => l.level === level)
    for (const lesson of atLevel.slice(0, 2)) {
      const ex = lesson.exercises.find((e) => e.type === 'multiple-choice')
      if (ex) picked.push({ ...ex, id: `pl-${ex.id}`, prompt: `${level} · ${ex.prompt}` })
    }
  }
  return picked.slice(0, 12)
}

export default function LearningPath() {
  const { data, setLevel, saveExam } = useAcademy()
  const [showTest, setShowTest] = useState(false)
  const [testResult, setTestResult] = useState<{ score: number; total: number; level: CEFR } | null>(null)
  const placement = useMemo(buildPlacementTest, [])
  const currentIdx = levelOrder.indexOf(data.profile.level)

  const estimate = (score: number, total: number): CEFR => {
    const ratio = score / Math.max(1, total)
    if (ratio >= 0.9) return 'B2'
    if (ratio >= 0.75) return 'B1'
    if (ratio >= 0.6) return 'A2'
    if (ratio >= 0.4) return 'A1'
    return 'A0'
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="CEFR yol haritası"
        title="Öğrenme Yolum"
        subtitle="Her seviye ölçülebilir hedeflerden oluşur. Seviye atlamak için önce o seviyenin hedeflerini tamamlayın veya seviye belirleme testini çözün."
        action={
          <button className="btn-secondary text-xs" onClick={() => setShowTest((s) => !s)}>
            <Compass size={15} /> Seviye belirleme testi
          </button>
        }
      />

      {showTest && (
        <Card className="mb-6">
          <h2 className="text-sm font-bold text-finland-950">Seviye belirleme testi</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            12 çoktan seçmeli soru. Sonuç yalnızca başlangıç seviyesini önerir; resmi bir seviye belgesi değildir. Dilerseniz
            seviyenizi elle de seçebilirsiniz.
          </p>
          <div className="mt-4">
            {testResult ? (
              <div className="rounded-xl border border-finland-100 bg-finland-50/60 p-4">
                <p className="text-sm font-semibold text-finland-900">
                  Sonuç: {testResult.score}/{testResult.total} doğru · önerilen seviye <LevelBadge level={testResult.level} />
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Bu sonuç yalnızca dilbilgisi örneklerine dayanır. Dinleme ve konuşma becerilerinizi ayrıca değerlendirmeniz önerilir.
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    className="btn-primary text-xs"
                    onClick={() => {
                      setLevel(testResult.level, true)
                      saveExam({
                        id: randomId('exam'),
                        examId: 'placement',
                        examName: 'Seviye belirleme testi',
                        date: new Date().toISOString(),
                        totalScore: testResult.score,
                        maxScore: testResult.total,
                        bySkill: {
                          listening: { score: 0, total: 0 },
                          reading: { score: 0, total: 0 },
                          writing: { score: 0, total: 0 },
                          speaking: { score: 0, total: 0 },
                        },
                        estimatedLevel: testResult.level,
                      })
                      setShowTest(false)
                      setTestResult(null)
                    }}
                  >
                    Bu seviyeyi uygula
                  </button>
                  <button className="btn-secondary text-xs" onClick={() => setTestResult(null)}>
                    Yeniden çöz
                  </button>
                </div>
              </div>
            ) : (
              <Quiz
                exercises={placement}
                title="Seviye belirleme"
                finishLabel="Sonucu gör"
                onComplete={(score, total) => {
                  const level = estimate(score, total)
                  setTestResult({ score, total, level })
                }}
              />
            )}
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {roadmapLevels.map((r, idx) => {
          const lessons = publishedLessons().filter((l) => l.level === r.level)
          const done = lessons.filter((l) => data.completedGrammar[l.id]).length
          const pct = Math.round((done / Math.max(1, lessons.length)) * 100)
          const isCurrent = r.level === data.profile.level
          const isLocked = idx > currentIdx + 1
          const isPast = idx < currentIdx
          return (
            <Card key={r.level} className={isCurrent ? 'ring-2 ring-finland-500/60' : ''}>
              <div className="flex flex-wrap items-start gap-4">
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-sm font-extrabold ${
                    isCurrent
                      ? 'bg-finland-700 text-white'
                      : isPast
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-finland-50 text-finland-600'
                  }`}
                >
                  {r.level}
                </span>
                <div className="min-w-[200px] flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-finland-950">{r.title}</h2>
                    <span className="text-xs text-slate-500">· {r.subtitle}</span>
                    {isCurrent && <span className="chip">Şu anki seviye</span>}
                    {isPast && <span className="chip border-emerald-200 bg-emerald-50 text-emerald-700">Tamamlandı</span>}
                  </div>
                  <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                    {r.objectives.map((o) => (
                      <li key={o} className="flex items-start gap-1.5 text-xs leading-relaxed text-slate-600">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-finland-400" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full sm:w-56">
                  <div className="mb-1 flex justify-between text-[11px] font-semibold text-slate-500">
                    <span>{done}/{lessons.length} ders</span>
                    <span>{pct}%</span>
                  </div>
                  <ProgressBar value={pct} />
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                    Hedef: {r.grammarTarget} ders · {r.vocabTarget} kelime · {r.minutesTarget} dakika
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link to={`/dilbilgisi?level=${r.level}`} className="btn-secondary px-3 py-1.5 text-[11px]">
                      Derslere git <ChevronRight size={13} />
                    </Link>
                    {!isCurrent && (
                      <button className="btn-ghost px-2 py-1.5 text-[11px]" onClick={() => setLevel(r.level)}>
                        Seviyeyi seç
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {isLocked && (
                <div className="mt-4">
                  <LockedNotice>
                    Bu seviye henüz kilitli görünüyor: içerik önerileri seviyenizin çok üstünde olabilir. Seviye belirleme testini
                    çözmeniz veya seviyeyi elle seçmeniz önerilir. Kilit yalnızca yönlendirme amaçlıdır; içerik erişimini engellemez.
                  </LockedNotice>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      <Card className="mt-6">
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <Lock size={15} className="text-slate-400" /> Seviye ve sertifika hakkında
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Platform, çalışmanızı belgeleyen yazdırılabilir bir seviye tamamlama belgesi üretir. Bu belge resmi bir dil yeterlilik
          belgesi değildir. Resmi dil yeterliliği için YKI (Yleinen kielitutkinto) sertifikası gerekir. YKI sınavı ve Finlandiya
          vatandaşlığı dil koşulları için resmi kaynakları (oph.fi, migri.fi) doğrulayın.{' '}
          <Link to="/sertifika" className="font-semibold text-finland-700 hover:underline">
            Belgeyi aç
          </Link>
        </p>
        <SuccessNote>
          Öğrenme planınız haftalık olarak güncellenir: zorlandığınız konular tekrar listesine eklenir, başarılı olduğunuz konularda
          zorluk artar.
        </SuccessNote>
      </Card>
    </div>
  )
}
