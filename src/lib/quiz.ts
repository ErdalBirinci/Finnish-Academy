import type { Exercise } from '../types'

/**
 * Alıştırma kümesinin kimliği.
 * Küme değişince (başka ders, başka oturum adımı) Quiz kendi durumunu sıfırlar;
 * böylece önceki dersin sonuç ekranı yeni derste görünmez.
 */
export function exerciseSignature(exercises: Exercise[]): string {
  return exercises.map((exercise) => exercise.id).join('|')
}
