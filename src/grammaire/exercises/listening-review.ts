import a1 from '../../../docs/grammaire/implementation/ecoutes-a1-enrichies.json'
import a1ImageChoices from '../../../docs/grammaire/implementation/ecoutes-a1-qcm-images.json'
import mobileA2 from '../../../docs/grammaire/implementation/mobile-a2-enrichi.json'
import type { TcfChoixImage, TcfListeningImageKind, TcfQuestion, TcfQuestionQcmTexte } from '@/tcf/types'

type ReviewedQuestion = readonly [
  prompt: string, answer: string, distractor1: string, distractor2: string,
  evidence: string, image?: TcfListeningImageKind,
]

type ReviewedExcerpt = {
  duration: number
  tcfTheme: string | null
  scene: string | null
  existingImage?: TcfListeningImageKind | null
  existingImages?: Partial<Record<number, TcfListeningImageKind>>
  grammarOnly?: number[]
  correctedQuestion?: ReviewedQuestion
  questions: ReviewedQuestion[]
}

const review = { ...a1, ...mobileA2 } as unknown as Readonly<Partial<Record<string, ReviewedExcerpt>>>
const imageChoices = a1ImageChoices as Partial<Record<string, {
  prompt: string
  choices: { text: string; image: string; correct: boolean }[]
}>>

export function listeningReview(audio: string) {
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

function addImageChoices(question: TcfQuestion): TcfQuestion {
  if (question.type_reponse !== 'qcm_texte' || !question.sourceKey) return question
  const match = imageChoices[question.sourceKey]
  if (!match || match.prompt !== question.enonce || question.choix.length !== 3) return question
  const choices = question.choix.flatMap<TcfChoixImage>(choice => {
    const image = match.choices.find(row => row.text === choice.texte && row.correct === Boolean(choice.correct))?.image
    return image ? [{ id: choice.id, image, alt: choice.texte, correct: choice.correct, fixe: choice.fixe }] : []
  })
  if (choices.length !== 3) return question
  return {
    ...question,
    formes: { ...question.formes, qcm_image: { melanger: question.melanger, choix: choices } },
  }
}

/** Keep the original draw and question identifiers before adding follow-up questions. */
export function enrichListening(
  id: string,
  audios: readonly string[],
  existingQuestions: readonly TcfQuestion[],
): TcfQuestion[] {
  const originalPositions = new Map<number, number>()
  const original = existingQuestions.map(question => {
    const audioIndex = (question.audio ?? 1) - 1
    const position = (originalPositions.get(audioIndex) ?? 0) + 1
    originalPositions.set(audioIndex, position)
    const checked = listeningReview(audios[audioIndex] ?? '')
    if (!checked) return question
    if (position === 1 && checked.correctedQuestion && question.sourceKey) {
      return reviewedQuestion(checked.correctedQuestion, question.sourceKey, question.audio)
    }
    const image = checked.existingImages?.[position] ?? (position === 1 ? checked.existingImage : null)
    return { ...question, ecoute: { qcmImage: image ?? null } }
  })
  const additions = audios.flatMap((audio, index) =>
    listeningReview(audio)?.questions.map((question, position) =>
      reviewedQuestion(question, `${id}-p${index + 1}-suite-${position + 1}`, audios.length > 1 ? index + 1 : undefined),
    ) ?? [],
  )
  return [...original, ...additions].map(addImageChoices)
}
