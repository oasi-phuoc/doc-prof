import type { SavedFiche } from '@/fiches/recipe'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { isA5DoubleFormat, pageForA5Half } from '@/components/generator/sheet-format'
import { logistiqueQuestionImages } from '@/logistique/question-images'
import type { MathItem } from '@/math/types'
import { maxOnlineQuestions, type OnlineImage, type OnlineMarkingQuestion, type OnlineQuestion } from './model'

const lines = (...parts: (string | undefined)[]) => parts.filter(Boolean).join('\n\n')
const image = ({ src, alt, caption }: OnlineImage): OnlineImage => ({ src, alt, caption })
const imagesFor = (item: MathItem) => logistiqueQuestionImages(item).filter(figure => figure.visibility === 'both').map(image)

function onlineQuestions(item: MathItem, instruction: string, defaultPoints: number): OnlineMarkingQuestion[] {
  if (item.layout === 'theory') return []
  if (item.libreCorrectionPending) throw Error('Vérifiez le corrigé des questions modifiées dans la fiche avant de la publier.')
  const prompt = lines(instruction, item.logistiqueNarrative, item.prompt)
  const points = item.points ?? defaultPoints
  const images = imagesFor(item)
  const table = item.logistiqueTable
  if (table?.presentation === 'completer-graphique' || table?.presentation === 'lire-graphique') {
    throw Error('Les exercices de lecture et de tracé de graphiques restent disponibles sur la fiche imprimée. Remplacez ces questions avant de publier en ligne.')
  }
  const support = table?.headers.length ? { title: table.title ?? '', headers: table.headers,
    rows: table.rows.map(row => row.map(cell => typeof cell === 'string' ? cell : '_____')) } : undefined
  if (table?.questions?.length) return table.questions.map(question => ({
    prompt: lines(prompt, question.prompt, question.kind === 'calcul' ? question.calculation : undefined),
    correction: question.answer,
    points: question.points ?? defaultPoints,
    ...(question.kind === 'choix' && { options: question.options }),
    images: [...images, ...(question.figure ? [image(question.figure)] : []),
      ...(question.images ?? []).filter(figure => figure.visibility === 'both').map(image)],
    table: support,
  }))

  const visual = item.logistiqueVisualExercise
  let display: OnlineQuestion = { prompt, images, points, table: support }
  if (visual) {
    const options = visual.photos.map((_, index) => `Photo ${visual.presentation === 'qcm-photos' ? String.fromCharCode(65 + index) : index + 1}`)
    display = { ...display, images: visual.photos.map((photo, index) => ({ src: photo.src, alt: photo.alt, caption: options[index] })) }
    if (visual.presentation === 'qcm-photos') display.options = options
    else display.prompt = lines(prompt, visual.targets.map(target => target.text).join('\n'))
  } else if (item.logistiqueMatching) {
    display.prompt = lines(prompt, item.vocabPairs?.map(({ left }) => left).join('\n'), item.options?.join('\n'))
  } else if (item.logistiqueChoice?.kind === 'true-false' && item.logistiqueChoice.justification !== undefined) {
    display.prompt = lines(prompt, 'Écrivez « Vrai » ou « Faux ». Expliquez votre réponse.')
  } else if (item.options?.length && item.layout === 'select') {
    display.options = item.options
    if (item.logistiqueChoice?.kind === 'multiple') display.multiple = true
  } else if (item.logistiqueGaps?.words?.length) {
    display.prompt = lines(prompt, `Mots proposés\n${item.logistiqueGaps.words.join(' · ')}`)
  }
  const correction = lines(item.calcAnswer, item.responseAnswer ?? item.answer,
    item.logistiqueChoice?.kind === 'true-false' ? item.logistiqueChoice.justification : undefined)
  return [{ ...display, correction }]
}

export async function prepareOnlineEvaluation(fiche: SavedFiche, half: 'left' | 'right') {
  const { recipe } = fiche
  const a5 = isA5DoubleFormat(recipe.sheetFormat)
  const pages = a5 ? recipe.pages.map(page => pageForA5Half(page, half)) : recipe.pages
  const { buildWorksheets } = await import('@/math/generate')
  const sheets = buildWorksheets(pages, recipe.seed, recipe.pointsPerQuestion, { evaluation: true, a5 })
  const questions: OnlineMarkingQuestion[] = []
  const seen = new Set<string>()
  for (const sheet of sheets) {
    if (sheet.domain !== LOGISTIQUE_EVALUATION_DOMAIN) continue
    for (const block of sheet.blocks) {
      for (const [index, item] of block.items.entries()) {
        const sourceIndex = block.logistiqueTheorySlices?.[index]?.sourceIndex ?? (block.itemOffset ?? 0) + index
        const key = `${sheet.configIndex}/${block.sourceBlockIndex ?? block.exerciseIndex}/${sourceIndex}`
        if (seen.has(key)) continue
        seen.add(key)
        questions.push(...onlineQuestions(item, block.instruction, block.pointsPerQuestion ?? recipe.pointsPerQuestion))
      }
    }
  }
  if (questions.length < 1 || questions.length > maxOnlineQuestions) throw Error(`La fiche doit contenir entre 1 et ${maxOnlineQuestions} questions.`)
  if (questions.some(({ prompt, correction }) => !prompt.trim() || !correction.trim())) throw Error('Chaque question doit avoir un énoncé et un corrigé dans la fiche.')
  return questions
}
