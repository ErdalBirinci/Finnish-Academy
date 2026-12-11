import { useState } from 'react'
import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useAcademy } from '../lib/store'

type Mode = 'login' | 'register' | 'reset'

const HIGHLIGHTS = ['45 dilbilgisi dersi', '480 kelime', 'YKI denemeleri']

export default function Auth() {
  const { login, register, resetPassword } = useAcademy()
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)
    try {
      if (mode === 'login') {
        const res = await login(email, password)
        if (!res.ok) setError(res.error ?? 'Giriş yapılamadı.')
      } else if (mode === 'register') {
        const res = await register(name, email, password)
        if (!res.ok) setError(res.error ?? 'Kayıt oluşturulamadı.')
      } else {
        const res = await resetPassword(email, password)
        if (!res.ok) setError(res.error ?? 'Şifre sıfırlanamadı.')
        else {
          setInfo('Şifre güncellendi. Yeni şifreyle giriş yapabilirsiniz.')
          setMode('login')
        }
      }
    } finally {
      setBusy(false)
    }
  }

  const useDemo = async () => {
    setError(null)
    const res = await login('demo@finnishacademy.fi', 'demo1234')
    if (!res.ok) setError('Demo hesap hazır değil. Birkaç saniye sonra tekrar deneyin veya yeni hesap oluşturun.')
  }

  return (
    <div className="welcome-stage">
      <div className="welcome-aura" aria-hidden="true">
        <span className="welcome-orb welcome-orb--teal" />
        <span className="welcome-orb welcome-orb--violet" />
        <span className="welcome-grid" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center content-center gap-10 px-5 pb-10 pt-14 lg:min-h-screen lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <section aria-labelledby="welcome-title">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-teal-300 via-sky-400 to-indigo-500 text-base font-black text-[#04121f] shadow-[0_18px_36px_-18px_rgba(56,189,248,0.9),inset_0_1px_0_rgba(255,255,255,0.7)]">
              FA
            </span>
            <p className="text-lg font-extrabold leading-tight text-white">Finnish Academy</p>
          </div>

          <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-200">
            <Sparkles size={12} /> Türkçe konuşanlar için Fince
          </span>

          <h1 id="welcome-title" className="mt-4 text-[2rem] font-black leading-[1.08] tracking-tight text-white sm:text-[2.9rem]">
            A0'dan C2'ye Fince.
            <span className="welcome-gradient-text mt-1 block">Günlük hayat ve YKI için.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
            Her ders Türkçe açıklamalı. Dilbilgisi, kelime, dinleme, okuma, konuşma, yazma ve YKI denemeleri birlikte
            ilerler. İlerlemeniz cihazınızda güvenle saklanır.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-slate-200/85"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="welcome-tilt relative mb-2 mt-10 hidden max-w-md pl-1 lg:block">
            <div className="welcome-card3d welcome-glass rounded-[1.4rem] p-5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-slate-300/80">
                <span>Günlük oturum</span>
                <span className="text-teal-200">%68</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-teal-300 via-sky-300 to-indigo-300" />
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Bugünün cümlesi</p>
              <p className="mt-1 text-xl font-bold text-white">Tämä on minun koti.</p>
              <p className="text-xs text-slate-300/80">Bu benim evim.</p>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-slate-300">
                <span>Kelime tekrarı</span>
                <span className="font-bold text-teal-200">12 kelime bugün</span>
              </div>
            </div>

            <div className="welcome-chip3d -left-6 -top-5 hidden lg:inline-flex" style={{ animationDelay: '-2s' }}>
              hyvä päivä
            </div>
            <div className="welcome-chip3d -right-7 top-28 hidden lg:inline-flex" style={{ animationDelay: '-5s' }}>
              +24 XP
            </div>
          </div>
        </section>

        <section className="welcome-glass mx-auto w-full max-w-md rounded-3xl p-6 sm:p-8">
          <div className="welcome-tabs" role="tablist" aria-label="Giriş türü">
            {[
              { id: 'login', label: 'Giriş yap' },
              { id: 'register', label: 'Kayıt ol' },
              { id: 'reset', label: 'Şifre sıfırla' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={mode === t.id}
                onClick={() => {
                  setMode(t.id as Mode)
                  setError(null)
                  setInfo(null)
                }}
                className="welcome-tab"
              >
                {t.label}
              </button>
            ))}
          </div>

          <h2 className="mt-6 text-xl font-bold text-white">
            {mode === 'login' ? 'Tekrar hoş geldiniz' : mode === 'register' ? 'Öğrenme profilinizi oluşturun' : 'Şifrenizi yenileyin'}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-300/75">
            {mode === 'reset'
              ? 'E-posta adresinizi ve yeni şifrenizi girin. Bu cihazdaki yerel hesap güncellenir.'
              : 'Tüm ilerlemeniz bu cihazda, hesabınıza bağlı olarak saklanır.'}
          </p>

          <form onSubmit={submit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="name" className="welcome-label">Adınız</label>
                <input
                  id="name"
                  className="welcome-field"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn. Ayşe"
                  autoComplete="name"
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="welcome-label">E-posta</label>
              <input
                id="email"
                type="email"
                required
                className="welcome-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="password" className="welcome-label">{mode === 'reset' ? 'Yeni şifre' : 'Şifre'}</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  required
                  minLength={8}
                  className="welcome-field pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 8 karakter"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label={showPw ? 'Şifreyi gizle' : 'Şifreyi göster'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-100">
                {error}
              </p>
            )}
            {info && (
              <p className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-100">
                {info}
              </p>
            )}

            <button className="welcome-cta" disabled={busy}>
              {busy ? 'İşleniyor…' : mode === 'login' ? 'Giriş yap' : mode === 'register' ? 'Hesap oluştur' : 'Şifreyi güncelle'}
            </button>
          </form>

          <div className="mt-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            <span className="h-px flex-1 bg-white/10" />
            veya
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-4">
            <button type="button" onClick={useDemo} className="welcome-ghost">
              Demo öğrenci hesabıyla incele
            </button>
            <p className="mt-2 text-center text-[11px] text-slate-400">demo@finnishacademy.fi · demo1234</p>
          </div>
        </section>

        <p className="text-[11px] leading-relaxed text-slate-400/80 lg:col-span-2 lg:mt-2">
          Finnish Academy bağımsız bir öğrenme platformudur. Resmi YKI, Migri veya Kela bilgisi değildir. Sınav ve
          vatandaşlık koşulları için resmi kaynakları doğrulayın.
        </p>
      </div>
    </div>
  )
}
