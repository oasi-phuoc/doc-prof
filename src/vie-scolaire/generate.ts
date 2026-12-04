import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { ficheCommunicationItems } from '@/francais/fiches-communication'
import { completionFicheItems } from '@/grammaire/exercises/completion-fiche'
import { grammarWordCards } from '@/grammaire/exercises/word-vocab'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import type { TcfCoComplet, TcfExercise } from '@/tcf/types'
import { SCHOOL_KINDS, isSchoolKind } from './catalog'
import { SCHOOL_LESSONS } from './lecons'
import { schoolTcfLevels, selectedSchoolAudio } from './listening'
import { schoolQuestion } from './questions'
import { isVieScolaireType, type SchoolLesson, type SchoolLevel, type SchoolPicture } from './types'
import vocabularyAudio from './vocabulaire-audio.json'

const lessonSources = { A1: 'lecons.ts', A2: 'lecons-a2.ts', B1: 'lecons-b1.ts' }
const writingLines: Record<SchoolLevel, number> = { A1: 4, A2: 6, B1: 9 }
const lessons = new Map(SCHOOL_LESSONS.map((lesson) => [lesson.id, lesson]))
const pronunciation: Readonly<Record<string, string>> = vocabularyAudio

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
  if (!a5) return
  if (isSchoolKind(typeId, 'ce')) return count > 4 ? [true, false, true] : [true]
  if (isSchoolKind(typeId, 'pratique') && count > 3) return [false, true]
}

function theory(block: GrammarTheoryBlock): MathItem {
  return { layout: 'theory', answer: '', noPoints: true, theoryBlock: block, grammarTheoryFalc: true }
}

function pictureRows(pictures: readonly SchoolPicture[], breakAfter: boolean): MathItem[] {
  const rows: MathItem[] = []
  for (let index = 0; index < pictures.length; index += 2) {
    const row = theory({ kind: 'image-row', label: 'Illustrations', cells: pictures.slice(index, index + 2) })
    rows.push(breakAfter && index + 2 >= pictures.length ? { ...row, theoryPageBreakAfter: true } : row)
  }
  return rows
}

function theoryItems(lesson: SchoolLesson, a5: boolean): MathItem[] {
  const descriptions = Math.ceil(lesson.steps.length / 2)
  const pictures = Math.ceil(lesson.pictures.length / 4) * 2
  return [
    theory({ kind: 'heading', text: lesson.title }),
    theory({ kind: 'paragraph', text: lesson.objective }),
    ...pictureRows(lesson.pictures.slice(0, pictures), a5),
    theory({ kind: 'examples', label: 'Je regarde', marker: 'border', items: [lesson.situation] }),
    { ...theory({ kind: 'examples', label: 'Je comprends', marker: 'puces', items: [...lesson.steps.slice(0, descriptions)] }), theoryPageBreakAfter: true },
    theory({ kind: 'heading', text: `${lesson.title} · Un exemple`, sub: true }),
    ...pictureRows(lesson.pictures.slice(pictures), a5),
    theory({ kind: 'examples', label: 'Je retiens', marker: 'puces', items: [...lesson.steps.slice(descriptions)] }),
    ...pictureRows(lesson.examplePictures ?? [], a5),
    theory(typeof lesson.example === 'string'
      ? { kind: 'examples', label: 'Je regarde l’exemple', marker: 'border', items: [lesson.example] }
      : lesson.example),
    theory({ kind: 'practice', instruction: 'J’essaie', items: [lesson.practice] }),
  ]
}

function communication(lesson: SchoolLesson, kind: 'ce' | 'po' | 'pe'): TcfExercise {
  const common = {
    id: `vie-scolaire-${lesson.id}-${kind}`,
    niveau: schoolTcfLevels[lesson.level],
    theme: lesson.title,
    scene: lesson.title,
    questions: [],
  }
  switch (kind) {
    case 'ce':
      return {
        ...common, competence: 'CE', type_exercice: 'annonce',
        support: { titre: lesson.read.title, texte: lesson.read.lines.join('\n\n'), image: lesson.read.picture?.src ?? null },
        questions: lesson.read.questions.map(schoolQuestion),
      }
    case 'po':
      return {
        ...common, competence: 'PO', type_exercice: 'dialogue',
        support: {
          situation: lesson.speak.prompt,
          images: lesson.speak.picture ? [lesson.speak.picture.src] : undefined,
          repliques: [{ locuteur: 'eleve', texte: lesson.speak.model }],
          repliques_au_corrige: true,
        },
      }
    case 'pe': {
      const support = { consigne: lesson.write.prompt, reponse_modele: lesson.write.model, nb_mots: {} }
      return lesson.write.picture
        ? { ...common, competence: 'PE', type_exercice: 'image_question', support: { ...support, image: lesson.write.picture.src } }
        : { ...common, competence: 'PE', type_exercice: 'question_texte', support }
    }
  }
}

export function tryGenerateVieScolaireBlock(config: PageConfig, rng: Rng) {
  if (!isVieScolaireType(config.exerciseType)) return null
  const match = /^vie-scolaire-(.+)-(theorie|lexique|pratique|ce|co|po|pe)$/.exec(config.exerciseType)
  if (!match) return null
  const [, id, kind] = match
  const lesson = lessons.get(id)
  const type = SCHOOL_KINDS.find(([candidate]) => candidate === kind)
  if (!lesson || !type) return null
  const instruction = type[2]
  switch (kind) {
    case 'theorie':
      return { instruction: lesson.title, items: theoryItems(lesson, config.worksheetPaper === 'a5') }
    case 'lexique': {
      const recall = Boolean(config.grammarVocabRecall)
      const entries = shuffle(rng, lesson.words)
        .slice(0, Math.min(6, Math.max(1, config.count)))
        .map((word) => ({
          id: `${id}-${word.label}`, label: word.label, clue: word.clue,
          image: recall && word.pending ? undefined : word.image,
          imageAlt: word.imageAlt,
          audioSrc: pronunciation[word.label],
        }))
      return { instruction: recall ? 'Retrouvez chaque mot à l’aide de l’image ou de sa définition.' : instruction, items: grammarWordCards(entries, recall) }
    }
    case 'pratique':
      return {
        instruction: config.completionPresentation === 'gap' ? instruction : 'Choisissez une réponse par phrase.',
        items: completionFicheItems(lesson.completion.slice(0, Math.max(1, config.count)), config, `src/vie-scolaire/${lessonSources[lesson.level]}`, rng),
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
      return {
        instruction,
        items: ficheCommunicationItems(communication(lesson, kind), config, rng, {
          reference: 'Vie scolaire',
          writingLines: config.santePeLines ?? writingLines[lesson.level],
        }),
      }
    }
    default:
      return null
  }
}
