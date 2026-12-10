import { additionalProblemContexts } from './illustrated-problems/additional-contexts'
import legacyWording from './problem-wording-previous.json'

const previousOriginalTitles: Readonly<Record<string, string>> = legacyWording.previousTitles
const previousAdditionalTitle = 'Tenues de l’équipe de course'
const currentAdditionalTitle = 'Tenues des coureurs'
const previousOriginal = new Map(Object.entries(legacyWording.original))
const previousAdditional = new Map(Object.entries(legacyWording.additional))

// Keep seeded selections stable when an editorial change renames an exercise.
export function previousProblemLabel(id: string, label: string) {
  if (Object.hasOwn(previousOriginalTitles, id)) return previousOriginalTitles[id]!
  return id.startsWith('probleme-') && id.endsWith('-46')
    ? label.replace(currentAdditionalTitle, previousAdditionalTitle)
    : label
}

export const previousProblemTitles = Object.values(previousOriginalTitles)
export const previousAdditionalTitlePrefix = previousAdditionalTitle + ' · '

const numbers = /\d+(?:[\u00a0\u202f ]\d{3})*(?:[,.]\d+)?/gu
const numberShape = (text: string) => text.replace(numbers, '#')
const comparisonNumbers = (text: string) =>
  Array.from(text.matchAll(numbers), match => Number(match[0].replace(/[\u00a0\u202f ]/gu, '').replace(',', '.')))

export function sameProblemQuantities(before: string, after: string) {
  const first = comparisonNumbers(before)
  const second = comparisonNumbers(after)
  return first.length === second.length && first.every((value, index) => value === second[index])
}

export function previousProblemWording(id: string, title: string) {
  const original = previousOriginal.get(id)
  if (original) return { prompt: original[0]!, response: original[1]! }

  const additional = /^probleme-(objets|budget|temps)-([a-z]+)-(\d+)$/u.exec(id)
  if (!additional) return
  const context = additionalProblemContexts[Number(additional[3]) - 1]
  const historical = previousAdditional.get(`${additional[1]}-${additional[2]}`)
  if (!context || !historical) return
  const oldTitle = previousProblemLabel(id, title)
  const body = historical[0]!.replaceAll('<lieu>', context.place)
    .replaceAll('<objets>', context.objects).replaceAll('<tâche>', context.task)
  return {
    prompt: `${oldTitle}\n${body}`.replace(/\{[abcde]\}/gu, '#'),
    response: historical[1]!.replace(/\{r\}/gu, '#'),
  }
}

export function matchesProblemWording(text: string, historical: string) {
  return numberShape(text) === historical
}
