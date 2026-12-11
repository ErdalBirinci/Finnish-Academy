import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { CornerDownLeft, Search } from 'lucide-react'
import { getSearchIndex, search } from '../lib/search-index'

/** Sonuç metninden sorguya yakın kısa bir parça çıkarır. */
function snippet(text: string, query: string): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  const token = query.trim().split(/\s+/)[0]?.toLocaleLowerCase('tr') ?? ''
  const at = token ? clean.toLocaleLowerCase('tr').indexOf(token) : -1
  if (at < 0) return clean.slice(0, 120)
  // Parçayı kelime ortasından kesme: sınırları en yakın boşluğa taşı.
  let start = Math.max(0, at - 40)
  if (start > 0) {
    const space = clean.indexOf(' ', start)
    if (space > 0 && space < at) start = space + 1
  }
  let end = Math.min(clean.length, start + 120)
  if (end < clean.length) {
    const space = clean.lastIndexOf(' ', end)
    if (space > start + 40) end = space
  }
  return `${start > 0 ? '…' : ''}${clean.slice(start, end)}${end < clean.length ? '…' : ''}`
}

const shortcuts = [
  { label: 'Dilbilgisi', path: '/dilbilgisi' },
  { label: 'Kelime', path: '/kelime' },
  { label: 'Dinleme', path: '/dinleme' },
  { label: 'YKI', path: '/yki' },
]

export function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const hits = useMemo(() => (query.trim() ? search(getSearchIndex(), query, 20) : []), [query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    setActive(0)
  }, [query])

  if (!open) return null

  const go = (path: string) => {
    navigate(path)
    onClose()
  }

  const onInputKey = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (hits.length) setActive((i) => (i + 1) % hits.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (hits.length) setActive((i) => (i - 1 + hits.length) % hits.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const hit = hits[active]
      if (hit) go(hit.path)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-finland-950/40 p-3 pt-16 sm:p-6 sm:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Uygulamada ara"
        className="flex max-h-[75vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-frost bg-white shadow-lift"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-frost px-4 py-3">
          <Search size={17} className="shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKey}
            placeholder="Ders, kelime, kayıt veya konu ara…"
            aria-label="Arama metni"
            className="w-full bg-transparent text-sm font-medium text-finland-950 outline-none placeholder:text-slate-400"
          />
          <kbd className="hidden shrink-0 rounded border border-frost px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 sm:block">
            Esc
          </kbd>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
          {!query.trim() ? (
            <div className="p-3">
              <p className="text-xs font-semibold text-slate-500">Aramak için yazın. Örnek: “partitiivi”, “kahve”, “dinleme”.</p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">Hızlı erişim</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {shortcuts.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => go(item.path)}
                    className="rounded-lg border border-frost px-2.5 py-1.5 text-xs font-semibold text-finland-800 hover:bg-finland-50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : hits.length === 0 ? (
            <div className="p-4">
              <p className="text-sm font-semibold text-finland-950">Sonuç bulunamadı</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Farklı bir kelime deneyin. Türkçe karakter yazmadan da arayabilirsiniz: “ogretmen”, “dinleme”, “partitiivi”.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Arama sonuçları" className="space-y-1">
              {hits.map((hit, index) => (
                <li key={hit.id}>
                  <button
                    role="option"
                    aria-selected={index === active}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(hit.path)}
                    className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left ${
                      index === active ? 'bg-finland-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0 rounded-md bg-finland-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-finland-700">
                      {hit.kind}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-finland-950">{hit.title}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-500 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                        {snippet(hit.text, query)}
                      </span>
                    </span>
                    {index === active && <CornerDownLeft size={14} className="mt-1 shrink-0 text-slate-400" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-frost px-4 py-2 text-[10px] font-semibold text-slate-400">
          <span>{hits.length > 0 ? (hits.length >= 20 ? 'İlk 20 sonuç' : `${hits.length} sonuç`) : 'Tüm içerikte arama'}</span>
          <span className="hidden sm:block">↑ ↓ seç · Enter aç</span>
        </div>
      </div>
    </div>
  )
}
