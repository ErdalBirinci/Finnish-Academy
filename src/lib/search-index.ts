// Çevrimdışı tam metin arama: ders, transkript, alıştırma, kelime ve
// vatandaşlık sorularından tek dizin kurar. Ağ isteği yoktur.
// Arama Türkçe büyük/küçük harf ve Fince aksan farkını yok sayar.
import { publishedLessons } from './content'
import { vocabTopics, vocabWords } from '../data/vocabulary'
import { listeningTracks } from '../data/listening'
import { readingTexts } from '../data/reading'
import { citizenTopics } from '../data/citizenship-topics'
import { citizenQuestions } from '../data/citizenship-questions'
import { ykiExams } from '../data/yki'

export type SearchKind = 'Dilbilgisi' | 'Kelime' | 'Dinleme' | 'Okuma' | 'Vatandaşlık' | 'YKI'

export interface SearchDoc {
  id: string
  kind: SearchKind
  title: string
  path: string
  /** Başlık dışındaki aranabilir metin */
  text: string
}

export interface SearchRow extends SearchDoc {
  titleKey: string
  bodyKey: string
}

export interface SearchResult extends SearchDoc {
  score: number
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
  ß: 'ss',
}

/** Küçük harfe indirir, aksanları ve noktalama işaretlerini temizler. */
export function fold(value: string): string {
  return value
    .toLocaleLowerCase('tr')
    .replace(/[ışğüöçäåâîûß]/g, (ch) => foldMap[ch] ?? ch)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function row(doc: SearchDoc): SearchRow {
  return {
    ...doc,
    titleKey: fold(doc.title),
    bodyKey: fold(`${doc.title} ${doc.kind} ${doc.text}`),
  }
}

function exerciseText(prompt: string, finnish: string | undefined, options: string[] | undefined, explanation: string): string {
  return [prompt, finnish ?? '', (options ?? []).join(' '), explanation].join(' ')
}

/** Tüm içerikten arama dizinini kurar. Sonuç yeni bir dizi olur. */
export function buildIndex(): SearchRow[] {
  const rows: SearchRow[] = []

  for (const lesson of publishedLessons()) {
    rows.push(
      row({
        id: `grammar-${lesson.id}`,
        kind: 'Dilbilgisi',
        title: `${lesson.level} · ${lesson.title}`,
        path: `/dilbilgisi/${lesson.id}`,
        text: [
          lesson.finnishTerm,
          lesson.summary,
          lesson.sections.map((section) => `${section.heading} ${section.body}`).join(' '),
          lesson.examples.map((example) => `${example.fi} ${example.tr} ${example.note ?? ''}`).join(' '),
          lesson.turkishPitfalls.join(' '),
        ].join(' '),
      }),
    )
    for (const exercise of lesson.exercises) {
      if (exercise.status === 'draft') continue
      rows.push(
        row({
          id: `grammar-ex-${lesson.id}-${exercise.id}`,
          kind: 'Dilbilgisi',
          title: `${lesson.title} · ${exercise.prompt}`,
          path: `/dilbilgisi/${lesson.id}`,
          text: exerciseText(exercise.prompt, exercise.finnish, exercise.options, exercise.explanation),
        }),
      )
    }
  }

  const topicTitles = new Map(vocabTopics.map((topic) => [topic.id, topic.title]))
  for (const word of vocabWords) {
    rows.push(
      row({
        id: `vocab-${word.id}`,
        kind: 'Kelime',
        title: `${word.fi} — ${word.tr}`,
        path: '/kelime',
        text: [
          word.pronunciation,
          topicTitles.get(word.topic) ?? word.topic,
          word.exampleFi,
          word.exampleTr,
          (word.expressions ?? []).join(' '),
        ].join(' '),
      }),
    )
  }

  for (const track of listeningTracks) {
    rows.push(
      row({
        id: `listening-${track.id}`,
        kind: 'Dinleme',
        title: `${track.level} · ${track.title}`,
        path: '/dinleme',
        text: [
          track.context,
          track.transcript.map((line) => `${line.speaker ?? ''} ${line.fi} ${line.tr}`).join(' '),
          track.vocabulary.map((item) => `${item.fi} ${item.tr}`).join(' '),
        ].join(' '),
      }),
    )
    for (const question of track.questions) {
      rows.push(
        row({
          id: `listening-q-${track.id}-${question.id}`,
          kind: 'Dinleme',
          title: `${track.title} · ${question.prompt}`,
          path: '/dinleme',
          text: exerciseText(question.prompt, question.finnish, question.options, question.explanation),
        }),
      )
    }
  }

  for (const text of readingTexts) {
    rows.push(
      row({
        id: `reading-${text.id}`,
        kind: 'Okuma',
        title: `${text.level} · ${text.title}`,
        path: '/okuma',
        text: [
          text.kind,
          text.paragraphs.map((paragraph) => `${paragraph.fi} ${paragraph.tr}`).join(' '),
          text.glossary.map((item) => `${item.fi} ${item.tr}`).join(' '),
        ].join(' '),
      }),
    )
    for (const question of text.questions) {
      rows.push(
        row({
          id: `reading-q-${text.id}-${question.id}`,
          kind: 'Okuma',
          title: `${text.title} · ${question.prompt}`,
          path: '/okuma',
          text: exerciseText(question.prompt, question.finnish, question.options, question.explanation),
        }),
      )
    }
  }

  for (const topic of citizenTopics) {
    rows.push(
      row({
        id: `citizen-${topic.id}`,
        kind: 'Vatandaşlık',
        title: topic.title,
        path: '/vatandaslik',
        text: [
          topic.category,
          topic.content.map((section) => `${section.heading} ${section.body}`).join(' '),
          topic.keyFacts.join(' '),
          topic.terms.map((term) => `${term.fi} ${term.tr}`).join(' '),
        ].join(' '),
      }),
    )
  }

  for (const question of citizenQuestions) {
    rows.push(
      row({
        id: `citizen-q-${question.id}`,
        kind: 'Vatandaşlık',
        title: question.question,
        path: '/vatandaslik',
        text: [question.category, question.options.join(' '), question.explanation].join(' '),
      }),
    )
  }

  for (const exam of ykiExams) {
    rows.push(
      row({
        id: `yki-${exam.id}`,
        kind: 'YKI',
        title: exam.name,
        path: '/yki',
        text: `${exam.level} ${exam.description}`,
      }),
    )
    for (const section of exam.sections) {
      rows.push(
        row({
          id: `yki-${exam.id}-${section.id}`,
          kind: 'YKI',
          title: `${exam.name} · ${section.title}`,
          path: '/yki',
          text: [
            section.instructions,
            section.questions
              .map((question) => exerciseText(question.prompt, question.finnish, question.options, question.explanation))
              .join(' '),
          ].join(' '),
        }),
      )
    }
  }

  return rows
}

let cache: SearchRow[] | null = null

/** Dizini bir kez kurar; arama tuş vuruşlarında yeniden kurmaz. */
export function getSearchIndex(): SearchRow[] {
  if (!cache) cache = buildIndex()
  return cache
}

/** İçerik değiştiğinde (yönetici düzenlemesi) dizini tazeler. */
export function resetSearchIndex(): void {
  cache = null
}

/**
 * Dizin içinde arama yapar. En az 2 karakterlik terimler kullanılır.
 * Tüm terimler belgede geçmeli (AND). Başlık eşleşmesi gövdeden üstündür.
 */
export function search(index: SearchRow[], query: string, limit = 20): SearchResult[] {
  const tokens = fold(query)
    .split(' ')
    .filter((token) => token.length >= 2)
  if (!tokens.length) return []

  const scored: { doc: SearchRow; score: number; order: number }[] = []
  index.forEach((doc, order) => {
    let total = 0
    for (const token of tokens) {
      if (!doc.bodyKey.includes(token)) return
      if (doc.titleKey === token) total += 8
      else if (doc.titleKey.startsWith(token)) total += 6
      else if (doc.titleKey.includes(token)) total += 4
      else total += 1
      if (fold(doc.kind) === token) total += 2
    }
    scored.push({ doc, score: total, order })
  })

  scored.sort((a, b) => b.score - a.score || a.doc.title.length - b.doc.title.length || a.order - b.order)

  return scored.slice(0, Math.max(1, limit)).map(({ doc, score }) => ({
    id: doc.id,
    kind: doc.kind,
    title: doc.title,
    path: doc.path,
    text: doc.text,
    score,
  }))
}
