import type { GrammarBank, GrammarUnit } from '@/grammaire/curriculum/types'
import readings from './lectures.json'

// Le sélecteur du cours de grammaire et les fiches FLE lisent les mêmes documents.
export function withEncounterReadings(bank: GrammarBank): GrammarBank {
  if (bank.activityId !== 'gram-ex-a1-ce-texte' || bank.level !== 'A1') return bank
  const additions = readings.map<GrammarUnit>(({ id: slug, title, genre, text, questions }, position) => {
    const id = 'enchante-' + slug
    return {
      id, kind: 'reading', genre, prompt: title, text, answers: [],
      source: { path: 'src/fle/enchante/lectures.json', typeId: bank.activityId, position },
      explanation: 'Repérez les informations dans le document.',
      questions: questions.map(([prompt, answer], i) => ({
        id: `${id}-q${i + 1}`, response: 'short', prompt, answers: [answer],
        evidence: [text], explanation: answer,
      })),
    }
  })
  return { ...bank, revision: bank.revision + '-enchante-1', units: [...bank.units, ...additions],
    review: { ...bank.review, humanReview: 'pending', note: '50 lectures supplémentaires pour faire connaissance.' } }
}
