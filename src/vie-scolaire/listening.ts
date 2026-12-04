import { GRAMMAR_CO_BANK } from '@/grammaire/exercises/co-bank'
import { grammarCoStatements, type GrammarCoStatement } from '@/grammaire/exercises/co-true-false'
import { resolveQuestionForm } from '@/tcf/formes'
import { tcfExerciseById } from '@/tcf/loader'
import { tcfAudioSrc } from '@/tcf/media'
import type { TcfCoComplet, TcfNiveau, TcfQuestion } from '@/tcf/types'
import { isSchoolKind } from './catalog'
import audioBank from './audios.json'
import { SCHOOL_LESSONS } from './lecons'
import reusedAudios from './reused-audios.json'
import type { SchoolAudio, SchoolLesson, SchoolLevel } from './types'
import { schoolQuestion } from './questions'

type AudioReference = { bankId: string; label: string; track?: number }
type SchoolListeningTrack = {
  id: string
  label: string
  level: SchoolLevel
  bankId: string
  exercise: TcfCoComplet
  statements: readonly GrammarCoStatement[]
}

export const schoolTcfLevels: Record<SchoolLevel, TcfNiveau> = { A1: 'A0-A1', A2: 'A1-A2', B1: 'A2-B1' }
const levelByNiveau: Record<TcfNiveau, SchoolLevel> = { 'A0-A1': 'A1', 'A1-A2': 'A2', 'A2-B1': 'B1' }
const localTracks: Record<string, readonly SchoolAudio[]> = audioBank
const references: Readonly<Partial<Record<string, readonly AudioReference[]>>> = reusedAudios
const grammarExercises = new Map(GRAMMAR_CO_BANK.map(({ exercise }) => [exercise.id, exercise]))

function listeningExercise(lesson: SchoolLesson, id: string, title: string, niveau: TcfNiveau,
  support: TcfCoComplet['support'], questions: TcfQuestion[]): TcfCoComplet {
  return {
    id: `vie-scolaire-${lesson.id}-co-${id}`, niveau, theme: lesson.title, scene: title,
    competence: 'CO', type_exercice: 'complet', support, questions,
  }
}

function reusedTrack(lesson: SchoolLesson, { bankId, label, track = 1 }: AudioReference): SchoolListeningTrack[] {
  const source = tcfExerciseById(bankId) ?? grammarExercises.get(bankId)
  if (source?.competence !== 'CO') return []
  const support = source.support
  const audios = 'audios' in support && support.audios?.length ? support.audios
    : 'audio' in support ? [support.audio] : []
  const audio = tcfAudioSrc(audios[track - 1])
  const transcriptions = 'transcription' in support ? support.transcription : undefined
  const transcription = Array.isArray(transcriptions) ? transcriptions[track - 1]
    : track === 1 ? transcriptions : undefined
  if (!audio || !transcription?.trim()) return []
  const questions = source.questions.flatMap((question, index) => {
    const slot = question.audio ?? (source.type_exercice === 'six_courts' ? index + 1 : 1)
    return audios.length === 1 || slot === track ? [{ ...question, audio: undefined }] : []
  })
  if (!questions.length) return []
  const picture = source.type_exercice === 'complet'
    ? source.support.images?.[track - 1] ?? (track === 1 ? source.support.image : undefined) : undefined
  const id = audios.length > 1 ? `${bankId}-piste-${track}` : bankId
  const exercise = listeningExercise(lesson, id, label, source.niveau,
    { audio, transcription, ...(picture ? { image: picture } : {}) }, questions)
  const statements = grammarCoStatements({
    id: audios.length === 1 ? bankId : exercise.id,
    questions: questions.map((question) => resolveQuestionForm(question, 'qcm_texte')),
  })
  return [{ id, label, level: levelByNiveau[source.niveau], bankId, exercise, statements }]
}

const listeningBanks = new Map(SCHOOL_LESSONS.map((lesson) => [
  `vie-scolaire-${lesson.id}-co`,
  [
    ...(localTracks[lesson.id] ?? []).map(({ id, label, src, transcript, questions, statements, bankId }): SchoolListeningTrack => ({
      id, label, level: lesson.level, bankId, statements,
      exercise: listeningExercise(lesson, id, lesson.title, schoolTcfLevels[lesson.level],
        { audio: src, transcription: transcript }, questions.map(schoolQuestion)),
    })),
    ...(references[lesson.id] ?? []).flatMap((reference) => reusedTrack(lesson, reference)),
  ],
]))

export function vieScolaireAudiosForType(typeId: string): readonly SchoolListeningTrack[] {
  return isSchoolKind(typeId, 'co') ? listeningBanks.get(typeId) ?? [] : []
}

export function selectedSchoolAudio(typeId: string, id?: string): SchoolListeningTrack | undefined {
  const bank = vieScolaireAudiosForType(typeId)
  return bank.find((track) => track.id === id) ?? bank[0]
}
