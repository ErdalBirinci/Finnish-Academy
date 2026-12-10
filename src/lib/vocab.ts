import { vocabWords } from '../data/vocabulary'
import type { UserData, VocabWord } from '../types'

// Calisma listesi: hazir kelimeler + kullanicinin kendi kelimeleri.
// Kendi kelimeleri de aralikli tekrara girer; boylece liste pasif kalmaz.

export function customWordId(word: { id?: string; fi: string }): string {
  return word.id ?? `custom-${word.fi.trim().toLocaleLowerCase('fi')}`
}

function customWordToVocabWord(
  word: { id?: string; fi: string; tr: string },
  level: UserData['profile']['level'],
): VocabWord {
  return {
    id: customWordId(word),
    fi: word.fi,
    tr: word.tr,
    pronunciation: '',
    type: 'ifade',
    level,
    topic: 'custom',
    exampleFi: '',
    exampleTr: '',
  }
}

export function allStudyWords(data: UserData): VocabWord[] {
  return [...vocabWords, ...data.customWords.map((word) => customWordToVocabWord(word, data.profile.level))]
}
