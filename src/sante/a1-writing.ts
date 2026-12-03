import type {
  TcfChampFormulaire, TcfPeEmailReponse, TcfPeFormulaire, TcfPeQuestionTexte, TcfPeSmsReponse,
} from '@/tcf/types'

export function a1Writing(topic: 'dentiste' | 'pharmacie' | 'soins') {
  const nb_mots = { min: 15, max: 45 }
  const base = (slug: string, scene: string) => ({
    id: slug.startsWith('ss-pe-') ? slug : `sante-${topic}-pe-${slug}`,
    niveau: 'A0-A1' as const, competence: 'PE' as const, scene, points: 10, questions: [],
  })

  function email(
    id: string, title: string, de: string, objet: string, texte: string, consigne: string, reponse_modele: string,
  ): TcfPeEmailReponse {
    return {
      ...base(id, title), type_exercice: 'email_reponse',
      support: { email_recu: { de, objet, texte }, consigne, nb_mots, reponse_modele },
    }
  }

  function sms(
    id: string, title: string, expediteur: string, sms_recu: string, consigne: string, reponse_modele: string,
  ): TcfPeSmsReponse {
    return { ...base(id, title), type_exercice: 'sms_reponse', support: { expediteur, sms_recu, consigne, nb_mots, reponse_modele } }
  }

  function note(
    id: string, title: string, consigne: string, reponse_modele: string, message?: { a: string; objet: string },
  ): TcfPeQuestionTexte {
    return {
      ...base(id, title), type_exercice: 'question_texte',
      support: { consigne, nb_mots, reponse_modele, ...(message ? { email: message } : {}) },
    }
  }

  function form(id: string, title: string, consigne: string, champs: TcfChampFormulaire[]): TcfPeFormulaire {
    return { ...base(id, title), type_exercice: 'formulaire', consigne, support: { titre: title, champs } }
  }

  return { email, sms, note, form }
}
