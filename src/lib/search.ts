import { publishedLessons } from './content'
import { vocabTopics, vocabWords } from '../data/vocabulary'
import { listeningTracks } from '../data/listening'
import { readingTexts } from '../data/reading'
import { speakingScenarios } from '../data/speaking'
import { writingTasks } from '../data/writing'
import { citizenTopics } from '../data/citizenship-topics'
import { ykiExams } from '../data/yki'
import { puhekieliEntries } from '../data/puhekieli'
import { caseGovernments, nounCases } from '../data/cases'

// Uygulama ici arama: icerik modullerinden statik dizin kurar.
// Turkce ve Fince harfler katlanir; "ogretmen" yazinca "Öğretmen" de bulunur.

export interface SearchHit {
  id: string
  title: string
  subtitle: string
  path: string
  kind: string
}

interface Entry extends SearchHit {
  titleKey: string
  bodyKey: string
}

const foldMap: Record<string, string> = {
  ı: 'i',
  ş: 's',
  ğ: 'g',
  ü: 'u',
  ö: 'o',
  ç: 'c',
  ä: 'a',
  å: 'a',
  â: 'a',
  î: 'i',
  û: 'u',
}

function fold(value: string): string {
  return value
    .toLocaleLowerCase('tr')
    .replace(/[ışğüöçäåâîû]/g, (ch) => foldMap[ch] ?? ch)
    .replace(/[^\p{L}\p{N} ]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function entry(hit: SearchHit, extra = ''): Entry {
  return {
    ...hit,
    titleKey: fold(hit.title),
    bodyKey: fold(`${hit.title} ${hit.subtitle} ${hit.kind} ${extra}`),
  }
}

function buildIndex(): Entry[] {
  const rows: Entry[] = []

  for (const lesson of publishedLessons()) {
    rows.push(
      entry(
        {
          id: `grammar-${lesson.id}`,
          title: `${lesson.level} · ${lesson.title}`,
          subtitle: `${lesson.finnishTerm} — ${lesson.summary}`,
          path: `/dilbilgisi/${lesson.id}`,
          kind: 'Dilbilgisi',
        },
        `${lesson.finnishTerm} ${lesson.sections.map((s) => `${s.heading} ${s.body}`).join(' ')} ${lesson.examples
          .map((ex) => `${ex.fi} ${ex.tr}`)
          .join(' ')}`,
      ),
    )
  }

  const topicTitles = new Map(vocabTopics.map((t) => [t.id, t.title]))
  for (const word of vocabWords) {
    rows.push(
      entry(
        {
          id: `vocab-${word.id}`,
          title: `${word.fi} — ${word.tr}`,
          subtitle: `${word.pronunciation} · ${topicTitles.get(word.topic) ?? word.topic}`,
          path: '/kelime',
          kind: 'Kelime',
        },
        `${word.fi} ${word.tr} ${word.exampleFi} ${word.exampleTr}`,
      ),
    )
  }

  for (const track of listeningTracks) {
    rows.push(
      entry(
        {
          id: `listening-${track.id}`,
          title: `${track.level} · ${track.title}`,
          subtitle: track.context,
          path: '/dinleme',
          kind: 'Dinleme',
        },
        track.transcript.map((line) => `${line.fi} ${line.tr}`).join(' '),
      ),
    )
  }

  for (const text of readingTexts) {
    rows.push(
      entry(
        {
          id: `reading-${text.id}`,
          title: `${text.level} · ${text.title}`,
          subtitle: text.kind,
          path: '/okuma',
          kind: 'Okuma',
        },
        text.paragraphs.map((p) => `${p.fi} ${p.tr}`).join(' '),
      ),
    )
  }

  for (const scenario of speakingScenarios) {
    rows.push(
      entry(
        {
          id: `speaking-${scenario.id}`,
          title: `${scenario.level} · ${scenario.title}`,
          subtitle: scenario.setting,
          path: '/konusma',
          kind: 'Konuşma',
        },
        `${scenario.goal} ${scenario.keyPhrases.map((p) => `${p.fi} ${p.tr}`).join(' ')}`,
      ),
    )
  }

  for (const task of writingTasks) {
    rows.push(
      entry(
        {
          id: `writing-${task.id}`,
          title: `${task.level} · ${task.title}`,
          subtitle: `${task.kind} — ${task.minWords}-${task.maxWords} kelime`,
          path: '/yazma',
          kind: 'Yazma',
        },
        task.brief,
      ),
    )
  }

  for (const topic of citizenTopics) {
    rows.push(
      entry(
        {
          id: `citizen-${topic.id}`,
          title: topic.title,
          subtitle: topic.content[0]?.heading ?? 'Vatandaşlık bilgisi',
          path: '/vatandaslik',
          kind: 'Vatandaşlık',
        },
        `${topic.content.map((c) => `${c.heading} ${c.body}`).join(' ')} ${topic.keyFacts.join(' ')}`,
      ),
    )
  }

  rows.push(
    entry(
      {
        id: 'page-daily',
        title: 'Günlük oturum',
        subtitle: 'Kelime, dilbilgisi, dinleme, hata tekrarı ve dikte: tek akış.',
        path: '/gunluk',
        kind: 'Çalışma',
      },
      'günlük oturum günlük çalışma rutin plan',
    ),
  )

  for (const item of puhekieliEntries) {
    rows.push(
      entry(
        {
          id: `puhekieli-${item.id}`,
          title: `${item.formal} → ${item.spoken}`,
          subtitle: `${item.tr} · ${item.category}`,
          path: '/puhekieli',
          kind: 'Konuşma dili',
        },
        `${item.note} ${item.example.formal} ${item.example.spoken} ${item.example.tr} puhekieli arkikieli`,
      ),
    )
  }

  for (const nounCase of nounCases) {
    rows.push(
      entry(
        {
          id: `case-${nounCase.id}`,
          title: `${nounCase.name} — ${nounCase.trName}`,
          subtitle: `${nounCase.question} · ${nounCase.suffix}`,
          path: '/hal-ekleri',
          kind: 'Hâl ekleri',
        },
        `${nounCase.usage.join(' ')} ${nounCase.forms.map((f) => `${f.word} ${f.form}`).join(' ')}`,
      ),
    )
  }

  for (const gov of caseGovernments) {
    rows.push(
      entry(
        {
          id: `rektio-${gov.id}`,
          title: `${gov.verb} — ${gov.tr}`,
          subtitle: caseById(gov.caseId),
          path: '/hal-ekleri',
          kind: 'Rektio',
        },
        `${gov.examples.map((ex) => `${ex.fi} ${ex.tr}`).join(' ')} ${gov.pitfall ?? ''}`,
      ),
    )
  }

  for (const exam of ykiExams) {
    rows.push(
      entry(
        {
          id: `yki-${exam.id}`,
          title: exam.name,
          subtitle: `${exam.level} — ${exam.description}`,
          path: '/yki',
          kind: 'Sınav',
        },
        exam.sections.map((s) => s.title).join(' '),
      ),
    )
  }

  return rows
}

function caseById(id: string): string {
  return nounCases.find((c) => c.id === id)?.name ?? id
}

function score(entry: Entry, tokens: string[]): number {
  if (!tokens.every((token) => entry.bodyKey.includes(token))) return 0
  let total = 0
  for (const token of tokens) {
    if (entry.titleKey === token) total += 6
    else if (entry.titleKey.startsWith(token)) total += 5
    else if (entry.titleKey.includes(token)) total += 4
    else total += 1
    if (entry.kind.toLocaleLowerCase('tr') === token) total += 1
  }
  return total
}

/**
 * Tum icerikte arama yapar. Buyuk-kucuk harf ve Turkce aksan farki gozetilmez.
 * Sonuclar baslik eslesmesine gore siralanir.
 */
export function searchAll(query: string, limit = 20): SearchHit[] {
  const tokens = fold(query).split(' ').filter(Boolean)
  if (!tokens.length) return []

  const hits = buildIndex()
    .map((row, order) => ({ row, order, value: score(row, tokens) }))
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value || a.row.title.length - b.row.title.length || a.order - b.order)
    .slice(0, Math.max(1, limit))

  return hits.map(({ row }) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    path: row.path,
    kind: row.kind,
  }))
}
