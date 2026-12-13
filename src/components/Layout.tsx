import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  AlertCircle,
  Award,
  BarChart3,
  BookOpen,
  BookText,
  Bot,
  Flame,
  GraduationCap,
  Headphones,
  Landmark,
  Languages,
  LayoutDashboard,
  Layers,
  LogOut,
  Map,
  Menu,
  MessageCircle,
  Mic,
  PenLine,
  Puzzle,
  Repeat,
  Search,
  Settings,
  Shield,
  Sparkles,
  Waves,
  X,
  Zap,
} from 'lucide-react'
import { useAcademy } from '../lib/store'
import { LevelBadge } from './ui'
import { SearchPalette } from './SearchPalette'
import { AwardToast } from './AwardToast'
import { FocusTimer } from './FocusTimer'

const nav = [
  { to: '/', label: 'Ana Sayfa', icon: LayoutDashboard, end: true },
  { to: '/gunluk', label: 'Günlük Oturum', icon: Sparkles },
  { to: '/yol', label: 'Öğrenme Yolum', icon: Map },
  { to: '/dilbilgisi', label: 'Dilbilgisi Akademisi', icon: BookOpen },
  { to: '/hal-ekleri', label: 'Hâl Ekleri Atölyesi', icon: Layers },
  { to: '/hallinnat', label: 'Hâl Alıştırmaları', icon: Puzzle },
  { to: '/fiil-cekimleri', label: 'Fiil Çekimleri', icon: Repeat },
  { to: '/kelime', label: 'Kelime Akademisi', icon: Languages },
  { to: '/konusma', label: 'Konuşma Akademisi', icon: Mic },
  { to: '/puhekieli', label: 'Konuşma Dili (Puhekieli)', icon: MessageCircle },
  { to: '/dinleme', label: 'Dinleme Akademisi', icon: Headphones },
  { to: '/telaffuz', label: 'Telaffuz Laboratuvarı', icon: Waves },
  { to: '/okuma', label: 'Okuma Akademisi', icon: BookText },
  { to: '/yazma', label: 'Yazma Akademisi', icon: PenLine },
  { to: '/yki', label: 'YKI Sınav Merkezi', icon: GraduationCap },
  { to: '/vatandaslik', label: 'Vatandaşlık Hazırlığı', icon: Landmark },
  { to: '/hata-defteri', label: 'Hata Defteri', icon: AlertCircle },
  { to: '/ogretmen', label: 'Yapay Zekâ Öğretmenim', icon: Bot },
  { to: '/ilerleme', label: 'İlerlemem', icon: BarChart3 },
  { to: '/sertifika', label: 'Seviye Belgesi', icon: Award },
  { to: '/ayarlar', label: 'Ayarlar', icon: Settings },
]

const mobileNav = [
  { to: '/', label: 'Ana Sayfa', icon: LayoutDashboard, end: true },
  { to: '/gunluk', label: 'Günlük', icon: Sparkles, end: false },
  { to: '/kelime', label: 'Kelime', icon: Languages, end: false },
  { to: '/dinleme', label: 'Dinleme', icon: Headphones, end: false },
]

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { account } = useAcademy()
  return (
    <nav className="flex flex-col gap-0.5 py-3" aria-label="Ana menü">
      {nav.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-finland-700 text-white shadow-sm' : 'text-finland-900/80 hover:bg-finland-50'
              }`
            }
          >
            <Icon size={17} className="shrink-0" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        )
      })}
      {account?.isAdmin && (
        <>
          <p className="mt-4 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Yönetim</p>
          <NavLink
            to="/admin"
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'bg-finland-700 text-white' : 'text-finland-900/80 hover:bg-finland-50'
              }`
            }
          >
            <Shield size={17} /> Yönetici Paneli
          </NavLink>
        </>
      )}
    </nav>
  )
}

