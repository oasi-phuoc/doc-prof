import { buildGrammarCommunication } from '@/grammaire/exercises/communication'
import { grammarBankFor } from '@/grammaire/curriculum/registry'
import { createRng } from '@/math/rng'
import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise, TcfExercise, TcfPeExercise, TcfPoImageInteraction, TcfReplique } from '@/tcf/types'
import { SCHOOL_LESSONS, schoolLessonSources } from './lecons'
import { schoolTcfLevels } from './listening'
import { schoolLessonAtLevel } from './guided-a2'
import { schoolQuestion } from './questions'
import type { SchoolLesson, SchoolLevel } from './types'
import rawReferences from './banks/references.json'

type DocumentGenre = 'email' | 'whatsapp' | 'affiche' | 'annonce' | 'publicite' | 'panneau'
type SchoolCase = {
  id: string
  title: string
  genre: DocumentGenre
  sender: string
  body: string
  questions: { prompt: string; answer: string; options?: string[] }[]
  task: string
  model: string
}
type SourceReference = {
  id: string
  label: string
  genre?: DocumentGenre
  grammarSubtheme?: string
  grammarReading?: { activityId: string; level: SchoolLevel }
}
type SchoolReferences = {
  ce?: SourceReference[]
  pe?: SourceReference[]
  po?: SourceReference[]
}
type OralCase = {
  id: string
  title: string
  images: string[]
  description: string
  questions: string[]
  learner: string
  partner: string
  place: string
  task: string
  model: string
  reply: string
  captions?: string[]
  dialogue?: TcfReplique[]
}

export type SchoolCommunicationKind = 'ce' | 'pe' | 'po'
export type SchoolCommunicationSupport = {
  exercise: TcfExercise
  label: string
  genre?: DocumentGenre
}

const caseFiles = import.meta.glob<SchoolCase[]>('./banks/*-cases.json', { eager: true, import: 'default' })
const oralFiles = import.meta.glob<OralCase[]>('./banks/*-oral.json', { eager: true, import: 'default' })
const references = rawReferences as Readonly<Partial<Record<string, SchoolReferences>>>
const lessons = new Map(SCHOOL_LESSONS.map(lesson => [lesson.id, lesson]))

function core(lesson: SchoolLesson, kind: SchoolCommunicationKind, title: string, suffix?: string) {
  return {
    id: `vie-scolaire-${lesson.id}-${kind}${suffix ? '-' + suffix : ''}`,
    niveau: schoolTcfLevels[lesson.level],
    theme: lesson.title,
    scene: title,
    questions: [],
  }
}

function legacySupport(lesson: SchoolLesson, kind: SchoolCommunicationKind, suffix?: string): SchoolCommunicationSupport {
  const common = core(lesson, kind, lesson.title, suffix)
  if (kind === 'ce') {
    return { label: lesson.read.title, genre: 'affiche', exercise: {
      ...common, competence: 'CE', type_exercice: 'annonce',
      support: { titre: lesson.read.title, texte: lesson.read.lines.join('\n\n'), image: lesson.read.picture?.src ?? null },
      questions: lesson.read.questions.map(schoolQuestion),
    } }
  }
  if (kind === 'po') {
    return { label: lesson.title, exercise: {
      ...common, competence: 'PO', type_exercice: 'dialogue',
      support: {
        situation: lesson.speak.prompt,
        images: lesson.speak.picture ? [lesson.speak.picture.src] : undefined,
        repliques: [{ locuteur: 'eleve', texte: lesson.speak.model }],
        repliques_au_corrige: true,
      },
    } }
  }
  const support = { consigne: lesson.write.prompt, reponse_modele: lesson.write.model, nb_mots: {} }
  return { label: lesson.title, exercise: lesson.write.picture
    ? { ...common, competence: 'PE', type_exercice: 'image_question', support: { ...support, image: lesson.write.picture.src } }
    : { ...common, competence: 'PE', type_exercice: 'question_texte', support } }
}

function authoredReading(lesson: SchoolLesson, entry: SchoolCase): SchoolCommunicationSupport {
  const base = { ...core(lesson, 'ce', entry.title, entry.id), competence: 'CE' as const,
    questions: entry.questions.map(schoolQuestion) }
  const exercise: TcfCeExercise = entry.genre === 'email'
    ? { ...base, type_exercice: 'email', support: { de: entry.sender, a: 'Vous', objet: entry.title, texte: entry.body } }
    : entry.genre === 'whatsapp'
      ? { ...base, type_exercice: 'sms', support: { expediteur: entry.sender, texte: entry.body } }
      : { ...base, type_exercice: 'annonce', support: { titre: entry.title, texte: entry.body, image: null } }
  return { exercise, label: entry.title, genre: entry.genre }
}

function authoredWriting(lesson: SchoolLesson, entry: SchoolCase): SchoolCommunicationSupport {
  const exercise: TcfPeExercise = {
    ...core(lesson, 'pe', entry.title, entry.id), competence: 'PE', type_exercice: 'question_texte',
    support: { consigne: entry.task, reponse_modele: entry.model, nb_mots: {} },
  }
  return { exercise, label: entry.title }
}

