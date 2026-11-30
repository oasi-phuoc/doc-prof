import { pick, type Rng } from '@/math/rng'
import {
  applyAudioSlotFromEntry,
  tcfCourtAudioEntries,
  tcfMoyenAudioEntries,
  type TcfAudioEntry,
} from './audio-bank'
import { resolveTcfAudioReference } from './audio-replacements'
import { asQcmTextePrefer, drawQuestionsInBankOrder } from './draw-series'
import { hasTcfLockedQuestions } from './libre-questions'
import { tcfBank, tcfBankAllLevels } from './loader'
import type { TcfCoSixCourts, TcfCoTroisMoyens, TcfExercise, TcfQuestion } from './types'

type GroupedAudio = TcfCoSixCourts | TcfCoTroisMoyens

export function isGroupedTcfAudio(exercise: TcfExercise | undefined): exercise is GroupedAudio {
  return exercise?.type_exercice === 'six_courts' || exercise?.type_exercice === 'trois_moyens'
}

function trackIndex(exercise: GroupedAudio, question: TcfQuestion, questionIndex: number): number | undefined {
  if (question.audio == null && exercise.type_exercice === 'six_courts' &&
      exercise.questions.length === exercise.support.audios.length) return questionIndex
  if (question.audio != null && Number.isInteger(question.audio) &&
      question.audio >= 1 && question.audio <= exercise.support.audios.length) return question.audio - 1
}

function freeTrackIndices(exercise: GroupedAudio): number[] {
  const protectedTracks = new Set(exercise.questions.flatMap((question, index) =>
    question.libreLocked ? [trackIndex(exercise, question, index)] : []))
  if (protectedTracks.has(undefined)) return []
  return exercise.support.audios.flatMap((_, index) => protectedTracks.has(index) ? [] : [index])
}

export function canRerollTcfExercise(exercise: TcfExercise | undefined, allowPartial = false): boolean {
  return !hasTcfLockedQuestions(exercise) ||
    (allowPartial && isGroupedTcfAudio(exercise) && freeTrackIndices(exercise).length > 0)
}

export function replaceTcfAudioTrack(
  exercise: TcfExercise,
  entry: TcfAudioEntry,
  index: number,
  questions?: TcfQuestion[],
): TcfExercise {
  if (!isGroupedTcfAudio(exercise) || index < 0 || index >= exercise.support.audios.length) return exercise
  // Les anciennes séries de six pistes pouvaient omettre le numéro d’audio.
  const current = exercise.type_exercice === 'six_courts' && exercise.questions.some(({ audio }) => audio == null)
    ? { ...exercise, questions: exercise.questions.map((question, position) => ({
      ...question,
      audio: question.audio ?? Math.min(position + 1, exercise.support.audios.length),
    })) }
    : exercise
  const questionPool = (questions ?? entry.questionPool)?.map((question) => ({
    ...asQcmTextePrefer(question), libreId: crypto.randomUUID(),
  }))
  return applyAudioSlotFromEntry(current, { ...entry, questionPool }, index, questions?.length)
}

/** Tire uniquement les pistes déverrouillées d’une série déjà composée. */
export function rerollUnlockedTcfTracks(exercise: TcfExercise, rng: Rng, sameLevel: boolean): TcfExercise {
  if (!isGroupedTcfAudio(exercise)) return exercise
  const indices = freeTrackIndices(exercise)
  if (!indices.length) return exercise
  const sources = sameLevel ? tcfBank(exercise.niveau, 'CO') : tcfBankAllLevels('CO')
  const entries = exercise.type_exercice === 'six_courts' ? tcfCourtAudioEntries(sources) : tcfMoyenAudioEntries(sources)
  const used = new Set(exercise.support.audios.map(resolveTcfAudioReference))
  let next: TcfExercise = exercise
  for (const index of indices) {
    const amount = exercise.questions.filter((question, position) => trackIndex(exercise, question, position) === index).length
      || (exercise.type_exercice === 'six_courts' ? 1 : 2)
    const eligible = entries.filter((entry) => !used.has(entry.audio) && (entry.questionPool?.length ?? 0) >= amount)
    const preferred = eligible.filter((entry) => entry.exercise.niveau === exercise.niveau)
    if (!eligible.length) continue
    const selected = pick(rng, preferred.length ? preferred : eligible)
    next = replaceTcfAudioTrack(next, selected, index, drawQuestionsInBankOrder(selected.questionPool!, amount, rng))
    used.add(selected.audio)
  }
  return next
}
