import type { MathItem } from '@/math/types'
import { SILENCE_6S_AUDIO } from '@/tcm-cfr/audio-nombres'
import { cscCalculationParts, cscConnectAnswer, cscConnectFrame, cscNumberParts, CSC_FIGURES, CSC_SIGN_NAMES } from './items'
import { numberDecomposition } from '@/tcm-cfr/items'
import { buildCscProblem } from './problems'

const integers = (values: number[], min: number, max: number) => values.every((n) => Number.isInteger(n) && n >= min && n <= max)
export function hasCscFields(item: MathItem, typeId: string): boolean {
  return typeId.startsWith('tcm-csc-') && (!!item.logique || ['calculation-audio', 'number-grid', 'operator', 'sign-name', 'copy', 'connect-points', 'shape-names', 'problem'].includes(item.cscTask?.kind ?? '') || ['tcm-csc-ex04', 'tcm-csc-ex05', 'tcm-csc-ex08'].includes(typeId))
}
/** Returns null for the standard TPM editors; errors never invent a replacement answer. */
export function recalculateCsc(item: MathItem, typeId: string): MathItem | null {
  if (!typeId.startsWith('tcm-csc-')) return null
  const task = item.cscTask
  try {
    if(task?.kind==='coordinates-left'){
      if(task.xDirection!==undefined&&!['left-to-right','right-to-left'].includes(task.xDirection)||task.yDirection!==undefined&&!['bottom-to-top','top-to-bottom'].includes(task.yDirection))throw new Error('Choisissez un sens horizontal et un sens vertical valides.')
      return {...item,libreError:undefined}
    }
    if (typeId === 'tcm-csc-ex07' && item.layout === 'compare') {
      const a = Number(item.left), b = Number(item.right), max = typeId.endsWith('ex07') ? 100 : 999
      if (!item.left?.trim() || !item.right?.trim() || !integers([a, b], 0, max)) throw new Error(`Choisissez des entiers entre 0 et ${max}, sans décimales.`)
      return { ...item, answer: a === b ? '=' : a < b ? '<' : '>', libreError: undefined }
    }
    if (typeId === 'tcm-csc-ex08' && item.layout === 'place-value') {
      const raw = (item.prompt ?? '').replace(/['’\s]/g,''), value = Number(raw)
      if (!/^\d{2,4}$/.test(raw) || !integers([value],11,9999)) throw new Error('Choisissez un nombre entier de deux à quatre chiffres, à partir de 11.')
      return {...item,...numberDecomposition(value),cscTask:item.cscTask,libreError:undefined}
    }
    if (task?.kind === 'sign-name') {
      if (!Object.hasOwn(CSC_SIGN_NAMES, task.symbol)) throw new Error('Choisissez le signe +, − ou =.')
      return {...item,prompt:task.symbol,answer:CSC_SIGN_NAMES[task.symbol],libreError:undefined}
    }
    if ((typeId === 'tcm-csc-ex06' || typeId === 'tcm-csc-ex25') && item.layout === 'order') {
      const values = (item.sequence ?? []).map(Number)
      if (values.length !== 7 || new Set(values).size !== 7 || !integers(values, 0, 100)) throw new Error('Choisissez sept entiers distincts de 0 à 100.')
      const sorted = [...values].sort((a, b) => item.orderOp === '>' ? b - a : a - b)
      return { ...item, placeParts: sorted.map(String), answer: sorted.join(item.orderOp === '>' ? ' > ' : ' < '), libreError: undefined }
    }
    if (task?.kind === 'problem') {
      const p = buildCscProblem(task.templateId, task.a, task.b, task.c)
      return { ...item, prompt: p.statement, answer: p.answer, calcAnswer: p.calculation, libreError: undefined }
    }
    if (task?.kind === 'calculation-audio' || task?.kind === 'operator') {
      if (!integers([task.a, task.b], task.kind === 'operator' ? 0 : 1, 100) || task.operation === '−' && task.b > task.a || task.operation === '+' && task.a + task.b > 100) throw new Error('Choisissez des entiers dont le résultat reste entre 0 et 100.')
      const result = task.operation === '+' ? task.a + task.b : task.a - task.b
      if (task.kind === 'operator') return { ...item, answer: task.blank === 'equals' ? '=' : task.operation, libreError: undefined }
      const parts = cscCalculationParts(task.a, task.b, task.operation)
      return { ...item, answer: String(result), audioParts: parts, audioSrc: parts[0], libreError: undefined }
    }
    if (task?.kind === 'number-grid') {
      if (task.numbers.length !== 100 || task.numbers.some((n, index) => n !== index + 1)) throw new Error('La grille contient les nombres de 1 à 100, dans l’ordre.')
      if (task.heard.length < 1 || task.heard.length > 12 || new Set(task.heard).size !== task.heard.length || !task.heard.every((n) => task.numbers.includes(n))) throw new Error('Choisissez des nombres différents présents dans la grille.')
      const parts = task.heard.flatMap((n, i) => [...(i ? [SILENCE_6S_AUDIO] : []), ...cscNumberParts(n)])
      return { ...item, answer: task.heard.join(' ; '), audioParts: parts, audioSrc: undefined, libreError: undefined }
    }
    if (task?.kind === 'shape-names') {
      if (task.figures.length < 1 || task.figures.length > CSC_FIGURES.length || new Set(task.figures).size !== task.figures.length || !task.figures.every((figure) => CSC_FIGURES.some((entry) => entry.value === figure))) throw new Error('Choisissez des formes distinctes de la liste.')
      return { ...item, answer: task.figures.map((figure) => CSC_FIGURES.find((entry) => entry.value === figure)!.label).join(' ; '), libreError: undefined }
    }
    if (task?.kind === 'connect-points') {
      const pairs = task.points.length / 2
      const frame = task.frame ?? cscConnectFrame(pairs)
      if (pairs < 1 || pairs > 5 || !Number.isInteger(pairs) ||
          new Set(task.points.map(({ label }) => label)).size !== task.points.length ||
          new Set(task.points.map(({ x, y }) => `${x}:${y}`)).size !== task.points.length ||
          task.points.some(({ label, x, y }) => !/^[A-Z]$/.test(label) ||
            !integers([x], 8, frame.width - 8) || !integers([y], 8, frame.height - 8))) {
        throw new Error('Placez de une à cinq paires de points distincts et donnez une lettre différente à chaque point.')
      }
      return { ...item, answer: cscConnectAnswer(task.points), libreError: undefined }
    }
    if ((typeId.endsWith('ex04') || typeId.endsWith('ex05')) && item.layout === 'sequence') {
      const values = (item.sequence ?? []).map(Number), step = values[1]! - values[0]!
      const expected = typeId.endsWith('ex05') ? 8 : 6
      if (values.length !== expected || !integers(values, 0, 100) || !step || values.some((n, i) => i > 0 && n - values[i - 1]! !== step)) throw new Error('La suite doit progresser régulièrement et rester entre 0 et 100.')
      return { ...item, prompt: typeId.endsWith('ex04') ? `${step > 0 ? '+' : '−'}${Math.abs(step)}` : undefined, cscTask: typeId.endsWith('ex04') ? {kind:'sequence-hint',step} : undefined, answer: (item.blankIndexes ?? []).map((i) => values[i]).join(' ; '), libreError: undefined }
    }
    if (typeId.endsWith('ex14') && item.segments?.length) {
      const lengths = item.segments.map((segment) => segment.mm)
      if (lengths.length < 2 || lengths.length > 6 || new Set(lengths).size !== lengths.length || !integers(lengths, 10, 160)) throw new Error('Choisissez des longueurs distinctes entre 10 et 160 mm.')
      return { ...item, cscTask: { kind: 'length-table', ...(task?.kind==='length-table'?{colors:task.colors}:{}) }, segments: item.segments.map((segment) => ({ ...segment, display: String(segment.unit === 'cm' ? segment.mm / 10 : segment.mm).replace('.', ',') })), answer: `${String.fromCharCode(65 + lengths.indexOf(Math.max(...lengths)))} ; ${String.fromCharCode(65 + lengths.indexOf(Math.min(...lengths)))}`, libreError: undefined }
    }
    return null
  } catch (error) { return { ...item, libreError: error instanceof Error ? error.message : 'Vérifiez les données de cet exercice.', answer: '' } }
}
