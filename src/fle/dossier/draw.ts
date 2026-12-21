import type { Course } from '@/grammaire/theory/fle/course'
import { lessonBank, type Draw } from '../enchante/bank'
import { chapter, type Face } from './parcours'
import { ordered } from './worksheet'
import { oralArt } from './oral-art'
import { writing } from './ecrits'

export function drawContent(lesson: Course, face: Face) {
  const { unit, part, index, options: { draw, advanced } } = face
  const first = chapter(unit)
  const sheet = lesson.sheets[index] ?? lesson.sheets[0]
  const topic = 'fle-' + lesson.id
  // Une banque de leçon ne s’applique pas à ses autres sous-thèmes.
  const bank = draw && lesson.level !== 'A2' && (unit === lesson.id || unit === 'identite' || unit === 'nationalites' || unit === 'metiers')
    ? lessonBank(topic, unit === 'nationalites' || unit === 'metiers' ? unit : undefined, sheet.id)
    : undefined
  const reading = writing(lesson, unit, !!advanced)
  const practice = first?.exercises ?? sheet.qcm
  let exercises: string[][] = ordered(practice, draw)
  const situation = first?.situation ?? lesson.situation
  let roles = first?.roles
  const model = first?.example ?? lesson.criteria
  let transfer = first?.transfer ?? lesson.transfer
  let speakers = 'AB'
  if (draw && part === 'grammaire' && bank?.pairs) {
    const test: Draw = { topic, exercise: 'text', avoir: false, seed: draw, selection: face.options.grammarRevision ? {grammarRevision:1} : {rows:[]} }
    const rows = bank.practiceRows('text', false, test.selection)
    exercises = ordered(rows.map((_,i) => i), draw).slice(0, practice.length).map(i => bank.questionRow(test,i))
  }
  if (draw && (part === 'CE' || part === 'PO' || part === 'PE')) {
    // Avec les cartes, on renouvelle la réplique et les rôles dans la scène illustrée.
    const illustrated = part === 'PO' && face.options.oralCards !== false && oralArt(unit)
    const supports = illustrated ? undefined : bank?.supports(part).filter(s => s.id !== bank.firstSituation)
    if (bank && supports?.length && (!advanced || part === 'PO')) {
      const { id } = ordered(supports, draw)[0]
      const scene = bank.situation(id)
      const document = bank.reading(id)
      return {
        exercises, situation: scene.intro, roles: [scene.roleA, scene.roleB],
        model: scene.oralModel, transfer: 'Échangez les rôles. Rejouez la scène avec une autre proposition.',
        picture: scene, dialogue: undefined, speakers,
        reading: {
          genre: document.genre, text: document.text,
          questions: ordered(document.questions, draw),
          task: scene.writing, model: scene.writtenModel,
        },
      }
    }
    if (part === 'PO') {
      // Pour les dossiers qui ont un seul dialogue, faire varier le point de départ.
      if (roles && draw % 2) {
        roles = [roles[1], roles[0]]
        speakers = 'BA'
      }
      const exchange = first?.phrases
      if (exchange?.length) {
        const [question, answer] = ordered(exchange, draw)[0]
        transfer = 'Utilisez cet échange dans votre dialogue. « ' + question + ' — ' + answer + ' »'
      }
    }
    if (part === 'PE') {
      if (first && lesson.level !== 'A2' && !advanced && draw % 2) {
        reading.task = first.transfer
        reading.model = first.model
      } else {
        const hints = first?.phrases ?? sheet.exemples.map(e => [e.question, e.reponse.replace(/[[\]]/g,'')])
        if (hints.length) reading.task += ' Vous pouvez reprendre cette expression. « ' + ordered(hints, draw)[0][1] + ' »'
      }
    }
    reading.questions = ordered(reading.questions, draw)
  }
  return { exercises, situation, roles, model, transfer, picture: undefined, dialogue: first?.dialogue, speakers, reading }
}
