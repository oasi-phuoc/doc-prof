import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { StudyTheoryRole } from '@/francais/theory-study'
import { ficheCommunicationItems } from '@/francais/fiches-communication'
import { completionFicheItems } from '@/grammaire/exercises/completion-fiche'
import { grammarWordCards } from '@/grammaire/exercises/word-vocab'
import { santeDefinitionFormatFor, santeDefinitionInstructions } from '@/sante/pratique-catalogue'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import type { TcfCoComplet } from '@/tcf/types'
import { SCHOOL_KINDS, isSchoolKind, schoolQuestionLimits } from './catalog'
import { SCHOOL_LESSONS, schoolLessonSources } from './lecons'
import { selectedSchoolAudio } from './listening'
import { schoolCommunicationBank } from './communication'
import { schoolCalendarPractice } from './calendrier-pratique'
import { isVieScolaireType, type SchoolLesson, type SchoolLevel, type SchoolPicture } from './types'
import vocabularyAudio from './vocabulaire-audio.json'

const lessonSources = { A1: 'lecons.ts', A2: 'lecons-a2.ts', B1: 'lecons-b1.ts' }
const writingLines: Record<SchoolLevel, number> = { A1: 4, A2: 6, B1: 9 }
const lessons = new Map(SCHOOL_LESSONS.map((lesson) => [lesson.id, lesson]))
const pronunciation: Readonly<Record<string, string>> = vocabularyAudio

function schoolWordCards(lesson: SchoolLesson, rng: Rng, recall: boolean): MathItem[] {
  const words = lesson.orderedVocabulary ? lesson.words : shuffle(rng, lesson.words)
  return grammarWordCards(words.map((word) => ({
    id: `${lesson.id}-${word.label}`, label: word.label, clue: word.clue,
    image: word.image,
    hideImageInRecall: word.pending,
    imageAlt: word.imageAlt,
    audioSrc: word.audioSrc ?? pronunciation[word.label],
  })), recall)
}

export function schoolVocabCandidates(typeId: string, rng: Rng, recall: boolean): MathItem[] {
  if (!isSchoolKind(typeId, 'lexique')) return []
  const lesson = lessons.get(typeId.slice('vie-scolaire-'.length, -'-lexique'.length))
  return lesson ? schoolWordCards(lesson, rng, recall) : []
}

export function schoolVocabInstruction(recall: boolean): string {
  return recall ? 'Retrouvez chaque mot à l’aide de l’image ou de sa définition.' : 'Lisez les mots et leur définition.'
}

function questionPageBreaks(exercise: TcfCoComplet, config: PageConfig): number[] | undefined {
  const a5 = config.worksheetPaper === 'a5'
  const visual = exercise.questions.some((question, index) => question.image || question.images?.length ||
    (config.tcfFormModes?.[index + 1] ?? question.type_reponse) === 'qcm_image')
  const perPage = a5 ? (visual ? 1 : 2) : (visual ? 3 : 6)
  return exercise.questions.flatMap((_, index) => index > 0 && index % perPage === 0 ? [index + 1] : [])
}

export function schoolPageBreaks(typeId: string, count: number, columns: number, a5: boolean): boolean[] | undefined {
  if (isSchoolKind(typeId, 'lexique')) {
    const rowsPerPage = !a5 && columns === 1 ? 3 : 2
    const cardsPerPage = Math.max(1, columns) * rowsPerPage
    if (count > cardsPerPage) return Array.from({ length: count }, (_, index) => (index + 1) % cardsPerPage === 0)
  }
  if (isSchoolKind(typeId, 'ce') && (a5 || count > 6)) {
    const questionsPerPage = a5 ? 2 : 5
    return Array.from({ length: count }, (_, index) => index % questionsPerPage === 0)
  }
  if (isSchoolKind(typeId, 'definition') && a5 && count > 2) {
    return Array.from({ length: count }, (_, index) => (index + 1) % 2 === 0)
  }
  if (isSchoolKind(typeId, 'pratique')) {
    const questionsPerPage = a5 ? 2 : 6
    if (count > (a5 ? 3 : questionsPerPage)) {
      return Array.from({ length: count }, (_, index) => (index + 1) % questionsPerPage === 0)
    }
  }
}

function theory(block: GrammarTheoryBlock, studyTheoryRole?: StudyTheoryRole): MathItem {
  return { layout: 'theory', answer: '', noPoints: true, theoryBlock: block, grammarTheoryFalc: true, studyTheoryRole }
}

function pictureRows(pictures: readonly SchoolPicture[], breakAfter: boolean, role: 'discovery' | 'example'): MathItem[] {
  const rows: MathItem[] = []
  for (let index = 0; index < pictures.length; index += 2) {
    const row = theory({ kind: 'image-row', label: 'Illustrations', cells: pictures.slice(index, index + 2) }, role)
    rows.push(breakAfter && index + 2 >= pictures.length ? { ...row, theoryPageBreakAfter: true } : row)
  }
  return rows
}

