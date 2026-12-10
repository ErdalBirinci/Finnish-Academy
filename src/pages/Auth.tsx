import { useState } from 'react'
import { BookOpen, Eye, EyeOff, GraduationCap, Landmark, Mic } from 'lucide-react'
import { useAcademy } from '../lib/store'

type Mode = 'login' | 'register' | 'reset'

export default function Auth() {
  const { login, register, resetPassword, cloud } = useAcademy()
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
          setInfo(res.message ?? 'Şifre güncellendi. Yeni şifreyle giriş yapabilirsiniz.')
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
    <div className="min-h-screen bg-snow">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-16">
        <section>
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-finland-700 text-base font-black text-white">FA</span>
            <div>
              <p className="text-lg font-extrabold leading-tight text-finland-950">Finnish Academy</p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Türkçe konuşanlar için Fince</p>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight text-finland-950 sm:text-4xl">
            A0'dan C2'ye Fince. Günlük hayat, iş hayatı ve YKI için tek platform.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
            Her ders Türkçe açıklamalı. Dilbilgisi, kelime, dinleme, okuma, konuşma, yazma, YKI denemeleri ve Finlandiya
            toplumu bilgisi birlikte ilerler.
            {cloud.enabled ? ' İlerlemeniz hesabınızla eşitlenir; giriş yaptığınız her cihazda aynıdır.' : ' İlerlemeniz bu cihazda güvenle saklanır.'}
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              { icon: BookOpen, title: '42 dilbilgisi dersi', text: 'Partitiivi’den pasife, Türkçe karşılaştırmalı' },
              { icon: Mic, title: 'Konuşma pratiği', text: 'Kela, Migri, iş görüşmesi gibi gerçek durumlar' },
              { icon: GraduationCap, title: 'YKI deneme sınavları', text: 'Zamanlı, dört beceri, ayrıntılı rapor' },
              { icon: Landmark, title: 'Vatandaşlık bilgisi', text: '500+ soru, resmi kaynak bağlantılarıyla' },
            ].map((f) => {
              const Icon = f.icon
              return (
                <li key={f.title} className="card p-4">
                  <Icon size={18} className="mb-2 text-finland-600" />
                  <p className="text-sm font-bold text-finland-950">{f.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{f.text}</p>
                </li>
              )
            })}
          </ul>
          <p className="mt-6 text-[11px] leading-relaxed text-slate-400">
            Finnish Academy bağımsız bir öğrenme platformudur. Resmi YKI, Migri veya Kela bilgisi değildir. Sınav ve
            vatandaşlık koşulları için resmi kaynakları doğrulayın.
          </p>
        </section>

        <section className="card p-6 sm:p-8">
          <div className="mb-5 flex gap-1 rounded-xl border border-frost bg-snow p-1">
            {[
              { id: 'login', label: 'Giriş yap' },
              { id: 'register', label: 'Kayıt ol' },
              { id: 'reset', label: 'Şifremi unuttum' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setMode(t.id as Mode)
                  setError(null)
                  setInfo(null)
                }}
                className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold ${
                  mode === t.id ? 'bg-white text-finland-800 shadow-sm' : 'text-slate-500'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <h2 className="text-lg font-bold text-finland-950">
            {mode === 'login' ? 'Tekrar hoş geldiniz' : mode === 'register' ? 'Öğrenme profilinizi oluşturun' : 'Şifrenizi yenileyin'}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {mode === 'reset'
              ? cloud.enabled
                ? 'E-posta adresinizi girin. Şifre sıfırlama bağlantısı e-postanıza gönderilir.'
                : 'E-posta adresinizi ve yeni şifrenizi girin. Bu cihazdaki yerel hesap güncellenir.'
              : cloud.enabled
                ? 'İlerlemeniz hesabınızla eşitlenir; giriş yaptığınız her cihazda aynıdır.'
                : 'Tüm ilerlemeniz bu cihazda, hesabınıza bağlı olarak saklanır.'}
          </p>

          <form onSubmit={submit} className="mt-5 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="name" className="label">Adınız</label>
                <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Örn. Ayşe" autoComplete="name" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="label">E-posta</label>
              <input
                id="email"
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="password" className="label">{mode === 'reset' ? 'Yeni şifre' : 'Şifre'}</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  required
                  minLength={8}
                  className="input pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 8 karakter"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-slate-100"
                  aria-label={showPw ? 'Şifreyi gizle' : 'Şifreyi göster'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">{error}</p>}
            {info && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">{info}</p>}

            <button className="btn-primary w-full" disabled={busy}>
              {busy ? 'İşleniyor…' : mode === 'login' ? 'Giriş yap' : mode === 'register' ? 'Hesap oluştur' : 'Şifreyi güncelle'}
            </button>
          </form>

          {!cloud.enabled && (
            <div className="mt-5 border-t border-frost pt-4">
              <button onClick={useDemo} className="btn-secondary w-full text-xs">
                Demo öğrenci hesabıyla incele
              </button>
              <p className="mt-2 text-center text-[11px] text-slate-400">
                demo@finnishacademy.fi · demo1234
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
