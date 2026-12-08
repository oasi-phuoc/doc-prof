import type { TcfCeExercise } from './types'
import { TCF_CFR_CE_DEFAULT_QUESTIONS } from './ce-questions'
import preparedTables from './content/ce-cfr-associations.json'

const numberedHeading = /^(Document|Jeu|Menu|Atelier|Stage|Club|Exposé|Activité|Étape|Musée|Plat|Offre|Cadeau|Annonce|Sortie)\s+(?:n[°ºo]\s*)?(\d+)(?:\s*[-–—:.]\s*|\s*$)/iu
const profileHeading = /^(Vos amis|Les personnes)\s*:?$/iu
const profileLine = /^([A-H])[.)]\s+(.+)$/
const questionDocument = /^Document\s+(\d+)\s*[—–.\-:]?\s*/iu

type Profile = { letter: string; text: string }
type Card = { label: string; number: number; heading: string; text: string }
type Documents = { intro: string; cards: Card[]; profileTitle?: string; profiles: Profile[] }

type PreparedTable = { ids: string[]; label?: string; documents: string[]; phrases: [number, string][] }
const preparedById = new Map((preparedTables as PreparedTable[]).flatMap(table => table.ids.map(id => [id, table] as const)))

export function cfrNumberedDocuments(text: string): Documents | undefined {
  const cards: Card[] = []
  const profiles: Profile[] = []
  const intro: string[] = []
  let profileTitle: string | undefined

  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    const heading = numberedHeading.exec(trimmed)
    const people = profileHeading.exec(trimmed)
    if (people && cards.length > 0) {
      profileTitle = people[1]
    } else if (profileTitle) {
      const profile = profileLine.exec(trimmed)
      const previous = profiles.at(-1)
      if (profile) profiles.push({ letter: profile[1], text: profile[2] })
      else if (trimmed && previous) previous.text += ' ' + trimmed
    } else if (heading) {
      const label = heading[1]
      const number = Number(heading[2])
      cards.push({ label, number, heading: label + ' ' + heading[2], text: trimmed.slice(heading[0].length) })
    } else {
      const last = cards.at(-1)
      if (last) last.text += (last.text ? '\n' : '') + line
      else intro.push(line)
    }
  }
  if (cards.length < 2) return undefined
  return { intro: intro.join('\n').trim(), cards: cards.map(card => ({ ...card, text: card.text.trim() })), profileTitle, profiles }
}

/** Deux documents autonomes, avec des questions rattachées à chacun dans la banque. */
export function cfrReadingPair(exercise: TcfCeExercise) {
  if (exercise.type_exercice !== 'annonce' || preparedById.has(exercise.id)) return undefined
  const documents = cfrNumberedDocuments(exercise.support.texte)
  if (documents?.cards.length !== 2 || documents.profiles.length) return undefined
  const cardNumbers = new Set(documents.cards.map(card => card.number))
  const questionsByDocument = exercise.questions.map(question => ({ question,
    number: Number(questionDocument.exec(question.enonce.trimStart())?.[1]) }))
  if (!questionsByDocument.some(({ number }) => cardNumbers.has(number))) return undefined
  return documents.cards.map((card, index) => {
    const questions = questionsByDocument.filter(({ number }) => number === card.number ||
      (index === documents.cards.length - 1 && !cardNumbers.has(number))).map(({ question }) => question)
    return {
      card,
      exercise: {
        ...exercise,
        id: `${exercise.id}-doc${card.number}`,
        support: { ...exercise.support, titre: card.heading, texte: card.text, image: null },
        questions,
      },
    }
  })
}

/** Répartit les questions du tirage entre les deux documents, sans changer leur ordre dans la banque. */
export function limitCfrReadingPair(exercise: TcfCeExercise, count = TCF_CFR_CE_DEFAULT_QUESTIONS) {
  const parts = cfrReadingPair(exercise)
  if (!parts) return undefined
  const first = parts[0].exercise.questions
  const second = parts[1].exercise.questions
  const limit = Math.max(1, Math.min(first.length + second.length,
    Number.isFinite(count) ? Math.round(count) : TCF_CFR_CE_DEFAULT_QUESTIONS))
  const firstCount = Math.min(first.length, Math.max(Math.ceil(limit / 2), limit - second.length))
  const selected = new Set([...first.slice(0, firstCount), ...second.slice(0, limit - firstCount)])
  return { ...exercise, questions: exercise.questions.filter(question => selected.has(question)) }
}

