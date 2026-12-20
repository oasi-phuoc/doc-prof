import { additionalPractice } from '@/fle/parcours/notions'
import data from './data/fle-practice.json'
import type { GrammarBank, GrammarLevel } from './types'

// Une ligne source contient la phrase, la solution, deux distracteurs et l'explication.
// Le générateur mélange les choix après le tirage, sans modifier la solution.
export const flePracticeBanks = [...data, ...additionalPractice].map<GrammarBank>(series => {
  const activityId = `gram-ex-${series.subthemeId}-curriculum-fle-${series.sheet}`
  return {
    schemaVersion: 1, revision: `fle-${series.sheet}-1`,
    activityId, subthemeId: series.subthemeId, topic: series.topic,
    level: series.level as GrammarLevel, label: series.label, objective: series.objective,
    editorialStatus: 'reviewed',
    review: { reviewer: 'Codex', date: '2026-12-17', humanReview: 'pending', note: 'Vérification en classe à faire.' },
    presentations: ['choice'],
    instructions: { choice: 'Coche la bonne réponse pour compléter la phrase.' },
    units: series.questions.map(([phrase, answer, second, third, explanation], position) => ({
      id: `fle-${series.sheet}-${position + 1}`,
      kind: 'completion', prompt: phrase.replace('…', '___'), answers: [answer], explanation,
      options: [answer, second, third].map((text, i) => ({ id: String(i + 1), text })),
      source: { path: additionalPractice.includes(series) ? 'src/fle/parcours/notions.ts' : 'src/grammaire/curriculum/data/fle-practice.json', typeId: activityId, position, partition: 'fle' },
    })),
  }
})
