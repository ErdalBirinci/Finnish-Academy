import { describe, expect, it } from 'vitest'
import { exerciseSignature } from './quiz'
import type { Exercise } from '../types'

const exercise = (id: string): Exercise => ({
  id,
  type: 'multiple-choice',
  prompt: 'Soru',
  options: ['a', 'b'],
  answer: 'a',
  explanation: 'Açıklama',
})

describe('exerciseSignature', () => {
  it('aynı alıştırma kümesi için aynı imzayı verir', () => {
    expect(exerciseSignature([exercise('a'), exercise('b')])).toBe(exerciseSignature([exercise('a'), exercise('b')]))
  })

  it('farklı alıştırma kümesi için farklı imza verir', () => {
    expect(exerciseSignature([exercise('a'), exercise('b')])).not.toBe(exerciseSignature([exercise('c'), exercise('d')]))
  })

  it('sıra değişince imza değişir', () => {
    expect(exerciseSignature([exercise('a'), exercise('b')])).not.toBe(exerciseSignature([exercise('b'), exercise('a')]))
  })

  it('boş küme için boş imza verir', () => {
    expect(exerciseSignature([])).toBe('')
  })
})
