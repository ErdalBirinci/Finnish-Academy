// Finnish Academy — veri mallit (content contract).
// Tum egitim icerigi bu tiplere uyar; uygulama mantigi bu veriden bagimsizdir.

export type CEFR = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export type ExerciseType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'translate'
  | 'order'
  | 'match'

export interface Exercise {
  id: string
  type: ExerciseType
  /** Turkce yonerge veya soru metni */
  prompt: string
  /** Uzerinde calisilan Fince ifade (varsa) */
  finnish?: string
  options?: string[]
  /** Dogru cevap; order/match icin dogru sira/dizilim */
  answer: string | string[]
  /** Turkce aciklama (neden dogru/yanlis) */
  explanation: string
  /** Yonetim durumu; bos ise yayinda sayilir */
  status?: 'draft' | 'published'
}

export interface GrammarLesson {
  id: string
  level: CEFR
  /** Turkce baslik */
  title: string
  /** Fince dilbilgisi terimi, orn. "Partitiivi" */
  finnishTerm: string
  /** Turkce kisa ozet */
  summary: string
  /** Turkce anlatim bolumleri (duz metin, \n ile paragraf) */
  sections: { heading: string; body: string }[]
  examples: { fi: string; tr: string; note?: string }[]
  /** Turkce konusanlarin sik yaptigi hatalar */
  turkishPitfalls: string[]
  exercises: Exercise[]
  /** Yonetim durumu; bos ise yayinda sayilir */
  status?: 'draft' | 'published'
  /** Son kaydetme zamani (ISO) */
  updatedAt?: string
}

export type WordType = 'isim' | 'fiil' | 'sıfat' | 'zarf' | 'ifade' | 'sayı' | 'zamir' | 'edat'

export interface VocabTopic {
  id: string
  title: string
  description: string
}

export interface VocabWord {
  id: string
  fi: string
  tr: string
  /** Turkce okunus kilavuzu */
  pronunciation: string
  type: WordType
  level: CEFR
  topic: string
  exampleFi: string
  exampleTr: string
  related?: string[]
  expressions?: string[]
}

export type SpeechStyle = 'yleiskieli' | 'puhekieli'

export interface AudioSource {
  /** public/audio altindaki dosya yolu */
  src: string
  /** Kartlarda gosterilen sure */
  durationSec: number
  /** Kayit sahibi ve seslendiren */
  credit: string
  /** Lisans adi, orn. "Public domain", "CC BY-SA 3.0" */
  license: string
  /** Kaynagin sayfasi */
  sourceUrl: string
}

/** Bir transkript satirinin sesdeki baslangici ve bitisi (saniye) */
export interface ListeningCue {
  start: number
  end: number
}

export interface ListeningTrack {
  id: string
  level: CEFR
  title: string
  style: SpeechStyle
  /** Turkce baglam/aciklama */
  context: string
  /** Gercek ses kaydi */
  audio: AudioSource
  /** Satir zamanlamalari; transcript ile ayni sirada. Eslesmeyen satir null olur. */
  cues?: (ListeningCue | null)[]
  /** Transkriptin tamami mi, acilis bolumu mu oldugunu aciklar */
  transcriptNote?: string
  transcript: { speaker?: string; fi: string; tr: string }[]
  vocabulary: { fi: string; tr: string }[]
  questions: Exercise[]
}

export interface ReadingText {
  id: string
  level: CEFR
  title: string
  /** Turkce metin turu, orn. "Kisa hikaye" */
  kind: string
  paragraphs: { fi: string; tr: string }[]
  glossary: { fi: string; tr: string; note?: string }[]
  questions: Exercise[]
}

export interface SpeakingScenario {
  id: string
  level: CEFR
  title: string
  /** Turkce ortam aciklamasi */
  setting: string
  goal: string
  steps: {
    ai: string
    hintTr: string
    sampleAnswerFi: string
    sampleAnswerTr: string
  }[]
  keyPhrases: { fi: string; tr: string }[]
}

export interface WritingTask {
  id: string
  level: CEFR
  title: string
  /** Turkce gorev turu, orn. "Resmi e-posta" */
  kind: string
  /** Turkce gorev metni */
  brief: string
  minWords: number
  maxWords: number
  checklist: string[]
  modelAnswerFi: string
  modelAnswerTr: string
  usefulPhrases: { fi: string; tr: string }[]
}

export type ExamSkill = 'listening' | 'reading' | 'writing' | 'speaking'

/** YKI yazma ve konusma bolumlerinde serbest uretim gorevi. */
export interface ProductionTask {
  id: string
  skill: 'writing' | 'speaking'
  title: string
  /** Turkce gorev yonergesi */
  promptTr: string
  /** Fince baglam cumlesi veya durum */
  contextFi?: string
  minWords?: number
  maxWords?: number
  /** Ogrencinin kendi cevabini kontrol edecegi olcutler (Turkce). */
  checklist: string[]
  /** Ornek cevap. Konusmada dinlenebilir, yazmada karsilastirilir. */
  modelAnswerFi: string
  modelAnswerTr?: string
}

export interface ExamSection {
  id: string
  skill: ExamSkill
  title: string
  /** Turkce yonerge */
  instructions: string
  timeLimitSec: number
  questions: Exercise[]
  /** Doluysa bolum coktan secmeli yerine uretim goreviyle calisilir. */
  tasks?: ProductionTask[]
}

export interface Exam {
  id: string
  name: string
  /** Orn. "Perustaso (A1-A2)" */
  level: string
  description: string
  sections: ExamSection[]
}

