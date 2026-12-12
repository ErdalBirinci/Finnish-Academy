import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CheckCircle2, Download, Headphones, Info, Loader2, Play, Printer, Trash2 } from 'lucide-react'
import { listeningTracks } from '../data/listening'
import { useAcademy } from '../lib/store'
import type { CEFR } from '../types'
import { SpeakButton } from '../components/AudioPlayer'
import { Quiz } from '../components/Quiz'
import { ListeningPlayer } from '../components/ListeningPlayer'
import { Dictation } from '../components/Dictation'
import { ShadowingMode } from '../components/ShadowingMode'
import {
  audioCacheInfo,
  audioDownloadSupported,
  clearAudioCache,
  downloadAudio,
  formatBytes,
  isAudioCached,
  removeCachedAudio,
  type AudioCacheInfo,
} from '../lib/offline-audio'
import { assetUrl } from '../lib/paths'
import { Card, EmptyState, LevelBadge, PageHeader, ScoreBadge, Tabs } from '../components/ui'
import { PrintPages, PrintQuestionBlock, type PrintBlock } from '../components/PrintPages'

const levels: (CEFR | 'all')[] = ['all', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

/** Tüm kayıtları tek işlemde cihaza indirir; tek tek indirme davranışını değiştirmez. */
function OfflinePackCard({ srcs }: { srcs: string[] }) {
  const [supported] = useState(audioDownloadSupported)
  const [checking, setChecking] = useState(true)
  const [cache, setCache] = useState<AudioCacheInfo[]>([])
  const [busy, setBusy] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [done, setDone] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const cancelRef = useRef(false)

  const refresh = useCallback(async (silent = false) => {
    if (!silent) setChecking(true)
    const rows = await Promise.all(srcs.map((src) => audioCacheInfo(src)))
    setCache(rows)
    if (!silent) setChecking(false)
  }, [srcs])

  useEffect(() => {
    void refresh()
  }, [refresh])

  // Tek kayıt indirildikten sonra sekmeye dönünce sayaç güncel kalsın.
  useEffect(() => {
    if (busy) return
    const onFocus = () => void refresh(true)
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [busy, refresh])

  const cachedCount = cache.filter((c) => c.cached).length
  const cachedBytes = cache.reduce((sum, c) => sum + (c.cached ? c.bytes : 0), 0)
  const total = srcs.length
  const percent = total > 0 ? Math.round((done / total) * 100) : 0

  const downloadAll = async () => {
    setBusy(true)
    setError(null)
    setNote(null)
    setDone(0)
    cancelRef.current = false
    let ok = 0
    let skipped = 0
    let failed = 0
    let firstError: string | null = null
    let quotaHit = false

    for (let i = 0; i < srcs.length; i++) {
      if (cancelRef.current) break
      const info = await audioCacheInfo(srcs[i])
      if (info.cached) {
        skipped += 1
      } else {
        const result = await downloadAudio(srcs[i])
        if (result.ok) {
          ok += 1
        } else {
          failed += 1
          firstError = firstError ?? result.error ?? 'Ses dosyası indirilemedi.'
          if (result.quota) {
            quotaHit = true
            setDone(i + 1)
            break
          }
        }
      }
      setDone(i + 1)
    }

    await refresh(true)
    setBusy(false)

    if (quotaHit) {
      setError(
        `Cihaz depolama alanı doldu. ${ok} kayıt indirildi; indirilenler korundu. Yer açıp yeniden deneyin.`,
      )
      return
    }
    if (cancelRef.current) {
      setNote(`İndirme iptal edildi. ${ok} kayıt indirildi, ${skipped} kayıt zaten cihazdaydı.`)
      return
    }
    if (failed > 0) {
      setError(
        `${ok} kayıt indirildi, ${failed} kayıt indirilemedi. ${firstError ?? ''}`.trim(),
      )
      return
    }
    setNote(
      ok === 0
        ? `Tüm kayıtlar zaten cihazda (${skipped}).`
        : `${ok} kayıt indirildi. ${skipped} kayıt zaten cihazdaydı.`,
    )
  }

  const removeAll = async () => {
    if (!window.confirm('Cihaza indirilen tüm ses kayıtları silinecek. Devam edilsin mi?')) return
    setRemoving(true)
    setError(null)
    setNote(null)
    const ok = await clearAudioCache()
    if (ok) {
      setDone(0)
      setNote('İndirilen ses kayıtları silindi.')
    } else {
      setError('İndirilen kayıtlar silinemedi. Tarayıcıyı yenileyip yeniden deneyin.')
    }
    await refresh(true)
    setRemoving(false)
  }

  if (!supported) {
    return (
      <Card>
        <h2 className="text-sm font-bold text-finland-950">Tüm sesleri indir</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Bu tarayıcı kayıtları cihaza indirmeyi desteklemiyor. Kayıtları çevrimiçi dinleyebilirsiniz.
        </p>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-finland-950">Tüm sesleri indir</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Kayıtları bir kez indirin; internet olmadan da dinleyin. İndirme sırayla yapılır ve zaten indirilen kayıtlar atlanır.
          </p>
        </div>
        <span className="chip">
          {checking
            ? 'Kontrol ediliyor…'
            : `${total} kayıt · ${cachedCount} indirildi${cachedBytes > 0 ? ` · ${formatBytes(cachedBytes)}` : ''}`}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-primary text-xs"
          onClick={() => void downloadAll()}
          disabled={busy || removing || checking}
        >
          {busy ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
          {busy ? `İndiriliyor… ${done}/${total}` : 'Tümünü indir'}
        </button>
        {busy && (
          <button
            type="button"
            className="btn-secondary text-xs"
            onClick={() => {
              cancelRef.current = true
            }}
          >
            İptal
          </button>
        )}
        {cachedCount > 0 && !busy && (
          <button
            type="button"
            className="btn-secondary text-xs"
            onClick={() => void removeAll()}
            disabled={removing}
          >
            {removing ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
            {removing ? 'Siliniyor…' : 'İndirilenleri sil'}
          </button>
        )}
      </div>

      {(busy || done > 0) && (
        <div className="mt-3">
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-frost"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="Ses indirme ilerlemesi"
          >
            <div className="h-full rounded-full bg-finland-600 transition-all" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-1 text-[11px] text-slate-500">{done}/{total} kayıt · %{percent}</p>
        </div>
      )}

      <div aria-live="polite">
        {error && <p className="mt-2 text-[11px] font-medium text-rose-700">{error}</p>}
        {note && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 size={13} /> {note}
          </p>
        )}
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        Toplam boyut, kayıtlar indirildikçe hesaplanır. iOS Safari depolama sınırı nedeniyle tüm paket sığmayabilir; kalan kayıtları
        tek tek indirebilirsiniz.
      </p>
    </Card>
  )
}

/** Kaydi cihaza indirir; boylece kayit cevrimdisi calar. */
function OfflineAudioCard({ src }: { src: string }) {
  const [supported] = useState(audioDownloadSupported)
  const [cached, setCached] = useState(false)
  const [checking, setChecking] = useState(true)
  const [busy, setBusy] = useState(false)
  const [bytes, setBytes] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setChecking(true)
    setError(null)
    setBytes(0)
    void isAudioCached(src).then((value) => {
      if (!active) return
      setCached(value)
      setChecking(false)
    })
    return () => {
      active = false
    }
  }, [src])

  if (!supported) {
    return (
      <Card>
        <h3 className="text-sm font-bold text-finland-950">Çevrimdışı dinleme</h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Bu tarayıcı kayıtları cihaza indirmeyi desteklemiyor. Kaydı çevrimiçi dinleyebilirsiniz.
        </p>
      </Card>
    )
  }

  const download = async () => {
    setBusy(true)
    setError(null)
    const result = await downloadAudio(src)
    if (result.ok) {
      setCached(true)
      setBytes(result.bytes)
    } else {
      setError(result.error ?? 'Ses dosyası indirilemedi.')
    }
    setBusy(false)
  }

  const remove = async () => {
    setBusy(true)
    setError(null)
    const ok = await removeCachedAudio(src)
    if (ok) {
      setCached(false)
      setBytes(0)
    } else {
      setError('İndirilen kayıt silinemedi. Tarayıcıyı yenileyip yeniden deneyin.')
    }
    setBusy(false)
  }

  return (
    <Card>
      <h3 className="text-sm font-bold text-finland-950">Çevrimdışı dinleme</h3>
      {checking ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          <Loader2 size={13} className="animate-spin" /> Kontrol ediliyor…
        </p>
      ) : cached ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 size={14} /> Çevrimdışı kullanılabilir{bytes > 0 ? ` (${formatBytes(bytes)})` : ''}
        </p>
      ) : (
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Kaydı cihaza indirin. İndirdikten sonra internet olmadan da dinleyebilirsiniz.
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        {!cached && (
          <button type="button" className="btn-primary text-xs" onClick={() => void download()} disabled={busy || checking}>
            {busy ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
            {busy ? 'İndiriliyor…' : 'Bu kaydı çevrimdışı için indir'}
          </button>
        )}
        {cached && (
          <button type="button" className="btn-secondary text-xs" onClick={() => void remove()} disabled={busy || checking}>
            {busy ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
            {busy ? 'Siliniyor…' : 'Cihazdan sil'}
          </button>
        )}
      </div>
      <div aria-live="polite">
        {error && <p className="mt-2 text-[11px] font-medium text-rose-700">{error}</p>}
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
        İndirilen kayıt tarayıcı önbelleğinde kalır. Tarayıcı verilerini temizlerseniz silinir.
      </p>
    </Card>
  )
}

export default function Listening() {
  const { data, completeContent, recordMistake, recordMistakeItem } = useAcademy()
  const [level, setLevel] = useState<CEFR | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showTranscript, setShowTranscript] = useState(true)

  const filtered = useMemo(
    () => listeningTracks.filter((t) => level === 'all' || t.level === level),
    [level],
  )
  const audioSrcs = useMemo(() => listeningTracks.map((t) => assetUrl(t.audio.src)), [])
  const track = listeningTracks.find((t) => t.id === selectedId)

  if (track) {
    const result = data.completedListening[track.id]

    // Kâğıt: başlık, transkript, kelimeler ve sorular ayrı parçalardır.
    const printBlocks: PrintBlock[] = [
      {
        key: 'head',
        node: (
          <div className="print-head">
            <p className="print-brand">Finnish Academy</p>
            <h1>{track.title}</h1>
            <p className="print-meta">
              {track.level} · {track.style === 'puhekieli' ? 'Puhekieli' : 'Yleiskieli'} ·{' '}
              {new Date().toLocaleDateString('tr-TR')} ·{' '}
              {track.audio.durationSec < 60 ? `${track.audio.durationSec} sn` : `~${Math.round(track.audio.durationSec / 60)} dk`} ses
            </p>
            <p className="print-meta">Kaynak: Finnish Academy — Dinleme Akademisi</p>
            <p className="print-note">
              Bu kâğıt transkript ve sorulardan oluşur. Ses kaydı uygulamadadır; cevap anahtarı ayrı verilir.
            </p>
          </div>
        ),
      },
      {
        key: 'context',
        tag: 'Kayıt hakkında',
        node: (
          <>
            <h2>Kayıt hakkında</h2>
            <p>{track.context}</p>
            {track.transcriptNote && <p className="print-meta">{track.transcriptNote}</p>}
          </>
        ),
      },
      {
        key: 'transcript',
        tag: 'Transkript',
        node: (
          <>
            <h2>Transkript</h2>
            {track.transcript.map((line, i) => (
              <p key={i}>
                {line.speaker ? `${line.speaker}: ` : ''}
                {line.fi}
              </p>
            ))}
          </>
        ),
      },
      {
        key: 'translation',
        tag: 'Türkçe çeviri',
        node: (
          <>
            <h2>Türkçe çeviri</h2>
            {track.transcript.map((line, i) => (
              <p key={i} className="print-meta">
                {line.tr}
              </p>
            ))}
          </>
        ),
      },
      {
        key: 'vocabulary',
        tag: 'Anahtar kelimeler',
        node: (
          <>
            <h2>Anahtar kelimeler</h2>
            <ul>
              {track.vocabulary.map((v) => (
                <li key={v.fi}>
                  <strong>{v.fi}</strong> — {v.tr}
                </li>
              ))}
            </ul>
          </>
        ),
      },
      ...track.questions.map((question, index) => ({
        key: `q-${question.id}`,
        tag: 'Sorular',
        node: (
          <PrintQuestionBlock
            question={question}
            number={index + 1}
            heading={index === 0 ? <h2>Sorular ({track.questions.length})</h2> : undefined}
          />
        ),
      })),
    ]

    return (
      <>
        <PrintPages title={track.title} blocks={printBlocks} />
        <div className="animate-soft-in no-print">
        <PageHeader
          backTo="/dinleme"
          kicker={`${track.level} · ${track.style === 'puhekieli' ? 'Puhekieli (konuşma dili)' : 'Yleiskieli (standart Fince)'}`}
          title={track.title}
          subtitle={track.context}
          action={
            <div className="flex items-center gap-2">
              <LevelBadge level={track.level} size="lg" />
              <button
                type="button"
                className="btn-secondary text-xs"
                onClick={() => window.print()}
                aria-label={`${track.title} kaydını yazdır`}
              >
                <Printer size={14} /> Yazdır
              </button>
            </div>
          }
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <ListeningPlayer
              track={track}
              showTurkish={showTranscript}
              onToggleTurkish={() => setShowTranscript((value) => !value)}
            />

            <ShadowingMode key={track.id} track={track} />

            <Dictation key={track.id} track={track} />

            <div>
              <h2 className="mb-2 text-sm font-bold text-finland-950">Dinleme soruları</h2>
              <Quiz
                exercises={track.questions}
                title="Dinleme alıştırması"
                finishLabel="Sonucu kaydet"
                onMistake={(tag) => recordMistake(`Dinleme (${tag})`)}
                onWrong={(exercise) => recordMistakeItem(`Dinleme · ${track.title}`, '/dinleme', exercise)}
                onComplete={(score, total) => completeContent('listening', track.id, score, total)}
              />
              {result && (
                <p className="mt-3 text-xs text-slate-500">
                  En iyi sonuç: {result.score}/{result.total} · {new Date(result.date).toLocaleDateString('tr-TR')}
                </p>
              )}
            </div>
          </div>

          <aside className="space-y-4">
            <OfflineAudioCard key={track.id} src={assetUrl(track.audio.src)} />
            <Card>
              <p className="section-title">Anahtar kelimeler</p>
              <ul className="mt-2 divide-y divide-frost">
                {track.vocabulary.map((v) => (
                  <li key={v.fi} className="flex items-center justify-between gap-2 py-2">
                    <div>
                      <p className="text-sm font-semibold text-finland-900">{v.fi}</p>
                      <p className="text-xs text-slate-500">{v.tr}</p>
                    </div>
                    <SpeakButton text={v.fi} label="" />
                  </li>
                ))}
              </ul>
            </Card>
            {track.style === 'puhekieli' ? (
              <Card>
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
                  <Info size={14} /> Konuşma dili notu
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Bu kayıt puhekieli (konuşma dili) kullanır. Yazılı Fince ile farkı: “minä olen” → “mä oon”, “sinä olet” → “sä oot”,
                  “me menemme” → “me mennään”. Resmî metinlerde yleiskieli biçimini kullanın.
                </p>
              </Card>
            ) : (
              <Card>
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-finland-950">
                  <Info size={14} /> Standart Fince
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Bu kayıt yleiskieli (yazılı/standart Fince) kullanır. Günlük konuşmada kısaltmalar duyabilirsiniz: “minä olen” → “mä oon”.
                </p>
              </Card>
            )}
          </aside>
        </div>
        </div>
      </>
    )
  }

  return (
    <div className="animate-soft-in">
      <PageHeader
        kicker="Modül D"
        title="Dinleme Akademisi"
        subtitle="Ana dili Fince konuşmacıların gerçek kayıtları: sayılar, kısa diyaloglar ve masallar. Her kayıtta transkript, Türkçe çeviri, cümle cümle tekrar, dikte ve anlama soruları var."
        action={<span className="chip"><Headphones size={13} /> {listeningTracks.length} kayıt</span>}
      />

      <div className="mb-4">
        <OfflinePackCard srcs={audioSrcs} />
      </div>

      <Tabs tabs={levels.map((l) => ({ id: l, label: l === 'all' ? 'Tümü' : l }))} active={level} onChange={setLevel} />

      {filtered.length === 0 ? (
        <EmptyState title="Kayıt yok" text="Bu seviyede henüz dinleme kaydı yok." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((t) => {
            const result = data.completedListening[t.id]
            return (
              <button
                key={t.id}
                onClick={() => {
                  setSelectedId(t.id)
                  setShowTranscript(true)
                }}
                className="card p-5 text-left transition-shadow hover:shadow-lift"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LevelBadge level={t.level} />
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      {t.style === 'puhekieli' ? 'Puhekieli' : 'Yleiskieli'}
                    </span>
                  </div>
                  {result ? <ScoreBadge score={result.score} total={result.total} /> : <span className="text-[11px] text-slate-400">Yeni</span>}
                </div>
                <h3 className="mt-2 text-base font-bold text-finland-950">{t.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{t.context}</p>
                <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-finland-700">
                  <Play size={12} /> Dinle ve çöz · {t.questions.length} soru
                  <span className="ml-auto font-normal text-slate-400">
                    {Math.floor(t.audio.durationSec / 60)}:{String(t.audio.durationSec % 60).padStart(2, '0')}
                  </span>
                </p>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
