import type { TcfPoDialogue, TcfPoEntretien } from '@/tcf/types'

export type SocieteB1Dialogue = {
  id: string
  titre: string
  image?: string
  situation: string
  echanges: readonly (readonly [examinateur: string, eleve: string])[]
}
export type SocieteB1Entretien = {
  id: string
  titre: string
  consigne: string
  questions: readonly (readonly [question: string, reponse: string])[]
}

export function societeB1Oral(
  topic: string,
  theme: string,
  dialogues: readonly SocieteB1Dialogue[],
  entretiens: readonly SocieteB1Entretien[],
): (TcfPoDialogue | TcfPoEntretien)[] {
  const base = (id: string, scene: string) => ({
    id: `societe-${topic}-po-${id}`, scene, theme, competence: 'PO' as const, niveau: 'A2-B1' as const, questions: [],
  })
  return [
    ...dialogues.map<TcfPoDialogue>(({ id, titre, situation, image, echanges }) => ({
      ...base(id, titre),
      type_exercice: 'dialogue',
      support: {
        situation,
        ...(image ? { images: [image] } : {}),
        repliques_au_corrige: true,
        repliques: echanges.flatMap(([examinateur, eleve]) => [
          { locuteur: 'examinateur', texte: examinateur }, { locuteur: 'eleve', texte: eleve },
        ]),
      },
    })),
    ...entretiens.map<TcfPoEntretien>(({ id, titre, consigne, questions }) => ({
      ...base(id, titre),
      type_exercice: 'entretien',
      consigne,
      support: { questions: questions.map(([question]) => question), echanges: questions.map(([question, reponse]) => ({ question, reponse })) },
    })),
  ]
}
