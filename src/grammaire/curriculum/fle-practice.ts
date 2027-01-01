import { a2Lesson } from '@/fle/grammaire/a2'
import { a1Lesson } from '@/fle/grammaire/a1'
import { additionalPractice } from '@/fle/parcours/notions'
import data from './data/fle-practice.json'
import type { GrammarBank, GrammarLevel } from './types'

// Une ligne source contient la phrase, la solution, deux distracteurs et l'explication.
// Le générateur mélange les choix après le tirage, sans modifier la solution.
export const previousFlePracticeBanks = [...data, ...additionalPractice].map<GrammarBank>(series => {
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

// Les fiches existantes gardent leurs positions et leurs réponses de révision 1.
function practiceBank(bank:GrammarBank, revision?:1|2|3): GrammarBank {
  if (bank.level !== 'A1' && bank.level !== 'A2') return bank
  const sheet = bank.activityId.split('-curriculum-fle-')[1]
  const situations = bank.level === 'A2' ? a2Lesson(sheet,revision) : a1Lesson(sheet,revision)
  if (!situations) throw Error('Série FLE introuvable • '+sheet)
  const prefix = 'fle-'+sheet+'-'+(situations.revision+1)
  return {
    ...bank, revision: prefix,
    units: situations.cases.map((item,position) => ({
      id: prefix+'-'+(position+1), kind: 'completion',
      prompt: item.prompt.replace('…','___'), answers: [item.answer], explanation: item.reason,
      options: [item.answer,item.wrong,item.other].map((text,i) => ({id:String(i+1),text})),
      source: {path:'src/fle/grammaire/'+bank.level.toLowerCase()+'/index.ts',typeId:bank.activityId,position,partition:'fle'},
    })),
  }
}

export const flePracticeBanks = previousFlePracticeBanks.map(bank=>practiceBank(bank))
// Les QCM révision 2 utilisaient la première version des situations.
export const archivedFlePracticeBanks = [
  ...previousFlePracticeBanks,
  ...previousFlePracticeBanks.flatMap((bank,i)=>
    flePracticeBanks[i].revision.endsWith('-4') ? [practiceBank(bank,1),practiceBank(bank,2)] :
    (bank.level==='A2' || bank.level==='A1') && flePracticeBanks[i].revision.endsWith('-3') ? [practiceBank(bank,1)] : []),
]
