import { useState } from 'react'
import { ArrowRight, CalendarDays, Compass, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAcademy } from '../lib/store'
import { roadmapLevels } from '../data/roadmap'
import type { CEFR } from '../types'

const DISMISS_KEY = 'fa.onboarded.v1'

export function shouldShowOnboarding(placed: boolean): boolean {
  if (placed) return false
  try {
    return localStorage.getItem(DISMISS_KEY) !== 'done'
  } catch {
    return true
  }
}

function markDone() {
  try {
    localStorage.setItem(DISMISS_KEY, 'done')
  } catch {
    /* yoksay */
  }
}

/** Ilk acilis kurulumu: hedef, sinav tarihi ve seviye. */
export function OnboardingWizard({ onClose }: { onClose: () => void }) {
  const { data, setDailyGoal, setExamDate, setLevel } = useAcademy()
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState<15 | 30 | 45 | 60>(data.profile.dailyGoal)
  const [examDate, setExamDateValue] = useState(data.examDate ?? '')
  const [level, setLevelValue] = useState<CEFR>(data.profile.level === 'A0' ? 'A1' : data.profile.level)

  const finish = () => {
    setDailyGoal(goal)
    setExamDate(examDate || null)
    setLevel(level, true)
    markDone()
    onClose()
  }

  const skip = () => {
    markDone()
    onClose()
  }

  return (
    <section className="card border-finland-200 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-finland-500">Hızlı kurulum · {step + 1}/3</p>
        <button className="text-[11px] font-semibold text-slate-400 hover:text-finland-700" onClick={skip}>
          Sonra kur
        </button>
      </div>

      {step === 0 && (
        <div className="mt-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-finland-950">
            <Target size={16} className="text-finland-600" /> Günde kaç dakika çalışacaksınız?
          </h2>
          <p className="mt-1 text-xs text-slate-500">Küçük ve düzenli hedef, büyük ve seyrek hedeften daha iyidir.</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {([15, 30, 45, 60] as const).map((value) => (
              <button
                key={value}
                className={`rounded-xl border p-3 text-sm font-semibold ${
                  goal === value ? 'border-finland-600 bg-finland-50 text-finland-800' : 'border-frost text-slate-600 hover:bg-slate-50'
                }`}
                onClick={() => setGoal(value)}
                aria-pressed={goal === value}
              >
                {value} dk
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-finland-950">
            <CalendarDays size={16} className="text-finland-600" /> YKI sınav tarihiniz var mı?
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Tarih girerseniz pano kalan güne göre günlük odak ve haftalık hedef gösterir. Bilmiyorsanız boş bırakın.
          </p>
          <input
            type="date"
            className="input mt-3 max-w-xs"
            value={examDate}
            onChange={(event) => setExamDateValue(event.target.value)}
            aria-label="YKI sınav tarihi"
          />
          <p className="mt-2 text-[11px] text-slate-400">Tarihi daha sonra Ayarlar sayfasından da değiştirebilirsiniz.</p>
        </div>
      )}

      {step === 2 && (
        <div className="mt-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-finland-950">
            <Compass size={16} className="text-finland-600" /> Hangi seviyeden başlıyorsunuz?
          </h2>
          <p className="mt-1 text-xs text-slate-500">Emin değilseniz A1 seçin. Seviyeyi sonra Öğrenme Yolum sayfasındaki testle değiştirebilirsiniz.</p>
          <select
            className="input mt-3 max-w-xs"
            value={level}
            onChange={(event) => setLevelValue(event.target.value as CEFR)}
            aria-label="Başlangıç seviyesi"
          >
            {roadmapLevels.map((row) => (
              <option key={row.level} value={row.level}>
                {row.level} — {row.title}
              </option>
            ))}
          </select>
          <p className="mt-2 text-[11px] text-slate-400">
            <Link to="/yol" className="font-semibold text-finland-700 hover:underline" onClick={skip}>
              12 soruluk seviye testini aç
            </Link>
          </p>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-2">
        {step > 0 ? (
          <button className="btn-ghost text-xs" onClick={() => setStep(step - 1)}>
            Geri
          </button>
        ) : (
          <span />
        )}
        {step < 2 ? (
          <button className="btn-primary text-xs" onClick={() => setStep(step + 1)}>
            Devam <ArrowRight size={14} />
          </button>
        ) : (
          <button className="btn-primary text-xs" onClick={finish}>
            Planı oluştur <ArrowRight size={14} />
          </button>
        )}
      </div>
    </section>
  )
}