function UserCard() {
  const { data, logout, account } = useAcademy()
  return (
    <div className="mt-2 rounded-2xl border border-finland-100 bg-white p-3">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-finland-700 text-sm font-bold text-white">
          {data.profile.name.slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-finland-950">{data.profile.name}</p>
          <p className="truncate text-[11px] text-slate-500">{account?.email}</p>
        </div>
        <LevelBadge level={data.profile.level} />
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] font-semibold text-slate-600">
        <span className="flex items-center gap-1">
          <Flame size={13} className="text-orange-500" /> {data.streakCount} gün seri
        </span>
        <span className="flex items-center gap-1">
          <Zap size={13} className="text-amber-500" /> {data.xp} XP
        </span>
      </div>
      <button onClick={logout} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-frost py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">
        <LogOut size={12} /> Çıkış yap
      </button>
    </div>
  )
}

export function Layout() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { data } = useAcademy()
  const location = useLocation()
  const current = nav.find((n) => n.to === location.pathname) ?? nav[0]

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((value) => !value)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="min-h-screen bg-snow">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-finland-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        İçeriğe geç
      </a>
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-frost bg-white/90 px-4 lg:flex">
        <div className="flex h-16 shrink-0 items-center gap-2 border-b border-frost">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-finland-700 font-black text-white">FA</span>
          <div>
            <p className="text-sm font-extrabold leading-tight text-finland-950">Finnish Academy</p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">Fince Öğrenme Platformu</p>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <NavList />
        </div>
        <div className="shrink-0 border-t border-frost">
          <UserCard />
          <p className="py-3 text-[10px] leading-relaxed text-slate-400">
            Türkçe açıklamalı, Finlandiya'da yaşam için tasarlandı.
          </p>
        </div>
      </aside>

      {open && (
        <div className="no-print fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-finland-950/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col bg-white px-4 pb-5">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-frost">
              <span className="text-sm font-extrabold">Finnish Academy</span>
              <button onClick={() => setOpen(false)} aria-label="Menüyü kapat">
                <X size={20} />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
            <div className="shrink-0">
              <UserCard />
            </div>
          </div>
        </div>
      )}

      <div className="lg:pl-72 print:pl-0">
        <header className="no-print sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-frost bg-white/85 px-4 backdrop-blur sm:px-6">
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menüyü aç">
            <Menu size={22} />
          </button>
          <p className="min-w-0 truncate text-sm font-semibold text-finland-950">{current.label}</p>
          <button
            onClick={() => setSearchOpen(true)}
            className="ml-auto flex shrink-0 items-center gap-1.5 rounded-lg border border-frost px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 hover:bg-slate-50"
            aria-label="Uygulamada ara (Ctrl+K)"
          >
            <Search size={14} />
            <span className="hidden sm:inline">Ara</span>
            <kbd className="hidden rounded border border-frost bg-slate-50 px-1 text-[10px] font-medium text-slate-400 md:inline">Ctrl K</kbd>
          </button>
          <FocusTimer />
          <div className="ml-auto flex shrink-0 items-center gap-3 text-xs font-semibold text-slate-600">
            <span className="hidden items-center gap-1 sm:flex">
              <Flame size={14} className="text-orange-500" /> {data.streakCount}
            </span>
            <span className="hidden items-center gap-1 sm:flex">
              <Zap size={14} className="text-amber-500" /> {data.xp} XP
            </span>
            <span className="flex items-center gap-1 rounded-full bg-finland-50 px-2.5 py-1 text-finland-800">
              <Sparkles size={13} /> {data.profile.level}
            </span>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 sm:py-8 lg:pb-8 print:max-w-none print:p-0">
          <AwardToast />
          <Outlet />
        </main>
      </div>

      <nav
        className="no-print fixed inset-x-0 bottom-0 z-20 border-t border-frost bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
        aria-label="Hızlı menü"
      >
        <div className="mx-auto flex max-w-lg items-stretch">
          {mobileNav.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold ${isActive ? 'text-finland-700' : 'text-slate-500'}`
                }
              >
                <Icon size={19} />
                {item.label}
              </NavLink>
            )
          })}
          <button
            onClick={() => setOpen(true)}
            className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold text-slate-500"
            aria-label="Tüm menüyü aç"
          >
            <Menu size={19} /> Menü
          </button>
        </div>
      </nav>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
