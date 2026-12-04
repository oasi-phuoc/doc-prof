import { ficheQuestion } from '@/francais/fiches-communication'
import type { TcfCeExercise, TcfPeExercise, TcfPoExercise, TcfReplique } from '@/tcf/types'
import { societeTcfLevels } from './communication'
import { theoriesIllustrees } from './parcours/theorie-illustree'
import { situationsA1 } from './situations-a1'
import { situationsA2 } from './situations-a2'
import { situationsB1 } from './situations-b1'
import type { SocieteUnite } from './types'

type Question = readonly [prompt: string, answer: string, ...distractors: string[]]
type Reply = { consigne: string; modele: string }
type Message = {
  id: string
  titre: string
  de: string
  a: string
  texte: string
  format: 'sms' | 'email'
  questions: readonly Question[]
  reponse: Reply
}
type Notice = {
  id: string
  titre: string
  texte: string
  questions: readonly Question[]
}
type Form = {
  titre: string
  contexte: string
  champs: readonly (readonly [label: string, corrige: string, ...autresChoix: string[]])[]
}
type Letter = Reply & { titre: string; a: string; objet: string }
type RolePlay = {
  id: string
  titre: string
  situation: string
  echanges: readonly (readonly [examinateur: string, eleve: string])[]
  illustration?: { image?: string; lieu: string; personne: string; interlocuteur: string; but: string; description: string }
}
type Interview = {
  titre: string
  consigne: string
  echanges: readonly (readonly [question: string, reponse: string])[]
}
export type SocietySituations = {
  message: Message
  avis: Notice
  ecrit: Form | Letter
  dialogue?: RolePlay
  entretien?: Interview
}

const situations: Readonly<Record<string, SocietySituations>> = { ...situationsA1, ...situationsA2, ...situationsB1 }

const visualGenres: Readonly<Record<string, string>> = {
  'societe-voisins-ce-direction-bale': 'panneau',
  'societe-cantons-ce-trois-cantons': 'publicite',
  'societe-paysages-ce-trois-sorties': 'publicite',
  'societe-commune-ce-horaires-deux-guichets': 'panneau',
  'societe-transports-ce-horaire-apres-ecole': 'panneau',
  'societe-logement-ce-regles-buanderie': 'panneau',
  'societe-formation-ce-atelier-orientation': 'publicite',
  'societe-participer-ce-participation-comparee': 'affiche',
  'societe-pouvoirs-ce-qui-fait-quoi': 'affiche',
}

export function societyReadingGenre(exercise: TcfCeExercise): string {
  const imported = exercise.tags?.find(tag => tag.startsWith('societe-ce-'))
  if (imported) return imported.slice('societe-ce-'.length)
  return exercise.type_exercice === 'sms' ? 'whatsapp'
    : exercise.type_exercice === 'email' ? 'email' : visualGenres[exercise.id] ?? 'annonce'
}

function readingQuestions(rows: readonly Question[]) {
  return rows.map(([prompt, answer, ...choices]) => ficheQuestion({
    prompt, answer, ...(choices.length ? { options: [answer, ...choices], shuffleChoices: true } : {}),
  }))
}

export function societyTasks(unit: SocieteUnite) {
  const { message, avis, ecrit, dialogue, entretien } = situations[unit.id]!
  const common = { theme: unit.titre, niveau: societeTcfLevels[unit.niveau], questions: [] }
  const base = (kind: string, id: string, title: string) => ({ ...common, id: `societe-${unit.id}-${kind}-${id}`, scene: title })
  const nb_mots = unit.niveau === 'A1' ? { min: 10, max: 30 } : unit.niveau === 'A2' ? { min: 20, max: 55 } : { min: 35, max: 80 }
  const ceMessage = { ...base('ce', message.id, message.titre), competence: 'CE' as const, questions: readingQuestions(message.questions) }
  const ce: TcfCeExercise[] = [
    message.format === 'sms'
      ? { ...ceMessage, type_exercice: 'sms', support: { expediteur: message.de, texte: message.texte } }
      : { ...ceMessage, type_exercice: 'email', support: { de: message.de, a: message.a, objet: message.titre, texte: message.texte } },
    {
      ...base('ce', avis.id, avis.titre), competence: 'CE', type_exercice: 'annonce',
      support: { titre: avis.titre, texte: avis.texte, image: null },
      questions: readingQuestions(avis.questions),
    },
  ]
  const reply = { consigne: message.reponse.consigne, reponse_modele: message.reponse.modele, nb_mots }
  const peMessage = { ...base('pe', message.id, message.titre), competence: 'PE' as const }
  const writing = { ...base('pe', 'demarche', ecrit.titre), competence: 'PE' as const }
  const pe: TcfPeExercise[] = [
    message.format === 'sms'
      ? { ...peMessage, type_exercice: 'sms_reponse', support: { ...reply, expediteur: message.de, sms_recu: message.texte } }
      : { ...peMessage, type_exercice: 'email_reponse', support: {
        ...reply, email_recu: { de: message.de, objet: message.titre, texte: message.texte },
      } },
    'champs' in ecrit
      ? { ...writing, type_exercice: 'formulaire', points: ecrit.champs.length, consigne: ecrit.contexte, support: {
        titre: ecrit.titre, champs: ecrit.champs.map(([label, corrige, ...choices]) => ({
          label, corrige, type: choices.length ? 'choix' : 'texte', ...(choices.length ? { options: [...choices, corrige] } : {}),
        })),
      } }
      : { ...writing, type_exercice: 'question_texte', support: {
        consigne: ecrit.consigne, email: { a: ecrit.a, objet: ecrit.objet }, reponse_modele: ecrit.modele, nb_mots,
      } },
  ]
  const po: TcfPoExercise[] = []
  if (dialogue) {
    const repliques: TcfReplique[] = dialogue.echanges.flatMap(([examinateur, eleve]) => [
      { locuteur: 'examinateur', texte: examinateur }, { locuteur: 'eleve', texte: eleve },
    ])
    const role = { ...base('po', dialogue.id, dialogue.titre), competence: 'PO' as const }
    const illustration = dialogue.illustration
    const image = illustration?.image ?? theoriesIllustrees[unit.id]?.contexte[0]?.src
    po.push(illustration && image ? {
      ...role, type_exercice: 'image_interaction', consigne: 'Décrivez la scène, puis jouez la situation à deux.',
      support: {
        images: [image], questions: ['Où sont les personnes ?', 'Que font-elles ?'],
        description_modele: illustration.description, lieu: illustration.lieu,
        vous_etes: illustration.personne, je_suis: illustration.interlocuteur,
        vous_voulez: illustration.but, repliques,
      },
    } : { ...role, type_exercice: 'dialogue',
      support: { situation: dialogue.situation, repliques, repliques_au_corrige: true } })
  }
  if (entretien) {
    const echanges = entretien.echanges.map(([question, reponse]) => ({ question, reponse }))
    po.push({ ...base('po', 'entretien', entretien.titre), competence: 'PO', type_exercice: 'entretien',
      consigne: entretien.consigne, support: { questions: echanges.map(({ question }) => question), echanges } })
  }
  return { ce, pe, po }
}
