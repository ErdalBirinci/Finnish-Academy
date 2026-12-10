// Icerik dogrulama: sayilar, benzersiz id'ler, cevap/secenek tutarliligi.
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { grammarLessons } from '../src/data/grammar.ts'
import { vocabTopics, vocabWords } from '../src/data/vocabulary.ts'
import { listeningTracks } from '../src/data/listening.ts'
import { minimalPairs } from '../src/data/minimal-pairs.ts'
import { puhekieliEntries } from '../src/data/puhekieli.ts'
import { caseGovernments, nounCases } from '../src/data/cases.ts'
import { readingTexts } from '../src/data/reading.ts'
import { speakingScenarios } from '../src/data/speaking.ts'
import { writingTasks } from '../src/data/writing.ts'
import { ykiExams } from '../src/data/yki.ts'
import { citizenTopics } from '../src/data/citizenship-topics.ts'
import { buildCitizenQuestions } from '../src/data/citizenship-questions.ts'

const errors = []
const warn = (msg) => errors.push(msg)
// Betik proje kokunden calisir (npm run validate); paketlendigi icin import.meta yolu kullanilamaz.
const publicDir = join(process.cwd(), 'public')

const ids = new Set()
function checkId(id, where) {
  if (!id) warn(`Eksik id: ${where}`)
  if (ids.has(id)) warn(`Tekrarlanan id: ${id}`)
  ids.add(id)
}

function checkExercise(ex, where) {
  checkId(ex.id, where)
  if (!ex.prompt?.trim()) warn(`Bos prompt: ${ex.id}`)
  if (!ex.explanation?.trim()) warn(`Bos aciklama: ${ex.id}`)
  if (['multiple-choice', 'true-false'].includes(ex.type)) {
    if (!Array.isArray(ex.options) || ex.options.length < 2) warn(`Secenek yok: ${ex.id}`)
    if (!ex.options?.includes(ex.answer)) warn(`Cevap seceneklerde yok: ${ex.id} (${ex.answer})`)
  }
  if (ex.type === 'true-false' && !['Doğru', 'Yanlış'].includes(ex.answer)) warn(`TF cevabi gecersiz: ${ex.id}`)
}

// Grammar
let grammarExercises = 0
for (const l of grammarLessons) {
  checkId(l.id, 'grammar')
  if (l.exercises.length !== 6) warn(`Ders ${l.id}: ${l.exercises.length} alistirma (6 bekleniyor)`)
  grammarExercises += l.exercises.length
  if (!l.sections.length) warn(`Bolum yok: ${l.id}`)
  if (!l.examples.length) warn(`Ornek yok: ${l.id}`)
  if (!l.turkishPitfalls.length) warn(`TurK hata notu yok: ${l.id}`)
  l.exercises.forEach((e) => checkExercise(e, l.id))
}

// Vocabulary
const topicIds = new Set(vocabTopics.map((t) => t.id))
const fiTr = new Set()
for (const w of vocabWords) {
  checkId(w.id, 'vocab')
  if (!topicIds.has(w.topic)) warn(`Gecersiz topic: ${w.id} -> ${w.topic}`)
  if (!w.exampleFi || !w.exampleTr) warn(`Ornek eksik: ${w.id}`)
  const key = `${w.fi}|${w.tr}`
  if (fiTr.has(key)) warn(`Tekrar kelime: ${key}`)
  fiTr.add(key)
}

