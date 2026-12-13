import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Copy, Smartphone, Upload } from 'lucide-react'
import { Card } from './ui'
import { useAcademy } from '../lib/store'
import { decodeTransferCode, encodeTransferCode } from '../lib/transfer'

type Tab = 'create' | 'load'
type Message = { tone: 'ok' | 'warn' | 'error'; text: string }

/** Telefonda kod oluşturup bilgisayarda yüklemek için kart. Sunucu kullanmaz. */
export function TransferCard() {
  const { data, importUserData } = useAcademy()
  const [tab, setTab] = useState<Tab>('create')
  const [createPass, setCreatePass] = useState('')
  const [loadPass, setLoadPass] = useState('')
  const [code, setCode] = useState('')
  const [pasted, setPasted] = useState('')
  const [busy, setBusy] = useState<'create' | 'load' | 'copy' | null>(null)
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState<Message | null>(null)

  const create = async () => {
    setBusy('create')
    setMessage(null)
    setCopied(false)
    try {
      const next = await encodeTransferCode(data, createPass)
      setCode(next)
      setMessage({
        tone: 'ok',
        text: 'Kod hazır. Kodu kopyalayın ve diğer cihazda "Kodu yükle" sekmesine yapıştırın.',
      })
    } catch (error) {
      setMessage({ tone: 'error', text: error instanceof Error ? error.message : 'Kod oluşturulamadı.' })
    } finally {
      setBusy(null)
    }
  }

  const copy = async () => {
    if (!code) return
    setBusy('copy')
    setMessage(null)
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
      } else {
        const area = document.createElement('textarea')
        area.value = code
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        area.remove()
      }
      setCopied(true)
    } catch {
      setMessage({ tone: 'warn', text: 'Kopyalanamadı. Kodu seçip elle kopyalayın.' })
    } finally {
      setBusy(null)
    }
  }

  const load = async () => {
    setBusy('load')
    setMessage(null)
    const result = await decodeTransferCode(pasted, loadPass)
    setBusy(null)
    if (!result.ok) {
      setMessage({ tone: 'error', text: result.error })
      return
    }
    if (!window.confirm('Koddaki ilerleme bu cihazdaki ilerlemenin üzerine yazılacak. Devam edilsin mi?')) {
      setMessage({ tone: 'warn', text: 'Yükleme iptal edildi. Mevcut ilerleme değişmedi.' })
      return
    }
    const imported = importUserData(result.data)
    setMessage(
      imported.ok
        ? { tone: 'ok', text: 'İlerleme bu cihaza yüklendi. Menüdeki sayfalar yeni veriyi gösterir.' }
        : { tone: 'error', text: imported.error ?? 'Koddaki veri yüklenemedi.' },
    )
  }

  const tabClass = (active: boolean) =>
    `rounded-lg px-3 py-1.5 text-xs font-semibold ${active ? 'bg-finland-700 text-white' : 'text-slate-600 hover:bg-finland-50'}`

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <Smartphone size={15} /> Telefon ile bilgisayar arasında aktarım
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">
        İlerlemenizi tek bir metin kodu olarak taşıyın. Telefonda kodu oluşturup kopyalayın; bilgisayarda aynı kodu yapıştırın.
        Sunucu veya hesap gerekmez. Kod, cihazdan çıkmadan yalnızca sizin elinizde kalır.
      </p>

      <div className="mt-3 inline-flex gap-1.5 rounded-xl border border-frost bg-white p-1.5">
        <button className={tabClass(tab === 'create')} onClick={() => setTab('create')} aria-pressed={tab === 'create'}>
          Kod oluştur
        </button>
        <button className={tabClass(tab === 'load')} onClick={() => setTab('load')} aria-pressed={tab === 'load'}>
          Kodu yükle
        </button>
      </div>

      {tab === 'create' ? (
        <div className="mt-3 space-y-3">
          <div>
            <label className="label" htmlFor="transfer-pass-create">İsteğe bağlı şifre</label>
            <input
              id="transfer-pass-create"
              type="password"
              className="input"
              value={createPass}
              onChange={(event) => setCreatePass(event.target.value)}
              placeholder="En az 4 karakter"
              autoComplete="new-password"
            />
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              {createPass.trim()
                ? 'Kod bu şifreyle şifrelenir. Şifreyi unutursanız kod açılamaz. Şifreyi ayrı bir yerde tutun.'
                : 'Şifre girmezseniz kod yalnızca sıkıştırılır; kodu gören herkes okuyabilir. Ortak kullanılan bir cihazda şifre girin.'}
            </p>
            {createPass.trim() && createPass.trim().length < 4 && (
              <p className="mt-1 text-[11px] font-semibold text-amber-700">Şifre en az 4 karakter olmalı. Kısa şifre zayıftır.</p>
            )}
          </div>

          <button
            className="btn-primary text-xs"
            onClick={() => void create()}
            disabled={busy !== null || (createPass.trim().length > 0 && createPass.trim().length < 4)}
          >
            {busy === 'create' ? 'Hazırlanıyor…' : 'Kod oluştur'}
          </button>

          {code && (
            <div>
              <label className="label" htmlFor="transfer-code">Aktarım kodu</label>
              <textarea
                id="transfer-code"
                className="input min-h-[92px] w-full break-all font-mono text-[11px]"
                value={code}
                readOnly
                spellCheck={false}
                onFocus={(event) => event.currentTarget.select()}
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button className="btn-secondary text-xs" onClick={() => void copy()} disabled={busy !== null}>
                  {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  {copied ? 'Kopyalandı' : 'Kopyala'}
                </button>
                <span className="text-[11px] text-slate-500">{code.length} karakter</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Uzun bir geçmiş uzun bir kod üretir. Kodu e-posta veya mesajla göndermek yerine kendiniz taşıyın. Şifreli kodda
                şifreyi koddan ayrı iletin.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          <div>
            <label className="label" htmlFor="transfer-code-in">Aktarım kodu</label>
            <textarea
              id="transfer-code-in"
              className="input min-h-[92px] w-full break-all font-mono text-[11px]"
              value={pasted}
              onChange={(event) => setPasted(event.target.value)}
              placeholder="FA1G.… veya FA1P.… ile başlayan kodu yapıştırın"
              spellCheck={false}
            />
          </div>
          <div>
            <label className="label" htmlFor="transfer-pass-load">Kod şifreliyse şifre</label>
            <input
              id="transfer-pass-load"
              type="password"
              className="input"
              value={loadPass}
              onChange={(event) => setLoadPass(event.target.value)}
              placeholder="Şifresiz kodda boş bırakın"
              autoComplete="off"
            />
          </div>

          <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
            <AlertTriangle size={13} className="mt-0.5 shrink-0" />
            Koddaki ilerleme bu cihazdaki ilerlemenin üzerine yazılır. Yüklemeden önce otomatik kopya alınır; Ayarlar &gt; Otomatik
            kopyalar bölümünden geri dönebilirsiniz.
          </p>

          <button
            className="btn-primary text-xs"
            onClick={() => void load()}
            disabled={busy !== null || !pasted.trim()}
          >
            <Upload size={14} /> {busy === 'load' ? 'Yükleniyor…' : 'Yükle'}
          </button>
        </div>
      )}

      {message && (
        <p
          role="status"
          aria-live="polite"
          className={`mt-2 text-xs font-semibold ${
            message.tone === 'ok' ? 'text-emerald-700' : message.tone === 'warn' ? 'text-amber-800' : 'text-rose-700'
          }`}
        >
          {message.text}
        </p>
      )}
    </Card>
  )
}
