import { useState } from 'react'
import { BookOpen, CheckCircle2, Layers, Play, RotateCcw } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { Quiz } from '../components/Quiz'
import { Card, PageHeader, ProgressBar } from '../components/ui'
import type { CEFR, Exercise } from '../types'
import { verbDrillItems } from '../data/verb-drills'
import { buildVerbSession, verbCountByLevel } from '../lib/verbDrills'

// Fiil çekimi laboratuvarı: hâl alıştırmalarının fiil karşılığı.
// Oturum, mevcut Quiz bileşeniyle çalışır; yanlışlar hata defterine gider.

const SESSION_SIZE = 10

const levelOptions: { id: CEFR | 'all'; label: string }[] = [
  { id: 'A1', label: 'A1' },
  { id: 'A2', label: 'A2' },
  { id: 'B1', label: 'B1' },
  { id: 'B2', label: 'B2' },
  { id: 'all', label: 'Tümü' },
]

const verbTypes: { type: number; rule: string; example: string }[] = [
  { type: 1, rule: 'Mastar iki ünlüyle biter. Kökten son ünlü düşer.', example: 'puhua → puhun' },
  { type: 2, rule: 'Mastar -da / -dä ile biter. -da düşer.', example: 'syödä → syön' },
  { type: 3, rule: 'Mastar -la, -na, -ra veya -sta ile biter. Kök -e alır.', example: 'tulla → tulen' },
  { type: 4, rule: 'Mastar -ata, -ota veya -uta ile biter. -t yerine -a gelir.', example: 'vastata → vastaan' },
  { type: 5, rule: 'Mastar -ita / -itä ile biter. Kök -itse olur.', example: 'tarvita → tarvitsen' },
  { type: 6, rule: 'Mastar -eta / -etä ile biter. Kök -ene olur.', example: 'vanheta → vanhenen' },
]

const persons: { person: string; present: string; past: string; negative: string }[] = [
  { person: 'minä', present: '-n', past: '-in', negative: 'en' },
  { person: 'sinä', present: '-t', past: '-it', negative: 'et' },
  { person: 'hän', present: 'ek yok, ünlü uzar', past: 'ek yok', negative: 'ei' },
  { person: 'me', present: '-mme', past: '-imme', negative: 'emme' },
  { person: 'te', present: '-tte', past: '-itte', negative: 'ette' },
  { person: 'he', present: '-vat / -vät', past: '-ivat / -ivät', negative: 'eivät' },
]