// Listening
for (const t of listeningTracks) {
  checkId(t.id, 'listening')
  if (!t.audio?.src) warn(`Ses yok: ${t.id}`)
  else if (!existsSync(join(publicDir, t.audio.src))) warn(`Ses dosyasi yok: ${t.audio.src}`)
  if (!t.transcript.length) warn(`Transkript yok: ${t.id}`)
  if (!t.questions.length) warn(`Soru yok: ${t.id}`)
  if (t.cues) {
    if (t.cues.length !== t.transcript.length) warn(`Cue sayisi uyusmuyor: ${t.id} (${t.cues.length} / ${t.transcript.length})`)
    let previousEnd = -1
    t.cues.forEach((cue, i) => {
      if (!cue) return
      if (cue.start < 0 || cue.end <= cue.start) warn(`Gecersiz cue: ${t.id} #${i}`)
      if (cue.start < previousEnd - 0.5) warn(`Cue sirasi bozuk: ${t.id} #${i}`)
      if (cue.end > t.audio.durationSec + 1) warn(`Cue kayit disinda: ${t.id} #${i}`)
      previousEnd = Math.max(previousEnd, cue.end)
    })
  }
  t.questions.forEach((q) => checkExercise(q, t.id))
}

// Telaffuz ciftleri
for (const pair of minimalPairs) {
  checkId(pair.id, 'minimal-pair')
  if (!pair.short.fi || !pair.long.fi) warn(`Bos kelime: ${pair.id}`)
  if (pair.short.fi === pair.long.fi) warn(`Ayni kelime: ${pair.id}`)
  if (pair.short.fi.length === pair.long.fi.length) warn(`Uzunluk farki yok: ${pair.id}`)
  if (!pair.hint.trim() || !pair.example.fi) warn(`Aciklama eksik: ${pair.id}`)
}

// Reading
for (const t of readingTexts) {
  checkId(t.id, 'reading')
  if (t.paragraphs.length < 2) warn(`Paragraf az: ${t.id}`)
  if (!t.questions.length) warn(`Soru yok: ${t.id}`)
  t.questions.forEach((q) => checkExercise(q, t.id))
}

// Speaking / Writing
for (const s of speakingScenarios) {
  checkId(s.id, 'speaking')
  if (!s.steps.length) warn(`Tur yok: ${s.id}`)
  s.steps.forEach((st) => {
    if (!st.ai || !st.sampleAnswerFi) warn(`Eksik tur: ${s.id}`)
  })
  if (!s.keyPhrases.length) warn(`Kalip yok: ${s.id}`)
}
for (const w of writingTasks) {
  checkId(w.id, 'writing')
  const words = w.modelAnswerFi.trim().split(/\s+/).length
  if (words < w.minWords) warn(`Model cevap kisa: ${w.id} (${words} < ${w.minWords})`)
  if (!w.checklist.length) warn(`Kontrol listesi yok: ${w.id}`)
}

// Puhekieli (konusma dili)
for (const p of puhekieliEntries) {
  checkId(p.id, 'puhekieli')
  if (!p.formal?.trim() || !p.spoken?.trim() || !p.tr?.trim()) warn(`Puhekieli alani bos: ${p.id}`)
  if (p.formal === p.spoken) warn(`Puhekieli bicimi ayni: ${p.id}`)
  if (!p.note?.trim()) warn(`Puhekieli notu yok: ${p.id}`)
  if (!p.example?.formal || !p.example?.spoken) warn(`Puhekieli ornegi eksik: ${p.id}`)
}

// Hal ekleri ve rektio
const caseIds = new Set(nounCases.map((c) => c.id))
for (const c of nounCases) {
  checkId(c.id, 'case')
  if (!c.forms.length) warn(`Cekim yok: ${c.id}`)
  if (!c.usage.length) warn(`Kullanim notu yok: ${c.id}`)
  if (!c.suffix.trim()) warn(`Ek kalibi yok: ${c.id}`)
}
for (const g of caseGovernments) {
  checkId(g.id, 'rektio')
  if (!caseIds.has(g.caseId)) warn(`Gecersiz hal: ${g.id} (${g.caseId})`)
  if (!g.examples.length) warn(`Ornek yok: ${g.id}`)
  if (g.examples.some((ex) => !ex.fi?.trim() || !ex.tr?.trim())) warn(`Bos ornek: ${g.id}`)
}

