import { Award, Download, Flame, Target, TrendingUp, Zap } from 'lucide-react'
import { useAcademy, weeklyActivity } from '../lib/store'
import { badges } from '../data/badges'
import { useContent } from '../lib/content'
import {
  grammarScore,
  knownWords,
  levelProgress,
  listeningScore,
  overallProgress,
  readingScore,
  speakingScore,
  writingScore,
} from '../lib/stats'
import { downloadBackup } from '../lib/backup'
import { Card, PageHeader, ProgressBar, SkillBars, Stat } from '../components/ui'

export default function ProgressPage() {
  const { data, account, markBackupDownloaded } = useAcademy()
  const { lessons: grammarLessons } = useContent()
  const week = weeklyActivity(data)
  const maxWeek = Math.max(...week.map((w) => w.minutes), 30)
  const levels = levelProgress(data)
  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    const key = d.toISOString().slice(0, 10)
    return { key, minutes: data.activity[key] ?? 0 }
  })

  const exportData = () => {
    const fileName = `finnish-academy-ilerleme-${new Date().toISOString().slice(0, 10)}.json`
    if (downloadBackup(data, account?.email, fileName)) markBackupDownloaded()
  }

  const totalGrammar = grammarLessons.length
  const grammarDone = Object.keys(data.completedGrammar).length
  const studiedWords = Object.keys(data.wordStates).length

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Kişisel veriler"
        title="İlerlemem"
        subtitle="Tüm ilerlemeniz bu cihazdaki hesabınıza bağlıdır. Verilerinizi JSON olarak indirebilirsiniz."
        action={<button className="btn-secondary text-xs" onClick={exportData}><Download size={14} /> Verileri indir</button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Genel ilerleme" value={`${overallProgress(data)}%`} hint={`${data.profile.level} seviyesi`} icon={<TrendingUp size={16} />} />
        <Stat label="Seri" value={`${data.streakCount} gün`} hint={`Son çalışma: ${data.lastActiveDate || '—'}`} icon={<Flame size={16} />} />
        <Stat label="XP" value={data.xp} hint="Her doğru cevap ve ders XP kazandırır" icon={<Zap size={16} />} />
        <Stat label="Toplam süre" value={`${Math.round(data.totalMinutes / 60)} sa`} hint={`${data.totalMinutes} dakika`} icon={<Target size={16} />} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="text-sm font-bold">Son 7 gün</h2>
          <div className="mt-4 flex h-44 items-end gap-2">
            {week.map((w) => (
              <div key={w.date} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-[10px] font-semibold text-slate-400">{w.minutes || ''}</span>
                <div className="w-full rounded-t-lg bg-finland-500/80" style={{ height: `${Math.max(4, Math.round((w.minutes / maxWeek) * 140))}px` }} />
                <span className="text-[10px] text-slate-400">{w.label}</span>
              </div>
            ))}
          </div>
          <h3 className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">Son 30 gün</h3>
          <div className="mt-2 grid grid-cols-10 gap-1">
            {last30.map((d) => (
              <div
                key={d.key}
                title={`${d.key}: ${d.minutes} dk`}
                className={`aspect-square rounded ${d.minutes === 0 ? 'bg-slate-100' : d.minutes < 10 ? 'bg-finland-200' : d.minutes < 25 ? 'bg-finland-400' : 'bg-finland-700'}`}
              />
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-400">Koyu kare = daha fazla çalışma.</p>
        </Card>

        <Card>
          <h2 className="text-sm font-bold">Beceri puanları</h2>
          <div className="mt-4">
            <SkillBars
              scores={[
                { label: 'Dilbilgisi', value: grammarScore(data) },
                { label: 'Dinleme', value: listeningScore(data) },
                { label: 'Okuma', value: readingScore(data) },
                { label: 'Yazma', value: writingScore(data) },
                { label: 'Konuşma', value: speakingScore(data) },
              ]}
            />
          </div>
          <div className="mt-5 space-y-2 border-t border-frost pt-4 text-xs text-slate-600">
            <p>Dilbilgisi dersi: {grammarDone}/{totalGrammar}</p>
            <p>Çalışılan kelime: {studiedWords} ({knownWords(data)} öğrenildi)</p>
            <p>Okuma metni: {Object.keys(data.completedReading).length}</p>
            <p>Dinleme kaydı: {Object.keys(data.completedListening).length}</p>
            <p>Yazma görevi: {data.writingSubmissions.length}</p>
            <p>Konuşma oturumu: {data.speakingSessions.length}</p>
            <p>Sınav: {data.examResults.length}</p>
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-sm font-bold">Seviye tamamlama</h2>
          <div className="mt-3 space-y-3">
            {levels.map((l) => (
              <div key={l.level}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-slate-600">{l.level}</span>
                  <span className="font-semibold text-slate-500">{l.done}/{l.total} ders</span>
                </div>
                <ProgressBar value={l.done} max={l.total} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 text-sm font-bold"><Award size={15} className="text-amber-500" /> Başarılar</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {badges.map((b) => {
              const earned = data.achievements.includes(b.id)
              return (
                <div key={b.id} className={`rounded-xl border p-3 ${earned ? 'border-amber-200 bg-amber-50' : 'border-frost bg-slate-50/50'}`}>
                  <p className={`text-sm font-bold ${earned ? 'text-finland-950' : 'text-slate-400'}`}>
                    <span className="mr-1">{b.icon}</span>
                    {b.name}
                  </p>
                  <p className="text-[11px] text-slate-500">{b.description}</p>
                  {earned && <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">Kazanıldı</p>}
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <h2 className="text-sm font-bold">Sınav geçmişi</h2>
          {data.examResults.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">Henüz sınav yok.</p>
          ) : (
            <table className="mt-2 w-full text-left text-xs">
              <thead className="text-[10px] uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="py-1.5">Sınav</th>
                  <th>Tarih</th>
                  <th className="text-right">Puan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-frost">
                {data.examResults.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2 font-medium text-slate-700">{r.examName}</td>
                    <td className="text-slate-500">{new Date(r.date).toLocaleDateString('tr-TR')}</td>
                    <td className="text-right font-semibold">{Math.round((r.totalScore / Math.max(1, r.maxScore)) * 100)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card>
          <h2 className="text-sm font-bold">Yazma geçmişi</h2>
          {data.writingSubmissions.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">Henüz yazma görevi göndermediniz.</p>
          ) : (
            <ul className="mt-2 divide-y divide-frost">
              {data.writingSubmissions.slice(0, 8).map((w) => (
                <li key={w.id} className="flex items-center justify-between py-2 text-xs">
                  <span className="font-medium text-slate-700">{w.taskTitle}</span>
                  <span className="text-slate-500">{w.analysis.score}/100 · {w.analysis.estimatedLevel}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}
