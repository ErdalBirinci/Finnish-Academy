import { useCallback, useEffect, useState } from 'react'
import { AlertTriangle, HardDrive, RefreshCw, ShieldCheck, Wrench } from 'lucide-react'
import { Card } from './ui'
import { formatBytes, inspectData, measureStorage, repairData, type HealthReport, type StorageMeasure } from '../lib/storage-health'

/** Yerel depolama kullanımı, bozuk kayıt denetimi ve onarım. */
export function StorageHealthCard() {
  const [measure, setMeasure] = useState<StorageMeasure | null>(null)
  const [report, setReport] = useState<HealthReport | null>(null)
  const [busy, setBusy] = useState<'check' | 'repair' | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setBusy('check')
    setError(null)
    try {
      const [nextMeasure, nextReport] = await Promise.all([measureStorage(), Promise.resolve(inspectData())])
      setMeasure(nextMeasure)
      setReport(nextReport)
    } catch {
      setError('Depolama bilgisi okunamadı. Tarayıcı gizli modda olabilir.')
    } finally {
      setBusy(null)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const repair = async () => {
    if (!window.confirm('Bozuk kayıtlar karantinaya kopyalanacak ve uygulama için temizlenecek. Devam edilsin mi?')) return
    setBusy('repair')
    setMessage(null)
    setError(null)
    try {
      const result = repairData()
      const parts = [`${result.repaired} kayıt onarıldı`, `${result.quarantined} kopya karantinaya alındı`]
      setMessage(`${parts.join(', ')}. Karantina kayıtları silinmedi.`)
      if (result.errors.length) setError(result.errors.join(' '))
      await refresh()
    } finally {
      setBusy(null)
    }
  }

  const percent = measure?.percent ?? null
  const broken = report?.broken ?? []
  const high = percent !== null && percent >= 80

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <HardDrive size={15} /> Depolama sağlığı
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">
        Tüm ilerleme bu cihazda tutulur. Tarayıcı alanı dolarsa veya kayıt bozulursa uygulama yeni veriyi kaydedemez.
      </p>

      {!measure ? (
        <p className="mt-3 text-xs text-slate-500">Ölçülüyor…</p>
      ) : (
        <>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-bold text-finland-950">
              {formatBytes(measure.usedBytes)}
              {measure.quotaBytes !== null && (
                <span className="text-xs font-medium text-slate-500"> / {formatBytes(measure.quotaBytes)}</span>
              )}
            </p>
            <span className={`chip ${high ? 'border-amber-200 bg-amber-50 text-amber-800' : ''}`}>
              {percent !== null ? `%${percent} dolu` : 'Tarayıcı sınırı bilinmiyor'}
            </span>
          </div>

          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent ?? 0}
            aria-label="Depolama kullanımı"
          >
            <div
              className={`h-full rounded-full ${high ? 'bg-amber-500' : 'bg-finland-600'}`}
              style={{ width: `${percent ?? 0}%` }}
            />
          </div>
          {high && (
            <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-800">
              <AlertTriangle size={13} className="mt-0.5 shrink-0" />
              Alan doluyor. Gerekirse yedek indirip eski hesapları silin veya tarayıcı verisini temizleyin.
            </p>
          )}

          {measure.accounts.length > 0 && (
            <ul className="mt-3 space-y-1 text-[11px] text-slate-600">
              {measure.accounts.slice(0, 5).map((row) => (
                <li key={row.email} className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate">{row.email}</span>
                  <span className="shrink-0 font-semibold text-slate-500">{formatBytes(row.bytes)}</span>
                </li>
              ))}
              {measure.accounts.length > 5 && (
                <li className="text-slate-400">… ve {measure.accounts.length - 5} hesap daha</li>
              )}
            </ul>
          )}
        </>
      )}

      <div className="mt-3 rounded-xl border border-frost p-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
          <ShieldCheck size={13} className="text-finland-600" /> Kayıt denetimi
        </p>
        {report ? (
          broken.length === 0 ? (
            <p className="mt-1 text-[11px] leading-relaxed text-emerald-700">Bozuk kayıt yok. {report.ok.length} kayıt sağlam.</p>
          ) : (
            <div className="mt-1">
              <p className="text-[11px] font-semibold text-rose-700">{broken.length} bozuk kayıt bulundu.</p>
              <ul className="mt-1 space-y-1 text-[11px] leading-relaxed text-slate-600">
                {broken.slice(0, 4).map((row) => (
                  <li key={row.key} className="break-words">
                    <span className="font-semibold">{row.email ?? row.key}</span>: {row.reason}
                  </li>
                ))}
                {broken.length > 4 && <li className="text-slate-400">… ve {broken.length - 4} kayıt daha</li>}
              </ul>
            </div>
          )
        ) : (
          <p className="mt-1 text-[11px] text-slate-500">Henüz kontrol edilmedi.</p>
        )}
        {report?.sessionMissing && (
          <p className="mt-1 text-[11px] leading-relaxed text-amber-700">
            Oturumdaki hesap listede yok. Onarım oturumu kapatır ve giriş ekranına döndürür.
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn-secondary text-xs" onClick={() => void refresh()} disabled={busy !== null}>
          <RefreshCw size={14} /> {busy === 'check' ? 'Kontrol ediliyor…' : 'Kontrol et'}
        </button>
        <button
          className="btn-primary text-xs"
          onClick={() => void repair()}
          disabled={busy !== null || broken.length === 0}
        >
          <Wrench size={14} /> {busy === 'repair' ? 'Onarılıyor…' : 'Onar'}
        </button>
      </div>

      {message && <p role="status" className="mt-2 text-xs font-semibold text-emerald-700">{message}</p>}
      {error && <p role="alert" className="mt-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>}
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        Onarım önce bozuk kaydın kopyasını <code>fa.quarantine.*</code> anahtarına yazar, sonra kaydı temizler. Kopyalar
        otomatik silinmez.
      </p>
    </Card>
  )
}
