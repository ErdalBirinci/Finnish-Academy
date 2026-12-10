import type { Exam, ExamResult, ExamSkill } from '../types'
import { estimatedExamLevel } from './stats'

export type SectionResults = Record<string, { score: number; total: number }>

/** Bolum sonuclarini beceri bazinda toplar; kimlik ve tarih cagirana birakilir. */
export function aggregateExam(exam: Exam, results: SectionResults): Omit<ExamResult, 'id' | 'date'> {
  const bySkill: Record<ExamSkill, { score: number; total: number }> = {
    listening: { score: 0, total: 0 },
    reading: { score: 0, total: 0 },
    writing: { score: 0, total: 0 },
    speaking: { score: 0, total: 0 },
  }
  exam.sections.forEach((section) => {
    const result = results[section.id]
    if (!result) return
    bySkill[section.skill].score += result.score
    bySkill[section.skill].total += result.total
  })
  const totalScore = Object.values(bySkill).reduce((sum, row) => sum + row.score, 0)
  const maxScore = Object.values(bySkill).reduce((sum, row) => sum + row.total, 0)
  const percent = (totalScore / Math.max(1, maxScore)) * 100
  return {
    examId: exam.id,
    examName: exam.name,
    totalScore,
    maxScore,
    bySkill,
    estimatedLevel: estimatedExamLevel(percent),
  }
}
