import { fmt } from '../column-arith'
import { calculateProblemFormula, validProblemNumber, type ProblemNumber } from '../fixed-problem-values'
import { int, type Rng } from '../rng'
import type { MathItem } from '../types'
import { divisionProblems } from './division'
import { oneOperationProblems, multiplicationProblems } from './one-operation'
import { problemPatterns } from './patterns'
import { problemScenes } from './scenes'
import { addSubtractProblems, addMultiplyProblems, addDivideProblems, subtractMultiplyProblems,
  subtractDivideProblems, multiplyDivideProblems } from './two-operations'

const root = '/lib/images/maths/collections/'
const pictures = `${root}problemes-illustres/`
const signs = ['+', '−', '×', '÷'] as const
const slots = ['a', 'b', 'c'] as const
type Rule = (typeof problemPatterns)[keyof typeof problemPatterns]
type Values = Record<string, number>

function picture(asset: string) {
  if (asset.startsWith('o/')) return `${pictures}objets/${asset.slice(2)}.webp`
  if (asset.startsWith('q/')) return `${root}comprendre-probleme/${asset.slice(2)}.webp`
  if (asset.startsWith('v/')) return `/lib/images/vocabulaire/${asset.slice(2)}.webp`
  if (asset === 'franc') return `${root}comprendre-probleme/pièce-de-monnaie.webp`
  if (asset.startsWith('personnes/')) return `${pictures}personnages/${asset.slice('personnes/'.length)}.webp`
  return `${pictures}${asset}.webp`
}

const substitute = (text: string, values: Values) =>
  text.replace(/\{([abcr])\}/gu, (_, key: string) => fmt(values[key]!))

const material = [oneOperationProblems, multiplicationProblems, divisionProblems, addSubtractProblems, addMultiplyProblems,
  addDivideProblems, subtractMultiplyProblems, subtractDivideProblems, multiplyDivideProblems]

const bank = material.flatMap(category => category.trim().split('\n').map(line => {
  const [code, label, visual, prompt, answer] = line.split('|') as [keyof typeof problemPatterns, string, string, string, string]
  const rule: Rule = problemPatterns[code]
  const assets = visual.split(',')
  const inputs = rule.labels.map((label, index) => {
    const key = slots[index]!
    const asset = assets[index] ?? assets[0]!
    const unitPattern = new RegExp(`\\{${key}\\} (km|kg|litres?|mètres?|[cd]m|centimètres?|décilitres?|minutes?|heures?|CHF|secondes?)(?![\\p{L}])`, 'u')
    const unit = unitPattern.exec(prompt)?.[1] ?? ''
    const places = 'integerDivision' in rule ? 0 : asset === 'franc' ? 2 : unit && !/^(?:minutes?|heures?|secondes?)$/u.test(unit) ? 3 : 0
    return { key, label, asset, unit, places }
  })
  const id = 'illustration-' + label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
  const operations = signs.filter(sign => rule.steps.some(step => step.includes(sign)))
  return { id, label, code, rule, inputs, prompt, answer, operations }
}))

type Model = typeof bank[number]
const byId = new Map(bank.map(model => [model.id, model]))

function resultPrecision(model: Model) {
  if (/ CHF\b/u.test(model.answer)) return 2
  return / (?:km|kg|litres?|mètres?|[cd]m|centimètres?|décilitres?)\b/u.test(model.answer) ? 3 : 0
}

function build(model: Model, given: Values): MathItem | undefined {
  const { rule, inputs, answer: response, id, label, prompt } = model
  if (inputs.some(({ key, places }) => !validProblemNumber(given[key]!, places))) return
  const values = { ...given }
  const lines: string[] = []
  const division = 'integerDivision' in rule ? rule.integerDivision : undefined
  const places = Math.max(resultPrecision(model), ...inputs.map(input => input.places))
  for (const [index, step] of rule.steps.entries()) {
    const outcome = calculateProblemFormula(step, values)
    if (!Number.isFinite(outcome) || outcome < 0 || !division && !validProblemNumber(outcome, step.includes('÷') ? resultPrecision(model) : places)) return
    const expression = step.replace(/\b(?:[abc]|r\d+)\b/g, key => fmt(values[key]!))
    let value = outcome
    if (division) {
      const groups = Math.floor(outcome)
      const remainder = values.a! % values.b!
      value = division === 'capacity' ? Math.ceil(outcome) : division === 'full' ? groups : remainder
      lines.push(`${expression} = ${groups} reste ${remainder}`)
      if (division === 'capacity' && remainder > 0) lines.push(`${groups} + 1 = ${value}`)
    } else lines.push(`${expression} = ${fmt(value)}`)
    values[`r${index + 1}`] = value
    values.r = value
  }
  if (!validProblemNumber(values.r!, resultPrecision(model))) return
  const responseAnswer = substitute(response, values)
  return {
    layout: 'text', problemTemplateId: id, problemVars: given,
    problemVarDefs: inputs.map(({ key, label }) => ({ key, label, editOn: 'both' })),
    prompt: `${label}\n${substitute(prompt, values).replace(/\. ([^.]*\?)$/u, '.\n$1')}`,
    calcAnswer: lines.join('\n'), responseAnswer, answer: responseAnswer,
  }
}

export const illustratedProblemBank = bank.map(model => ({
  id: model.id, label: model.label, operations: model.operations,
  draw(rng: Rng): MathItem {
    const values = model.rule.draw(int(rng, 4, 10), int(rng, 2, 6), int(rng, 2, 6))
    const given = Object.fromEntries(model.inputs.map(({ key }, index) => [key, values[index]!]))
    const item = build(model, given)
    if (!item) throw new Error(`Données invalides pour le problème ${model.label}.`)
    return item
  },
}))

export function illustratedProblemNumberSource(item: MathItem) {
  const model = byId.get(item.problemTemplateId ?? '')
  if (!model || !item.problemVars) return
  const controls: ProblemNumber[] = model.inputs.map(({ key, label, places }) => ({ key, label, places }))
  return { controls, values: item.problemVars, build: (values: Values) => build(model, values) }
}

export function authoredProblemIllustrations(item: MathItem) {
  const model = byId.get(item.problemTemplateId ?? '')
  if (!model || !item.problemVars) return
  const values = item.problemVars
  const figures = model.inputs.map(({ key, label, asset, unit }) => ({
    image: picture(asset), label: `${label} · ${fmt(values[key]!)}${unit ? ` ${unit}` : ''}`,
  }))
  const scene = problemScenes[model.label]
  return scene && Object.hasOwn(problemScenes, model.label)
    ? [{ image: `${pictures}actions/${scene[0]}.webp`, label: scene[1], scene: true }, ...figures]
    : figures
}