// YKI
let ykiQuestions = 0
for (const e of ykiExams) {
  checkId(e.id, 'yki')
  if (e.sections.length !== 4) warn(`YKI bolum sayisi: ${e.id}`)
  for (const s of e.sections) {
    checkId(s.id, e.id)
    ykiQuestions += s.questions.length
    s.questions.forEach((q) => checkExercise(q, s.id))
  }
}

// Citizenship (elle yazilmis banklar)
const { citizenQuestionsA } = await import('../src/data/citizenship-questions-a.ts')
const { citizenQuestionsB } = await import('../src/data/citizenship-questions-b.ts')
const { citizenQuestionsC } = await import('../src/data/citizenship-questions-c.ts')
const handwritten = [...citizenQuestionsA, ...citizenQuestionsB, ...citizenQuestionsC]
const handIds = new Set()
for (const q of handwritten) {
  if (handIds.has(q.id)) warn(`Tekrar elle yazilmis soru: ${q.id}`)
  handIds.add(q.id)
  if (!q.options?.includes(q.answer)) warn(`Elle yazilmis cevap yok: ${q.id}`)
  if (!citizenTopics.some((t) => t.id === q.topicId) && !['history', 'politics', 'society', 'law', 'geography', 'institutions', 'everyday'].includes(q.category))
    warn(`Elle yazilmis gecersiz kategori: ${q.id} (${q.category})`)
}
console.log(`Elle yazilmis vatandaslik sorusu: ${handwritten.length}`)

// Citizenship (uretilen)
const civic = buildCitizenQuestions(citizenTopics)
const topicIdSet = new Set(citizenTopics.map((t) => t.id))
const cite = new Set()
for (const q of civic) {
  if (cite.has(q.id)) warn(`Tekrar vatandaslik sorusu: ${q.id}`)
  cite.add(q.id)
  if (!topicIdSet.has(q.topicId)) warn(`Gecersiz topicId: ${q.id}`)
  if (!q.options.includes(q.answer)) warn(`Vatandaslik cevap yok: ${q.id}`)
}
for (const t of citizenTopics) {
  checkId(t.id, 'citizen')
  if (!t.content.length) warn(`Icerik yok: ${t.id}`)
  if (!t.keyFacts.length) warn(`KeyFact yok: ${t.id}`)
  if (!t.sources?.length) warn(`Kaynak yok: ${t.id}`)
  for (const s of t.sources ?? []) {
    if (!s.label?.trim()) warn(`Kaynak etiketi bos: ${t.id}`)
    if (!/^https:\/\/\S+$/.test(s.url ?? '')) warn(`Kaynak url https degil: ${t.id} -> ${s.url}`)
  }
  if (t.reviewedAt && !/^\d{4}-\d{2}-\d{2}$/.test(t.reviewedAt)) warn(`Gecersiz reviewedAt: ${t.id}`)
}

console.log('--- ICERIK RAPORU ---')
console.log(`Dilbilgisi dersi: ${grammarLessons.length}, alistirma: ${grammarExercises}`)
console.log(`Kelime konu: ${vocabTopics.length}, kelime: ${vocabWords.length}`)
console.log(`Dinleme: ${listeningTracks.length}, Okuma: ${readingTexts.length}, Telaffuz cifti: ${minimalPairs.length}`)
console.log(`Konusma dili girdisi: ${puhekieliEntries.length}`)
console.log(`Hal: ${nounCases.length}, rektio fiili: ${caseGovernments.length}`)
console.log(`Konusma: ${speakingScenarios.length}, Yazma: ${writingTasks.length}`)
console.log(`YKI denemesi: ${ykiExams.length}, gorev: ${ykiQuestions}`)
console.log(`Vatandaslik konusu: ${citizenTopics.length}, uretilen soru: ${civic.length}`)
console.log(`Hatalar: ${errors.length}`)
errors.slice(0, 15).forEach((e) => console.log(' - ' + e))
process.exit(errors.length ? 1 : 0)
