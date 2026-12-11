import { useState } from 'react'
import { Lock } from 'lucide-react'
import { verifyPin } from '../lib/applock'

interface Props {
  email: string
  onUnlock: () => void
  onLogout: () => void
}

/** Uygulama kilidi ekranı. PIN doğrulanınca bu sekme için kilit açılır. */
export function AppLock({ email, onUnlock, onLogout }: Props) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const res = await verifyPin(email, pin)
    setBusy(false)
    if (!res.ok) {
      setError(res.error ?? 'Kilit açılamadı.')
      setPin('')
      return
    }
    onUnlock()
  }

  return (
    <div className="grid min-h-screen place-items-center bg-snow px-5 py-10">
      <div className="card w-full max-w-sm p-6 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-finland-700 text-base font-black text-white">FA</span>
        <h1 className="mt-4 flex items-center justify-center gap-2 text-lg font-extrabold text-finland-950">
          <Lock size={16} /> Uygulama kilitli
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          {email} hesabı için PIN girin. Kilit bu sekme kapanınca yeniden sorulur.
        </p>
        <form onSubmit={submit} className="mt-5 space-y-3 text-left">
          <label className="label" htmlFor="lock-pin">PIN (4-8 rakam)</label>
          <input
            id="lock-pin"
            className="input text-center text-lg tracking-[0.3em]"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            maxLength={8}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            aria-label="PIN"
          />
          {error && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">{error}</p>
          )}
          <button className="btn-primary w-full" type="submit" disabled={busy || pin.length < 4}>
            {busy ? 'Denetleniyor…' : 'Kilidi aç'}
          </button>
          <button type="button" className="btn-secondary w-full text-xs" onClick={onLogout}>
            Çıkış yap
          </button>
        </form>
        <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
          Bu kilit kolaylık içindir; veriyi şifrelemez. Cihazı paylaşıyorsanız tarayıcı profilini ayrı tutun.
        </p>
      </div>
    </div>
  )
}
