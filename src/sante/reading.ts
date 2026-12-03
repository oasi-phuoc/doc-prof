import { pick, type Rng } from '@/math/rng'
import type { TcfCeAnnonce, TcfNiveau, TcfQuestion } from '@/tcf/types'
import { BODY_GAME_TYPE, bodyGameBank } from './jeu-corps'
import scenes from './reading-scenes.json'
import type { SanteActivity } from './types'
import { appointmentReadings } from './documents-cabinet'
import { dentalReadingId, pharmacyReadingIds } from './soins-topics'

export type SanteDocumentGenre = 'email' | 'whatsapp' | 'affiche'
const levels: Readonly<Record<string, TcfNiveau>> = { A1: 'A0-A1', A2: 'A1-A2', B1: 'A2-B1' }
const genres: Readonly<Record<string, SanteDocumentGenre>> = { e: 'email', w: 'whatsapp', a: 'affiche' }
const documentGenres = new Map<string, SanteDocumentGenre>()
const types = new Map<string, string>([['corps', BODY_GAME_TYPE]])

function question([enonce, answer, ...others]: string[]): TcfQuestion {
  return {
    enonce: enonce!, points: 1, type_reponse: 'qcm_texte', melanger: true,
    choix: [answer!, ...others].map((texte, index) => ({ id: String(index + 1), texte, correct: index === 0 })),
    formes: { lignes: { nb_lignes: 1, reponse_modele: answer! } },
  }
}

const banks = new Map<string, readonly TcfCeAnnonce[]>([[BODY_GAME_TYPE, [...bodyGameBank.A1, ...bodyGameBank.A2]]])
const byTopic = { ...scenes,
  soins: scenes.soins.filter(({ id }) => id !== dentalReadingId && !pharmacyReadingIds.has(id)),
  dentiste: [
    { id: 'sante-dentiste-ce-courriel', title: 'Préparer la visite au cabinet dentaire', level: 'A1', genre: 'e',
      text: 'Objet : Votre rendez-vous de jeudi\n\nBonjour Madame Rami,\n\nVotre rendez-vous est jeudi à 14 h au cabinet des Lilas. Apportez votre carte d’assurance. La dentiste regardera la dent qui vous fait mal. Si vous ne pouvez pas venir, appelez-nous avant mercredi à 18 h.\n\nLe secrétariat',
      questions: [
        ['Quel jour est le rendez-vous ?', 'Jeudi', 'Mardi', 'Vendredi'],
        ['À quelle heure commence-t-il ?', 'À 14 h', 'À 18 h', 'À 16 h'],
        ['Que faut-il apporter ?', 'La carte d’assurance', 'La brosse à dents', 'Une radiographie'],
        ['Pourquoi la dentiste reçoit-elle Mme Rami ?', 'Elle a mal à une dent.', 'Elle vient chercher une carte.', 'Elle apporte un appareil dentaire.'],
      ] },
    { id: 'sante-dentiste-ce-message', title: 'Après le contrôle des dents', level: 'A1', genre: 'w',
      text: 'Salut Lina ! Je sors du cabinet dentaire. La dentiste a pris une radio de ma dent. Elle m’a donné un nouveau rendez-vous mardi à 15 h. Je passe à la pharmacie pour acheter une brosse à dents souple. Je rentre ensuite. À ce soir ! — Nino',
      questions: [
        ['Qui envoie le message ?', 'Nino', 'Lina', 'La dentiste'],
        ['Qu’a fait la dentiste ?', 'Elle a pris une radio.', 'Elle a vendu une brosse à dents.', 'Elle a annulé le rendez-vous.'],
        ['Quand Nino revient-il au cabinet ?', 'Mardi à 15 h', 'Ce soir à 15 h', 'Jeudi à 17 h'],
        ['Que veut acheter Nino ?', 'Une brosse à dents souple', 'Une carte d’assurance', 'Un tube de sirop'],
      ] },
    ...scenes.soins.filter(({ id }) => id === dentalReadingId),
  ],
  pharmacie: scenes.soins.filter(({ id }) => pharmacyReadingIds.has(id)),
}
for (const [topic, documents] of Object.entries(byTopic)) {
  const level = documents[0]?.level ?? 'A1'
  const type = `sante-${topic}-ce-${level.toLowerCase()}`
  types.set(topic, type)
  banks.set(type, documents.map(({ id, title, level, text, genre, questions }) => {
    documentGenres.set(id, genres[genre]!)
    return {
      id, niveau: levels[level]!, competence: 'CE', type_exercice: 'annonce', scene: title,
      support: { titre: title, texte: text, image: null },
      questions: questions.map(question),
    }
  }))
}

const doctorType = types.get('soins')!
banks.set(doctorType, [...banks.get(doctorType)!, ...appointmentReadings])

export function santeReadingType(topic: string): string | undefined {
  return types.get(topic) ?? types.get(topic.slice('sante-'.length))
}

export function santeReadingBank(type: string): readonly TcfCeAnnonce[] | undefined {
  return banks.get(type)
}

export function santeReadingGenre(id: string): SanteDocumentGenre | undefined {
  return documentGenres.get(id)
}

export const santeReadingActivities: SanteActivity[] = [...types].filter(([, type]) => type !== BODY_GAME_TYPE).map(([topic, type]) => {
  const exercise = banks.get(type)![0]!
  return { id: type.slice('sante-'.length), topic, label: 'Compréhension écrite',
    level: exercise.niveau === 'A0-A1' ? 'A1' : exercise.niveau === 'A1-A2' ? 'A2' : 'B1',
    instruction: 'Lisez le texte. Répondez aux questions.', exercise }
})

export function santeReadingsForTopic(topic: string): readonly TcfCeAnnonce[] {
  const type = santeReadingType(topic)
  return type ? banks.get(type) ?? [] : []
}

export function drawSanteReading(bank: readonly TcfCeAnnonce[], rng: Rng, id?: string) {
  return bank.find(exercise => exercise.id === id) ?? pick(rng, bank)
}
