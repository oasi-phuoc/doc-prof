import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { ficheCommunicationItems, ficheQuestion } from '@/francais/fiches-communication'
import { completionFicheItems } from '@/grammaire/exercises/completion-fiche'
import { grammarWordCards } from '@/grammaire/exercises/word-vocab'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import type { TcfExercise, TcfNiveau } from '@/tcf/types'
import audioBank from './audios.json'
import { SCHOOL_KINDS, isSchoolKind } from './catalog'
import { SCHOOL_LESSONS } from './lecons'
import { isVieScolaireType, type SchoolAudio, type SchoolLesson, type SchoolLevel, type SchoolPicture } from './types'
import vocabularyAudio from './vocabulaire-audio.json'

const lessonSources = { A1: 'lecons.ts', A2: 'lecons-a2.ts', B1: 'lecons-b1.ts' }
const levels: Record<SchoolLevel, TcfNiveau> = { A1: 'A0-A1', A2: 'A1-A2', B1: 'A2-B1' }
const writingLines: Record<SchoolLevel, number> = { A1: 4, A2: 6, B1: 9 }
const lessons = new Map(SCHOOL_LESSONS.map((lesson) => [lesson.id, lesson]))
const audios: Record<string, readonly SchoolAudio[]> = audioBank
const pronunciation: Readonly<Record<string, string>> = vocabularyAudio

export function vieScolaireAudiosForType(typeId: string): readonly SchoolAudio[] {
  return isSchoolKind(typeId, 'co') ? audios[typeId.slice('vie-scolaire-'.length, -'-co'.length)] ?? [] : []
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

function communication(lesson: SchoolLesson, kind: 'ce' | 'co' | 'po' | 'pe', audio?: SchoolAudio): TcfExercise | undefined {
  const common = {
    id: `vie-scolaire-${lesson.id}-${kind}${audio ? `-${audio.id}` : ''}`,
    niveau: levels[lesson.level],
    theme: lesson.title,
    scene: lesson.title,
    questions: [],
  }
  switch (kind) {
    case 'ce':
      return {
        ...common, competence: 'CE', type_exercice: 'annonce',
        support: { titre: lesson.read.title, texte: lesson.read.lines.join('\n\n'), image: lesson.read.picture?.src ?? null },
        questions: lesson.read.questions.map((question) => ficheQuestion({ ...question, shuffleChoices: true })),
      }
    case 'co':
      if (!audio) return undefined
      return {
        ...common, competence: 'CO', type_exercice: 'complet',
        support: { audio: audio.src, transcription: audio.transcript },
        questions: audio.questions.map((question) => ficheQuestion({ ...question, shuffleChoices: true })),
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
    case 'ce':
    case 'co':
    case 'po':
    case 'pe': {
      const choices = vieScolaireAudiosForType(config.exerciseType)
      const audio = choices.find((candidate) => candidate.id === config.grammarCoAudioId) ?? choices[0]
      const exercise = communication(lesson, kind, audio)
      if (!exercise) return null
      return {
        instruction: kind === 'co' && config.grammarCoFormat === 'true-false'
          ? 'Écoutez l’enregistrement. Pour chaque phrase, cochez Vrai ou Faux.'
          : instruction,
        tcfQuestionPageBreakBefore: kind === 'co' && config.grammarCoFormat !== 'true-false'
          && config.worksheetPaper === 'a5' && lesson.level === 'B1' ? [3] : undefined,
        items: ficheCommunicationItems(exercise, config, rng, {
          reference: 'Vie scolaire',
          writingLines: writingLines[lesson.level],
          statements: audio?.statements,
        }),
      }
    }
    default:
      return null
  }
}
