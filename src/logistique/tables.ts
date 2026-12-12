import { validLogistiqueWording, type LogistiqueWording } from './wording'
import { logistiqueBloomLevels } from './evaluation'
import { validLogistiqueResponseLines } from './responses'
import type { LogistiqueQuestionImage, LogistiqueResponseLines, MathItem } from '@/math/types'

export type LogistiqueTablePresentation =
  | 'tableau-donnees' | 'tableau-dates' | 'tableau-comparaison' | 'tableau-classement' | 'tableau-ordre'
  | 'lire-document' | 'corriger-erreurs' | 'justifier-decision' | 'frise-chronologique' | 'cas-mixte' | 'processus-a-completer'
  | 'lire-graphique' | 'completer-graphique' | 'plan-3d'
export type LogistiqueTableCell = string | { answer: string }
type LogistiqueDocumentFigure = { src: string; alt: string; caption: string; correctionSrc?: string; compact?: true | 'a5' }
const documentFigurePath = /^\/assets\/logistique\/\d{3}\/\d{3}\/commun\/[a-z0-9-]+-(?:schema|photo)-v\d+\.webp$/

export type LogistiqueQuestionAssessment = {
  bloom: keyof typeof logistiqueBloomLevels
  criteria: { label: string; points: number }[]
}

export type LogistiqueDocumentQuestion = {
  prompt: string
  answer: string
  points?: number
  wording?: LogistiqueWording
  figure?: LogistiqueDocumentFigure
  images?: LogistiqueQuestionImage[]
  assessment?: LogistiqueQuestionAssessment
  responseLines?: LogistiqueResponseLines
} & (
  | { kind?: 'redaction' }
  | { kind: 'choix'; options: string[] }
  | { kind: 'calcul'; calculation: string }
)

export type LogistiqueExerciseTable = {
  presentation: LogistiqueTablePresentation
  headers: string[]
  rows: LogistiqueTableCell[][]
  title?: string
  questions?: LogistiqueDocumentQuestion[]
  supportOnce?: true
  rowCalculations?: true
}

export type LogistiqueTableRange = { start: number; end: number; hideSupport?: true }

export function sliceLogistiqueTable(item: MathItem, table: LogistiqueExerciseTable, range: LogistiqueTableRange): MathItem {
  const { start, end, hideSupport } = range
  const calculations = table.rowCalculations ? item.calcAnswer?.split('\n') : undefined
  return {
    ...item,
    ...(calculations?.length === table.rows.length && { calcAnswer: calculations.slice(start, end).join('\n') }),
    ...(start > 0 && table.rowCalculations && { prompt: 'Poursuivez les calculs du tableau.' }),
    logistiqueSubquestionOffset: start,
    logistiqueTable: table.questions
      ? { ...table, rows: hideSupport ? [] : table.rows,
        title: start || hideSupport ? `${table.title} (suite)` : table.title,
        questions: table.questions.slice(start, end) }
      : { ...table, rows: table.rows.slice(start, end) },
  }
}

export function isLogistiqueTablePresentation(value: unknown): value is LogistiqueTablePresentation {
  return value === 'tableau-donnees' || value === 'tableau-dates' ||
    value === 'tableau-comparaison' || value === 'tableau-classement' || value === 'tableau-ordre' ||
    value === 'frise-chronologique' || value === 'processus-a-completer' || isLogistiqueChartPresentation(value) ||
    isLogistiqueDocumentPresentation(value)
}

export function isLogistiqueChartPresentation(value: unknown): value is 'lire-graphique' | 'completer-graphique' {
  return value === 'lire-graphique' || value === 'completer-graphique'
}

export function isLogistiqueDocumentPresentation(value: unknown): boolean {
  return value === 'lire-document' || value === 'corriger-erreurs' || value === 'justifier-decision' || value === 'cas-mixte' || value === 'lire-graphique' || value === 'plan-3d'
}

export function logistiqueCasePoints(table?: LogistiqueExerciseTable): number | undefined {
  const questions = table?.questions
  if (!questions?.length || questions.some(({ points }) => points === undefined)) return undefined
  return questions.reduce((total, { points }) => total + (points ?? 0), 0)
}

export function logistiqueDocumentQuestionLimit(presentation: LogistiqueTablePresentation): number {
  return presentation === 'cas-mixte' ? 36 : 8
}

function validPoints(points: unknown): points is number {
  return typeof points === 'number' && points >= 0.5 && points <= 20 && Number.isInteger(points * 2)
}

function validQuestionAssessment(value: unknown, points: number): boolean {
  if (!value || typeof value !== 'object') return false
  const { bloom, criteria } = value as Partial<LogistiqueQuestionAssessment>
  return typeof bloom === 'string' && Object.hasOwn(logistiqueBloomLevels, bloom) &&
    Array.isArray(criteria) && criteria.length >= 1 && criteria.length <= 8 &&
    criteria.every((criterion) => criterion && typeof criterion.label === 'string' &&
      criterion.label.trim() && criterion.label.length <= 160 && validPoints(criterion.points)) &&
    criteria.reduce((total, criterion) => total + criterion.points, 0) === points
}

