import { fmt } from '../column-arith'
import { calculateProblemFormula, validProblemNumber, type ProblemNumber } from '../fixed-problem-values'
import { int, type Rng } from '../rng'
import type { MathItem } from '../types'
import { additionalProblemMaterial } from './additional-problems'
import additionalScenes from './additional-scenes.json'
import { divisionProblems } from './division'
import { oneOperationProblems, multiplicationProblems } from './one-operation'
import { problemPatterns, type ProblemPattern } from './patterns'
import { problemScenes } from './scenes'
import { addSubtractProblems, addMultiplyProblems, addDivideProblems, subtractMultiplyProblems,
  subtractDivideProblems, multiplyDivideProblems } from './two-operations'

const root = '/lib/images/maths/collections/'
const pictures = `${root}problemes-illustres/`
const signs = ['+', '−', '×', '÷'] as const
const slots = ['a', 'b', 'c', 'd', 'e'] as const
type Values = Record<string, number>
type ProblemContent = Omit<(typeof originalMaterial)[number], 'visual'> & { visual?: string }
const additionalSceneFiles: Readonly<Record<string, readonly string[]>> = additionalScenes

function picture(asset: string) {
  if (asset.startsWith('o/')) return `${pictures}objets/${asset.slice(2)}.webp`
  if (asset.startsWith('q/')) return `${root}comprendre-probleme/${asset.slice(2)}.webp`
  if (asset.startsWith('v/')) return `/lib/images/vocabulaire/${asset.slice(2)}.webp`
  if (asset === 'franc') return `${root}comprendre-probleme/pièce-de-monnaie.webp`
  if (asset.startsWith('personnes/')) return `${pictures}personnages/${asset.slice('personnes/'.length)}.webp`
  return `${pictures}${asset}.webp`
}

const substitute = (text: string, values: Values) =>
  text.replace(/\{([abcder])\}/gu, (_, key: string) => fmt(values[key]!))

const material = [oneOperationProblems, multiplicationProblems, divisionProblems, addSubtractProblems, addMultiplyProblems,
  addDivideProblems, subtractMultiplyProblems, subtractDivideProblems, multiplyDivideProblems]

const originalMaterial = material.flatMap(category => category.trim().split('\n').map(line => {
  const [code, label, visual, prompt, answer, stableId] = line.split('|') as [keyof typeof problemPatterns, string, string, string, string, string?]
  const id = stableId ?? 'illustration-' + label.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
  return { id, label, code, visual, prompt, answer }
}))

function problemModel({ id, label, code, visual, prompt, answer }: ProblemContent, additional = false) {
  const rule: ProblemPattern = problemPatterns[code]
  const assets = visual?.split(',') ?? []
  const inputs = rule.labels.map((label, index) => {
    const key = slots[index]!
    const asset = assets[index] ?? assets[0]
    const unitPattern = new RegExp(`\\{${key}\\} (km|kg|litres?|mètres?|[cd]m|centimètres?|décilitres?|minutes?|heures?|CHF|secondes?)(?![\\p{L}])`, 'u')
    const unit = unitPattern.exec(prompt)?.[1] ?? ''
    const moneyValue = unit === 'CHF'
    const places = rule.integerDivision ? 0 : moneyValue ? 2
      : unit && !/^(?:minutes?|heures?|secondes?)$/u.test(unit) ? 3 : 0
    return { key, label: additional && unit ? `${label} (${unit})` : label, asset, unit, places }
  })
  const operations = signs.filter(sign => rule.steps.some(step => step.includes(sign)))
  return { id, label, code, rule, inputs, prompt, answer, operations, additional }
}

const bank = originalMaterial.map(row => problemModel(row))
const additionalModels = additionalProblemMaterial.map(row => ({ ...problemModel(row, true), family: row.family }))
type Model = ReturnType<typeof problemModel>
const byId = new Map([...bank, ...additionalModels].map(model => [model.id, model]))
export const additionalProblemTitles = new Set(additionalModels.map(({ label }) => label))

function resultPrecision(model: Model) {
  if (/ CHF\b/u.test(model.answer)) return 2
  return / (?:km|kg|litres?|mètres?|[cd]m|centimètres?|décilitres?)\b/u.test(model.answer) ? 3 : 0
}

function build(model: Model, given: Values): MathItem | undefined {
  const { rule, inputs, answer: response, id, label, prompt } = model
  if (inputs.some(({ key, places }) => !validProblemNumber(given[key]!, places))) return
  const values = { ...given }
  const lines: string[] = []
  const division = rule.integerDivision
  const places = Math.max(resultPrecision(model), ...inputs.map(input => input.places))
  for (const [index, step] of rule.steps.entries()) {
    const outcome = calculateProblemFormula(step, values)
    if (!Number.isFinite(outcome) || outcome < 0 || !division && !validProblemNumber(outcome, step.includes('÷') ? resultPrecision(model) : places)) return
    const expression = step.replace(/\b(?:[abcde]|r\d+)\b/g, key => fmt(values[key]!))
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

function problemEntry(model: Model) {
  return {
    id: model.id, label: model.label, operations: model.operations,
    draw(rng: Rng): MathItem {
      const values = model.rule.draw(int(rng, 4, 10), int(rng, 2, 6), int(rng, 2, 6),
        model.inputs.length >= 4 ? int(rng, 2, 6) : 0)
      const given = Object.fromEntries(model.inputs.map(({ key }, index) => [key, values[index]!]))
      const item = build(model, given)
      if (!item) throw new Error(`Données invalides pour le problème ${model.label}.`)
      return item
    },
  }
}

export const illustratedProblemBank = bank.map(problemEntry)
export const additionalProblemBank = additionalModels.map(model => ({ ...problemEntry(model), family: model.family }))

export function isAdditionalProblem(id?: string) {
  return id != null && byId.get(id)?.additional === true
}

export function additionalProblemSequence(item: MathItem) {
  const model = byId.get(item.problemTemplateId ?? '')
  if (!model?.additional || !item.problemVars || !Object.hasOwn(additionalSceneFiles, model.id)) return
  const files = additionalSceneFiles[model.id]!
  const body = substitute(model.prompt, item.problemVars)
  if (item.prompt !== `${model.label}\n${body}`) return
  const statements = body.split('\n')
  const question = statements.pop()!
  if (files.length !== statements.length) return
  return {
    question,
    scenes: statements.map((label, index) => ({
      image: `${pictures}actions/${files[index]!.includes('/') ? files[index] : `nouveaux-problemes/${files[index]}`}.webp`,
      label, scene: true as const,
    })),
  }
}

export function illustratedProblemNumberSource(item: MathItem) {
  const model = byId.get(item.problemTemplateId ?? '')
  if (!model || !item.problemVars) return
  const controls: ProblemNumber[] = model.inputs.map(({ key, label, places, unit }) => ({ key, label, places, money: unit === 'CHF' }))
  return { controls, values: item.problemVars, build: (values: Values) => build(model, values) }
}

export function authoredProblemIllustrations(item: MathItem) {
  const model = byId.get(item.problemTemplateId ?? '')
  if (!model || model.additional || !item.problemVars) return
  const values = item.problemVars
  const figures = model.inputs.flatMap(({ key, label, asset, unit }) => asset ? [{
    image: picture(asset), label: `${label} · ${fmt(values[key]!)}${unit ? ` ${unit}` : ''}`,
  }] : [])
  const scene = problemScenes[model.label]
  return scene && Object.hasOwn(problemScenes, model.label)
    ? [{ image: `${pictures}actions/${scene[0]}.webp`, label: scene[1], scene: true }, ...figures]
    : figures
}
