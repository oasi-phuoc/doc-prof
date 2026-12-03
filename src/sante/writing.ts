import { pick, type Rng } from '@/math/rng'
import type { TcfCeAnnonce, TcfPeExercise } from '@/tcf/types'
import { tcfExerciseById } from '@/tcf/loader'
import { BODY_WRITING_TYPE, bodyWritingBank } from './production-corps'
import { santeReadingGenre, santeReadingsForTopic } from './reading'
import { santeSequenceActivities } from './sequences'
import type { SanteActivity } from './types'
import { healthWritingPosters, teleconsultationPoster } from './documents-cabinet'
import briefs from './writing-briefs.json'
import { careWritingModels, doctorWriting, pharmacyWriting } from './care-writing'
import { dentalWritingBank } from './dental-writing'
import { independentWritingSituations } from './writing-situations'
import { wellbeingWriting } from './wellbeing-writing'
import { dailyLifeWriting } from './daily-life-writing'

const topics = ['visage', 'douleurs', 'organes', 'maladies', 'specialistes', 'soins', 'dentiste', 'pharmacie', 'hygiene', 'alimentation', 'sante-mentale', 'bien-etre', 'stress']
const briefByDocument: Readonly<Record<string, string>> = briefs

function writingFromDocument(document: TcfCeAnnonce): TcfPeExercise {
  const genre = santeReadingGenre(document.id) ?? 'affiche'
  const { texte, titre } = document.support
  const title = titre ?? document.scene ?? ''
  const consigne = briefByDocument[document.id]!
  const nb_mots = document.niveau === 'A0-A1' ? { min: 15, max: 45 }
    : document.niveau === 'A1-A2' ? { min: 25, max: 70 } : { min: 35, max: 90 }
  const base = { competence: 'PE' as const, id: `ss-pe-${document.id}`, niveau: document.niveau, scene: title, points: 10, questions: [] }
  const situation = independentWritingSituations[document.id]
  if (situation) {
    return {
      ...base, type_exercice: 'question_texte',
      support: {
        consigne: `${situation.context}\n\n${consigne}`,
        nb_mots,
        email: { a: situation.recipient, objet: situation.subject },
        reponse_modele: situation.model,
      },
    }
  }
  const details = document.questions.slice(0, 2)
  const answers = details.map(question => `• ${question.enonce} ${question.formes?.lignes?.reponse_modele}`).join('\n')
  const support = {
    consigne,
    nb_mots,
    reponse_modele: careWritingModels[document.id] ?? `Repères tirés du document\n${answers}`,
  }
  if (genre === 'email') {
    return { ...base, type_exercice: 'email_reponse', support: { ...support, email_recu: { de: 'Message transmis', objet: title, texte } } }
  }
  if (genre === 'whatsapp') {
    return { ...base, type_exercice: 'sms_reponse', support: { ...support, sms_recu: texte } }
  }
  return {
    ...base, type_exercice: 'question_texte',
    support: { ...support, consigne: `${title}\n${texte}\n\n${support.consigne}` },
  }
}

const types = new Map<string, string>([['corps', BODY_WRITING_TYPE]])
const banks = new Map<string, readonly TcfPeExercise[]>([[BODY_WRITING_TYPE, [...bodyWritingBank.A1, ...bodyWritingBank.A2]]])
export const santeWritingActivities = topics.map<SanteActivity>(topic => {
  const documents = santeReadingsForTopic(topic)
  const previous = santeSequenceActivities.flatMap(activity =>
    activity.topic === topic && activity.exercise?.competence === 'PE' ? [activity.exercise] : [])
  const pharmacyDialogue = topic === 'pharmacie' ? tcfExerciseById('tcf-a1-tpa-pe-3') : undefined
  if (pharmacyDialogue?.competence === 'PE') previous.push(pharmacyDialogue)
  const added = topic === 'soins' ? doctorWriting : topic === 'pharmacie' ? pharmacyWriting : []
  const bank = topic === 'dentiste' ? [...dentalWritingBank]
    : [...previous, ...documents.filter(document => briefByDocument[document.id]).map(writingFromDocument), ...added].slice(0, 25)
  if (topic === 'maladies') bank.push(...healthWritingPosters)
  if (topic === 'specialistes') bank.push(teleconsultationPoster)
  bank.push(...(dailyLifeWriting[topic] ?? []), ...(wellbeingWriting[topic] ?? []))
  const exercise = bank[0]!
  const level = exercise.niveau === 'A0-A1' ? 'A1' : exercise.niveau === 'A1-A2' ? 'A2' : 'B1'
  const id = `${topic}-pe-${level.toLowerCase()}`
  types.set(topic, `sante-${id}`)
  banks.set(`sante-${id}`, bank)
  return { id, topic, level, label: 'Production écrite', exercise }
})

export function santeWritingType(topic: string): string | undefined {
  return types.get(topic) ?? types.get(topic.slice('sante-'.length))
}

export function santeWritingBank(type: string): readonly TcfPeExercise[] | undefined {
  return banks.get(type)
}

export function drawSanteWriting(bank: readonly TcfPeExercise[], rng: Rng, id?: string) {
  return bank.find(exercise => exercise.id === id) ?? pick(rng, bank)
}