export interface CitizenTopic {
  id: string
  category: string
  title: string
  content: { heading: string; body: string }[]
  terms: { fi: string; tr: string }[]
  keyFacts: string[]
  /** Resmi kaynak baglantilari; etiket Turkce, url https ile baslar. */
  sources?: { label: string; url: string }[]
  /** Konu metninin kaynakla son karsilastirildigi tarih (YYYY-MM-DD). Yoksa inceleme yapilmamistir. */
  reviewedAt?: string
}

export interface CitizenQuestion {
  id: string
  category: string
  topicId: string
  type: 'multiple-choice' | 'true-false' | 'scenario'
  question: string
  options: string[]
  answer: string
  explanation: string
}

// ---------- Kullanici verisi ----------

export interface WordState {
  box: number
  due: string
  correct: number
  wrong: number
  favorite: boolean
  difficult: boolean
  lastSeen?: string
}

export interface LessonResult {
  score: number
  total: number
  date: string
}

export interface ExamResult {
  id: string
  examId: string
  examName: string
  date: string
  totalScore: number
  maxScore: number
  bySkill: Record<ExamSkill, { score: number; total: number }>
  estimatedLevel?: string
  answers?: Record<string, boolean>
}

export interface WritingSubmission {
  id: string
  taskId: string
  taskTitle: string
  date: string
  text: string
  wordCount: number
  analysis: WritingAnalysis
}

export interface WritingAnalysis {
  score: number
  estimatedLevel: string
  grammar: number
  vocabulary: number
  structure: number
  spelling: number
  coherence: number
  issues: { fragment: string; type: string; explanation: string; suggestion?: string }[]
  strengths: string[]
  nextSteps: string[]
  source: 'local' | 'ai'
}

export interface UserProfile {
  name: string
  email: string
  level: CEFR
  startLevel: CEFR
  placed: boolean
  dailyGoal: 15 | 30 | 45 | 60
}

/** Hata defterindeki tek kayit: yanlis cevaplanan alistirma ve kaynagi. */
export interface MistakeItem {
  id: string
  /** Orn. "Dilbilgisi · Partitiivi" */
  source: string
  /** Hatayi tekrar cozmek icin uygulama yolu */
  path: string
  exercise: Exercise
  date: string
  wrongCount: number
  reviewedCount: number
  /** Sonraki tekrar tarihi (YYYY-MM-DD); eski kayitlarda bos olabilir. */
  due?: string
  /** Tekrar araligi, gun cinsinden. */
  intervalDays?: number
  /** Zorluk carpani (SM-2 benzeri); 1.3 altina inmez. */
  ease?: number
  /** Kac kez yanlis cozulup aralik sifirlandi. */
  lapses?: number
}

/** Puhekieli (konusma dili) karsilastirmasi. */
export interface PuhekieliEntry {
  id: string
  level: CEFR
  /** Yazili/standart Fince bicimi */
  formal: string
  /** Sokakta duyulan konusma dili bicimi */
  spoken: string
  /** Turkce anlam */
  tr: string
  /** Ne zaman kullanilir; Turkce aciklama */
  note: string
  category: 'zamir' | 'fiil' | 'ifade' | 'ek' | 'edat'
  example: { formal: string; spoken: string; tr: string }
}

/** Isim hali tablosu (partitiivi, genetiivi vb.). */
export interface NounCase {
  id: string
  /** Fince ad, orn. "Partitiivi" */
  name: string
  /** Turkce ad, orn. "Partitif" */
  trName: string
  /** Soru sozcugu, orn. "ketä? mitä?" */
  question: string
  /** Ek kalibi, orn. "-a / -ä, -ta / -tä" */
  suffix: string
  /** Turkce kullanim aciklamalari */
  usage: string[]
  /** Ornek cekimler */
  forms: { word: string; form: string; note?: string }[]
}

/** Fiilin istedigi hal (rektio). */
export interface CaseGovernment {
  id: string
  verb: string
  tr: string
  /** Hangi hal: NounCase.id */
  caseId: string
  examples: { fi: string; tr: string; note?: string }[]
  pitfall?: string
}

/** Gunluk oturum kaydi. */
export interface DailySessionLog {
  date: string
  completedAt: string
  minutes: number
  /** Tamamlanan adim kimlikleri */
  steps: string[]
}

export interface UserData {
  profile: UserProfile
  xp: number
  totalMinutes: number
  streakCount: number
  lastActiveDate: string
  completedGrammar: Record<string, LessonResult>
  completedReading: Record<string, LessonResult>
  completedListening: Record<string, LessonResult>
  wordStates: Record<string, WordState>
  examResults: ExamResult[]
  writingSubmissions: WritingSubmission[]
  speakingSessions: { scenarioId: string; date: string; turns: number; score: number }[]
  citizenshipDone: Record<string, LessonResult>
  achievements: string[]
  activity: Record<string, number>
  skillMistakes: Record<string, number>
  mistakeLog: MistakeItem[]
  customWords: { id?: string; fi: string; tr: string }[]
  /** Son yedek indirme zamani (ISO). Bos ise hic yedek alinmadi. */
  lastBackupAt?: string
  /** Seri dondurma hakkini en son kullandigi tarih (YYYY-MM-DD). */
  streakFreezeUsedAt?: string
  /** YKI sinav tarihi (YYYY-MM-DD). Bos ise plan tarih belirlenmemis sayar. */
  examDate?: string
  /** Tamamlanan gunluk oturumlar. */
  dailySessions?: DailySessionLog[]
}

export interface Account {
  id: string
  name: string
  email: string
  salt: string
  hash: string
  createdAt: string
  isAdmin?: boolean
}
