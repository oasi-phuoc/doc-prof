import { fmt } from './column-arith'
import { CFR_DAYS, cfrPrompt, cfrSolution, type CfrGuidedPractice } from './cfr-guided-practice'
import type { MathEditorControl, MathEditorModel } from './libre-constructions'
import type { MathItem } from './types'
import { parseFrNumber } from '@/tpm/libre-parse'

const TYPES = new Set([
  'nombres-groupements', 'nombres-intercaler', 'nombres-groupements-guide', 'nombres-droite-graduee',
  'problemes-addition', 'problemes-soustraction', 'problemes-add-sub', 'problemes-multiplication', 'problemes-division',
  'problemes-melange', 'problemes-donnees-utiles', 'problemes-lire-menu', 'problemes-courts-horaires',
  'problemes-courts-prix', 'problemes-courts-distances', 'multiples-diviseurs', 'fractions-quantite-guidee',
  'decimaux-droite-guide', 'proportion-problemes', 'fonctions-regle', 'fonctions-graphe-tableau',
  'fonctions-proportion-affine', 'fonctions-lire-graphique-guide', 'equations-isoler-guide',
  'figures-nommer-guide', 'figures-angles', 'figures-patrons-cube',
])

export function hasEditableTextExercise(type: string): boolean { return TYPES.has(type) }

type Bound = MathEditorControl & { min: number; max: number; integer: boolean }
const control = (label: string, value: number, min = 0, max = 9999, integer = true): Bound =>
  ({ label, value, min, max, integer })
const choice = (label: string, value: number, options: readonly string[]): Bound =>
  ({ ...control(label, value, 0, options.length - 1), options })

function updatedGuided(cfrGuided: CfrGuidedPractice): Partial<MathItem> {
  return { cfrGuided, prompt: cfrPrompt(cfrGuided), answer: cfrSolution(cfrGuided).join('\n') }
}

