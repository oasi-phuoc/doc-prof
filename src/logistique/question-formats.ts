import type { MathItem } from '@/math/types'
import { logistiqueType, type LogistiqueDiploma } from './catalog'
import { logistiqueQuestionItems } from './generate'
import { availableLogistiqueQuestions, compatibleLogistiqueReplacement, logistiqueItemPresentation } from './libre'
import type { LogistiqueWordingMode } from './wording'

export const questionFormats = {
  'lignes-simples': 'Réponse simple',
  'lignes-numerotees': 'Énumération',
  qcm: 'QCM texte',
  'qcm-photos': 'QCM illustré',
} as const
export type QuestionFormat = keyof typeof questionFormats

export function questionFormat(item: MathItem) {
  const key = logistiqueItemPresentation(item)
  return key ?? (item.layout === 'text' && !item.calcAnswer ? 'lignes-simples' : undefined)
}

// Ne pas créer de leurres à partir d’autres corrigés libres. S’il n’y a pas de variante
// rédigée pour la notion, l’enseignant voit et valide explicitement le remplacement.
export function formatCandidates(item: MathItem, items: readonly MathItem[], diploma: LogistiqueDiploma,
  format: QuestionFormat, revision?: string, wording?: LogistiqueWordingMode) {
  const source = item.logistiqueSource
  const module = source?.module ?? item.logistiqueLocalModule
  if (!module || item.libreLocked || format === questionFormat(item)) return []
  const type = logistiqueType('log-' + diploma.toLowerCase() + '-' + module + '-verification')
  if (!type) return []
  const bank = logistiqueQuestionItems(type, [module], revision, format, wording)
  const others = items.filter(entry => entry !== item && (!item.libreId || entry.libreId !== item.libreId))
  const same = bank.find(entry => entry.logistiqueSource?.id === source?.id)
  const alternatives = availableLogistiqueQuestions(bank, items)
    .filter(candidate => compatibleLogistiqueReplacement(item, candidate))
    .sort((a, b) => Number(b.logistiqueSource?.theorySection === source?.theorySection) -
      Number(a.logistiqueSource?.theorySection === source?.theorySection))
  if (same && availableLogistiqueQuestions([same], others).length) return [same, ...alternatives]
  const lines = item.logistiqueResponseLines
  if (format === 'lignes-simples' && !item.logistiquePhotoPresentation && !item.logistiqueChoice &&
      ((item.layout === 'select' && !/cochez|choisissez|proposition|parmi|sélectionnez|ci-dessous/i.test(item.prompt ?? '')) ||
        (lines?.kind === 'numbered' && !lines.markers))) {
    const count = lines?.kind === 'numbered' ? Math.min(8, lines.answers.length * (lines.linesPerAnswer ?? 1)) : 2
    const simple: MathItem = { ...item, layout: 'text', options: undefined, logistiqueResponseLines: { kind: 'simple', count } }
    return [simple, ...alternatives]
  }
  if (format === 'lignes-numerotees' && questionFormat(item) === 'lignes-simples') {
    const list = item.answer.split('\n').filter(line => line.trim())
    if (list.length >= 2 && list.length <= 8 && list.every((line, i) => line.trim().startsWith((i + 1) + '. '))) {
      const answers = list.map(line => line.trim().replace(/^\d+\.\s*/, ''))
      if (answers.every(Boolean)) return [{ ...item, answer: answers.join('\n'),
        logistiqueResponseLines: { kind: 'numbered' as const, answers, ordered: true } }, ...alternatives]
    }
  }
  return alternatives
}
