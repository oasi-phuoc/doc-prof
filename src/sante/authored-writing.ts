import type { TcfPeExercise } from '@/tcf/types'

export type SanteWritingDraft = {
  title: string
  prompt: string
  model: string
  email?: { a: string; objet: string }
  message?: { expediteur: string; sms_recu: string }
}

export function authoredWriting(id: string, niveau: 'A1-A2' | 'A2-B1', draft: SanteWritingDraft): TcfPeExercise {
  const base = { id, scene: draft.title, niveau, competence: 'PE' as const, points: 10, questions: [] }
  const nb_mots = niveau === 'A1-A2' ? { min: 35, max: 65 } : { min: 60, max: 95 }
  const support = { consigne: draft.prompt, nb_mots, reponse_modele: draft.model }
  return draft.message
    ? { ...base, type_exercice: 'sms_reponse', support: { ...support, ...draft.message } }
    : { ...base, type_exercice: 'question_texte', support: { ...support, email: draft.email } }
}
