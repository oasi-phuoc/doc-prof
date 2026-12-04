import { ficheQuestion } from '@/francais/fiches-communication'
import type { TcfCeExercise, TcfChampFormulaire, TcfNiveau, TcfPeExercise } from '@/tcf/types'

type Question = readonly [question: string, reponse: string, ...distracteurs: string[]]
type Document = {
  id: string
  titre: string
  texte: string
  questions: readonly Question[]
} & (
  | { genre: 'email'; de: string; a: string }
  | { genre: 'whatsapp'; de: string }
  | { genre: 'annonce' | 'affiche' | 'panneau' | 'publicite' }
)
type Ecriture = {
  titre: string
  consigne: string
  modele: string
  a: string
  objet: string
  repondre?: boolean
} | {
  titre: string
  consigne: string
  champs: readonly (readonly [libelle: string, reponse: string, ...alternatives: string[]])[]
}
export type SocieteDocumentScenario = { document: Document; ecriture: Ecriture }

const writingLengths: Record<TcfNiveau, { min: number; max: number }> = {
  'A0-A1': { min: 10, max: 30 },
  'A1-A2': { min: 25, max: 65 },
  'A2-B1': { min: 35, max: 80 },
}

export function societeBankDocuments(
  topic: string,
  theme: string,
  situations: readonly SocieteDocumentScenario[],
  niveau: TcfNiveau = 'A1-A2',
): { ce: TcfCeExercise[]; pe: TcfPeExercise[] } {
  const base = (skill: 'ce' | 'pe', id: string, scene: string) => ({
    id: `societe-${topic}-${skill}-${id}`, niveau, theme, scene,
  })
  const ce = situations.map<TcfCeExercise>(({ document }) => {
    const { id, titre, texte, genre } = document
    const common = {
      ...base('ce', id, titre), competence: 'CE' as const, tags: [`societe-ce-${genre}`],
      questions: document.questions.map(([prompt, answer, ...alternatives]) => ficheQuestion({
        prompt, answer, ...(alternatives.length ? { options: [answer, ...alternatives], shuffleChoices: true } : {}),
      })),
    }
    if (document.genre === 'email') return {
      ...common, type_exercice: 'email', support: { de: document.de, a: document.a, objet: titre, texte },
    }
    if (document.genre === 'whatsapp') return { ...common, type_exercice: 'sms', support: { expediteur: document.de, texte } }
    return { ...common, type_exercice: 'annonce', support: { titre, texte, image: null } }
  })
  const pe = situations.map<TcfPeExercise>(({ document, ecriture }) => {
    const common = { ...base('pe', document.id, ecriture.titre), competence: 'PE' as const, questions: [] }
    if ('champs' in ecriture) return {
      ...common, type_exercice: 'formulaire', points: ecriture.champs.length, consigne: ecriture.consigne,
      support: { titre: ecriture.titre, champs: ecriture.champs.map<TcfChampFormulaire>(([label, corrige, ...options]) => ({
        label, corrige, ...(options.length ? { type: 'choix', options: [...options, corrige] } : { type: 'texte' }),
      })) },
    }
    const writing = { consigne: ecriture.consigne, reponse_modele: ecriture.modele, nb_mots: writingLengths[niveau] }
    if (ecriture.repondre && document.genre === 'whatsapp') return {
      ...common, type_exercice: 'sms_reponse', support: { ...writing, expediteur: document.de, sms_recu: document.texte },
    }
    if (ecriture.repondre && document.genre === 'email') return {
      ...common, type_exercice: 'email_reponse',
      support: { ...writing, email_recu: { de: document.de, objet: document.titre, texte: document.texte } },
    }
    return { ...common, type_exercice: 'question_texte', support: { ...writing, email: { a: ecriture.a, objet: ecriture.objet } } }
  })
  return { ce, pe }
}
