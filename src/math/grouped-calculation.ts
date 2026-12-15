import { exponentText, writeRational, type Rational } from './rational-calculation'

export const closingGroup = { '(': ')', '[': ']', '{': '}' } as const
export type OpeningGroup = keyof typeof closingGroup
export type CalculationOperator = '+' | '−' | '×' | '÷'
export type CalculationValue = { kind: 'value'; value: Rational; display?: string }
export type Calculation = CalculationValue
  | { kind: 'operation'; op: CalculationOperator; left: Calculation; right: Calculation }
  | { kind: 'power'; base: Calculation; exponent: 2 | 3 }
  | { kind: 'group'; opening: OpeningGroup; child: Calculation }

function isOpeningGroup(token: string): token is OpeningGroup {
  return Object.hasOwn(closingGroup, token)
}

export function parseCalculation(pattern: string, values: Readonly<Record<string, CalculationValue>>): Calculation {
  const tokens = [...pattern.replace(/\s/g, '')]
  let cursor = 0

  function factor(): Calculation {
    const token = tokens[cursor++] ?? ''
    let node: Calculation
    if (isOpeningGroup(token)) {
      node = { kind: 'group', opening: token, child: expression() }
      if (tokens[cursor++] !== closingGroup[token]) throw new Error(`Groupe mal fermé dans ${pattern}`)
    } else {
      const value = values[token]
      if (!value) throw new Error(`Valeur inconnue dans ${pattern}`)
      node = value
    }
    const suffix = tokens[cursor]
    if (suffix === '²' || suffix === '³') {
      cursor++
      node = { kind: 'power', base: node, exponent: suffix === '²' ? 2 : 3 }
    }
    return node
  }

  function products(): Calculation {
    let node = factor()
    while (tokens[cursor] === '×' || tokens[cursor] === '÷') {
      node = { kind: 'operation', op: tokens[cursor++] as CalculationOperator, left: node, right: factor() }
    }
    return node
  }

  function expression(): Calculation {
    let node = products()
    while (tokens[cursor] === '+' || tokens[cursor] === '−') {
      node = { kind: 'operation', op: tokens[cursor++] as CalculationOperator, left: node, right: products() }
    }
    return node
  }

  const node = expression()
  if (cursor !== tokens.length) throw new Error(`Expression incomplète dans ${pattern}`)
  return node
}

export function displayCalculation(node: Calculation, format = writeRational): string {
  function display(part: Calculation, inline = false): string {
    switch (part.kind) {
      case 'value': {
        const value = part.display ?? format(part.value)
        return inline && /^[−-]/.test(value) ? `(${value})` : value
      }
      case 'group': return `${part.opening}${display(part.child)}${closingGroup[part.opening]}`
      case 'power': {
        const fraction = part.base.kind === 'value' && display(part.base).includes('/')
        const base = fraction ? `(${display(part.base)})` : display(part.base, true)
        return `${base}${exponentText(part.exponent)}`
      }
      case 'operation': return `${display(part.left, true)} ${part.op} ${display(part.right, true)}`
    }
  }
  return display(node)
}
