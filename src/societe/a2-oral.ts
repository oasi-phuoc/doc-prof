import type { TcfPoImageInteraction, TcfReplique } from '@/tcf/types'

export type SocieteA2Scene = {
  id: string
  titre: string
  image: string
  description: string
  lieu: string
  candidat: string
  interlocuteur: string
  tache: string
  dialogue: readonly (readonly [examinateur: string, eleve: string])[]
}

export function societeA2Oral(topic: string, theme: string, scenes: readonly SocieteA2Scene[]): TcfPoImageInteraction[] {
  return scenes.map(({ id, titre, image, description, lieu, candidat, interlocuteur, tache, dialogue }) => {
    const repliques: TcfReplique[] = dialogue.flatMap(([examinateur, eleve]) => [
      { locuteur: 'examinateur', texte: examinateur }, { locuteur: 'eleve', texte: eleve },
    ])
    return {
      id: `societe-${topic}-po-${id}`, competence: 'PO', type_exercice: 'image_interaction', niveau: 'A1-A2',
      scene: titre, theme, consigne: 'Regardez l’image. Décrivez la situation, puis jouez-la à deux.', questions: [],
      support: {
        images: [`/lib/images/${image}`],
        questions: ['Où se passe cette scène ?', 'Qui sont les personnes et que font-elles ?'],
        description_modele: description, lieu, vous_etes: candidat, je_suis: interlocuteur, vous_voulez: tache, repliques,
      },
    }
  })
}
