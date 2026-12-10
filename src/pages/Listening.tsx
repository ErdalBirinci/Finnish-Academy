import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Download, Headphones, Info, Loader2, Play, Trash2 } from 'lucide-react'
import { listeningTracks } from '../data/listening'
import { useAcademy } from '../lib/store'
import type { CEFR } from '../types'
import { SpeakButton } from '../components/AudioPlayer'
import { Quiz } from '../components/Quiz'
import { ListeningPlayer } from '../components/ListeningPlayer'
import { Dictation } from '../components/Dictation'
import { ShadowingMode } from '../components/ShadowingMode'
import { audioDownloadSupported, downloadAudio, formatBytes, isAudioCached, removeCachedAudio } from '../lib/offline-audio'
import { assetUrl } from '../lib/paths'
import { Card, EmptyState, LevelBadge, PageHeader, ScoreBadge, Tabs } from '../components/ui'

const levels: (CEFR | 'all')[] = ['all', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']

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
  const track = listeningTracks.find((t) => t.id === selectedId)

  if (track) {
    const result = data.completedListening[track.id]
    return (
      <div className="animate-soft-in">
        <PageHeader
          backTo="/dinleme"
          kicker={`${track.level} · ${track.style === 'puhekieli' ? 'Puhekieli (konuşma dili)' : 'Yleiskieli (standart Fince)'}`}
          title={track.title}
          subtitle={track.context}
          action={<LevelBadge level={track.level} size="lg" />}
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
