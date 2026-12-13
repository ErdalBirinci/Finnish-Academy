import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, Download, Flame, Printer, Share2, Target, TrendingUp, Zap } from 'lucide-react'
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
import { estimateMastery, forecastExamReadiness } from '../lib/mastery'
import { buildReport, formatReportDate } from '../lib/report'
import { downloadShareCard } from '../lib/share-card'
import { readingTexts } from '../data/reading'
import { listeningTracks } from '../data/listening'
import { Card, PageHeader, ProgressBar, SkillBars, Stat } from '../components/ui'
import { PrintPages, type PrintBlock } from '../components/PrintPages'

export default function ProgressPage() {
  const { data, account, markBackupDownloaded } = useAcademy()
  const [cardMsg, setCardMsg] = useState<string | null>(null)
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

  const exportWeekCard = async () => {
    const ok = await downloadShareCard(
      data,
      week.map((row) => ({ label: row.label, minutes: row.minutes })),
    )
    setCardMsg(ok ? 'Haftalık kart indirildi.' : 'Kart oluşturulamadı. Tarayıcıyı yenileyip deneyin.')
  }

  const exportData = () => {
    const fileName = `finnish-academy-ilerleme-${new Date().toISOString().slice(0, 10)}.json`
    if (downloadBackup(data, account?.email, fileName)) markBackupDownloaded()
  }

  const totalGrammar = grammarLessons.length
  const grammarDone = Object.keys(data.completedGrammar).length
  const studiedWords = Object.keys(data.wordStates).length
  const mastery = estimateMastery(data)
  const forecast = forecastExamReadiness(data)
  const report = buildReport(data, new Date(), 30, {
    grammar: totalGrammar,
    reading: readingTexts.length,
    listening: listeningTracks.length,
  })

  // Kâğıt: her başlık ve tablo ayrı parçadır; her sayfaya numara yazılır.
  const printBlocks: PrintBlock[] = [
    {
      key: 'head',
      node: (
        <>
          <p className="print-meta">FINNISH ACADEMY — ÖĞRENCİ İLERLEME RAPORU</p>
          <h1>{data.profile.name}</h1>
          <p className="print-meta">
            Dönem: {formatReportDate(report.period.from)} – {formatReportDate(report.period.to)} ({report.period.days} gün)
          </p>
        </>
      ),
    },
    {
      key: 'summary',
      node: (
        <>
          <h2>Özet</h2>
          <p>
            {report.totals.minutes} dakika · {report.totals.sessions} oturum · {report.totals.activeDays} aktif gün · toplam{' '}
            {report.totals.xp} XP · seviye {data.profile.level}
          </p>
        </>
      ),
    },
    {
      key: 'skills',
      node: (
        <>
          <h2>Beceriler</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '10pt' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '0.5pt solid #999', padding: '1mm' }}>Beceri</th>
                <th style={{ textAlign: 'right', borderBottom: '0.5pt solid #999', padding: '1mm' }}>Tamamlanan</th>
                <th style={{ textAlign: 'right', borderBottom: '0.5pt solid #999', padding: '1mm' }}>Puan</th>
              </tr>
            </thead>
            <tbody>
              {report.bySkill.map((s) => (
                <tr key={s.key}>
                  <td style={{ padding: '1mm' }}>{s.label}</td>
                  <td style={{ textAlign: 'right', padding: '1mm' }}>
                    {s.done}
                    {s.total ? ` / ${s.total}` : ''}
                  </td>
                  <td style={{ textAlign: 'right', padding: '1mm' }}>%{s.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },
    {
      key: 'weakest',
      node: (
        <>
          <h2>Zayıf alanlar</h2>
          {report.weakest.length === 0 ? (
            <p>Henüz ölçülecek kadar çalışma kaydı yok.</p>
          ) : (
            <ul>
              {report.weakest.map((s) => (
                <li key={s.key}>
                  {s.label}: %{s.score} — {s.hint}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    {
      key: 'exams',
      node: (
        <>
          <h2>Son sınavlar</h2>
          {report.recentExams.length === 0 ? (
            <p>Kayıtlı deneme sınavı yok.</p>
          ) : (
            <ul>
              {report.recentExams.map((e) => (
                <li key={`${e.name}-${e.date}`}>
                  {formatReportDate(e.date)} · {e.name}: %{e.percent}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    {
      key: 'next',
      node: (
        <>
          <h2>Sonraki adımlar</h2>
          <ol>
            {report.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      ),
    },
    {
      key: 'note',
      node: (
        <p className="print-note">
          Bu rapor uygulamadaki kayıtlardan üretilmiştir; resmî YKI sonucu veya seviye belgesi değildir. Veriler yalnızca bu
          cihazda tutulur.
        </p>
      ),
    },
  ]

  return (
    <>
      <PrintPages title="İlerleme raporu" blocks={printBlocks} />
      <div className="animate-soft-in no-print">
      {cardMsg && (
        <p role="status" className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-xs font-semibold text-emerald-800">
          {cardMsg}
        </p>
      )}

      <PageHeader
        kicker="Kişisel veriler"
        title="İlerlemem"
        subtitle="Tüm ilerlemeniz bu cihazdaki hesabınıza bağlıdır. Verilerinizi JSON olarak indirebilirsiniz."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <button className="btn-secondary text-xs" onClick={() => void exportWeekCard()}>
              <Share2 size={14} /> Haftalık kart
            </button>
            <button className="btn-secondary text-xs" onClick={exportData}>
              <Download size={14} /> Verileri indir
            </button>
          </div>
        }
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

      <div className="mt-5">
        <Card>
          <h2 className="text-sm font-bold">Beceri ustalığı</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Tamamlanan içerik, puanlar ve son çalışma gününe göre tahmini ustalık. Yüzde, resmî seviye değildir.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {mastery.map((skill) => (
              <div key={skill.key}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-700">
                    {skill.label}
                    <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      {skill.confidence === 'high' ? 'güçlü kanıt' : skill.confidence === 'medium' ? 'orta kanıt' : 'az kanıt'}
                    </span>
                  </span>
                  <span className="font-semibold text-finland-800">%{skill.mastery}</span>
                </div>
                <ProgressBar value={skill.mastery} max={100} />
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{skill.evidence}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-frost p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Hedefe kalan</h3>
            <p className="mt-2 text-sm font-semibold text-finland-950">
              {forecast.estimatedLevel} → {forecast.targetLevel} · genel ustalık %{forecast.overallMastery}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {forecast.daysToTarget === null
                ? 'Tahmin için yeterli çalışma kaydı yok.'
                : forecast.daysToTarget === 0
                  ? 'Hedef ustalık düzeyine ulaştınız.'
                  : `Tahmini süre: ${forecast.daysToTarget} gün.`}
              {forecast.daysUntilExam !== null && ` Sınava ${Math.max(0, forecast.daysUntilExam)} gün.`}
              {forecast.onTrack === true && ' Mevcut hız yeterli görünüyor.'}
              {forecast.onTrack === false && ' Mevcut hız hedefe yetmiyor.'}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-slate-500">
              {forecast.assumptions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
            Tahmin, kayıtlı alıştırmalara dayanır; resmî YKI sonucu veya seviye belgesi değildir.
          </p>
        </Card>
      </div>

      <div className="mt-5">
        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold"><Printer size={15} /> İlerleme raporu</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Son {report.period.days} günün özeti: {report.totals.minutes} dakika, {report.totals.activeDays} aktif gün,{' '}
                {report.totals.sessions} oturum. Rapor öğrenci adıyla birlikte yazdırılabilir.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn-secondary text-xs" onClick={() => window.print()} aria-label="İlerleme raporunu yazdır">
                <Printer size={14} /> Yazdır
              </button>
              <Link to="/sertifika" className="btn-primary text-xs">
                <Award size={14} /> Seviye belgesi
              </Link>
            </div>
          </div>
          <div className="mt-3 grid gap-2 text-[11px] leading-relaxed text-slate-600 sm:grid-cols-2">
            <p>
              <strong>Dönem:</strong> {formatReportDate(report.period.from)} – {formatReportDate(report.period.to)}
            </p>
            <p>
              <strong>Zayıf alan:</strong>{' '}
              {report.weakest[0] ? `${report.weakest[0].label} (%${report.weakest[0].score})` : 'Henüz yeterli kayıt yok'}
            </p>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-slate-500">
            {report.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
            Kâğıt çıktısında yalnızca rapor görünür; menü, grafik ve düğmeler gizlenir.
          </p>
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
    </>
  )
}
