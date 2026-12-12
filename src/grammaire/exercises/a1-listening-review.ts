import reviewedExcerpts from '../../../docs/grammaire/implementation/ecoutes-a1-enrichies.json'
import type { TcfListeningImageKind, TcfQuestion, TcfQuestionQcmTexte } from '@/tcf/types'

type ReviewedQuestion = readonly [
  prompt: string, answer: string, distractor1: string, distractor2: string,
  evidence: string, image?: TcfListeningImageKind,
]

type ReviewedExcerpt = {
  duration: number
  length: 'court' | 'moyen' | 'long'
  tcfTheme: string | null
  scene: string | null
  existingImage: TcfListeningImageKind | null
  correctedQuestion?: ReviewedQuestion
  questions: ReviewedQuestion[]
}

const review = reviewedExcerpts as unknown as Readonly<Partial<Record<string, ReviewedExcerpt>>>

export function a1ListeningReview(audio: string) {
  return review[audio]
}

function reviewedQuestion(
  [enonce, answer, distractor1, distractor2, evidence, image]: ReviewedQuestion,
  sourceKey: string,
  audio?: number,
): TcfQuestionQcmTexte {
  return {
    sourceKey, enonce, type_reponse: 'qcm_texte',
    choix: [answer, distractor1, distractor2].map((texte, index) => ({
      id: String(index + 1), texte, correct: index === 0,
    })),
    formes: { lignes: { nb_lignes: 1, reponse_modele: answer } },
    ecoute: { preuve: evidence, qcmImage: image ?? null },
    ...(audio === undefined ? {} : { audio }),
  }
}

/** Keep the original draw and question identifiers before adding follow-up questions. */
export function enrichA1Listening(
  id: string,
  audios: readonly string[],
  existingQuestions: readonly TcfQuestion[],
): TcfQuestion[] {
  const original = existingQuestions.map(question => {
    const checked = a1ListeningReview(audios[(question.audio ?? 1) - 1] ?? '')
    if (!checked) return question
    if (checked.correctedQuestion && question.sourceKey) {
      return reviewedQuestion(checked.correctedQuestion, question.sourceKey, question.audio)
    }
    return { ...question, ecoute: { qcmImage: checked.existingImage } }
  })
  const additions = audios.flatMap((audio, index) =>
    a1ListeningReview(audio)?.questions.map((question, position) =>
      reviewedQuestion(question, `${id}-p${index + 1}-suite-${position + 1}`, audios.length > 1 ? index + 1 : undefined),
    ) ?? [],
  )
  return [...original, ...additions]
}
