import type { LogistiqueResponseLines } from '@/math/types'

export function validLogistiqueResponseLines(value: unknown): value is LogistiqueResponseLines {
  if (!value || typeof value !== 'object') return false
  const lines = value as LogistiqueResponseLines
  if (lines.kind === 'simple') return Number.isInteger(lines.count) && lines.count >= 1 && lines.count <= 8
  return lines.kind === 'numbered' && Array.isArray(lines.answers) && lines.answers.length >= 2 && lines.answers.length <= 8 &&
    lines.answers.every((text) => typeof text === 'string') &&
    (lines.markers === undefined || (Array.isArray(lines.markers) && lines.markers.length === lines.answers.length &&
      lines.markers.every((marker, index, markers) => Number.isInteger(marker) && marker > (markers[index - 1] ?? 0) && marker <= 99))) &&
    (lines.ordered === undefined || typeof lines.ordered === 'boolean') &&
    (lines.columns === undefined || lines.columns === 2) &&
    (lines.linesPerAnswer === undefined || (Number.isInteger(lines.linesPerAnswer) && lines.linesPerAnswer >= 1 && lines.linesPerAnswer <= 3))
}

export function reponsesNumerotees(answers: string[]): Extract<LogistiqueResponseLines, { kind: 'numbered' }> {
  const short = answers.every((answer) => answer.length <= 26 && /^[\p{L}\p{N}’' -]+$/u.test(answer) &&
    answer.trim().split(/\s+/).length <= 3)
  return { kind: 'numbered', answers, ...(short ? { columns: 2 as const } : {}) }
}