function theoryItems(lesson: SchoolLesson, a5: boolean): MathItem[] {
  const descriptions = Math.ceil(lesson.steps.length / 2)
  const pictures = Math.ceil(lesson.pictures.length / 4) * 2
  return [
    theory({ kind: 'heading', text: lesson.title }),
    theory({ kind: 'paragraph', text: lesson.objective }, 'objective'),
    ...pictureRows(lesson.pictures.slice(0, pictures), a5, 'discovery'),
    theory({ kind: 'examples', label: 'Je regarde', marker: 'border', items: [lesson.situation] }),
    { ...theory({ kind: 'examples', label: 'Je comprends', marker: 'numeros', items: [...lesson.steps.slice(0, descriptions)] }),
      studyTheoryWords: lesson.words.slice(0, 2).map(({ label, clue }) => [label, clue]), theoryPageBreakAfter: true },
    theory({ kind: 'heading', text: lesson.title }),
    ...pictureRows(lesson.pictures.slice(pictures), a5, 'discovery'),
    theory({ kind: 'examples', label: 'Je retiens', marker: 'puces', items: [...lesson.steps.slice(descriptions)] }),
    ...pictureRows(lesson.examplePictures ?? [], a5, 'example'),
    theory(typeof lesson.example === 'string'
      ? { kind: 'examples', label: 'Je regarde l’exemple', marker: 'border', items: [lesson.example] }
      : lesson.example, 'example'),
    theory({ kind: 'practice', instruction: 'J’essaie', items: [lesson.practice] }),
  ]
}

export function tryGenerateVieScolaireBlock(config: PageConfig, rng: Rng) {
  if (!isVieScolaireType(config.exerciseType)) return null
  const match = /^vie-scolaire-(.+)-([a-z]+)$/.exec(config.exerciseType)
  if (!match) return null
  const [, id, kind] = match
  const lesson = lessons.get(id)
  const type = SCHOOL_KINDS.find(([candidate]) => candidate === kind)
  if (!lesson || !type) return null
  const instruction = type[2]
  switch (kind) {
    case 'theorie': {
      const sources = schoolLessonSources(lesson)
      const items = sources.flatMap((source, index) => {
        const section = theoryItems(source, config.worksheetPaper === 'a5')
        if (index < sources.length - 1) section[section.length - 1]!.theoryPageBreakAfter = true
        return section
      })
      return { instruction: lesson.title, items }
    }
    case 'lexique': {
      const recall = Boolean(config.grammarVocabRecall)
      const count = Math.min(schoolQuestionLimits(lesson, 'lexique').maxCount, Math.max(1, config.count))
      const items = schoolWordCards(lesson, rng, recall).slice(0, count)
      return { instruction: schoolVocabInstruction(recall), items }
    }
    case 'pratique':
      return {
        instruction: config.completionPresentation === 'gap' ? instruction : 'Choisissez une réponse par phrase.',
        items: completionFicheItems(lesson.completion.slice(0, Math.max(1, config.count)), config,
          `src/vie-scolaire/${lesson.source ?? lessonSources[lesson.level]}`, rng),
      }
    case 'relier':
    case 'classer':
    case 'definition':
    case 'articles':
    case 'ordre': {
      const cap = schoolQuestionLimits(lesson, kind).maxCount
      const practice = kind === 'definition' ? santeDefinitionFormatFor(config.santeDefinitionFormat) : kind
      return {
        instruction: config.libreInstruction ?? (practice === 'definition-images' || practice === 'definition-relier'
          ? santeDefinitionInstructions[practice] : instruction),
        items: schoolCalendarPractice(lesson, practice, Math.min(cap, Math.max(1, config.count)), rng, config.santeMatchEdits),
      }
    }
    case 'co': {
      const track = selectedSchoolAudio(config.exerciseType, config.grammarCoAudioId)
      if (!track) return null
      const trueFalse = config.grammarCoFormat === 'true-false' && track.statements.length > 0
      const { exercise } = track
      return {
        instruction: trueFalse ? 'Écoutez l’enregistrement. Pour chaque phrase, cochez Vrai ou Faux.' : instruction,
        tcfQuestionPageBreakBefore: trueFalse ? undefined : questionPageBreaks(exercise, config),
        items: ficheCommunicationItems(exercise, config, rng, {
          reference: 'Vie scolaire',
          writingLines: writingLines[lesson.level],
          statements: track.statements,
        }),
      }
    }
    case 'ce':
    case 'po':
    case 'pe': {
      const bank = schoolCommunicationBank(id, kind)
      const exercise = bank.find(({ exercise }) => exercise.id === config.schoolSupportId)?.exercise ?? bank[0]?.exercise
      if (!exercise) return null
      return {
        instruction: exercise.consigne ?? instruction,
        items: ficheCommunicationItems(exercise, config, rng, {
          reference: 'Vie scolaire',
          writingLines: config.santePeLines ?? writingLines[lesson.level],
        }),
      }
    }
    default:
      return null
  }
}
