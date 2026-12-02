import { normalizeTheoryBlocks } from '@/francais/grammar-theory'
import { grammarCoEntries } from '@/grammaire/exercises/co-bank'
import type { Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { tcfBankQuestionKey } from '@/tcf/ce-questions'
import { tcfExerciseItems } from '@/tcf/generate'
import { tcfExerciseById } from '@/tcf/loader'
import { peEvaluation } from '@/tcf/pe-evaluation'
import type { TcfExercise } from '@/tcf/types'
import { normalizeLegacySanteBlock, SANTE_BODY_LISTEN_TYPE, santeActivityByType } from './catalog'
import { santeLinkedPrompts, santeSpecialistQuestions, santeTheory } from './content'
import { generateSanteListening, generateSantePractice } from './pratique'
import { santeDefinitionInstructions } from './pratique-catalogue'
import { BODY_GAME_QUESTION_COUNT, BODY_GAME_TYPE, drawBodyGame } from './jeu-corps'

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
  const filtered = activity.questionIndexes
    ? { ...source, questions: activity.questionIndexes.flatMap((index) => source.questions.slice(index, index + 1)) }
    : source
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
): { instruction: string; items: MathItem[] } | null {
  if (config.domain !== 'santé') return null
  const selected = normalizeLegacySanteBlock(config)
  const activity = santeActivityByType.get(selected.exerciseType)
  if (!activity) return null
  const bodyListening = selected.exerciseType === SANTE_BODY_LISTEN_TYPE
  const listeningTopic = bodyListening && selected.santeListeningTrack === 'phrases' ? 'corps'
    : activity.practice?.kind === 'ecouter' ? activity.practice.anatomy : undefined
  if (listeningTopic) {
    return { instruction: 'Écoutez chaque piste. Cochez la partie du corps correspondante.',
      items: generateSanteListening(listeningTopic, selected.count, rng, selected.santeListeningFormat, selected.santeListeningPhrases),
    }
  }
  if (selected.exerciseType === BODY_GAME_TYPE && selected.tcfExercise?.id !== BODY_GAME_TYPE) {
    const configured = selected.tcfExercise
    const source = drawBodyGame(selected.santeBodyGameLevel ?? 'A1', rng, configured?.id)
    const exercise = configured?.id === source.id && configured.type_exercice === 'annonce' ? configured : source
    const count = Math.max(1, Math.min(BODY_GAME_QUESTION_COUNT, selected.count || BODY_GAME_QUESTION_COUNT))
    const support = { ...exercise, questions: exercise.questions.slice(0, count) }
    const forms = support.questions.map((question) => selected.santeBodyGameFormat === 'qcm_image' && question.formes?.qcm_image
      ? 'qcm_image' as const : 'qcm_texte' as const)
    return { instruction: 'Lisez le texte. Cochez la bonne réponse pour chaque question.',
      items: tcfExerciseItems(support, rng, [undefined, ...forms]).map((item) => ({ ...item, tcfExerciseId: support.id })),
    }
  }
  if (activity.practice) {
    const format = activity.practice.kind === 'definition' ? selected.santeDefinitionFormat ?? 'definition-qcm' : undefined
    const diagramQcm = activity.practice.kind === 'reperes' && selected.santeDiagramFormat === 'qcm'
    const kind = format ?? (diagramQcm ? 'reperes-qcm' : activity.practice.kind)
    const instruction = format ? santeDefinitionInstructions[format] : diagramQcm
      ? 'Regardez l’image. Cochez le mot qui correspond à chaque numéro.' : activity.instruction
    return {
      instruction: selected.libreInstruction ?? instruction ?? '',
      items: generateSantePractice({ ...activity.practice, kind }, selected.count, rng, selected.santeMatchEdits),
    }
  }

  const blocks = activity.theory ?? santeTheory[activity.id]
  if (blocks) {
    return {
      instruction: `${activity.label} (${activity.level})`,
      items: normalizeTheoryBlocks(blocks)
        .filter((block) => block.kind !== 'page')
        .map((block, index) => ({
          layout: 'theory',
          prompt: `${activity.id}-${index}`,
          answer: '',
          theoryBlock: block,
          noPoints: true,
        })),
    }
  }

  const source = santeExerciseForType(bodyListening && selected.santeListeningTrack === 'stand'
    ? 'sante-corps-co-a2' : selected.exerciseType)
  if (!source) {
    return {
      instruction: '',
      items: [{ layout: 'text', prompt: 'Le document de cet exercice est indisponible.', answer: '', noPoints: true }],
    }
  }
  const edited = config.tcfExercise
  const exercise = edited?.id === source.id && edited.competence === source.competence &&
    edited.type_exercice === source.type_exercice ? edited : source
  const instruction = exercise.consigne === source.consigne ? activity.instruction : exercise.consigne
  const audioExercise = bodyListening && !edited ? { ...exercise, questions: exercise.questions.slice(0, selected.count) } : exercise
  const forms = bodyListening && selected.santeListeningFormat ? [undefined, ...audioExercise.questions.map((question) =>
    selected.santeListeningFormat === 'images' && question.formes?.qcm_image ? 'qcm_image' as const : 'qcm_texte' as const,
  )] : config.tcfFormModes
  const items = tcfExerciseItems(audioExercise, rng, forms).map((item) => ({
    ...item,
    ...(bodyListening && item.tcf?.kind === 'audio_cadre' ? { tcf: { ...item.tcf, showAudioInStudent: true } } : {}),
    tcfExerciseId: exercise.id,
  }))
  const last = items.at(-1)
  if (last && exercise.competence === 'PE') {
    last.tcfPeEvaluation = peEvaluation(exercise, exercise.points ?? 10, instruction)
  }
  return { instruction: instruction ?? '', items }
}
