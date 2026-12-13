import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  Download,
  Flame,
  Headphones,
  Languages,
  Mic,
  PenLine,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react'
import { useAcademy, weeklyActivity } from '../lib/store'
import { backupReminderText, downloadBackup, shouldRemindBackup } from '../lib/backup'
import { freezeAvailable } from '../lib/streak'
import { buildExamPlan, phaseLabel } from '../lib/examPlan'
import { roadmapLevels } from '../data/roadmap'
import { useContent } from '../lib/content'
import {
  dueVocabularyCount,
  knownWords,
  listeningScore,
  overallProgress,
  readingScore,
  recommendNext,
  weakAreas,
  wordsLearned,
  writingScore,
  speakingScore,
  grammarScore,
} from '../lib/stats'
import { Card, LevelBadge, ProgressBar, ScoreBadge, SkillBars, Stat } from '../components/ui'
import { isFileSyncFresh, syncMeta } from '../lib/filesync'
import { OnboardingWizard, shouldShowOnboarding } from '../components/OnboardingWizard'

export default function Dashboard() {
  const { data, account, markBackupDownloaded } = useAcademy()
  const [showOnboarding, setShowOnboarding] = useState(() => shouldShowOnboarding(data.profile.placed))
  // Bulut klasörüne bağlı dosya güncelse ayrıca yedek indirme hatırlatması gerekmez.
  const backupDue = shouldRemindBackup(data) && !isFileSyncFresh(syncMeta())
  const handleBackup = () => {
    if (downloadBackup(data, account?.email)) markBackupDownloaded()
  }
  const { lessons: grammarLessons } = useContent()
  const today = new Date().toISOString().slice(0, 10)
  const todayMinutes = data.activity[today] ?? 0
  const goal = data.profile.dailyGoal
  const rec = recommendNext(data)
  const weak = weakAreas(data)
  const overall = overallProgress(data)
  const week = weeklyActivity(data)
  const maxWeek = Math.max(...week.map((w) => w.minutes), 30)
  const lastExams = data.examResults.slice(0, 3)
  const nextLevelIdx = roadmapLevels.findIndex((r) => r.level === data.profile.level)
  const plan = buildExamPlan(data)

  return (
    <div className="animate-soft-in space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-finland-900 p-6 text-white shadow-lift sm:p-8">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-finland-700/40 blur-2xl" aria-hidden />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-wider text-finland-200">Hoş geldiniz</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{data.profile.name}, bugün Fince konuşalım mı?</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-finland-100">
            {data.profile.placed
              ? `Seviyeniz ${data.profile.level}. Günlük hedefiniz ${goal} dakika. Kaldığınız yerden devam edin.`
              : 'Henüz seviye belirleme testi çözmediniz. 12 soruluk test ile doğru başlangıç seviyesini bulabilirsiniz.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link to="/gunluk" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-finland-900 hover:bg-finland-50">
              <Sparkles size={16} /> Günlük oturumu başlat
            </Link>
            <Link to={rec.path} className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
              Sıradaki: {rec.label} <ArrowRight size={16} />
            </Link>
            <span className="ml-auto flex items-center gap-4 text-xs font-semibold text-finland-100">
              <span
                className="flex items-center gap-1"
                title={freezeAvailable(data) ? 'Seri dondurma hakkı var: bir gün kaçırırsanız seri bozulmaz.' : 'Seri dondurma hakkı bu hafta kullanıldı.'}
              >
                <Flame size={14} className="text-orange-300" /> {data.streakCount} gün
              </span>
              <span className="flex items-center gap-1"><Zap size={14} className="text-amber-300" /> {data.xp} XP</span>
              <LevelBadge level={data.profile.level} />
            </span>
          </div>
        </div>
      </section>

      {showOnboarding && <OnboardingWizard onClose={() => setShowOnboarding(false)} />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Günlük hedef" value={`${todayMinutes}/${goal} dk`} hint={todayMinutes >= goal ? 'Hedef tamamlandı' : `${goal - todayMinutes} dakika kaldı`} icon={<Target size={16} />} />
        <Stat label="Toplam süre" value={`${Math.round(data.totalMinutes / 60)} sa`} hint={`${data.totalMinutes} dakika çalışma`} icon={<Clock size={16} />} />
        <Stat label="Kelime" value={knownWords(data)} hint={`${wordsLearned(data)} kelime çalışıldı · ${dueVocabularyCount(data)} tekrar`} icon={<Languages size={16} />} />
        <Stat label="Dilbilgisi" value={`${Object.keys(data.completedGrammar).length}/${grammarLessons.length}`} hint="Tamamlanan ders" icon={<BookOpen size={16} />} />
      </div>

      {backupDue && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <ShieldAlert size={18} className="shrink-0 text-amber-700" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-amber-900">İlerlemenizi yedekleyin</p>
            <p className="text-xs text-amber-800">
              {backupReminderText(data)} Tarayıcı verisi silinirse ilerleme kaybolur.
            </p>
          </div>
          <button className="btn-secondary text-xs" onClick={handleBackup}>
            <Download size={14} /> Yedek indir
          </button>
        </div>
      )}

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
              <CalendarDays size={15} className="text-finland-600" /> Sınav planı
            </h2>
            {plan.examDate ? (
              <p className="mt-1 text-xs text-slate-500">
                {new Date(`${plan.examDate}T12:00:00`).toLocaleDateString('tr-TR')} · {phaseLabel(plan.phase)} · Haftalık hedef{' '}
                {plan.weeklyTargetMinutes} dk
              </p>
            ) : (
              <p className="mt-1 text-xs text-slate-500">
                YKI tarihinizi girin; günlük odak ve haftalık hedef kayıtlarınıza göre hesaplanır.
              </p>
            )}
          </div>
          {plan.examDate ? (
            <div className="rounded-xl bg-finland-50 px-4 py-2 text-center">
              <p className="text-2xl font-extrabold leading-none text-finland-900">{Math.max(0, plan.daysLeft)}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-finland-700">gün kaldı</p>
            </div>
          ) : (
            <Link to="/ayarlar" className="btn-primary text-xs">
              Sınav tarihi ekle
            </Link>
          )}
        </div>

        {plan.examDate && (
          <>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">
              {plan.focus.map((item) => (
                <li key={item.skill} className="rounded-xl border border-frost p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-finland-900">{item.skill}</p>
                    <span className="text-[10px] font-semibold text-slate-500">{item.minutes} dk</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{item.action}</p>
                  <Link
                    to={item.path}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-finland-700 hover:underline"
                  >
                    Başla <ArrowRight size={12} />
                  </Link>
                </li>
              ))}
            </ul>
            {plan.warnings.length > 0 && (
              <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-700">
                <ShieldAlert size={13} className="mt-0.5 shrink-0" /> {plan.warnings[0]}
              </p>
            )}
          </>
        )}
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-finland-950">Genel ilerleme</h2>
            <span className="text-xs font-semibold text-slate-500">{data.profile.level} seviyesi</span>
          </div>
          <div className="mb-1 flex items-end justify-between">
            <span className="text-3xl font-extrabold text-finland-900">{overall}%</span>
            <span className="text-xs text-slate-500">Dilbilgisi, kelime ve süreye göre</span>
          </div>
          <ProgressBar value={overall} className="h-3" />

          <div className="mt-6">
            <p className="section-title mb-3">CEFR yol haritası</p>
            <div className="flex items-end justify-between gap-1">
              {roadmapLevels.map((r, i) => {
                const isCurrent = r.level === data.profile.level
                const isPast = i < nextLevelIdx
                return (
                  <div key={r.level} className="flex flex-1 flex-col items-center gap-1.5">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl text-xs font-bold ${
                        isCurrent
                          ? 'bg-finland-700 text-white shadow-sm'
                          : isPast
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-finland-50 text-finland-500'
                      }`}
                    >
                      {r.level}
                    </span>
                    <span className={`text-[10px] ${isCurrent ? 'font-bold text-finland-900' : 'text-slate-400'}`}>
                      {isPast ? 'Geçildi' : isCurrent ? 'Şimdi' : 'Sonra'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-sm font-bold text-finland-950">Beceri puanlarınız</h2>
          <SkillBars
            scores={[
              { label: 'Dilbilgisi', value: grammarScore(data) },
              { label: 'Dinleme', value: listeningScore(data) },
              { label: 'Okuma', value: readingScore(data) },
              { label: 'Yazma', value: writingScore(data) },
              { label: 'Konuşma', value: speakingScore(data) },
            ]}
          />
          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
            Puanlar yalnızca bu platformdaki alıştırma sonuçlarınıza dayanır. Resmi bir seviye belgesi değildir.
          </p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-finland-950">Haftalık çalışma</h2>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <TrendingUp size={14} /> {week.reduce((s, w) => s + w.minutes, 0)} dk
            </span>
          </div>
          <div className="flex h-40 items-end gap-2">
            {week.map((w) => (
              <div key={w.date} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[10px] font-semibold text-slate-400">{w.minutes || ''}</span>
                <div
                  className="w-full rounded-t-lg bg-finland-500/80 transition-all"
                  style={{ height: `${Math.max(4, Math.round((w.minutes / maxWeek) * 128))}px` }}
                  title={`${w.date}: ${w.minutes} dk`}
                />
                <span className={`text-[10px] ${w.date === today ? 'font-bold text-finland-800' : 'text-slate-400'}`}>{w.label}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-finland-950">
            <Trophy size={15} className="text-amber-500" /> Sıradaki öneri
          </h2>
          <p className="text-sm font-semibold text-finland-900">{rec.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">{rec.reason}</p>
          <Link to={rec.path} className="btn-primary mt-3 w-full text-xs">
            {rec.label}
          </Link>
          {weak.length > 0 && (
            <div className="mt-5 border-t border-frost pt-4">
              <p className="section-title mb-2">Güçlendirilecek alanlar</p>
              <ul className="space-y-2">
                {weak.map((w) => (
                  <li key={w.label} className="text-xs">
                    <div className="mb-1 flex justify-between">
                      <span className="font-medium text-slate-700">{w.label}</span>
                      <span className="font-bold text-rose-600">{w.score}%</span>
                    </div>
                    <ProgressBar value={w.score} />
                    <p className="mt-1 text-[11px] text-slate-500">{w.hint}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-sm font-bold text-finland-950">Hızlı erişim</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { to: '/dilbilgisi', label: 'Dilbilgisi', icon: BookOpen },
              { to: '/kelime', label: 'Kelime kartları', icon: Languages },
              { to: '/dinleme', label: 'Dinleme', icon: Headphones },
              { to: '/konusma', label: 'Konuşma', icon: Mic },
              { to: '/yazma', label: 'Yazma', icon: PenLine },
              { to: '/yki', label: 'YKI denemesi', icon: Trophy },
            ].map((q) => {
              const Icon = q.icon
              return (
                <Link key={q.to} to={q.to} className="flex items-center gap-2 rounded-xl border border-frost p-3 text-xs font-semibold text-finland-900 hover:bg-finland-50">
                  <Icon size={15} className="text-finland-600" /> {q.label}
                </Link>
              )
            })}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-sm font-bold text-finland-950">Son sınav sonuçları</h2>
          {lastExams.length === 0 ? (
            <p className="text-xs leading-relaxed text-slate-500">
              Henüz deneme sınavı yok. YKI Sınav Merkezi'nden zamanlı bir deneme başlatabilirsiniz.
            </p>
          ) : (
            <ul className="space-y-2">
              {lastExams.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 rounded-xl border border-frost p-3">
                  <div>
                    <p className="text-xs font-semibold text-finland-950">{e.examName}</p>
                    <p className="text-[11px] text-slate-500">
                      {new Date(e.date).toLocaleDateString('tr-TR')} · Tahmini seviye {e.estimatedLevel ?? '—'}
                    </p>
                  </div>
                  <ScoreBadge score={e.totalScore} total={e.maxScore} />
                </li>
              ))}
            </ul>
          )}
          <Link to="/yki" className="btn-secondary mt-3 w-full text-xs">
            Sınav merkezine git
          </Link>
        </Card>
      </div>
    </div>
  )
}
