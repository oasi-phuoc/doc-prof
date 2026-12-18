import { guidedListening, guidedTheory } from './guided-a2'
import { normalizeTheoryBlocks } from '@/francais/grammar-theory'
import { theoryStudyTitle } from '@/francais/theory-study'
import { grammarCoEntries } from '@/grammaire/exercises/co-bank'
import type { Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { tcfBankQuestionKey, unusedTcfBankQuestions } from '@/tcf/ce-questions'
import { tcfExerciseItems } from '@/tcf/generate'
import { tcfExerciseById } from '@/tcf/loader'
import { peEvaluation } from '@/tcf/pe-evaluation'
import type { TcfCoComplet, TcfExercise } from '@/tcf/types'
import { isSanteTheoryType, normalizeLegacySanteBlock, SANTE_BODY_LISTEN_TYPE, SANTE_BODY_STAND_TYPE, santeActivityByType, santeAnatomyListeningTopic } from './catalog'
import { santeLinkedPrompts, santeSpecialistQuestions, santeTheory } from './content'
import { santeIllustratedTheory } from './illustrated-theory'
import { studyLessonItems, studyParagraph, studyWords } from '@/francais/study-lesson'
import { santeListeningExercise, generateSantePractice } from './pratique'
import { santeDefinitionFormatFor, santeDefinitionInstructions } from './pratique-catalogue'
import { santeBankAtLevel } from './levels'
import type { SanteLevel } from './types'
import { BODY_GAME_TYPE, drawBodyGame } from './jeu-corps'
import { BODY_WRITING_TYPE, drawBodyWriting } from './production-corps'
import { drawSanteOral, santeOralBank } from './oral'
import { drawSanteReading, santeReadingBank } from './reading'
import { drawSanteWriting, santeWritingBank } from './writing'
import { diseaseLessons, SANTE_DISEASES_THEORY } from './maladies'
import { generateSanteOrder, isSanteOrderType } from './phrases'

function listeningItems(exercise: TcfCoComplet, rng: Rng, config: PageConfig, phrases = false): MathItem[] {
  const forms = exercise.questions.map((question, index) => config.tcfFormModes?.[index + 1] ??
    (config.santeListeningFormat === 'texte' ? 'qcm_texte' as const
      : config.santeListeningFormat === 'images' && question.formes?.qcm_image ? 'qcm_image' as const : undefined))
  return tcfExerciseItems(exercise, rng, [undefined, ...forms]).map((item) => ({
    ...item, tcfExerciseId: exercise.id,
    ...(item.tcf?.kind === 'audio_cadre' ? { tcf: { ...item.tcf, santeListening: phrases ? 'phrases' as const : 'document' as const } } : {}),
  }))
}

export function santeExerciseForType(typeId: string): TcfExercise | undefined {
  const activity = santeActivityByType.get(typeId)
  if (!activity) return undefined
  const grammarSource = activity.grammarCoSource
    ? grammarCoEntries(activity.grammarCoSource, 'A1').find((entry) => entry.exercise.id === activity.sourceId)?.exercise
    : undefined
  const source = activity.exercise ?? (grammarSource
    ? { ...grammarSource, id: activity.id, questions: santeSpecialistQuestions }
    : tcfExerciseById(activity.sourceId))
  if (!source) return undefined
  const labelled = activity.supportTitle ? { ...source, scene: activity.supportTitle } : source
  const filtered = activity.questionIndexes
    ? { ...labelled, questions: activity.questionIndexes.flatMap((index) => source.questions.slice(index, index + 1)) }
    : labelled
  const prompts = santeLinkedPrompts[activity.id]
  if (!prompts) return filtered
  if (filtered.type_exercice === 'image_interaction') {
    return {
      ...filtered,
      support: {
        ...filtered.support,
        questions: filtered.support.questions.map((prompt) => prompts[prompt] ?? prompt),
        repliques: filtered.support.repliques.map((reply) => {
          const texte = reply.locuteur === 'examinateur' ? prompts[reply.texte] : undefined
          return texte ? { ...reply, texte } : reply
        }),
      },
    }
  }
  return {
    ...filtered,
    questions: filtered.questions.map((question) => {
      const enonce = prompts[question.enonce]
      return enonce ? { ...question, enonce, sourceKey: tcfBankQuestionKey(question) } : question
    }),
  }
}

export function tryGenerateSanteBlock(
  config: PageConfig,
  rng: Rng,
  level?: SanteLevel,
): { instruction: string; items: MathItem[]; bankQuestionCap?: number } | null {
  if (config.domain !== 'santé') return null
  const selected = normalizeLegacySanteBlock(config)
  const bodyLevel = level === 'A2' || level === 'A1' ? level : selected.santeBodyGameLevel ?? 'A1'
  if (isSanteOrderType(selected.exerciseType)) return generateSanteOrder(selected, rng)
  const activity = santeActivityByType.get(selected.exerciseType)
  if (!activity) return null
  if (level === 'A2' && activity.level === 'B1') {
    const adapted = guidedTheory(activity.id)
    if (adapted) return adapted
  }
  const bodyListening = selected.exerciseType === SANTE_BODY_LISTEN_TYPE
  const listeningTopic = santeAnatomyListeningTopic(selected)
  if (listeningTopic) {
    const saved = selected.tcfExercise
    const exercise = saved?.id === `sante-${listeningTopic}-pistes-anatomie` && saved.competence === 'CO' && saved.type_exercice === 'complet'
      ? saved : santeListeningExercise(listeningTopic, selected.count, rng, selected.santeListeningPhrases)
    return { instruction: exercise.consigne ?? 'Écoutez chaque piste. Identifiez la partie du corps.',
      items: listeningItems(exercise, rng, selected, true),
    }
  }
  if (selected.exerciseType === BODY_GAME_TYPE) {
    const configured = selected.tcfExercise
    const source = drawBodyGame(bodyLevel, rng, selected.santeBodyTextId)
    const exercise = configured?.competence === 'CE' && configured.type_exercice === 'annonce' &&
      (!selected.santeBodyTextId || configured.id === source.id) ? configured : source
    const bank = exercise.id === source.id ? source : santeReadingBank(selected.exerciseType)?.find(({ id }) => id === exercise.id)
    const count = Math.max(1, Math.min(source.questions.length, selected.count || source.questions.length))
    const support = exercise === configured ? exercise : { ...exercise, questions: exercise.questions.slice(0, count) }
    const forms = support.questions.map((question, index) => selected.tcfFormModes?.[index + 1] ??
      (selected.santeBodyGameFormat === 'qcm_image' && question.formes?.qcm_image ? 'qcm_image' as const : undefined))
    return {
      instruction: selected.libreInstruction ?? exercise.consigne ?? activity.instruction ?? '',
      items: tcfExerciseItems(support, rng, [undefined, ...forms]).map((item) => ({ ...item, tcfExerciseId: support.id })),
      bankQuestionCap: exercise.questions.length + unusedTcfBankQuestions(exercise, bank).length,
    }
  }
  const readingBank = santeBankAtLevel(santeReadingBank(selected.exerciseType), level)
  if (readingBank?.length) {
    const source = drawSanteReading(readingBank, rng, selected.santeBodyTextId ?? selected.tcfExercise?.id)
    const edited = selected.tcfExercise
    const exercise = edited?.competence === 'CE' && edited.id === source.id ? edited : source
    const picked = exercise === edited
      ? exercise : { ...exercise, questions: exercise.questions.slice(0, selected.count) }
    return {
      instruction: selected.libreInstruction ?? exercise.consigne ?? activity.instruction ?? '',
      items: tcfExerciseItems(picked, rng, selected.tcfFormModes).map((item) => ({ ...item, tcfExerciseId: exercise.id })),
      bankQuestionCap: exercise.questions.length + unusedTcfBankQuestions(exercise, source).length,
    }
  }
  if (activity.practice) {
    const format = activity.practice.kind === 'definition' ? santeDefinitionFormatFor(selected.santeDefinitionFormat) : undefined
    const diagramQcm = activity.practice.kind === 'reperes' && selected.santeDiagramFormat === 'qcm'
    const kind = format ?? (diagramQcm ? 'reperes-qcm' : activity.practice.kind)
    const instruction = format ? santeDefinitionInstructions[format] : diagramQcm
      ? 'Regardez l’image. Cochez le mot qui correspond à chaque numéro.' : activity.instruction
    return {
      instruction: selected.libreInstruction ?? instruction ?? '',
      items: generateSantePractice({ ...activity.practice, kind }, selected.count, rng, selected.santeMatchEdits),
    }
  }

  const illustratedLessons = selected.exerciseType === SANTE_DISEASES_THEORY ? diseaseLessons(selected.santeDiseaseIds)
    : santeIllustratedTheory(activity)
  if (illustratedLessons) {
    return {
      instruction: theoryStudyTitle(activity.label),
      items: illustratedLessons.map((lesson) => ({
        layout: 'theory',
        mathTheory: { ...lesson, topic: selected.topic },
        answer: '',
        noPoints: true,
      })),
    }
  }

  const blocks = activity.theory ?? santeTheory[activity.id]
  if (blocks) {
    if (activity.id === 'soins-deplacements-theorie-a1' || activity.id === 'specialistes-deplacements-theorie-a1') {
      const title = blocks[0]?.kind === 'heading' ? blocks[0].text : theoryStudyTitle(activity.label)
      const detail = blocks.slice(1).filter(block => block.kind !== 'page')
      const split = detail.findIndex(block =>
        (block.kind === 'heading' || block.kind === 'paragraph') && block.text.startsWith('Quand on va voir'))
      const items = studyLessonItems(title, [
        { role: 'objective', blocks: [studyParagraph('Je choisis les mots pour dire où je vais et qui je vais voir.')] },
        { role: 'words', blocks: [studyWords([['À', 'Sert ici à indiquer un lieu.'], ['Chez', 'Sert ici à dire quelle personne je vais voir.']])] },
        { role: 'discovery', blocks: detail.slice(0, 1) },
        { role: 'rule', blocks: detail.slice(1, split), newPage: true },
        { role: 'example', blocks: detail.slice(split) },
        { role: 'practice', blocks: [{ kind: 'practice', instruction: 'Complète avec « à la » ou « chez le ».', items: [
          { prompt: 'J’ai rendez-vous ___ dentiste.', answer: 'chez le', explanation: 'Je dis quelle personne je vais voir.' },
        ] }] },
        { role: 'summary', blocks: [studyParagraph('Pour un lieu, je dis « à la pharmacie » ou « à l’hôpital ». Pour une personne, je dis « chez le dentiste » ou « chez la pédiatre ».')] },
      ])
      return { instruction: title, items }
    }
    const items: MathItem[] = []
    for (const block of normalizeTheoryBlocks(blocks)) {
      if (block.kind === 'page') {
        const previous = items.at(-1)
        if (previous) previous.theoryPageBreakAfter = true
      } else {
        items.push({
          layout: 'theory', prompt: `${activity.id}-${items.length}`, answer: '', theoryBlock: block, noPoints: true,
        })
      }
    }
    return {
      instruction: isSanteTheoryType(selected.exerciseType) ? theoryStudyTitle(activity.label) : `${activity.label} (${activity.level})`,
      items,
    }
  }

  const oralBank = santeBankAtLevel(santeOralBank(selected.exerciseType), level)
  const writingBank = santeBankAtLevel(santeWritingBank(selected.exerciseType), level)
  const original = selected.exerciseType === BODY_WRITING_TYPE
    ? drawBodyWriting(bodyLevel, rng, selected.santeBodyTextId ?? selected.tcfExercise?.id)
    : oralBank ? drawSanteOral(oralBank, rng, selected.santeBodyTextId ?? selected.tcfExercise?.id)
    : writingBank ? drawSanteWriting(writingBank, rng, selected.santeBodyTextId ?? selected.tcfExercise?.id)
    : santeExerciseForType(bodyListening && selected.santeListeningTrack === 'stand' ? SANTE_BODY_STAND_TYPE : selected.exerciseType)
  if (!original) {
    return {
      instruction: '',
      items: [{ layout: 'text', prompt: 'Le document de cet exercice est indisponible.', answer: '', noPoints: true }],
    }
  }
  const source = level === 'A2' ? guidedListening(activity.id, original) : original
  const edited = config.tcfExercise
  const exercise = edited?.id === source.id && edited.competence === source.competence &&
    edited.type_exercice === source.type_exercice ? edited : source
  const instruction = original === source && exercise.consigne === source.consigne ? activity.instruction ?? exercise.consigne : exercise.consigne
  if (bodyListening && exercise.type_exercice === 'complet') {
    const audioExercise = edited?.id === exercise.id ? exercise : { ...exercise, questions: exercise.questions.slice(0, selected.count) }
    return { instruction: instruction ?? '', items: listeningItems(audioExercise, rng, selected) }
  }
  const items = tcfExerciseItems(exercise, rng, config.tcfFormModes).map((item) => ({
    ...item,
    tcfExerciseId: exercise.id,
  }))
  const last = items.at(-1)
  if (last && exercise.competence === 'PE' && !(exercise.type_exercice === 'image_question' && exercise.support.qcm_seul)) {
    last.tcfPeEvaluation = peEvaluation(exercise, exercise.points ?? 10, instruction)
  }
  return { instruction: instruction ?? '', items }
}
