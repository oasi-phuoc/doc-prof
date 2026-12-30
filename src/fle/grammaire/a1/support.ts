import { makeBank, type ExerciseCase } from '../model'

// Les listes sont parallèles. Une ligne est une situation, jamais un produit
// cartésien de personnages, de dates ou de lieux.
export function lines(text: string) {
  const items = text
    .trim()
    .split(/[|\n]/)
    .map((s) => s.trim())
  if (items.length !== 50 || items.includes('')) throw Error(items.length + ' entrées pour ' + items[0])
  return items
}
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
export const lower = (s: string) => s[0].toLowerCase() + s.slice(1)
export const vowel = (s: string) => /^[aàâeéèêiîoôuûhœ]/i.test(s)
export const join = (a: string, b: string) => a + (a.endsWith('’') ? '' : ' ') + b
export const people = ['Je', 'Tu', 'Il', 'Nous', 'Vous', 'Elles']
export const subjects = [
  'La voisine',
  'Mon frère',
  'Les enfants',
  'La cheffe',
  'Un ami',
  'Les élèves',
  'Ma mère',
  'Le concierge',
  'Nos voisins',
  'Le médecin',
]
export function person(i: number, verb: string) {
  return (i === 0 && vowel(verb) ? 'J’' : people[i] + ' ') + verb
}
export function forms(words: string, i: number) {
  const list = words.split(' ')
  const answer = list[i]
  return [answer, ...new Set(list.filter((w) => w !== answer))] as [string, string, string, ...string[]]
}

export function task(
  marked: string,
  errors: string[],
  source: string,
  change: string,
  cue: string,
  hint?: string,
  reason?: string,
): ExerciseCase {
  if (!marked.includes('[') || marked.includes('[]')) throw Error(marked)
  return [cue, marked, errors[0], errors[1], source, change, hint, reason]
}
export function context(line: string, row: ExerciseCase): ExerciseCase {
  const [cue, marked, b, c, source, ...rest] = row
  return [line + ' ' + cue, line + ' ' + marked, b, c, line + ' ' + source, ...rest]
}
export function series(
  unit: string,
  rule: string,
  action: string,
  items: string[],
  build: (row: string, i: number) => ExerciseCase,
) {
  return makeBank(unit, rule, action, items.map(build))
}

// Changer le déterminant dans une phrase déjà en contexte.
export const definite = ['le', 'la', 'les', 'l’']
export const indefinite = ['un', 'une', 'des']
export const demo = ['ce', 'cette', 'ces', 'cet']
export const quel = ['quel', 'quelle', 'quels', 'quelles']
export const place = ['au', 'à la', 'aux', 'à l’']
export const part = ['du', 'de la', 'des', 'de l’']
export function noun(row: string) {
  const [tag, ...words] = row.split(' ')
  const name = words.join(' ')
  const g = ['m', 'f', 'p', 'q'].indexOf(tag)
  if (g < 0 || !name) throw Error(row)
  const n = Math.min(g, 2)
  return { name, g, n, d: n < 2 && vowel(name) ? 3 : n, m: g === 0 && vowel(name) ? 3 : n }
}
export function determiner(
  row: string,
  target: string[],
  from: string[],
  change: string,
  hint?: string,
  cue?: string,
): ExerciseCase {
  const [before, slot, after = ''] = row.split('*')
  const { name, g, n, d, m } = noun(slot)
  const get = (set: string[]) => {
    const key = set === quel ? g : set === demo ? m : set.length === 4 ? d : n
    return before ? set[key] : cap(set[key])
  }
  const answer = get(target)
  const start = get(from)
  const marked = before + '[' + answer + ']' + (answer.endsWith('’') ? '' : ' ') + name + after
  const source = before + join(start, name) + after
  const question = target === demo
    ? 'Comment montrer « ' + join(definite[d], name) + ' » avec un démonstratif ?'
    : target === indefinite
      ? 'Comment parler de « ' + name + ' » pour la première fois ?'
      : 'Le lieu ou l’objet est déjà connu. Quel article convient devant « ' + name + ' » ?'
  const errors = target.map((w) => (before ? w : cap(w))).filter((w) => w !== answer)
  return task(
    marked,
    errors,
    source,
    change,
    cue ?? '« ' + source + ' » ' + question,
    hint,
    'On dit « ' +
      join(answer, name) +
      ' ». ' +
      (n === 2
        ? 'Le nom est au pluriel.'
        : d === 3
          ? 'Le nom commence par une voyelle ou un h muet.'
          : n === 0
            ? 'Le nom est masculin.'
            : 'Le nom est féminin.'),
  )
}
