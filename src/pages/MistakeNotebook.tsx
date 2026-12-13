import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CalendarClock, CheckCircle2, RotateCcw, Trash2 } from 'lucide-react'
import { useAcademy } from '../lib/store'
import { Quiz } from '../components/Quiz'
import { Card, EmptyState, PageHeader, ProgressBar } from '../components/ui'
import { isMistakeDue, mistakeBreakdown } from '../lib/mistakes'
import { buildReviewQueue, reviewStateLabel, reviewStateOf } from '../lib/review'
import type { ExerciseType, MistakeItem } from '../types'

const SESSION_SIZE = 10

const typeLabels: Record<ExerciseType, string> = {
  'multiple-choice': 'Çoktan seçmeli',
  'true-false': 'Doğru / yanlış',
  'fill-blank': 'Boşluk doldurma',
  translate: 'Çeviri',
  order: 'Sıralama',
  match: 'Eşleştirme',
}

export default function MistakeNotebook() {
  const { data, reviewMistakes, removeMistake, clearMistakes } = useAcademy()
  const [session, setSession] = useState<MistakeItem[] | null>(null)
  const [summary, setSummary] = useState<{ score: number; total: number } | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  // Oturumda yanlis cozulen sorular; her kayit kendi sonucuna gore zamanlanir.
  const wrongIds = useRef(new Set<string>())

  const breakdown = useMemo(() => mistakeBreakdown(data.mistakeLog), [data.mistakeLog])

  const groups = useMemo(() => {
    const map = new Map<string, MistakeItem[]>()
    for (const item of data.mistakeLog) {
      const list = map.get(item.source) ?? []
      list.push(item)
      map.set(item.source, list)
    }
    return [...map.entries()]
      .map(([source, items]) => ({
        source,
        items: items.sort((a, b) => (a.due ?? '').localeCompare(b.due ?? '')),
        due: items.filter((item) => isMistakeDue(item)).length,
      }))
      .sort((a, b) => b.due - a.due || b.items.length - a.items.length)
  }, [data.mistakeLog])

  /** Tek konudan hedefli tekrar: en eski ve en az tekrar edilmis sorular once. */
  const startTopicSession = (source: string) => {
    const items = data.mistakeLog
      .filter((item) => item.source === source)
      .sort((a, b) => (a.due ?? '').localeCompare(b.due ?? '') || a.reviewedCount - b.reviewedCount)
      .slice(0, SESSION_SIZE)
    if (!items.length) return
    wrongIds.current = new Set()
    setSummary(null)
    setSession(items)
  }

  const startSession = (onlyDue = true) => {
    const queue = onlyDue
      ? buildReviewQueue(data.mistakeLog, undefined, SESSION_SIZE)
      : [...data.mistakeLog]
          .sort((a, b) => (a.due ?? '').localeCompare(b.due ?? '') || a.reviewedCount - b.reviewedCount)
          .slice(0, SESSION_SIZE)
    wrongIds.current = new Set()
    setSummary(null)
    setSession(queue)
  }

  if (session) {
    return (
      <div className="animate-soft-in">
        <PageHeader
          kicker="Hata tekrarı"
          title="Yanlışlarınızı yeniden çözün"
          subtitle="Aynı soruları tekrar görüyorsunuz. Açıklamayı okuyun; doğru cevabın neden doğru olduğunu kendinize anlatın."
          action={<span className="chip"><AlertCircle size={13} /> {session.length} soru</span>}
        />
        <Quiz
          exercises={session.map((item) => item.exercise)}
          title="Hata defteri"
          finishLabel="Tekrarı bitir"
          onWrong={(exercise) => wrongIds.current.add(exercise.id)}
          onComplete={(score, total) => {
            reviewMistakes(
              session.map((item) => ({ id: item.id, correct: !wrongIds.current.has(item.exercise.id) })),
            )
            setSummary({ score, total })
            setSession(null)
          }}
        />
        <button className="btn-ghost mt-3 text-xs" onClick={() => setSession(null)}>
          Oturumdan çık
        </button>
      </div>
    )
  }

  return (
    <div className="animate-soft-in space-y-5">
      <PageHeader
        kicker="Kişisel tekrar"
        title="Hata Defteri"
        subtitle="Yanlış cevapladığınız sorular burada toplanır. Doğru çözdükçe daha seyrek, yanlış çözdükçe daha sık sorulur."
        action={
          breakdown.due > 0 ? (
            <button className="btn-primary text-xs" onClick={() => startSession(true)}>
              <RotateCcw size={14} /> Bugünün tekrarı ({Math.min(SESSION_SIZE, breakdown.due)} soru)
            </button>
          ) : data.mistakeLog.length > 0 ? (
            <button className="btn-secondary text-xs" onClick={() => startSession(false)}>
              <RotateCcw size={14} /> Tüm defterle çalış
            </button>
          ) : undefined
        }
      />

      {summary && (
        <Card>
          <p className="flex items-center gap-2 text-sm font-bold text-finland-950">
            <CheckCircle2 size={16} className="text-emerald-500" />
            Tekrar oturumu bitti: {summary.score}/{summary.total} doğru
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {summary.score === summary.total
              ? 'Soruların hepsi doğru. Bu kayıtlar daha uzun aralıkla yeniden sorulacak.'
              : 'Doğru cevaplar daha geç, yanlışlar yarın yeniden sorulur. Açıklamaları tekrar okuyun.'}
          </p>
        </Card>
      )}

      {data.mistakeLog.length === 0 ? (
        <EmptyState
          title="Hata defteriniz boş"
          text="Dilbilgisi, okuma, dinleme veya YKI alıştırmalarında yanlış cevapladığınız sorular otomatik olarak buraya eklenir."
          action={
            <Link to="/dilbilgisi" className="btn-primary text-xs">
              Dilbilgisi alıştırmalarına git
            </Link>
          }
        />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-4">
            <Card className="!p-4">
              <p className="section-title">Toplam kayıt</p>
              <p className="mt-1 text-2xl font-extrabold">{breakdown.total}</p>
            </Card>
            <Card className="!p-4">
              <p className="section-title">Bugün tekrar</p>
              <p className="mt-1 text-2xl font-extrabold text-finland-700">{breakdown.due}</p>
            </Card>
            <Card className="!p-4">
              <p className="section-title">Hiç tekrar edilmedi</p>
              <p className="mt-1 text-2xl font-extrabold">{breakdown.neverReviewed}</p>
            </Card>
            <Card className="!p-4">
              <p className="section-title">Konu sayısı</p>
              <p className="mt-1 text-2xl font-extrabold">{groups.length}</p>
            </Card>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <h2 className="text-sm font-bold text-finland-950">Hata türleri</h2>
              <p className="mt-1 text-xs text-slate-500">Hangi alıştırma türünde daha çok hata yaptığınızı gösterir.</p>
              <ul className="mt-3 space-y-2">
                {breakdown.byType.map((row) => (
                  <li key={row.type}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-700">{typeLabels[row.type] ?? row.type}</span>
                      <span className="font-bold text-finland-800">{row.total}</span>
                    </div>
                    <ProgressBar value={row.total} max={breakdown.total} />
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="text-sm font-bold text-finland-950">Konuya göre</h2>
              <p className="mt-1 text-xs text-slate-500">Bugün tekrar edilecek soru sayısı konu başında görünür.</p>
              <ul className="mt-3 space-y-1.5">
                {breakdown.bySource.slice(0, 6).map((row) => (
                  <li key={row.source} className="flex items-center justify-between gap-2 text-xs">
                    <span className="min-w-0 truncate font-medium text-slate-700">{row.source}</span>
                    <span className="shrink-0 font-semibold text-slate-500">
                      {row.due > 0 ? `${row.due} / ${row.total} tekrar` : `${row.total} kayıt`}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="space-y-4">
            {groups.map((group) => (
              <Card key={group.source}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-finland-950">{group.source}</h2>
                  <div className="flex items-center gap-2">
                    {group.due > 0 && (
                      <span className="chip border-amber-200 bg-amber-50 text-amber-800">{group.due} bugün</span>
                    )}
                    <span className="chip border border-frost bg-slate-50 text-slate-600">{group.items.length} soru</span>
                    <button
                      className="text-[11px] font-semibold text-finland-700 hover:underline"
                      onClick={() => startTopicSession(group.source)}
                    >
                      Bu konudan çöz
                    </button>
                  </div>
                </div>
                <ul className="mt-3 divide-y divide-frost">
                  {group.items.map((item) => (
                    <li key={item.id} className="flex items-start gap-3 py-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-xs font-semibold text-finland-950">{item.exercise.prompt}</p>
                          <span className="chip border border-frost bg-slate-50 !px-1.5 !py-0 text-[10px] text-slate-600">
                            {reviewStateLabel[reviewStateOf(item)]}
                          </span>
                        </div>
                        {item.exercise.finnish && (
                          <p className="fi-text mt-0.5 text-xs text-slate-500">{item.exercise.finnish}</p>
                        )}
                        <p className="mt-1 text-[11px] text-slate-400">
                          {new Date(item.date).toLocaleDateString('tr-TR')} · yanlış {item.wrongCount} · tekrar{' '}
                          {item.reviewedCount} · aralık {item.intervalDays ?? 0} gün
                          {' · '}
                          {isMistakeDue(item) ? (
                            <span className="font-semibold text-amber-700">bugün tekrar</span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <CalendarClock size={11} />
                              {item.due ? new Date(item.due).toLocaleDateString('tr-TR') : '—'}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <Link to={item.path} className="text-[11px] font-semibold text-finland-700 hover:underline">
                          Konuya git
                        </Link>
                        <button
                          className="text-[11px] font-semibold text-slate-400 hover:text-rose-600"
                          onClick={() => removeMistake(item.id)}
                        >
                          Kaydı sil
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-finland-950">Defteri temizle</h2>
                <p className="mt-1 text-xs text-slate-500">Tüm hata kayıtları silinir. Ders ve kelime ilerlemeniz korunur.</p>
              </div>
              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <button
                    className="btn-danger text-xs"
                    onClick={() => {
                      clearMistakes()
                      setConfirmClear(false)
                    }}
                  >
                    <Trash2 size={13} /> Evet, sil
                  </button>
                  <button className="btn-secondary text-xs" onClick={() => setConfirmClear(false)}>
                    Vazgeç
                  </button>
                </div>
              ) : (
                <button className="btn-secondary text-xs" onClick={() => setConfirmClear(true)}>
                  <Trash2 size={13} /> Defteri temizle
                </button>
              )}
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Doğru cevap aralığı büyütür: 1 gün, 3 gün, sonra zorluk çarpanıyla çarpılır (en fazla 120 gün). Yanlış cevap
              aralığı 1 güne düşürür ve çarpanı 1.3'e kadar indirir. Her oturumda önce gecikmiş kayıtlar, sonra hiç tekrar
              edilmemişler sorulur.
            </p>
          </Card>
        </>
      )}
    </div>
  )
}
