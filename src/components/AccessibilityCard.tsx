import { useState } from 'react'
import { Accessibility, Contrast, Type, Wind } from 'lucide-react'
import { Card } from './ui'
import { loadA11y, setA11y, type A11yPrefs, type FontScale } from '../lib/a11y'

const sizes: { value: FontScale; label: string; hint: string }[] = [
  { value: 1, label: 'Normal', hint: 'Varsayılan boyut' },
  { value: 1.125, label: 'Büyük', hint: 'Yazılar biraz büyür' },
  { value: 1.25, label: 'Çok büyük', hint: 'En rahat okuma' },
]

/** Erişilebilirlik: yazı boyutu, yüksek karşıtlık ve hareket azaltma. */
export function AccessibilityCard() {
  const [prefs, setPrefs] = useState<A11yPrefs>(() => loadA11y())

  const update = (patch: Partial<A11yPrefs>) => {
    setPrefs(setA11y({ ...prefs, ...patch }))
  }

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <Accessibility size={15} /> Erişilebilirlik
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        Okuma konforunu bu cihaz için ayarlayın. Tercihler tarayıcıda saklanır.
      </p>

      <div className="mt-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
          <Type size={13} /> Yazı boyutu
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2" role="group" aria-label="Yazı boyutu">
          {sizes.map((size) => (
            <button
              key={size.value}
              type="button"
              aria-pressed={prefs.fontScale === size.value}
              onClick={() => update({ fontScale: size.value })}
              className={`rounded-xl border p-2.5 text-left ${
                prefs.fontScale === size.value
                  ? 'border-finland-600 bg-finland-50 text-finland-800'
                  : 'border-frost text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="block text-xs font-semibold">{size.label}</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">{size.hint}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <label className="flex items-start justify-between gap-3 rounded-xl border border-frost p-3">
          <span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Contrast size={13} /> Yüksek karşıtlık
            </span>
            <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
              Soluk yazıları ve ince çizgileri koyulaştırır.
            </span>
          </span>
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-finland-700"
            checked={prefs.highContrast}
            onChange={(event) => update({ highContrast: event.target.checked })}
          />
        </label>

        <label className="flex items-start justify-between gap-3 rounded-xl border border-frost p-3">
          <span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Wind size={13} /> Hareketi azalt
            </span>
            <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
              Geçişleri ve animasyonları kapatır. Baş dönmesi veya dikkat sorununda yararlıdır.
            </span>
          </span>
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-finland-700"
            checked={prefs.reduceMotion}
            onChange={(event) => update({ reduceMotion: event.target.checked })}
          />
        </label>
      </div>
    </Card>
  )
}
