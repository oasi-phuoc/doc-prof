import { fmt } from './column-arith'
import { fixedProblemFormulas } from './fixed-problem-formulas'
import type { MathItem } from './types'

const numberWords = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze',
  'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt']
const numberTokens = new RegExp(
  `(?<![\\p{L}\\d-])(?:\\d+(?:[ \\u202f\\u00a0]\\d{3})*(?:,\\d+)?|(?:${numberWords.slice(2).join('|')})(?![\\p{L}\\d-]))`, 'giu')
export function validProblemNumber(value: number, places: number) {
  const scaled = value * 10 ** places
  return Number.isFinite(value) && value >= 0 && Math.abs(scaled - Math.round(scaled)) < 1e-7
}

const variables = (formula: string) => formula.match(/\b[a-z]\b|r\d+/g) ?? []
const decimalUnit = /^(?:CHF\b|francs?\b|centimes?\b|euros?\b|km\b|cm\b|mm\b|m\b|kg\b|g\b|litres?\b|mètres?\b)/iu
const moneyUnit = /^(?:CHF\b|francs?\b|centimes?\b|euros?\b)/iu
const numeric = (text: string) => {
  const word = numberWords.indexOf(text.toLowerCase())
  return word >= 0 ? word : Number(text.replace(/\s/gu, '').replace(',', '.'))
}

export type ProblemNumber = { key: string; label: string; places: number; money?: boolean; min?: number; max?: number }

export function calculateProblemFormula(formula: string, values: Record<string, number>): number {
  const tokens = formula.match(/r\d+|[a-z]+|[+−×÷(),]/gu) ?? []
  let position = 0
  const atom = (): number => {
    const token = tokens[position++]
    if (token !== '(' && tokens[position] !== '(') return values[token ?? ''] ?? NaN
    if (token !== '(') position++
    const args = [sum()]
    while (tokens[position] === ',') {
      position++
      args.push(sum())
    }
    if (tokens[position++] !== ')') return NaN
    if (token === 'min') return Math.min(...args)
    if (token === 'max') return Math.max(...args)
    if (token === 'floor') return Math.floor(args[0]!)
    if (token === 'ceil') return Math.ceil(args[0]!)
    return args[0]!
  }
  const product = () => {
    let result = atom()
    while (tokens[position] === '×' || tokens[position] === '÷') {
      const op = tokens[position++]
      const next = atom()
      result = op === '×' ? result * next : result / next
    }
    return result
  }
  const sum = () => {
    let result = product()
    while (tokens[position] === '+' || tokens[position] === '−') {
      const op = tokens[position++]
      const next = product()
      result = op === '+' ? result + next : result - next
    }
    return result
  }
  const result = sum()
  return position === tokens.length ? Number(result.toFixed(8)) : NaN
}

function solve(formulas: string[], givens: Record<string, number>) {
  const values = { ...givens }
  const outcomes = formulas.map((formula, i) => {
    const result = calculateProblemFormula(formula, values)
    values[`r${i + 1}`] = result
    return result
  })
  return { values, outcomes }
}

function conditionalResponse(title: string, v: Record<string, number>): string | undefined {
  const [first, second, third] = [v.r1!, v.r2!, v.r3!]
  const balance = (value: number) => value >= 0 ? `Il reste ${fmt(value)} francs.` : `Il manque ${fmt(-value)} francs.`
  switch (title) {
    case 'Une partie de bowling':
      return first === 0 ? 'Yara et Alix ont le même nombre de points.'
        : `${first > 0 ? 'Alix' : 'Yara'} gagne avec ${fmt(Math.abs(first))} points d’avance.`
    case 'Deux commandes de bonbons':
      return first === second ? 'Léa et Max ont le même nombre de bonbons.'
        : `${first > second ? 'Léa' : 'Max'} a le plus de bonbons. Il y en a ${fmt(Math.max(first, second))}.`
    case 'Albums de photos': {
      const totals = [first, second, third]
      const leaders = ['A', 'B', 'C'].filter((_, i) => totals[i] === Math.max(...totals)).join(' et ')
      return leaders.length === 1 ? `L’album ${leaders} a le plus de photos.`
        : `Les albums ${leaders} sont à égalité avec ${fmt(Math.max(...totals))} photos chacun.`
    }
    case 'Sortie au zoo': return `${second >= 0 ? 'Oui.' : 'Non.'} ${balance(second)}`
    case 'École et piscine': return `${second <= 0 ? 'Oui.' : 'Non.'} ${balance(-second)}`
    case 'Au musée et au goûter':
      return first >= second ? `Oui. Il reste ${fmt(first)} francs avant l’achat des glaces.`
        : `Non. Il manque ${fmt(second - first)} francs pour acheter les glaces après la visite.`
    case 'Des barrières à l’étang':
      return second === 0 ? 'Les barrières Nord et Est ont la même longueur.'
        : `La barrière ${second > 0 ? 'Nord' : 'Est'} est plus longue de ${fmt(Math.abs(second))} m.`
    case 'Répartir les places': return `Il faut ${fmt(first)} minibus au minimum.`
    case 'Trier les vignettes': return `Elle remplit ${fmt(first)} pages. Il reste ${fmt(second)} vignettes.`
    case 'Jus de fruits': return `Le prix du pack de ${fmt(v.e!)} bouteilles est inconnu.`
    case 'Bandes dessinées': return `${fmt(v.c!)} BD coûtent ${fmt(second)} francs.`
  }
}

