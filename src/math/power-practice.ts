import { fmt } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const POWER_SQUARES = 'puissances-carres-images'
export const POWER_CUBES = 'puissances-cubes-images'
export const POWER_NOTATION = 'puissances-produit-puissance'
export const POWER_MISSING = 'puissances-completer'
export const POWER_ROOT_BOUNDS = 'puissances-encadrer-racine'
export const ROOTS_TOPIC = 'racines'
export const ROOT_SQUARES = 'racines-carrees-images'
export const ROOT_CUBES = 'racines-cubiques'
export const PRIORITIES_TOPIC = 'priorites-operatoires'
export const PRIORITIES_EXERCISE = 'puissances-priorite'
export const PRIORITIES_THEORY = 'math-theorie-puissances-priorites'

export const POWER_NOTATION_VARIANTS = { puissance: 'Écrire la puissance', produit: 'Écrire le produit' } as const
export const POWER_MISSING_VARIANTS = { base: 'Trouver la base', exposant: 'Trouver l’exposant' } as const

export type PowerPractice =
  | { kind: 'square'; side: number; root: boolean }
  | { kind: 'cube'; side: number }
  | { kind: 'notation'; base: number; exponent: number; expand: boolean }
  | { kind: 'missing'; base: number; exponent: number; missing: keyof typeof POWER_MISSING_VARIANTS }
  | { kind: 'root-bounds'; radicand: number }
  | { kind: 'cube-root'; result: number }

const exercises = {
  [POWER_SQUARES]: { label: 'Carrés en images', count: 8, columns: 2 },
  [ROOT_SQUARES]: { label: 'Racines carrées en images', count: 8, columns: 2 },
  [ROOT_CUBES]: { label: 'Calculer une racine cubique', count: 8, columns: 2 },
  [POWER_CUBES]: { label: 'Cubes en couches', count: 4, columns: 2 },
  [POWER_NOTATION]: { label: 'Du produit à la puissance', count: 8, columns: 2 },
  [POWER_MISSING]: { label: 'Compléter une puissance', count: 6, columns: 2 },
  [POWER_ROOT_BOUNDS]: { label: 'Encadrer une racine carrée', count: 6, columns: 2 },
} as const

export function isPowerPractice(type: string): type is keyof typeof exercises {
  return Object.hasOwn(exercises, type)
}

export function powerPracticeInstruction(type: keyof typeof exercises, variant?: string): string {
  switch (type) {
    case POWER_SQUARES:
      if (variant !== 'racine') return 'Comptez les cases sur un côté du carré. Calculez le nombre total de cases.'
      return 'Retrouvez la longueur du côté du carré. Écrivez la racine carrée du nombre de cases.'
    case ROOT_SQUARES:
      return 'Retrouvez la longueur du côté du carré. Écrivez la racine carrée du nombre de cases.'
    case ROOT_CUBES:
      return 'Trouvez le nombre qui donne le nombre sous la racine quand on l’utilise trois fois comme facteur.'
    case POWER_CUBES:
      return 'Comptez les cubes dans une couche, puis le nombre de couches. Écrivez le nombre total de cubes sous forme de puissance, puis calculez.'
    case POWER_NOTATION:
      return variant === 'produit'
        ? 'Écrivez chaque puissance sous forme de produit de facteurs égaux, puis calculez.'
        : 'Écrivez chaque produit sous forme de puissance, puis calculez.'
    case POWER_MISSING:
      return variant === 'exposant' ? 'Trouvez l’exposant qui donne le résultat indiqué.' : 'Trouvez la base qui donne le résultat indiqué.'
    case POWER_ROOT_BOUNDS:
      return 'Repérez les deux carrés parfaits consécutifs qui encadrent le nombre sous la racine. Écrivez les deux entiers qui encadrent la racine carrée.'
  }
}

export const powerPracticeTypes: ExerciseType[] = Object.entries(exercises).map(([id, { label, count, columns }]) => {
  const instruction = powerPracticeInstruction(id as keyof typeof exercises)
  return {
    id, topic: [ROOT_SQUARES, ROOT_CUBES, POWER_ROOT_BOUNDS].includes(id) ? ROOTS_TOPIC : 'puissances', label, description: instruction, instruction, visual: 'texte',
    preferredCount: count, preferredColumns: columns, maxCount: 12, supportsNumberRange: false,
  }
})

export function powerNotation(base: number, exponent: number): string {
  return fmt(base) + String(exponent).replace(/\d/g, digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(digit)]!)
}

export function powerProduct(base: number, exponent: number): string {
  return Array.from({ length: exponent }, () => fmt(base)).join(' × ')
}

