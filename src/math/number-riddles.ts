import { shuffle, type Rng } from './rng'

type Digits = { n: number; h: number; t: number; u: number }
type Clue = { text: string; matches: (digits: Digits) => boolean }
type ClueFor = (digits: Digits) => Clue

const digits = (n: number): Digits => ({ n, h: Math.floor(n / 100), t: Math.floor(n / 10) % 10, u: n % 10 })
const exact = (key: 'h' | 't' | 'u', place: string): ClueFor =>
  given => ({ text: `Mon chiffre des ${place} est ${given[key]}.`, matches: candidate => candidate[key] === given[key] })
const units = exact('u', 'unités')
const tens = exact('t', 'dizaines')
const hundreds = exact('h', 'centaines')
const parity: ClueFor = given => ({
  text: given.u % 2 === 0 ? 'Je suis pair.' : 'Je suis impair.',
  matches: candidate => candidate.u % 2 === given.u % 2,
})
const sum: ClueFor = given => ({
  text: `La somme de mes chiffres est ${given.h + given.t + given.u}.`,
  matches: candidate => candidate.h + candidate.t + candidate.u === given.h + given.t + given.u,
})
const gap: ClueFor = given => ({
  text: `L’écart entre mes chiffres des unités et des dizaines est ${Math.abs(given.u - given.t)}.`,
  matches: candidate => Math.abs(candidate.u - candidate.t) === Math.abs(given.u - given.t),
})
const multiple: ClueFor = given => ({
  text: given.n % 5 === 0 ? 'Je suis un multiple de 5.' : 'Je ne suis pas un multiple de 5.',
  matches: candidate => (candidate.n % 5 === 0) === (given.n % 5 === 0),
})
const unitAndTen: ClueFor = given => {
  const relation = given.u === given.t ? '=' : given.u > given.t ? '>' : '<'
  return {
    text: relation === '=' ? 'Mes chiffres des unités et des dizaines sont identiques.'
      : `Mon chiffre des unités est plus ${relation === '>' ? 'grand' : 'petit'} que celui des dizaines.`,
    matches: ({ u, t }) => relation === '=' ? u === t : relation === '>' ? u > t : u < t,
  }
}
const firstAndLast: ClueFor = given => {
  const same = given.h === given.u
  return {
    text: `Mes chiffres des centaines et des unités sont ${same ? 'identiques' : 'différents'}.`,
    matches: ({ h, u }) => (h === u) === same,
  }
}
const hundredsAndTens: ClueFor = given => ({
  text: given.h === given.t ? 'Les chiffres de mes centaines et de mes dizaines sont identiques.'
    : `Mon chiffre des centaines est plus ${given.h > given.t ? 'grand' : 'petit'} que celui des dizaines.`,
  matches: ({ h, t }) => Math.sign(h - t) === Math.sign(given.h - given.t),
})
const middle: ClueFor = given => ({
  text: `Je suis ${given.n % 100 < 50 ? 'dans la première' : 'dans la seconde'} moitié de ma centaine.`,
  matches: ({ n }) => (n % 100 < 50) === (given.n % 100 < 50),
})
const digitsProduct: ClueFor = given => ({
  text: `Le produit de mes chiffres des unités et des dizaines est ${given.t * given.u}.`,
  matches: candidate => candidate.t * candidate.u === given.t * given.u,
})

type Model = { size: 2 | 3; clues: readonly ClueFor[]; choose?: (digits: Digits) => boolean }
const models: readonly Model[] = [
  { size: 2, clues: [units, unitAndTen], choose: ({ u, t }) => u > t },
  { size: 3, clues: [firstAndLast, hundredsAndTens, parity], choose: ({ h, u, t }) => h === u && t > h && u % 2 === 0 },
  { size: 3, clues: [hundredsAndTens, unitAndTen, parity], choose: ({ h, t, u }) => h > t && u > t && u % 2 === 1 },
  { size: 2, clues: [tens, parity, gap] },
  { size: 2, clues: [sum, units] },
  { size: 2, clues: [sum, tens] },
  { size: 2, clues: [unitAndTen, sum] },
  { size: 2, clues: [tens, multiple] },
  { size: 2, clues: [digitsProduct, unitAndTen] },
  { size: 2, clues: [digitsProduct, parity, gap] },
  { size: 2, clues: [gap, units, multiple] },
  { size: 2, clues: [sum, multiple, parity] },
  { size: 2, clues: [gap, unitAndTen, tens] },
  { size: 3, clues: [hundreds, tens, parity] },
  { size: 3, clues: [hundreds, units, middle] },
  { size: 3, clues: [hundreds, sum, unitAndTen] },
  { size: 3, clues: [hundreds, firstAndLast, gap] },
  { size: 3, clues: [tens, firstAndLast, sum] },
  { size: 3, clues: [units, firstAndLast, hundredsAndTens] },
  { size: 3, clues: [units, sum, hundredsAndTens] },
  { size: 3, clues: [middle, tens, sum] },
  { size: 3, clues: [middle, sum, parity] },
  { size: 3, clues: [tens, gap, hundredsAndTens] },
  { size: 3, clues: [hundreds, digitsProduct, multiple] },
  { size: 3, clues: [firstAndLast, digitsProduct, unitAndTen] },
]

const candidates = Array.from({ length: 990 }, (_, index) => digits(index + 10))

export const NUMBER_RIDDLE_MAX_QUESTIONS = 8
export const NUMBER_RIDDLE_INSTRUCTION = 'Lis les indices. Entoure le seul nombre qui convient.'

export function numberRiddleOrder(rng: Rng): number[] {
  return shuffle(rng, Array.from({ length: models.length }, (_, index) => index))
}

export function numberRiddle(rng: Rng, index: number, requestedNumber?: number) {
  const requestedSize = requestedNumber === undefined ? undefined : requestedNumber < 100 ? 2 : 3
  const model = requestedSize && models[index]?.size !== requestedSize
    ? models.find(candidate => candidate.size === requestedSize)!
    : models[index]!
  const pool = shuffle(rng, candidates.filter(({ n }) => (n < 100 ? 2 : 3) === model.size))
  const secret = requestedNumber === undefined ? pool.find(digits => !model.choose || model.choose(digits))! : digits(requestedNumber)
  const clues = model.clues.map(clue => clue(secret))
  const score = (candidate: Digits) => clues.filter(clue => clue.matches(candidate)).length
  const distractors = pool.map(candidate => ({ candidate, score: score(candidate) }))
    .filter(entry => entry.score < clues.length)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ candidate }) => candidate.n)
  const otherSize = shuffle(rng, candidates.filter(({ n }) => (n < 100 ? 2 : 3) !== model.size)).slice(0, 2)
  return {
    kind: 'group' as const,
    riddle: true as const,
    riddleModel: models.indexOf(model),
    clues: [model.size === 2 ? 'J’ai deux chiffres.' : 'J’ai trois chiffres.', ...clues.map(clue => clue.text)],
    options: shuffle(rng, [secret.n, ...distractors, ...otherSize.map(({ n }) => n)]).map(value => ({ text: String(value), match: value === secret.n })),
  }
}
