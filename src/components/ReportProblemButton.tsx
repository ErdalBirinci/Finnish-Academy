import { useState } from 'react'
import { Bug, CheckCircle2, ExternalLink } from 'lucide-react'
import type { Exercise } from '../types'
import { addReport, githubIssueUrl } from '../lib/content-reports'

interface Props {
  exercise: Exercise
  source: string
}

/** Her alistirmanin altinda kucuk bir icerik bildirim araci. */
export function ReportProblemButton({ exercise, source }: Props) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)

  const payload = {
    exerciseId: exercise.id,
    prompt: exercise.prompt,
    finnish: exercise.finnish,
    source,
    path: typeof window === 'undefined' ? '' : window.location.pathname,
    note: note.trim(),
  }

  const save = () => {
    addReport(payload)
    setSaved(true)
  }

  return (
    <div className="mt-3 border-t border-frost pt-2">
      {!open ? (
        <button
          type="button"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-finland-700"
          onClick={() => {
            setOpen(true)
            setSaved(false)
          }}
        >
          <Bug size={12} /> Bu soruda sorun mu var?
        </button>
      ) : (
        <div className="space-y-2">
          <label className="label" htmlFor={`report-${exercise.id}`}>
            Kısa not (isteğe bağlı)
          </label>
          <textarea
            id={`report-${exercise.id}`}
            className="input min-h-[64px] w-full text-xs"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Örn. doğru cevap yanlış görünüyor, yazım hatası var…"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn-primary text-xs" onClick={save}>
              <CheckCircle2 size={13} /> Bu cihaza kaydet
            </button>
            <a
              className="btn-secondary text-xs"
              href={githubIssueUrl(payload)}
              target="_blank"
              rel="noreferrer"
              onClick={save}
            >
              <ExternalLink size={13} /> GitHub'da bildir
            </a>
            <button
              type="button"
              className="btn-ghost text-[11px]"
              onClick={() => {
                setOpen(false)
                setNote('')
              }}
            >
              Kapat
            </button>
          </div>
          {saved && (
            <p role="status" className="text-[11px] font-semibold text-emerald-700">
              Bildirim bu cihazda saklandı. GitHub bağlantısı yeni sekmede bir konu taslağı açar; göndermek için orada onaylayın.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