export function compileFixedProblem(item: MathItem, id: string) {
  const [title = '', ...parts] = (item.prompt ?? '').split('\n')
  const formula = fixedProblemFormulas[title]
  if (!formula) return
  const prompts = parts.join('\n')
  const formulas = formula.split('; ')
  const used = new Set(variables(formula))
  const numberMatches = Array.from(prompts.matchAll(numberTokens))
  const initial: Record<string, number> = {}
  const controls: ProblemNumber[] = []
  numberMatches.forEach((match, index) => {
    const key = String.fromCharCode(97 + index)
    initial[key] = numeric(match[0])
    if ((!used.has(key) && title !== 'La toise') || (title === 'Une douzaine' && key === 'a')) return
    const after = prompts.slice(match.index + match[0].length)
    const suffix = /^\s*([\p{L}’ -]+)/u.exec(after)?.[1]?.trim() ?? ''
    const description = title === 'Deux séries de sauts' ? (key === 'a' ? 'Sauts avant la pause' : 'Sauts après la pause')
      : suffix.split(/\s+/u).slice(0, 3).join(' ')
    const money = moneyUnit.test(suffix) || title === 'Comparer des ordinateurs'
    const places = money ? 2
      : decimalUnit.test(suffix) || !Number.isInteger(initial[key]) ? 3 : 0
    controls.push({ key, label: title === 'Deux séries de sauts' ? description : `Donnée ${controls.length + 1}${description ? ` · ${description}` : ''}`, places, money })
  })
  if (!controls.length) return
  const baseline = solve(formulas, initial).outcomes
  const answerText = item.responseAnswer ?? item.answer
  const resultToken = Array.from(answerText.matchAll(numberTokens)).find(match => numeric(match[0]) === baseline.at(-1))
  const wholeResult = resultToken && !decimalUnit.test(answerText.slice(resultToken.index + resultToken[0].length).trim())
  const build = (edits: Record<string, number>): MathItem | undefined => {
    const givens = { ...initial, ...edits }
    if (!controls.every(({ key, places }) => validProblemNumber(givens[key]!, places))) return
    const unchanged = controls.every(({ key }) => givens[key] === initial[key])
    const base = { ...item, problemTemplateId: id, problemVars: givens,
      problemVarDefs: controls.map(({ key, label }) => ({ key, label, editOn: 'both' as const })) }
    if (unchanged) return base
    const { values, outcomes } = solve(formulas, givens)
    const result = outcomes.at(-1)!
    const customResponse = conditionalResponse(title, values)
    if (!outcomes.every(Number.isFinite) || (!customResponse && outcomes.some(value => value < 0)) ||
        (wholeResult && !Number.isInteger(result)) || (!customResponse && !resultToken)) return
    const answerSuffix = resultToken ? answerText.slice(resultToken.index + resultToken[0].length) : ''
    const responseAnswer = customResponse ?? (title === 'Deux séries de sauts' ? `Sofia fait ${fmt(result)} saut${result > 1 ? 's' : ''}.`
      : answerText.slice(0, resultToken!.index) + fmt(result) + answerSuffix)
    let position = 0
    const adjusted = title === 'Deux séries de sauts'
      ? `Sofia fait ${fmt(givens.a!)} saut${givens.a! > 1 ? 's' : ''}.\nAprès la pause, elle en fait encore ${fmt(givens.b!)}.\n${parts.at(-1)}`
      : prompts.replace(numberTokens, (token) => {
        const key = String.fromCharCode(97 + position++)
        return givenChanged(key, givens, initial) ? fmt(givens[key]!) : token
      })
    const expressions = formulas.map((expression, i) => {
      if (title === 'Répartir les places') return `${fmt(givens.a!)} ÷ ${fmt(givens.b!)} → ${fmt(result)} minibus au minimum`
      if (title === 'Trier les vignettes') return i === 0
        ? `${fmt(givens.a!)} ÷ ${fmt(givens.b!)} → ${fmt(outcomes[0]!)} pages complètes`
        : `${fmt(givens.a!)} − ${fmt(outcomes[0]!)} × ${fmt(givens.b!)} = ${fmt(result)}`
      return `${expression.replace(/\b(?:r\d+|[a-z])\b/g, key => fmt(values[key]!))
        .replace('max(', 'maximum (').replace('min(', 'minimum (')} = ${fmt(outcomes[i]!)}`
    })
    const adjustedTitle = title === 'Dix sachets de ballons' && givenChanged('a', givens, initial) ? 'Sachets de ballons'
      : title === 'Dix paquets de pailles' && givenChanged('b', givens, initial) ? 'Paquets de pailles' : title
    return { ...base, prompt: `${adjustedTitle}\n${adjusted}`, calcAnswer: expressions.join('\n'), responseAnswer, answer: responseAnswer }
  }
  return { controls, build, original: build(initial)! }
}

function givenChanged(key: string, givens: Record<string, number>, initial: Record<string, number>) {
  return givens[key] !== initial[key]
}
