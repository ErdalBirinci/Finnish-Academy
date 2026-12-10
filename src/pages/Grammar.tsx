import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Search } from 'lucide-react'
import { useContent } from '../lib/content'
import { useAcademy } from '../lib/store'
import type { CEFR } from '../types'
import { PageHeader, LevelBadge, ProgressBar, ScoreBadge, Tabs, EmptyState } from '../components/ui'

const levelTabs: (CEFR | 'all')[] = ['all', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

export default function Grammar() {
  const { data } = useAcademy()
  const { lessons: grammarLessons } = useContent()
  const [params] = useSearchParams()
  const initial = (params.get('level') as CEFR | null) ?? 'all'
  const [level, setLevel] = useState<CEFR | 'all'>(initial)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return grammarLessons.filter((l) => {
      const matchesLevel = level === 'all' || l.level === level
      const matchesQuery =
        !q || l.title.toLowerCase().includes(q) || l.finnishTerm.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q)
      return matchesLevel && matchesQuery
    })
  }, [level, query])

  const completed = Object.keys(data.completedGrammar).length
  const grouped = levelTabs.filter((l) => l !== 'all')

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Modül A"
        title="Dilbilgisi Akademisi"
        subtitle="Fince dilbilgisi Türkçeden farklı kurulur. Her ders önce mantığı Türkçe anlatır, sonra Fince örnekler ve alıştırmalarla pekiştirir."
        action={
          <div className="card px-4 py-3 text-right">
            <p className="text-xs text-slate-500">Tamamlanan</p>
            <p className="text-lg font-extrabold text-finland-900">
              {completed}<span className="text-sm font-medium text-slate-400">/{grammarLessons.length}</span>
            </p>
          </div>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-4">
          <p className="section-title">Ders sayısı</p>
          <p className="mt-1 text-2xl font-extrabold">{grammarLessons.length}</p>
        </div>
        <div className="card p-4">
          <p className="section-title">Alıştırma</p>
          <p className="mt-1 text-2xl font-extrabold">{grammarLessons.reduce((s, l) => s + l.exercises.length, 0)}</p>
        </div>
        <div className="card p-4 sm:col-span-2">
          <p className="section-title">Seviye dağılımı</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {grouped.map((lv) => (
              <span key={lv} className="text-[11px] font-semibold text-slate-500">
                {lv}: {grammarLessons.filter((l) => l.level === lv).length}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Tabs
          tabs={levelTabs.map((l) => ({ id: l, label: l === 'all' ? 'Tümü' : l }))}
          active={level}
          onChange={(l) => setLevel(l)}
        />
        <div className="relative sm:ml-auto sm:w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Ders ara (örn. partitiivi)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Dilbilgisi dersi ara"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Sonuç yok" text="Arama veya seviye filtresini değiştirin." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((lesson) => {
            const result = data.completedGrammar[lesson.id]
            return (
              <Link key={lesson.id} to={`/dilbilgisi/${lesson.id}`} className="card group p-5 transition-shadow hover:shadow-lift">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={lesson.level} />
                    <span className="text-[11px] font-semibold text-slate-400">{lesson.finnishTerm}</span>
                  </div>
                  {result ? <ScoreBadge score={result.score} total={result.total} /> : <span className="text-[11px] text-slate-400">Başlanmadı</span>}
                </div>
                <h3 className="mt-2 text-base font-bold text-finland-950 group-hover:text-finland-700">{lesson.title}</h3>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-600">{lesson.summary}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-finland-700">
                  <span className="flex items-center gap-1">
                    {result ? <CheckCircle2 size={13} /> : null}
                    {lesson.exercises.length} alıştırma
                  </span>
                  <span className="flex items-center gap-1">
                    Derse git <ArrowRight size={13} />
                  </span>
                </div>
                {result && <ProgressBar value={result.score} max={result.total} className="mt-2" />}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