function authoredSpeaking(lesson: SchoolLesson, entry: OralCase): SchoolCommunicationSupport {
  const observation = lesson.level === 'A1'
    ? 'Regardez les quatre images. Racontez la situation dans l’ordre.'
    : 'Regardez l’image. Décrivez la situation et jouez le dialogue.'
  const exercise: TcfPoImageInteraction = {
    ...core(lesson, 'po', entry.title, entry.id), competence: 'PO', type_exercice: 'image_interaction',
    consigne: `${observation}\n${entry.task}`,
    support: {
      images: entry.images, description_modele: entry.description, questions: entry.questions,
      descriptions_images: entry.captions,
      je_suis: entry.partner, vous_etes: entry.learner, lieu: entry.place, vous_voulez: entry.task,
      repliques: entry.dialogue ?? [{ locuteur: 'eleve', texte: entry.model }, { locuteur: 'examinateur', texte: entry.reply }],
    },
  }
  return { exercise, label: entry.title }
}

function grammarReading(reference: SourceReference): TcfCeExercise | undefined {
  const origin = reference.grammarReading
  if (!origin) return undefined
  const unit = grammarBankFor(origin.activityId, origin.level)?.units.find(({ id }) => id === reference.id)
  if (unit?.kind !== 'reading') return undefined
  return {
    id: unit.id, niveau: schoolTcfLevels[origin.level], competence: 'CE', type_exercice: 'annonce',
    support: { titre: unit.prompt, texte: unit.text, image: null },
    questions: unit.questions.map((question) => ({
      ...schoolQuestion({
        prompt: question.prompt, answer: question.answers[0]!,
        options: question.options?.map(({ text }) => text),
      }),
      sourceKey: question.id,
    })),
  }
}

function referenceSupport(lesson: SchoolLesson, kind: SchoolCommunicationKind, reference: SourceReference): SchoolCommunicationSupport[] {
  const source = reference.grammarReading ? grammarReading(reference) : reference.grammarSubtheme
    ? buildGrammarCommunication({
      subId: reference.grammarSubtheme, supportId: reference.id, typeId: 'vie-scolaire-' + kind,
      kindId: kind === 'po' ? lesson.level === 'A1' ? 'communication-po-sequence' : 'communication-po-image' : `communication-${kind}`,
      count: 5, rng: createRng(1),
    })
    : tcfExerciseById(reference.id)
  if (!source || source.competence.toLowerCase() !== kind) return []
  if (source.competence === 'PO' && lesson.level !== 'B1' &&
    (source.type_exercice !== 'image_interaction' || source.support.images.length !== (lesson.level === 'A1' ? 4 : 1))) return []
  const exercise = {
    ...source,
    id: core(lesson, kind, reference.label, reference.id).id,
    scene: reference.label,
  }
  return [{ exercise, label: reference.label, genre: reference.genre }]
}

export function schoolCommunicationBank(topic: string, kind: SchoolCommunicationKind, level?: SchoolLevel, retainedId?: string): SchoolCommunicationSupport[] {
  const lesson = lessons.get(topic.replace(/^vie-scolaire-/, ''))
  if (!lesson) return []
  const bank = schoolSupports(lesson, kind)
  if (!level) return bank
  const native = bank.filter(entry => entry.exercise.niveau === schoolTcfLevels[level] || entry.exercise.id === retainedId)
  const guided = schoolLessonAtLevel(lesson, level)
  return guided === lesson ? native : [legacySupport(guided, kind, 'guide-a2'), ...native]
}

function schoolSupports(lesson: SchoolLesson, kind: SchoolCommunicationKind): SchoolCommunicationSupport[] {
  const sources = schoolLessonSources(lesson)
  const reused = sources.flatMap(source =>
    (references[source.id]?.[kind] ?? []).flatMap(reference => referenceSupport(source, kind, reference)))
  if (kind === 'po') {
    const written = sources.flatMap(source => (oralFiles[`./banks/${source.id}-oral.json`] ?? [])
      .filter(entry => entry.images.length === (source.level === 'A1' ? 4 : 1))
      .map(entry => authoredSpeaking(source, entry)))
    const bank = [...written, ...reused]
    return bank.length ? bank : sources.map(source => legacySupport(source, kind))
  }
  const written = sources.flatMap(source => [
    legacySupport(source, kind),
    ...(caseFiles[`./banks/${source.id}-cases.json`] ?? []).map(entry =>
      kind === 'ce' ? authoredReading(source, entry) : authoredWriting(source, entry)),
  ])
  return [...written, ...reused]
}

export function schoolReadingArtworkJobs() {
  return SCHOOL_LESSONS.flatMap(lesson => {
    const bank = schoolCommunicationBank(lesson.id, 'ce')
    const guided = schoolLessonAtLevel(lesson, 'A2')
    if (guided !== lesson) bank.push(legacySupport(guided, 'ce', 'guide-a2'))
    return bank.flatMap(({ exercise, genre }) =>
      exercise.competence === 'CE'
        ? [{ exercise, genre: genre ?? (exercise.type_exercice === 'sms' ? 'whatsapp' : exercise.type_exercice === 'email' ? 'email' : 'affiche') }]
        : [])
  })
}