export default function VerbDrills() {
  const { recordMistakeItem } = useAcademy()
  const [level, setLevel] = useState<CEFR | 'all'>('A1')
  const [session, setSession] = useState<Exercise[] | null>(null)
  const [summary, setSummary] = useState<{ score: number; total: number } | null>(null)

  const count = verbCountByLevel(verbDrillItems, level)

  const start = () => {
    const exercises = buildVerbSession(verbDrillItems, level, SESSION_SIZE)
    if (!exercises.length) return
    setSummary(null)
    setSession(exercises)
  }

  if (session) {
    return (
      <div className="animate-soft-in space-y-4">
        <PageHeader
          kicker="Dilbilgisi laboratuvarı"
          title="Fiil çekimi"
          subtitle="Doğru biçimi seçin. Her cevaptan sonra kısa bir açıklama görürsünüz."
          backTo="/dilbilgisi"
          action={<span className="chip">{session.length} soru</span>}
        />
        <Quiz
          exercises={session}
          title="Fiil çekimi"
          finishLabel="Sonucu gör"
          onWrong={(exercise) => recordMistakeItem('Fiil çekimi', '/fiil-cekimleri', exercise)}
          onComplete={(score, total) => {
            setSummary({ score, total })
            setSession(null)
          }}
        />
        <button className="btn-ghost text-xs" onClick={() => setSession(null)}>
          Oturumdan çık
        </button>
      </div>
    )
  }

  if (summary) {
    const pct = Math.round((summary.score / Math.max(1, summary.total)) * 100)
    const message =
      pct >= 85
        ? 'Fiil çekimi sağlam. Bir üst seviyeye geçebilirsiniz.'
        : pct >= 55
          ? 'Temel oturmuş, ama bazı kişi ekleri karışıyor. Yanlışlarınızı hata defterinden tekrar çözün.'
          : 'Kişi eklerini ve sertleşmeyi yeniden okuyun. Sonra aynı seviyeyi tekrar çözün.'
    return (
      <div className="animate-soft-in space-y-4">
        <PageHeader kicker="Dilbilgisi laboratuvarı" title="Fiil çekimi" backTo="/dilbilgisi" />
        <Card className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-slate-500">Oturum sonucu</p>
          <p className="my-2 text-5xl font-extrabold text-finland-800">{pct}%</p>
          <p className="text-sm text-slate-600">
            {summary.score} / {summary.total} doğru
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">{message}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button className="btn-primary text-xs" onClick={start}>
              <RotateCcw size={14} /> Yeni oturum
            </button>
            <button className="btn-secondary text-xs" onClick={() => setSummary(null)}>
              Ayarlara dön
            </button>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            Bu puan yalnızca bu oturumdaki doğru cevap sayısıdır. Resmî seviye veya sınav sonucu değildir.
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="animate-soft-in space-y-5">
      <PageHeader
        kicker="Dilbilgisi laboratuvarı"
        title="Fiil çekimi"
        subtitle="Fiil tiplerini ve kişi eklerini kısa oturumlarla çalışın. Yanlış cevaplar hata defterine eklenir."
        backTo="/dilbilgisi"
        action={<span className="chip"><Layers size={13} /> {verbDrillItems.length} soru</span>}
      />

      <Card>
        <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
          <BookOpen size={15} className="text-finland-600" /> Fiil tipleri
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Fince fiiller altı tipe ayrılır. Tip, mastarın sonuna bakılarak bulunur. Aynı tip fiil aynı kişi eklerini alır.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] uppercase tracking-wide text-slate-400">
              <tr>
                <th className="py-1.5 pr-3">Tip</th>
                <th className="py-1.5 pr-3">Kural</th>
                <th className="py-1.5">Örnek</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-frost">
              {verbTypes.map((row) => (
                <tr key={row.type}>
                  <td className="py-2 pr-3 font-bold text-finland-800">{row.type}</td>
                  <td className="py-2 pr-3 text-slate-600">{row.rule}</td>
                  <td className="py-2 font-medium text-slate-700">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
          Ünsüz sertleşmesi (astevaihtelu): k, p ve t bazı biçimlerde yumuşar veya düşer. Örnek: kk → k (nukkua → nukun),
          nt → nn (antaa → annan), ht → hd (lähteä → lähden). Ekler bu yüzden her fiilde aynı görünmez.
        </p>
      </Card>

      <Card>
        <h2 className="text-sm font-bold text-finland-950">Kişi ekleri</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          Olumsuz cümlede kişi eki fiile eklenmez. Olumsuz fiil kişiyi taşır, asıl fiil yalın kök olarak kalır.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-[10px] uppercase tracking-wide text-slate-400">
              <tr>
                <th className="py-1.5 pr-3">Kişi</th>
                <th className="py-1.5 pr-3">Preesens</th>
                <th className="py-1.5 pr-3">Imperfekti</th>
                <th className="py-1.5">Negatiivi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-frost">
              {persons.map((row) => (
                <tr key={row.person}>
                  <td className="py-2 pr-3 font-bold text-finland-800">{row.person}</td>
                  <td className="py-2 pr-3 text-slate-600">{row.present}</td>
                  <td className="py-2 pr-3 text-slate-600">{row.past}</td>
                  <td className="py-2 text-slate-600">{row.negative} + kök</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-finland-950">Oturum başlat</h2>
            <p className="mt-1 text-xs text-slate-500">
              Bir seviye seçin. Her oturum en fazla {SESSION_SIZE} soru içerir ve karışık gelir.
            </p>
          </div>
          <button className="btn-primary text-xs" onClick={start} disabled={count === 0}>
            <Play size={14} /> {SESSION_SIZE} soruluk oturum
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {levelOptions.map((option) => {
            const optionCount = verbCountByLevel(verbDrillItems, option.id)
            const active = level === option.id
            return (
              <button
                key={option.id}
                onClick={() => setLevel(option.id)}
                aria-pressed={active}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? 'border-finland-700 bg-finland-700 text-white'
                    : 'border-frost bg-white text-slate-600 hover:bg-finland-50'
                }`}
              >
                {option.label} <span className="opacity-70">({optionCount})</span>
              </button>
            )
          })}
        </div>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[11px] font-semibold text-slate-500">
            <span>Seçili havuz</span>
            <span>{count} soru</span>
          </div>
          <ProgressBar value={count} max={verbDrillItems.length} />
        </div>

        {count === 0 && (
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-700">
            <CheckCircle2 size={13} /> Bu seviyede henüz soru yok. Başka bir seviye seçin.
          </p>
        )}
      </Card>
    </div>
  )
}
