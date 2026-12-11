import { useEffect, useState } from 'react'
import { Moon, Monitor, Sun } from 'lucide-react'
import { Card } from './ui'
import { applyTheme, loadTheme, setTheme, type ThemeMode } from '../lib/theme'

const options: { id: ThemeMode; label: string; hint: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Açık', hint: 'Gündüz kullanımı için varsayılan görünüm.', icon: Sun },
  { id: 'dark', label: 'Koyu', hint: 'Az ışıkta göz yorgunluğunu azaltır.', icon: Moon },
  { id: 'system', label: 'Sistem', hint: 'Cihazın koyu tema ayarını izler.', icon: Monitor },
]

/** Tema seçimi. Seçim anında uygulanır ve bu cihazda saklanır. */
export function ThemeCard() {
  const [mode, setMode] = useState<ThemeMode>(() => loadTheme())

  useEffect(() => {
    applyTheme(mode)
  }, [mode])

  return (
    <Card>
      <h2 className="text-sm font-bold text-finland-950">Görünüm</h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-600">
        Tema yalnızca bu cihazda saklanır. Koyu tema yazdırma çıktısını etkilemez.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const Icon = option.icon
          const active = mode === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setMode(setTheme(option.id))
              }}
              className={`rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-finland-600 bg-finland-50 text-finland-900'
                  : 'border-frost bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Icon size={15} /> {option.label}
              </span>
              <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">{option.hint}</span>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
