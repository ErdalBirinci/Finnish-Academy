import { useEffect, useState } from 'react'
import { Lock, ShieldCheck } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { clearPin, lockConfig, setPin, verifyPin } from '../lib/applock'
import { Card } from './ui'

/** Ayarlar kartı: hesap için isteğe bağlı PIN kilidini açar veya kaldırır. */
export function AppLockCard() {
  const { account } = useAcademy()
  const email = account?.email ?? ''
  const [enabled, setEnabled] = useState(false)
  const [pin, setPinValue] = useState('')
  const [confirm, setConfirm] = useState('')
  const [current, setCurrent] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    setEnabled(email ? lockConfig(email).enabled : false)
  }, [email])

  if (!email) return null

  const install = async () => {
    setMsg(null)
    if (pin !== confirm) {
      setMsg('PIN ve doğrulama aynı değil.')
      return
    }
    setBusy(true)
    const res = await setPin(email, pin)
    setBusy(false)
    if (!res.ok) {
      setMsg(res.error ?? 'Kilit kurulamadı.')
      return
    }
    setEnabled(true)
    setPinValue('')
    setConfirm('')
    setMsg('PIN kilidi kuruldu. Sekme kapanınca yeniden sorulur.')
  }

  const remove = async () => {
    setMsg(null)
    setBusy(true)
    const check = await verifyPin(email, current)
    if (!check.ok) {
      setBusy(false)
      setMsg(check.error ?? 'Mevcut PIN doğru değil.')
      return
    }
    clearPin(email)
    setBusy(false)
    setEnabled(false)
    setCurrent('')
    setMsg('PIN kilidi kaldırıldı.')
  }

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold"><Lock size={15} /> Uygulama kilidi</h2>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">
        Bu hesap için 4-8 haneli PIN iste. Kilit yalnızca bu tarayıcıda çalışır ve veriyi şifrelemez; cihazı paylaşırken
        meraklı gözlere karşı kolaylık sağlar.
      </p>

      {enabled ? (
        <div className="mt-3 space-y-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700"><ShieldCheck size={14} /> PIN kilidi açık</p>
          <div>
            <label className="label" htmlFor="lock-current">Mevcut PIN</label>
            <input
              id="lock-current"
              className="input"
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={current}
              onChange={(e) => setCurrent(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <button className="btn-secondary text-xs" onClick={() => void remove()} disabled={busy || current.length < 4}>
            Kilidi kaldır
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="lock-pin">PIN (4-8 rakam)</label>
            <input
              id="lock-pin"
              className="input"
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={pin}
              onChange={(e) => setPinValue(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <div>
            <label className="label" htmlFor="lock-confirm">PIN tekrar</label>
            <input
              id="lock-confirm"
              className="input"
              type="password"
              inputMode="numeric"
              maxLength={8}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <button className="btn-primary text-xs sm:col-span-2" onClick={() => void install()} disabled={busy || pin.length < 4 || confirm.length < 4}>
            Kilidi kur
          </button>
        </div>
      )}

      {msg && <p role="status" className="mt-2 text-xs font-semibold text-slate-700">{msg}</p>}
    </Card>
  )
}