export function powerPracticeAnswer(exercise: PowerPractice): string {
  switch (exercise.kind) {
    case 'square':
      return exercise.root ? `√${exercise.side ** 2} = ${exercise.side}`
        : `${powerNotation(exercise.side, 2)} = ${exercise.side ** 2}`
    case 'cube':
      return `${exercise.side ** 2} par couche · ${exercise.side} couches · ${powerNotation(exercise.side, 3)} = ${exercise.side ** 3}`
    case 'notation':
      return `${powerProduct(exercise.base, exercise.exponent)} = ${powerNotation(exercise.base, exercise.exponent)} = ${fmt(exercise.base ** exercise.exponent)}`
    case 'missing':
      return String(exercise.missing === 'base' ? exercise.base : exercise.exponent)
    case 'root-bounds': {
      const lower = Math.floor(Math.sqrt(exercise.radicand))
      return `${lower} < √${exercise.radicand} < ${lower + 1}`
    }
    case 'cube-root': return String(exercise.result)
  }
}

export function drawPowerSquares(count: number, rng: Rng, kept: MathItem[] = [], previous: MathItem[] = []): MathItem[] {
  const used = new Set(kept.map(({ worksheetPractice }) => worksheetPractice?.power)
    .flatMap(power => power?.kind === 'square' ? [power.side] : []))
  // Les séries personnalisées de plus de neuf questions peuvent aller jusqu’à 13².
  const sides = Array.from({ length: Math.max(9, count + kept.length) }, (_, i) => i + 2)
  const available = shuffle(rng, sides.filter(side => !used.has(side)))
  previous.forEach(({ worksheetPractice }, index) => {
    const old = worksheetPractice?.power
    if (old?.kind !== 'square' || available[index] !== old.side || available.length < 2) return
    const other = (index + 1) % available.length
    ;[available[index], available[other]] = [available[other]!, available[index]!]
  })
  return available.slice(0, count).map(side => {
    const power = { kind: 'square', side, root: false } as const
    return { layout: 'picture-math', hideItemNumber: true, worksheetPractice: { power }, answer: powerPracticeAnswer(power) }
  })
}

export function powerPracticeItems(type: keyof typeof exercises, count: number, rng: Rng, level: Difficulty, variant?: string): MathItem[] {
  if (type === POWER_SQUARES && variant !== 'racine') return drawPowerSquares(Math.min(count, 12), rng)
  const squareSides = type === ROOT_SQUARES || type === POWER_SQUARES
    ? shuffle(rng, Array.from({ length: Math.max(9, Math.min(count, 12)) }, (_, i) => i + 2)) : []
  const cubeSides = shuffle(rng, [2, 3, 4, 5])
  const powers = type === POWER_NOTATION ? shuffle(rng, Array.from({ length: level === 'facile' ? 5 : 8 }, (_, i) =>
    Array.from({ length: level === 'facile' ? 3 : 4 }, (_, j) => ({ base: i + 2, exponent: j + 2 }))).flat()) : []
  const cubeRoots = type === ROOT_CUBES ? shuffle(rng, Array.from({ length: level === 'avance' ? 25 : 13 }, (_, i) => level === 'avance' ? i - 12 : i)) : []
  return Array.from({ length: Math.min(count, 12) }, (_, index): MathItem => {
    let power: PowerPractice
    switch (type) {
      case POWER_SQUARES:
      case ROOT_SQUARES:
        power = { kind: 'square', side: squareSides[index % squareSides.length]!, root: type === ROOT_SQUARES || variant === 'racine' }
        break
      case POWER_CUBES:
        power = { kind: 'cube', side: cubeSides[index % cubeSides.length]! }
        break
      case POWER_NOTATION:
        power = { kind: 'notation', ...powers[index]!, expand: variant === 'produit' }
        break
      case POWER_MISSING:
        power = { kind: 'missing', base: int(rng, 2, 7), exponent: int(rng, 2, level === 'facile' ? 4 : 5),
          missing: variant === 'exposant' ? 'exposant' : 'base' }
        break
      case POWER_ROOT_BOUNDS: {
        const lower = int(rng, 1, level === 'facile' ? 8 : 15)
        power = { kind: 'root-bounds', radicand: lower ** 2 + int(rng, 1, lower * 2) }
        break
      }
      case ROOT_CUBES:
        power = { kind: 'cube-root', result: cubeRoots[index]! }
        break
    }
    return { layout: 'picture-math', worksheetPractice: { power }, answer: powerPracticeAnswer(power),
      ...(power.kind === 'square' && { hideItemNumber: true }) }
  })
}
