import type { GrammarBank, GrammarUnit } from '@/grammaire/curriculum/types'
import meetings from './lectures.json'
import purchases from '../achats/lectures.json'

// Le sélecteur du cours de grammaire et les fiches FLE lisent les mêmes documents.
function addReadings(bank: GrammarBank, category: string, readings: typeof meetings, note: string): GrammarBank {
  if (bank.activityId !== 'gram-ex-a1-ce-texte' || bank.level !== 'A1') return bank
  const additions = readings.map<GrammarUnit>(({ id: slug, title, genre, text, questions }, position) => {
    const id = category + '-' + slug
    return {
      id, kind: 'reading', genre, prompt: title, text, answers: [],
      source: { path: `src/fle/${category}/lectures.json`, typeId: bank.activityId, position },
      explanation: 'Repérez les informations dans le document.',
      questions: questions.map(([prompt, answer], i) => ({
        id: `${id}-q${i + 1}`, response: 'short', prompt, answers: [answer],
        evidence: [text], explanation: answer,
      })),
    }
  })
  return { ...bank, revision: bank.revision + '-' + category + '-1', units: [...bank.units, ...additions],
    review: { ...bank.review, humanReview: 'pending', note } }
}

export const withEncounterReadings = (bank: GrammarBank) =>
  addReadings(bank, 'enchante', meetings, '50 lectures supplémentaires pour faire connaissance.')

export const withShoppingReadings = (bank: GrammarBank) =>
  addReadings(bank, 'achats', purchases, '50 lectures supplémentaires sur les achats et les demandes polies.')
