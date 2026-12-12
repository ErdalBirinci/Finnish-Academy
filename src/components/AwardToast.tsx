import { useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import { useAcademy } from '../lib/store'

export function AwardToast() {
  const { newBadges, clearNewBadges } = useAcademy()

  useEffect(() => {
    if (!newBadges.length) return
    const t = setTimeout(clearNewBadges, 6000)
    return () => clearTimeout(t)
  }, [newBadges, clearNewBadges])

  if (!newBadges.length) return null

  return (
    // Telefonda sayfa akisinda bir serittir: icerigi ortmez.
    // Genis ekranda sag altta yuzer bildirim olarak kalir.
    <div className="mb-4 animate-fade-up rounded-2xl border border-amber-200 bg-white p-4 shadow-card lg:fixed lg:bottom-5 lg:right-5 lg:z-50 lg:mb-0 lg:max-w-xs lg:shadow-lift" role="status" aria-live="polite">
      <p className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <Sparkles size={16} className="text-amber-500" /> Yeni başarı!
      </p>
      <ul className="mt-1 space-y-0.5 text-xs text-slate-600">
        {newBadges.map((b) => (
          <li key={b}>• {b}</li>
        ))}
      </ul>
      <button onClick={clearNewBadges} className="mt-2 text-[11px] font-semibold text-finland-700 hover:underline">
        Kapat
      </button>
    </div>
  )
}
