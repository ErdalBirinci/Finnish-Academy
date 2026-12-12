import { useCallback, useEffect, useState } from 'react'
import { AlertTriangle, CheckCircle2, Download, FolderOpen, FolderSync, RefreshCw, Upload, X } from 'lucide-react'
import { Card } from './ui'
import { useAcademy } from '../lib/store'
import { exportUserData } from '../lib/storage'
import {
  connectFile,
  disconnectFile,
  hashText,
  isFileSyncFresh,
  readConnectedFile,
  syncMeta,
  syncSupported,
  writeConnectedFile,
} from '../lib/filesync'

type Message = { tone: 'ok' | 'warn' | 'error'; text: string }

/** Yedek dosyasını bulut klasörüne (Dropbox, OneDrive, Google Drive) bağlar. */
export function FileSyncCard() {
  const { data, importUserData } = useAcademy()
  const [meta, setMeta] = useState(() => syncMeta())
  const [fileText, setFileText] = useState<string | null>(null)
  const [readError, setReadError] = useState<string | null>(null)
  const [busy, setBusy] = useState<'connect' | 'write' | 'load' | null>(null)
  const [message, setMessage] = useState<Message | null>(null)

  const supported = syncSupported()
  const localText = exportUserData(data)
  const localHash = hashText(localText)

  const refresh = useCallback(async () => {
    setMeta(syncMeta())
    if (!syncMeta()) {
      setFileText(null)
      setReadError(null)
      return
    }
    const result = await readConnectedFile()
    if (result.ok && typeof result.text === 'string') {
      setFileText(result.text)
      setReadError(null)
    } else {
      setFileText(null)
      setReadError(result.ok ? null : result.error ?? 'Dosya okunamadı.')
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const connect = async (mode: 'new' | 'existing') => {
    setBusy('connect')
    setMessage(null)
    const result = await connectFile(mode, localText)
    setBusy(null)
    if (!result.ok) {
      if (!result.cancelled) setMessage({ tone: 'error', text: result.error ?? 'Dosya bağlanamadı.' })
      return
    }
    await refresh()
    setMessage({
      tone: 'ok',
      text:
        mode === 'new'
          ? 'Dosya bağlandı. Bundan sonraki değişiklikler bu dosyaya yazılır.'
          : 'Dosya bağlandı. Dosyadaki ilerlemeyi almak için "Dosyadan yükle" düğmesine basın.',
    })
  }

  const writeNow = async () => {
    setBusy('write')
    setMessage(null)
    const result = await writeConnectedFile(localText)
    setBusy(null)
    await refresh()
    setMessage(
      result.ok
        ? { tone: 'ok', text: `Bu cihazdaki ilerleme dosyaya yazıldı (${new Date().toLocaleTimeString('tr-TR')}).` }
        : { tone: 'warn', text: result.error ?? 'Dosyaya yazılamadı.' },
    )
  }

  const loadFromFile = () => {
    if (fileText === null) {
      setMessage({ tone: 'warn', text: readError ?? 'Dosya okunamadı. "Şimdi yaz" ile izni yenileyin.' })
      return
    }
    if (!window.confirm('Dosyadaki ilerleme bu cihazdaki ilerlemenin üzerine yazılacak. Devam edilsin mi?')) return
    try {
      const payload: unknown = JSON.parse(fileText)
      const result = importUserData(payload)
      setMessage(
        result.ok
          ? { tone: 'ok', text: 'Dosyadaki ilerleme bu cihaza yüklendi.' }
          : { tone: 'error', text: result.error ?? 'Dosyadaki veri yüklenemedi.' },
      )
    } catch {
      setMessage({ tone: 'error', text: 'Dosya okunamadı. Geçerli bir yedek dosyası seçin.' })
    }
  }

  const disconnect = async () => {
    if (!window.confirm('Dosya bağlantısı kesilecek. Dosya diskte kalır, silinmez. Devam edilsin mi?')) return
    await disconnectFile()
    await refresh()
    setMessage({ tone: 'ok', text: 'Dosya bağlantısı kesildi. Dosya olduğu gibi kaldı.' })
  }

  const connected = meta !== null
  const changedElsewhere = connected && fileText !== null && meta.hash !== hashText(fileText)
  const differsFromLocal = fileText !== null && hashText(fileText) !== localHash
  const fresh = isFileSyncFresh(meta)

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-sm font-bold text-finland-950">
        <FolderSync size={15} /> Dosya eşitleme (Dropbox, OneDrive, Google Drive)
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">
        Yedek dosyanızı bulut klasörüne koyun; Dropbox, OneDrive veya Google Drive dosyayı diğer cihazlarınıza taşır. Uygulama her
        değişiklikte aynı dosyaya yazar. Başka bir cihazda aynı dosyayı bağlayın ve "Dosyadan yükle" düğmesine basın. Sunucu veya
        hesap gerekmez.
      </p>

      {!supported ? (
        <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
          <AlertTriangle size={13} className="mt-0.5 shrink-0" />
          Bu tarayıcı dosya eşitlemeyi desteklemiyor. Masaüstünde Chrome veya Edge kullanın. Safari ve Firefox'ta "Verilerimi
          indir" ve "Yedekten geri yükle" düğmelerini kullanın.
        </p>
      ) : (
        <>
          {!connected ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <button className="btn-primary text-xs" onClick={() => void connect('new')} disabled={busy !== null}>
                <FolderOpen size={14} /> {busy === 'connect' ? 'Seçiliyor…' : 'Yeni eşitleme dosyası seç'}
              </button>
              <button className="btn-secondary text-xs" onClick={() => void connect('existing')} disabled={busy !== null}>
                <Upload size={14} /> Var olan dosyayı bağla
              </button>
            </div>
          ) : (
            <>
              <div className="mt-3 rounded-xl border border-frost p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-finland-950">
                  <FolderSync size={13} className="text-finland-600" />
                  <span className="min-w-0 break-all">{meta.fileName}</span>
                </p>
                <p className={`mt-1 text-[11px] font-semibold ${fresh ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {meta.savedAt
                    ? `Bu cihaz en son ${new Date(meta.savedAt).toLocaleString('tr-TR')} yazdı.`
                    : 'Bu cihaz dosyaya henüz yazmadı.'}
                </p>
                {readError && <p className="mt-1 text-[11px] leading-relaxed text-amber-700">{readError}</p>}
                {!readError && changedElsewhere && (
                  <p className="mt-1 flex items-start gap-1.5 text-[11px] leading-relaxed text-amber-800">
                    <AlertTriangle size={12} className="mt-0.5 shrink-0" />
                    Dosya başka bir cihazda değişmiş. Yüklemek için "Dosyadan yükle" düğmesine basın.
                  </p>
                )}
                {!readError && !changedElsewhere && fileText !== null && differsFromLocal && (
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    Dosyadaki veri bu cihazdaki veriden farklı. Hangisinin doğru olduğuna siz karar verin.
                  </p>
                )}
                {!readError && !differsFromLocal && fileText !== null && (
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 size={12} /> Dosya bu cihazla aynı.
                  </p>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn-secondary text-xs" onClick={() => void writeNow()} disabled={busy !== null}>
                  <Upload size={14} /> {busy === 'write' ? 'Yazılıyor…' : 'Şimdi yaz'}
                </button>
                <button className="btn-secondary text-xs" onClick={() => void refresh()} disabled={busy !== null}>
                  <RefreshCw size={14} /> Yenile
                </button>
                <button className="btn-secondary text-xs" onClick={loadFromFile} disabled={busy !== null || fileText === null}>
                  <Download size={14} /> Dosyadan yükle
                </button>
                <button className="btn-secondary text-xs" onClick={() => void disconnect()} disabled={busy !== null}>
                  <X size={14} /> Bağlantıyı kes
                </button>
              </div>
            </>
          )}

          {message && (
            <p
              role="status"
              className={`mt-2 text-xs font-semibold ${
                message.tone === 'ok' ? 'text-emerald-700' : message.tone === 'warn' ? 'text-amber-800' : 'text-rose-700'
              }`}
            >
              {message.text}
            </p>
          )}

          <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
            Dosyaya yalnızca bu cihaz yazar. İki cihazı aynı anda açmayın; son yazan dosyanın içeriği geçerli olur. Tarayıcı izni
            zaman aşarsa "Şimdi yaz" düğmesi izni yeniler.
          </p>
        </>
      )}
    </Card>
  )
}