export function textExerciseEditor(item: MathItem, type: string): MathEditorModel | undefined {
  function model(controls: Bound[], build: (values: number[]) => Partial<MathItem> | string): MathEditorModel | undefined {
    if (controls.some(({ value }) => !Number.isFinite(value))) return
    return {
      controls,
      change(position, value) {
        const field = controls[position]
        if (!field || !Number.isFinite(value) || value < field.min || value > field.max ||
          field.integer && !Number.isInteger(value)) return 'Saisissez une valeur adaptée à l’exercice.'
        const next = build(controls.map((c, i) => i === position ? value : c.value))
        return typeof next === 'string' ? next : { ...item, ...next }
      },
    }
  }
  if (item.baseTen) {
    const { hundreds, tens, ones } = item.baseTen
    const max = type === 'nombres-groupements' ? 29 : 9
    return model([control('Centaines', hundreds, 0, max), control('Dizaines', tens, 0, max), control('Unités', ones, 0, max)], ([h, t, u]) => {
      const n = h! * 100 + t! * 10 + u!
      return {
        baseTen: { ...item.baseTen, hundreds: h!, tens: t!, ones: u! },
        answer: type === 'nombres-groupements-guide'
          ? `${n} = ${h! * 100} + ${t! * 10} + ${u}` : `${n} unités · ${Math.floor(n / 10)} dizaines complètes`,
      }
    })
  }
  if (item.numberLine) {
    const line = item.numberLine
    return model([
      control('Début de la droite', line.start, -9999, 9999, false), control('Pas de graduation', line.step, 0.01, 1000, false),
      control('Position de la flèche', line.target, 1, line.intervals - 1),
      control('Position du repère affiché', line.labelAt, 1, line.intervals),
    ], ([start, step, target, labelAt]) => {
      if (target === labelAt) return 'Choisissez une graduation différente de celle qui est indiquée.'
      const result = fmt(start! + step! * target!)
      return { numberLine: { ...line, start: start!, step: step!, target: target!, labelAt: labelAt! },
        answer: type === 'decimaux-droite-guide' ? `${result}. Un pas vaut ${fmt(step!)}.` : result }
    })
  }
  if (item.cfrGuided) {
    const p = item.cfrGuided
    switch (p.kind) {
      case 'fraction':
        return model([control('Nombre de jetons', p.total, 1, 90), control('Numérateur', p.numerator, 1, 12),
          control('Dénominateur', p.denominator, 2, 12)], ([total, numerator, denominator]) => {
          if (numerator! > denominator! || total! % denominator!) return 'Les parts doivent être entières et le numérateur ne doit pas dépasser le dénominateur.'
          return updatedGuided({ ...p, total: total!, numerator: numerator!, denominator: denominator! })
        })
      case 'equation':
        return model([control('Coefficient de x', p.coefficient, 1, 30), control('Constante à gauche', p.offset, -99, 99),
          control('Solution x', p.solution, -99, 99)], ([coefficient, offset, solution]) =>
          updatedGuided({ ...p, coefficient: coefficient!, offset: offset!, solution: solution! }))
      case 'graph': {
        const comparing = p.compareWith !== undefined
        const values = p.values.map((value, i) => control(CFR_DAYS[i]!, value, 0, 50))
        return model([...values, choice('Jour de la question', p.day, CFR_DAYS),
          ...(comparing ? [choice('Comparer avec', p.compareWith!, CFR_DAYS)] : [])], (numbers) => {
          const day = numbers[values.length]!
          const compareWith = comparing ? numbers[values.length + 1] : undefined
          if (day === compareWith) return 'Sélectionnez deux jours différents.'
          return updatedGuided({ ...p, values: numbers.slice(0, values.length), day, compareWith })
        })
      }
    }
  }
  if (item.graphPractice) {
    const graph = item.graphPractice
    return model(graph.pairs.map(({ x, y }) => control(`Température à ${x} h`, y, 0, 50)), (values) => {
      const pairs = graph.pairs.map((point, i) => ({ ...point, y: values[i]! }))
      return { graphPractice: { ...graph, pairs }, answer: pairs.map(({ x, y }) => `${x} h : ${y} °C`).join(' · ') }
    })
  }
  if (item.functionPairs?.length && item.functionPairs.length > 1) {
    const pairs = item.functionPairs
    const [first, second] = pairs
    const slope = (second!.y - first!.y) / (second!.x - first!.x)
    const offset = first!.y - slope * first!.x
    const affine = type === 'fonctions-proportion-affine'
    const name = /Prix par (\S+) :/.exec(item.prompt ?? '')?.[1] ?? 'article'
    const plural = /x est le nombre de (\S+)\./.exec(item.prompt ?? '')?.[1] ?? 'articles'
    return model([control(affine ? 'Prix unitaire en CHF' : 'Coefficient de x', slope, affine ? 1 : -99, 99),
      control(affine ? 'Frais fixes en CHF' : 'Ordonnée à l’origine', offset, affine ? 0 : -99, 99)], ([a, b]) => {
      const expression = `y = ${String(a).replace('-', '−')}x${b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)}` : ''}`
      return {
        functionPairs: pairs.map(({ x }) => ({ x, y: a! * x + b! })),
        ...(affine ? { prompt: `Prix par ${name} : ${a} CHF.${b ? ` Frais fixes : ${b} CHF.` : ''} x est le nombre de ${plural}. Donnez le prix y. Est-il proportionnel à x ? Expliquez.` } : {}),
        answer: affine
          ? b ? `Non. ${expression}. C’est une relation affine. Pour x = 0, y vaut ${b} CHF.`
            : `Oui. ${expression}. On multiplie toujours x par ${a}. La droite passe par (0 ; 0).`
          : expression,
      }
    })
  }
  if (item.menuPrices) {
    const menu = item.menuPrices
    const order = /: (.+) × (\d+) et (.+) × (\d+)\./.exec(item.prompt ?? '')
    if (!order) return
    const left = menu.findIndex(({ label }) => order[1] === label)
    const right = menu.findIndex(({ label }) => order[3] === label)
    if (left < 0 || right < 0) return
    return model([...menu.map(({ label, cents }) => control(`${label} en CHF`, cents / 100, 0.05, 999, false)),
      control(`Quantité de ${order[1]}`, Number(order[2]), 1, 20), control(`Quantité de ${order[3]}`, Number(order[4]), 1, 20)], (values) => {
      const prices = menu.map((entry, i) => ({ ...entry, cents: Math.round(values[i]! * 100) }))
      const a = values[prices.length]!
      const b = values[prices.length + 1]!
      const price1 = prices[left]!.cents / 100
      const price2 = prices[right]!.cents / 100
      const total = fmt(a * price1 + b * price2)
      const from = (item.prompt ?? '').split(':')[0]
      const answer = total + ' CHF'
      return {
        menuPrices: prices,
        prompt: `${from} : ${order[1]} × ${a} et ${order[3]} × ${b}. Quel est le total à payer ?`,
        calcAnswer: `${a} × ${fmt(price1)} + ${b} × ${fmt(price2)} = ${total}`, responseAnswer: answer, answer,
      }
    })
  }
  if (type === 'nombres-intercaler') {
    const match = /Entre (\d+) et (\d+)/.exec(item.prompt ?? '')
    if (!match) return
    return model([control('Borne inférieure', Number(match[1])), control('Borne supérieure', Number(match[2]))], ([a, b]) => {
      if (b! - a! < 2) return 'Laissez au moins un entier entre les deux bornes.'
      return { prompt: `Entre ${a} et ${b}. Écrivez un entier.`,
        answer: `${a! + 1}${b! - a! > 2 ? ' (exemple)' : ''}` }
    })
  }
  if (type === 'multiples-diviseurs') {
    const n = Number(/\d+/.exec(item.prompt ?? '')?.[0])
    return model([control('Nombre à décomposer', n, 1)], ([value]) => ({
      prompt: `Quels sont les diviseurs de ${value} ?`,
      answer: Array.from({ length: value! }, (_, i) => i + 1).filter((d) => value! % d === 0).join(' ; '),
    }))
  }
  if (type === 'proportion-problemes') {
    const numbers = ((item.prompt ?? '').match(/\d+(?:[,.]\d+)?/g) ?? []).map((s) => parseFrNumber(s))
    return model([control('Prix initial en CHF', numbers[0]!, 1, 9999, false), control('Réduction en %', numbers[1]!, 0, 100)], ([price, pct]) => {
      const answer = fmt(price! * (1 - pct! / 100)) + ' CHF'
      return { prompt: `Un article coûte ${fmt(price!)} CHF. Pendant les soldes, il est réduit de ${pct} %. Quel est le nouveau prix ?`,
        calcAnswer: `${fmt(price!)} − ${pct} %`, responseAnswer: answer, answer }
    })
  }
  if (item.shapePractice) {
    const shapes = [
      ['triangle', 'Triangle', '3 côtés'], ['carre', 'Carré', '4 côtés égaux et 4 angles droits'],
      ['rectangle', 'Rectangle', '4 angles droits, deux côtés longs et deux côtés courts'],
    ] as const
    const { kind, angle } = item.shapePractice
    return model([choice('Figure', shapes.findIndex(([candidate]) => candidate === kind), shapes.map(([, label]) => label)),
      control('Rotation en degrés', angle, 0, 359)], ([selected, angle]) => {
      const [kind, name, description] = shapes[selected!]!
      return { shapePractice: { kind, angle: angle! }, answer: `${name}. ${description}.` }
    })
  }
}
