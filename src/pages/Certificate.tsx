import { Link } from 'react-router-dom'
import { Award, Printer } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { useContent } from '../lib/content'
import { knownWords } from '../lib/stats'
import { roadmapLevels } from '../data/roadmap'
import { PrintPages, type PrintBlock } from '../components/PrintPages'
import { Card, PageHeader, ProgressBar } from '../components/ui'

// Seviye tamamlama belgesi: resmi bir dil yeterlilik belgesi DEGILDIR.
// Yalnizca bu platformdaki calismayi belgeler.

export default function Certificate() {
  const { data } = useAcademy()
  const { lessons } = useContent()
  const level = data.profile.level
  const roadmap = roadmapLevels.find((row) => row.level === level) ?? roadmapLevels[0]
  const lessonsAtLevel = lessons.filter((row) => row.level === level)
  const doneAtLevel = lessonsAtLevel.filter((row) => data.completedGrammar[row.id]).length
  const words = knownWords(data)
  const today = new Date().toLocaleDateString('tr-TR')
  const percent = Math.round((doneAtLevel / Math.max(1, lessonsAtLevel.length)) * 100)

  const blocks: PrintBlock[] = [
    {
      key: 'head',
      node: (
        <>
          <p className="print-brand">Finnish Academy</p>
          <h1>Seviye Tamamlama Belgesi</h1>
          <p className="print-meta">Bu belge bir çalışma kaydıdır; resmî dil yeterlilik belgesi değildir.</p>
        </>
      ),
    },
    {
      key: 'who',
      node: (
        <>
          <h2>{data.profile.name}</h2>
          <p>
            {level} · {roadmap.title} — {roadmap.subtitle}
          </p>
          <p className="print-meta">Düzenlenme tarihi: {today}</p>
        </>
      ),
    },
    {
      key: 'stats',
      node: (
        <>
          <h2>Çalışma özeti</h2>
          <ul>
            <li>
              {level} seviyesinde tamamlanan ders: {doneAtLevel}/{lessonsAtLevel.length} (%{percent})
            </li>
            <li>Öğrenilen kelime (kutu 2+): {words}</li>
            <li>Toplam çalışma süresi: {data.totalMinutes} dakika</li>
            <li>Toplam XP: {data.xp}</li>
            <li>Seri: {data.streakCount} gün</li>
            <li>Deneme sınavı: {data.examResults.length}</li>
          </ul>
        </>
      ),
    },
    {
      key: 'criteria',
      node: (
        <>
          <h2>Nasıl alınır?</h2>
          <p>
            Belge, seçili seviyedeki derslerin tamamlanmasına ve kelime çalışmasına göre hazırlanır. Seviye hedefi: {roadmap.grammarTarget}{' '}
            ders, {roadmap.vocabTarget} kelime, {roadmap.minutesTarget} dakika.
          </p>
        </>
      ),
    },
    {
      key: 'note',
      node: (
        <p className="print-note">
          Bu belge yalnızca Finnish Academy üzerindeki çalışmayı gösterir. Finlandiya'da dil yeterliliği için YKI (Yleinen
          kielitutkinto) sertifikası gerekir. Sınav ve vatandaşlık koşulları için oph.fi ve migri.fi adreslerini doğrulayın.
        </p>
      ),
    },
  ]

  return (
    <>
      <PrintPages title={`${data.profile.name} · seviye tamamlama belgesi`} blocks={blocks} />
      <div className="animate-soft-in no-print space-y-5">
        <PageHeader
          backTo="/ilerleme"
          kicker="Belge"
          title="Seviye tamamlama belgesi"
          subtitle="Çalışmanızı gösteren yazdırılabilir bir belge. Resmî dil yeterlilik belgesi değildir."
          action={
            <button className="btn-primary text-xs" onClick={() => window.print()}>
              <Printer size={14} /> Belgeyi yazdır
            </button>
          }
        />

        <Card className="border-finland-200 bg-gradient-to-b from-white to-finland-50/60">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-finland-600">Finnish Academy</p>
              <h2 className="mt-1 text-xl font-extrabold text-finland-950">Seviye Tamamlama Belgesi</h2>
            </div>
            <Award size={28} className="text-amber-500" />
          </div>
          <p className="mt-4 text-2xl font-extrabold text-finland-900">{data.profile.name}</p>
          <p className="text-sm text-slate-600">
            {level} · {roadmap.title} — {roadmap.subtitle}
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-frost bg-white p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Ders</p>
              <p className="mt-1 text-lg font-bold text-finland-900">{doneAtLevel}/{lessonsAtLevel.length}</p>
            </div>
            <div className="rounded-xl border border-frost bg-white p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Kelime</p>
              <p className="mt-1 text-lg font-bold text-finland-900">{words}</p>
            </div>
            <div className="rounded-xl border border-frost bg-white p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Süre</p>
              <p className="mt-1 text-lg font-bold text-finland-900">{data.totalMinutes} dk</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-1 flex justify-between text-[11px] font-semibold text-slate-500">
              <span>Seviye tamamlama</span>
              <span>%{percent}</span>
            </div>
            <ProgressBar value={percent} />
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            Bu belge resmî YKI sertifikası yerine geçmez. Dil yeterliliği için OPH'nin YKI sınavı gerekir.
          </p>
        </Card>

        <Card>
          <h2 className="text-sm font-bold text-finland-950">Belgeyi tamamlayın</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Belge, kayıtlı çalışmanızdan üretilir. Seviye hedefine ulaştığınızda ders sayısı {lessonsAtLevel.length}/{lessonsAtLevel.length}{' '}
            görünür. Eksik dersler için{' '}
            <Link to="/dilbilgisi" className="font-semibold text-finland-700 hover:underline">
              Dilbilgisi Akademisi
            </Link>{' '}
            sayfasına dönebilirsiniz.
          </p>
        </Card>
      </div>
    </>
  )
}