function isLogistiqueDocumentQuestion(value: unknown, mixed: boolean): value is LogistiqueDocumentQuestion {
  if (!value || typeof value !== 'object') return false
  const question = value as LogistiqueDocumentQuestion
  if (typeof question.prompt !== 'string' || !question.prompt.trim() || typeof question.answer !== 'string' || !question.answer.trim()) return false
  if (question.wording !== undefined && !validLogistiqueWording(question.wording)) return false
  if (question.responseLines !== undefined && (
    question.kind === 'choix' || question.kind === 'calcul' ||
    !validLogistiqueResponseLines(question.responseLines)
  )) return false
  const figure = question.figure
  if (figure !== undefined && (!figure || typeof figure.src !== 'string' ||
    !documentFigurePath.test(figure.src) ||
    (figure.compact !== undefined && figure.compact !== true && figure.compact !== 'a5') ||
    (figure.correctionSrc !== undefined && (typeof figure.correctionSrc !== 'string' ||
      !documentFigurePath.test(figure.correctionSrc) || figure.correctionSrc === figure.src)) ||
    typeof figure.alt !== 'string' || !figure.alt.trim() || figure.alt.length > 180 ||
    typeof figure.caption !== 'string' || figure.caption.length > 160)) return false
  if (!mixed && question.kind !== undefined && question.kind !== 'redaction') return false
  if (!mixed && question.points === undefined) return question.assessment === undefined
  if (!validPoints(question.points) ||
      (question.assessment !== undefined && !validQuestionAssessment(question.assessment, question.points))) return false
  if (question.kind === 'choix') {
    return Array.isArray(question.options) && question.options.length >= 2 && question.options.length <= 4 &&
      question.options.every((option) => typeof option === 'string' && Boolean(option.trim())) &&
      new Set(question.options.map((option) => option.trim())).size === question.options.length && question.options.includes(question.answer)
  }
  if (question.kind === 'calcul') return typeof question.calculation === 'string' && Boolean(question.calculation.trim())
  return question.kind === undefined || question.kind === 'redaction'
}

function isLogistiqueTableCell(value: unknown): value is LogistiqueTableCell {
  return typeof value === 'string' || Boolean(value && typeof value === 'object' &&
    'answer' in value && typeof value.answer === 'string' && value.answer.trim())
}

export function validLogistiqueExerciseTable(value: unknown): value is LogistiqueExerciseTable {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const { presentation, headers, rows, title, questions, supportOnce, rowCalculations } = value as Partial<LogistiqueExerciseTable>
  if (!isLogistiqueTablePresentation(presentation) ||
      (supportOnce !== undefined && (supportOnce !== true || !isLogistiqueDocumentPresentation(presentation))) ||
      (rowCalculations !== undefined && (rowCalculations !== true || presentation !== 'tableau-donnees')) ||
      !Array.isArray(headers) || headers.length < 2 || !headers.every((entry) => typeof entry === 'string' && entry.trim()) ||
      !Array.isArray(rows) || !rows.length ||
      !rows.every((row) => Array.isArray(row) && row.length === headers.length && row.every(isLogistiqueTableCell))) {
    return false
  }
  if (isLogistiqueChartPresentation(presentation)) {
    if (typeof title !== 'string' || !title.trim() || title.length > 90 || headers.length !== 2 || rows.length < 2 || rows.length > 6 ||
        !rows.every(([label, number]) => typeof label === 'string' && Boolean(label.trim()) && label.length <= 24 &&
          typeof number === 'string' && /^\d{1,4}$/.test(number)) || new Set(rows.map(([label]) => label)).size !== rows.length) return false
    if (presentation === 'completer-graphique') return questions === undefined
  }
  if (isLogistiqueDocumentPresentation(presentation)) {
    const mixed = presentation === 'cas-mixte'
    return typeof title === 'string' && Boolean(title.trim()) && rows.every((row) => row.every((cell) => typeof cell === 'string')) &&
      Array.isArray(questions) && questions.length >= 3 && questions.length <= logistiqueDocumentQuestionLimit(presentation) && questions.every((question) =>
        isLogistiqueDocumentQuestion(question, mixed)) &&
      questions.every(({ points }) => (points === undefined) === (questions[0]?.points === undefined)) &&
      (!mixed || new Set(questions.map(({ kind }) => kind ?? 'redaction')).size >= 2)
  }
  if (presentation === 'processus-a-completer') {
    return title === undefined && questions === undefined && headers.length === 2 && rows.length >= 3 && rows.length <= 6 &&
      rows.every(([label, action]) => {
        const text = typeof action === 'string' ? action : action?.answer
        return typeof label === 'string' && Boolean(label.trim()) && label.length <= 58 &&
          typeof text === 'string' && Boolean(text.trim()) && text.length <= 120
      }) &&
      rows.some(([, action]) => typeof action !== 'string')
  }
  return title === undefined && questions === undefined && rows.some((row) => row.some((cell) => typeof cell !== 'string'))
}
