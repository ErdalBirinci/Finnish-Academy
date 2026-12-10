import type { CitizenQuestion, CitizenTopic } from '../types'
import { citizenTopics } from './citizenship-topics'
import { citizenQuestionsA } from './citizenship-questions-a'
import { citizenQuestionsB } from './citizenship-questions-b'
import { citizenQuestionsC } from './citizenship-questions-c'

// Bilgi bankasi, dogrulanmis konu iceriginden uretilir:
// - her terim icin FI→TR ve TR→FI (3 secenekli)
// - her ana bilgi icin "hangisi dogru?" (3 secenekli, diger konulardan carpik secenekler)
// - her konu icin "bu hangi konuya aittir?" eslestirme sorusu
// Sorular resmi sinav sorusu degildir.

function rotate<T>(arr: T[], offset: number): T[] {
  if (arr.length === 0) return arr
  const n = offset % arr.length
  return [...arr.slice(n), ...arr.slice(0, n)]
}

export function buildCitizenQuestions(topics: CitizenTopic[]): CitizenQuestion[] {
  const questions: CitizenQuestion[] = []
  const allTerms = topics.flatMap((t) => t.terms.map((term) => ({ ...term, topicId: t.id, category: t.category })))

  topics.forEach((topic, tIdx) => {
    // 1) Terim -> Turkce anlam
    topic.terms.forEach((term, i) => {
      if (term.tr.length > 70) return
      const distractors = rotate(
        allTerms.filter((x) => x.tr !== term.tr && x.fi !== term.fi),
        i + tIdx,
      )
        .filter((x) => x.tr.length <= 70)
        .slice(0, 2)
        .map((x) => x.tr)
      const options = rotate([term.tr, ...distractors], i)
      questions.push({
        id: `cq-${topic.id}-t1-${i}`,
        category: topic.category,
        topicId: topic.id,
        type: 'multiple-choice',
        question: `"${term.fi}" teriminin Türkçe karşılığı hangisidir?`,
        options,
        answer: term.tr,
        explanation: `${term.fi} = ${term.tr}. Bu terim "${topic.title}" konusunda geçer.`,
      })
    })

    // 2) Turkce anlam -> Fince terim
    topic.terms.forEach((term, i) => {
      if (term.fi.length > 40) return
      const distractors = rotate(
        allTerms.filter((x) => x.fi !== term.fi && x.tr !== term.tr),
        i + tIdx + 1,
      )
        .slice(0, 2)
        .map((x) => x.fi)
      const options = rotate([term.fi, ...distractors], i + 1)
      questions.push({
        id: `cq-${topic.id}-t2-${i}`,
        category: topic.category,
        topicId: topic.id,
        type: 'multiple-choice',
        question: `"${term.tr}" anlamına gelen Fince terim hangisidir?`,
        options,
        answer: term.fi,
        explanation: `Doğru terim ${term.fi}. Türkçesi: ${term.tr}.`,
      })
    })

    // 3) Ana bilgi -> dogru ifade
    topic.keyFacts.forEach((fact, i) => {
      const others = rotate(
        topics.filter((t) => t.id !== topic.id),
        i + tIdx,
      )
        .flatMap((t) => t.keyFacts)
        .filter((f) => f !== fact)
        .slice(0, 2)
      const options = rotate([fact, ...others], i + 2)
      questions.push({
        id: `cq-${topic.id}-k-${i}`,
        category: topic.category,
        topicId: topic.id,
        type: 'multiple-choice',
        question: `"${topic.title}" konusuna göre aşağıdakilerden hangisi doğrudur?`,
        options,
        answer: fact,
        explanation: fact,
      })
    })

    // 4) Konu eslestirme
    const otherTitles = rotate(topics.filter((t) => t.id !== topic.id), tIdx).slice(0, 2).map((t) => t.title)
    questions.push({
      id: `cq-${topic.id}-m`,
      category: topic.category,
      topicId: topic.id,
      type: 'multiple-choice',
      question: `"${topic.terms[0]?.fi ?? topic.title}" terimi en çok hangi konuyla ilgilidir?`,
      options: rotate([topic.title, ...otherTitles], tIdx),
      answer: topic.title,
      explanation: `${topic.terms[0]?.fi ?? topic.title}, "${topic.title}" konusunun temel terimlerinden biridir.`,
    })
  })

  return questions
}

// Bazi banklarda konu kimlikleri farkli yazilmis; kategoriye gore mevcut konuya bagla.
const firstTopicByCategory = new Map<string, string>()
citizenTopics.forEach((t) => {
  if (!firstTopicByCategory.has(t.category)) firstTopicByCategory.set(t.category, t.id)
})
const validTopicIds = new Set(citizenTopics.map((t) => t.id))

const handwritten: CitizenQuestion[] = [...citizenQuestionsA, ...citizenQuestionsB, ...citizenQuestionsC].map((q) =>
  validTopicIds.has(q.topicId)
    ? q
    : { ...q, topicId: firstTopicByCategory.get(q.category) ?? citizenTopics[0].id },
)
const generated = buildCitizenQuestions(citizenTopics)

// Elle yazilmis sorular once gelir; ayni soru metni iki kez gosterilmez.
const seen = new Set<string>()
export const citizenQuestions: CitizenQuestion[] = [...handwritten, ...generated].filter((q) => {
  const key = q.question.trim().toLowerCase()
  if (seen.has(key)) return false
  seen.add(key)
  return true
})

export const citizenCategories = [
  { id: 'history', label: 'Fin Tarihi' },
  { id: 'politics', label: 'Siyaset ve Yönetim' },
  { id: 'society', label: 'Toplum ve Değerler' },
  { id: 'law', label: 'Hukuk ve Sorumluluklar' },
  { id: 'geography', label: 'Coğrafya ve Doğa' },
  { id: 'institutions', label: 'Kamu Kurumları' },
  { id: 'everyday', label: 'Günlük Yaşam' },
]
