import { listeningBankTrack, type ListeningReference } from '@/francais/listening-bank'
import { grammarCoStatements, type GrammarCoStatement } from '@/grammaire/exercises/co-true-false'
import { resolveQuestionForm } from '@/tcf/formes'
import type { TcfCoComplet, TcfNiveau, TcfQuestion } from '@/tcf/types'
import { isSchoolKind } from './catalog'
import audioBank from './audios.json'
import { SCHOOL_LESSONS, schoolLessonSources } from './lecons'
import reusedAudios from './reused-audios.json'
import type { SchoolAudio, SchoolLesson, SchoolLevel } from './types'
import { listeningGuides } from './guided-listening'
import { schoolQuestion } from './questions'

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
const references: Readonly<Partial<Record<string, readonly ListeningReference[]>>> = reusedAudios

function listeningExercise(lesson: SchoolLesson, id: string, title: string, niveau: TcfNiveau,
  support: TcfCoComplet['support'], questions: TcfQuestion[]): TcfCoComplet {
  return {
    id: `vie-scolaire-${lesson.id}-co-${id}`, niveau, theme: lesson.title, scene: title,
    competence: 'CO', type_exercice: 'complet', support, questions,
  }
}

function reusedTrack(lesson: SchoolLesson, reference: ListeningReference): SchoolListeningTrack[] {
  const source = listeningBankTrack(reference)
  if (!source) return []
  const { bankId, label } = reference
  const { id, niveau, audio, transcription, questions, image } = source
  const exercise = listeningExercise(lesson, id, label, niveau,
    { audio, transcription, ...(image ? { image } : {}) }, questions)
  const statements = grammarCoStatements({
    id: source.singleTrack ? bankId : exercise.id,
    questions: questions.map((question) => resolveQuestionForm(question, 'qcm_texte')),
  })
  return [{ id, label, level: levelByNiveau[niveau], bankId, exercise, statements }]
}

function localTracksForLesson(lesson: SchoolLesson): SchoolListeningTrack[] {
  return (localTracks[lesson.id] ?? []).map(({ id, label, src, transcript, questions, statements, bankId }) => ({
    id, label, level: lesson.level, bankId, statements,
    exercise: listeningExercise(lesson, id, lesson.title, schoolTcfLevels[lesson.level],
      { audio: src, transcription: transcript }, questions.map(schoolQuestion)),
  }))
}

const listeningBanks = new Map<string, SchoolListeningTrack[]>()
function tracksFor(typeId: string) {
  const cached = listeningBanks.get(typeId)
  if (cached) return cached
  const lesson = SCHOOL_LESSONS.find(item => `vie-scolaire-${item.id}-co` === typeId)
  if (!lesson) return []
  const sources = schoolLessonSources(lesson)
  const tracks = [
    ...sources.flatMap(localTracksForLesson),
    ...sources.flatMap(source => (references[source.id] ?? []).flatMap(reference => reusedTrack(source, reference))),
  ]
  listeningBanks.set(typeId, tracks)
  return tracks
}

export function vieScolaireAudiosForType(typeId: string, level?: SchoolLevel, retainedId?: string): readonly SchoolListeningTrack[] {
  const bank = isSchoolKind(typeId, 'co') ? tracksFor(typeId) : []
  if (!level) return bank
  const native = bank.filter(track => track.level === level || track.id === retainedId)
  if (level !== 'A2') return native
  const guided = bank.flatMap(track => {
    const guide = listeningGuides[track.id]
    if (!guide || track.level !== 'B1') return []
    const id = track.id + '-guide-a2'
    return [{
      ...track, id, level, label: 'Écoute guidée · ' + guide.title,
      exercise: {
        ...track.exercise, id: track.exercise.id + '-guide-a2', niveau: schoolTcfLevels[level],
        scene: guide.title, questions: guide.questions.map(schoolQuestion),
      },
      statements: guide.statements.map((s, i) => ({ ...s, id: id + '-' + i })),
    }]
  })
  return [...guided, ...native]
}

export function selectedSchoolAudio(typeId: string, id?: string, level?: SchoolLevel, retainedId?: string): SchoolListeningTrack | undefined {
  const bank = vieScolaireAudiosForType(typeId, level, retainedId)
  return bank.find((track) => track.id === id) ?? bank[0]
}
