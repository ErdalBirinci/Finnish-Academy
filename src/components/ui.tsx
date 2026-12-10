import type { ReactNode } from 'react'
import { ArrowLeft, BookOpen, CheckCircle2, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CEFR } from '../types'

export function PageHeader({
  title,
  subtitle,
  kicker,
  action,
  backTo,
}: {
  title: string
  subtitle?: string
  kicker?: string
  action?: ReactNode
  backTo?: string
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="max-w-2xl">
        {backTo && (
          <Link to={backTo} className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-finland-700 hover:underline">
            <ArrowLeft size={15} /> Geri
          </Link>
        )}
        {kicker && <p className="mb-1 text-xs font-bold uppercase tracking-wider text-finland-500">{kicker}</p>}
        <h1 className="text-2xl font-extrabold text-finland-950 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm leading-relaxed text-slate-600">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card p-5 ${className}`}>{children}</section>
}

export function Stat({
  label,
  value,
  hint,
  icon,
}: {
  label: string
  value: ReactNode
  hint?: string
  icon?: ReactNode
}) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
        {icon && <span className="text-finland-400">{icon}</span>}
      </div>
      <p className="mt-2 text-2xl font-extrabold text-finland-950">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

export function ProgressBar({ value, max = 100, className = '' }: { value: number; max?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100))
  return (
    <div className={`h-2.5 w-full overflow-hidden rounded-full bg-finland-50 ${className}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-finland-600 transition-all duration-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

const levelColors: Record<string, string> = {
  A0: 'bg-slate-100 text-slate-700 border-slate-200',
  A1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  A2: 'bg-teal-50 text-teal-700 border-teal-200',
  B1: 'bg-finland-50 text-finland-700 border-finland-200',
  B2: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  C1: 'bg-amber-50 text-amber-800 border-amber-200',
  C2: 'bg-rose-50 text-rose-700 border-rose-200',
}

export function LevelBadge({ level, size = 'sm' }: { level: CEFR | string; size?: 'sm' | 'lg' }) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border font-bold ${levelColors[level] ?? levelColors.A1} ${
        size === 'lg' ? 'px-3 py-1.5 text-sm' : 'px-2 py-0.5 text-xs'
      }`}
    >
      {level}
    </span>
  )
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center gap-3 p-10 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-finland-50 text-finland-600">
        <BookOpen size={22} />
      </span>
      <h3 className="text-base font-bold text-finland-950">{title}</h3>
      <p className="max-w-md text-sm text-slate-600">{text}</p>
      {action}
    </div>
  )
}

export function LockedNotice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
      <Lock size={15} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

export function SuccessNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
      <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

export function ScoreBadge({ score, total }: { score: number; total: number }) {
  const pct = Math.round((score / Math.max(1, total)) * 100)
  const tone = pct >= 80 ? 'bg-emerald-50 text-emerald-700' : pct >= 50 ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-700'
  return <span className={`rounded-lg px-2 py-1 text-xs font-bold ${tone}`}>{pct}%</span>
}

export function Tabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string; count?: number }[]
  active: T
  onChange: (id: T) => void
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-1.5 rounded-xl border border-frost bg-white p-1.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            active === t.id ? 'bg-finland-700 text-white' : 'text-slate-600 hover:bg-finland-50'
          }`}
          aria-pressed={active === t.id}
        >
          {t.label}
          {typeof t.count === 'number' && <span className="ml-1 opacity-70">({t.count})</span>}
        </button>
      ))}
    </div>
  )
}

export function SkillBars({ scores }: { scores: { label: string; value: number }[] }) {
  return (
    <div className="space-y-3">
      {scores.map((s) => (
        <div key={s.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">{s.label}</span>
            <span className="font-bold text-finland-800">{s.value}%</span>
          </div>
          <ProgressBar value={s.value} />
        </div>
      ))}
    </div>
  )
}