export function cfrDocumentQuestionPrompt(prompt: string) {
  return prompt.trimStart().replace(questionDocument, '').trim()
}

const associations: Record<string, { answers: Record<string, number>; edits: Partial<Record<string, string>> }> = {
  'tcf-a2j-s1-ce-1': {
    answers: { A: 4, C: 2, D: 1, E: 5, F: 6, G: 3 },
    edits: { C: 'Charles veut découvrir l’époque de Louis XIV.' },
  },
  'tcf-a2j-s2-ce-1': {
    answers: { A: 6, B: 3, C: 4, E: 1, F: 5, H: 2 },
    edits: {
      B: 'Paul cherche un ordinateur pour aller sur Internet.',
      F: 'Simon veut prendre des cours de langue pendant les vacances.',
      G: 'Gaspard cherche un club pour faire du dessin.',
    },
  },
  'tcf-a2-s1-ce-1': {
    answers: { A: 5, B: 4, C: 6, E: 3, G: 2, H: 1 },
    edits: { F: 'Bastien veut visiter un aquarium.' },
  },
  'tcf-a2-sa-ce-1': {
    answers: { A: 5, B: 6, D: 3, F: 1, G: 2, H: 4 },
    edits: { B: 'Paul veut apprendre le chinois avant son voyage.' },
  },
  'tcf-a2-sb-ce-1': {
    answers: { B: 1, C: 2, E: 4, F: 3, G: 6, H: 5 },
    edits: {
      B: 'Myriam veut faire un atelier d’art le matin en semaine.',
      C: 'Frank veut faire de la musique le week-end.',
      E: 'Alessio cherche un cours de chant l’après-midi.',
      F: 'Nicole veut inscrire son fils de 10 ans à un atelier de peinture le mercredi.',
      G: 'Pablo aime les longues marches en forêt tôt le matin.',
      H: 'Marcello veut suivre un atelier de relaxation le dimanche soir.',
    },
  },
  'tcf-a2-sc-ce-1': {
    answers: { A: 3, B: 5, C: 1, D: 2, E: 4, H: 6 },
    edits: {
      B: 'Jordan veut participer à une compétition de basket-ball.',
      F: 'Chris cherche une randonnée en forêt.',
      G: 'Natalia veut apprendre à jouer du piano.',
    },
  },
}

export function cfrPreparedMatching(exerciseId: string) {
  return preparedById.has(exerciseId)
}

export function cfrMatchingPrimaryId(exerciseId: string) {
  return preparedById.get(exerciseId)?.ids[0] ?? exerciseId
}

export function cfrMatchingFor(exercise: TcfCeExercise, documents?: Documents) {
  const prepared = preparedById.get(exercise.id)
  if (prepared) {
    const label = prepared.label ?? 'Document'
    const cards = prepared.documents.map((text, index) => ({ label, number: index + 1, heading: `${label} ${index + 1}`, text }))
    const profiles: Profile[] = []
    const answers: Record<string, number> = {}
    for (const [index, [number, text]] of prepared.phrases.entries()) {
      const letter = 'ABCDEFGH'[index]!
      profiles.push({ letter, text })
      if (number > 0) answers[letter] = number
    }
    return { label, answers, profiles, documents: { intro: '', cards, profileTitle: 'Les personnes', profiles } }
  }
  const association = associations[exercise.id]
  documents ??= association ? cfrNumberedDocuments(exercise.support.texte) : undefined
  if (!association || !documents || documents.cards.length !== 6 || documents.profiles.length !== 8) return undefined
  if (documents.cards.some((card, index) => card.number !== index + 1)
    || documents.profiles.some((profile, index) => profile.letter !== 'ABCDEFGH'[index])) return undefined
  const label = documents.cards[0].label
  return {
    label, answers: association.answers, documents,
    profiles: documents.profiles.map(profile => ({ ...profile, text: association.edits[profile.letter] ?? profile.text })),
  }
}
