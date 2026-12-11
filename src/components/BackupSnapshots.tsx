import { useState } from 'react'
import { History, RotateCcw } from 'lucide-react'
import { Card } from './ui'
import { useAcademy } from '../lib/store'

/** Son 5 otomatik yerel yedeği listeler ve geri yüklemeye izin verir. */
export function BackupSnapshots() {
  const { snapshotList, restoreSnapshot } = useAcademy()
  const [msg, setMsg] = useState<string | null>(null)
  const list = snapshotList()

  const restore = (id: string, at: string) => {
    const when = new Date(at).toLocaleString('tr-TR')
    if (!window.confirm(`${when} tarihli yedek geri yüklenecek. Şu anki ilerlemenin üzerine yazılacak. Devam edilsin mi?`)) return
    const res = restoreSnapshot(id)
    setMsg(res.ok ? 'Yedek geri yüklendi.' : res.error ?? 'Yedek geri yüklenemedi.')
  }

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <History size={15} /> Otomatik yedekler
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">
        Uygulama son 5 kopyayı kendiliğinden tutar: günde en fazla bir kopya, ayrıca sıfırlama veya yedek yüklemeden önce bir
        kopya. Kopyalar bu cihazda ve bu hesaba bağlıdır.
      </p>

      {list.length === 0 ? (
        <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
          Henüz otomatik yedek yok. İlk değişiklikten birkaç saniye sonra burada görünür.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-frost">
          {list.map((snap) => (
            <li key={snap.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-700">{new Date(snap.at).toLocaleString('tr-TR')}</p>
                <p className="text-[11px] text-slate-500">
                  {snap.label} · {snap.data.xp} XP · {snap.data.profile.level}
                </p>
              </div>
              <button
                className="btn-secondary text-[11px]"
                aria-label={`${new Date(snap.at).toLocaleString('tr-TR')} yedeğini geri yükle`}
                onClick={() => restore(snap.id, snap.at)}
              >
                <RotateCcw size={13} /> Geri yükle
              </button>
            </li>
          ))}
        </ul>
      )}

      {msg && (
        <p role="status" className="mt-2 text-xs font-semibold text-emerald-700">
          {msg}
        </p>
      )}
    </Card>
  )
}
