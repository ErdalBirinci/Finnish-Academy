import type { CEFR, Exercise } from '../types'
import { shuffle } from './srs'
import type { VerbDrillItem } from '../data/verb-drills'

/** Fiil çekimi kaydını, mevcut Quiz bileşeninin anladığı alıştırmaya çevirir. */
export function toExercise(item: VerbDrillItem): Exercise {
  return {
    id: item.id,
    type: 'multiple-choice',
    prompt: item.prompt,
    finnish: item.infinitive,
    options: shuffle([item.answer, ...item.distractors]),
    answer: item.answer,
    explanation: item.explanation,
    status: 'published',
  }
}

/** Seviyeye göre karışık bir oturum kurar. 'all' tüm seviyeleri alır. */
export function buildVerbSession(
  items: VerbDrillItem[],
  level: CEFR | 'all' = 'all',
  size = 10,
): Exercise[] {
  const pool = level === 'all' ? items : items.filter((item) => item.level === level)
  return shuffle(pool)
    .slice(0, Math.max(0, size))
    .map(toExercise)
}

/** Bir seviyedeki kayıt sayısı; düğme etiketlerinde kullanılır. */
export function verbCountByLevel(items: VerbDrillItem[], level: CEFR | 'all'): number {
  return level === 'all' ? items.length : items.filter((item) => item.level === level).length
}
