import type { ExerciseBlock, MathItem } from '@/math/types'
import { mathSupport } from './math-support'
import { evaSupport } from './eva-support'
import type { SavedFiche } from '@/fiches/recipe'
import { distributeGrammar } from '@/fle/grammaire/questions'
import { convertRecipe } from '../domain/convert'
import { maxListensFor } from '../domain/listening'
import { hash, canonicalJson, CONVERSION_VERSION } from '../domain/seeds'
import type { Issue, Question as Original, Correction } from '../domain/types'
import { currentSupport, type SupportVersion, invalidQuestion, labels, type Chapter, type Question } from './catalog'
import { subject, type Access } from './policy'
import { fleSheet } from './fle-sheet'
import { tcfTasks } from './tcf-tasks'
import { tcfSheet } from './tcf-sheet'
import { tcfAudioSrc, tcfImageSrc } from '@/tcf/media'
import { practicalTask, guidedTask, type Task } from './tasks'
import { accessibleWorksheet } from './worksheet-access'

export type Reference = {
  id: string
  version: string
  seed: number
  series: number
  redraw: boolean
  issues: Issue[]
}
export type WorksheetCopy = {
  title: string
  chapter: Chapter
  questions: Question[]
  tasks: Task[]
  source: Reference
  ids: string[]
  origin: 'saved'
}

export const versionOf = (sheet: SavedFiche) => sheet.updatedAt + '/' + hash(canonicalJson(sheet.recipe))

function adapt(q: Original, correction?: Correction): Question | string {
  if (q.mode !== 'choice' || q.compatibility === 'teacher-led') {
    return 'Activité guidée à travailler avec l’enseignant.'
  }
  if (q.choices.some(c => c.audio)) return 'Propositions audio individuelles à travailler à part.'
  if (q.grammarImages?.length || q.phraseImages?.length) return 'Support illustré à vérifier dans la fiche.'
  if (q.matchingGroup || q.wordClassification || q.wordBlank || q.words || q.oralSituation) {
    return 'Conserver les éléments liés dans l’atelier.'
  }
  const correct = q.choices.findIndex(c => c.id === correction?.choiceId)
  if (!correction?.choiceId || correct < 0) return 'Aucune réponse vérifiable.'
  const question: Question = {
    origin: { id: q.id, source: q.source },
    unit: q.title, prompt: q.prompt,
    group: q.audioGrouping === 'individual' ? q.id : (q.audio || q.context)
      ? q.source.page + '/' + q.source.block + '/' + hash(q.audio || q.context!) : undefined,
    audio: q.audio, audioParts: q.audioParts, maxListens: maxListensFor([q]), transcript: correction.transcript,
    images: q.images.length ? q.images : undefined,
    choiceImages: q.choices.some(c => c.image) ? q.choices.map(c => c.image) : undefined,
    context: q.context, figure: q.figure, fractionFigure: q.fractionFigure, numberSequence: q.numberSequence,
    choices: q.choices.map(c => c.text), correct, hint: q.hints?.[0] ?? '',
    explanation: correction.text.trim() === q.choices[correct].text.trim() ? '' : correction.text,
  }
  if (q.source.exerciseType === 'nombres-comparer') {
    question.hint = 'Place les deux nombres sur une droite graduée. Le plus grand est à droite.'
    question.explanation = correction.text + ' Le signe < signifie « plus petit que », > « plus grand que » et = « égal à ».'
  }
  return invalidQuestion(question, [], false) || question
}

// Never change the worksheet-wide seed. It also controls distractors for
// handwritten items and paired figures across TCM pages. Only editable draws
// receive a local seed offset, as in the generator's block refresh action.
function pinned(block: ExerciseBlock) {
  return !!(block.libreItems || block.phraseItems || block.fleDossier || block.fleQuestions ||
    block.tcfExercise || block.tcfBankId || block.tcfAudioPickMode === 'libre' ||
    block.grammarScenarioExercises || block.logistiqueEvaluation?.story)
}

/** Keep the source indices, including skipped pages. Filtering before generation
 * would silently change the seeds of all subsequent activities. */
export function copyWorksheet(access: Access, sheet: SavedFiche, seed = sheet.recipe.seed,
  legacyRedraw = false, support: SupportVersion = currentSupport): WorksheetCopy {
  if (!accessibleWorksheet(access, sheet)) throw new Error('Fiche inaccessible.')
  const recipe = structuredClone(sheet.recipe)
  if (!Number.isSafeInteger(seed)) throw Error('Tirage invalide.')
  // Early pilot checkpoints changed the entire worksheet seed. Reconstruct
  // those only for replay. New draws keep the original global seed.
  if (legacyRedraw) recipe.seed = seed
  recipe.pages = distributeGrammar(recipe.pages)
  let redraw = false
  for (const config of recipe.pages) {
    if (!subject(config.domain) || config.domain === 'logistique-pq') continue
    for (const block of [config, ...config.extraBlocks ?? []]) {
      if (pinned(block)) continue
      redraw = true
      if (seed !== recipe.seed) block.contentSeed = (block.contentSeed ?? 0) + seed - recipe.seed
    }
  }
  const page = recipe.pages.find(p => subject(p.domain))!
  const domain = page.domain
  if (!subject(domain)) throw new Error('Domaine indisponible.')
  const chapter = { domain, topic: page.topic, name: labels[domain], units: [] }
  const workshops = new Map<number, Task[]>()
  const documents = new Map<number, NonNullable<ReturnType<typeof fleSheet>>>()
  const originals = new Map<string, MathItem[]>()
  const result = convertRecipe(recipe, sheet.name, (block, page, index) => {
    if (block.items.some(item => item.libreError)) return false
    const config = recipe.pages[page]
    if ((support >= 1 && ['algèbre', 'géométrie', 'tcm-csc', 'tcm-cfr'].includes(config.domain)) ||
        (support >= 2 && config.domain === 'logistique-eva')) {
      originals.set(page + '/' + index, block.items)
    }
    const copy = config.domain.startsWith('fle-')
      ? fleSheet(block, page, index, block.tcfFormModes ?? config.tcfFormModes, recipe.imageOverrides)
      : support >= 3 && config.domain.startsWith('tcf-') ? tcfSheet(block, page, index, recipe.imageOverrides) : undefined
    if (copy) {
      const previous = documents.get(page)
      if (!previous) documents.set(page, copy)
      else {
        previous.questions.push(...copy.questions)
        previous.tasks.push(...copy.tasks)
        previous.issues.push(...copy.issues)
      }
      return true
    }
    if (!config.domain.startsWith('tcf-')) return false
    const tasks = tcfTasks(block, recipe.imageOverrides)
    if (!tasks.length) return false
    workshops.set(page, [...workshops.get(page) ?? [], ...tasks])
    return true
  })
  const questions: Question[] = []
  const issues: Issue[] = []
  const tasks: Task[] = []
  for (const [i, p] of recipe.pages.entries()) {
    const source = 'Page ' + (i + 1)
    if (!subject(p.domain)) {
      issues.push({ source, reason: 'Hors du périmètre du jeu.' })
      continue
    }
    if (p.domain === 'logistique-pq') {
      const task = practicalTask(p.exerciseType, recipe.imageOverrides)
      if (task) tasks.push(task)
      else issues.push({ source, reason: 'Mission pratique indisponible.' })
      continue
    }
    const start = issues.length
    const before = questions.length + tasks.length
    const contents = documents.get(i)
    if (contents) {
      tasks.push(...contents.tasks)
      questions.push(...contents.questions)
      issues.push(...contents.issues)
    }
    tasks.push(...workshops.get(i) ?? [])
    issues.push(...result.issues.filter(issue => issue.source === source || issue.source.startsWith((i + 1) + '/')))
    for (const item of result.questions) {
      if (item.source.page !== i) continue
      if (p.domain.startsWith('tcf-')) {
        if (item.audio) item.audio = tcfAudioSrc(item.audio)
        item.images = item.images.map(tcfImageSrc)
        for (const choice of item.choices) if (choice.image) choice.image = tcfImageSrc(choice.image)
      }
      const task = guidedTask(item, result.corrections[item.id])
      if (task) {
        tasks.push(task)
        continue
      }
      const q = adapt(item, result.corrections[item.id])
      if (typeof q === 'string') {
        issues.push({ source: [i + 1, item.source.block + 1, item.source.item + 1].join('/'), reason: q })
      } else {
        const items = originals.get(i + '/' + item.source.block)
        if (items && p.domain === 'logistique-eva') {
          const block = item.source.block ? p.extraBlocks?.[item.source.block - 1] : p
          evaSupport(q, items[item.source.item], block?.logistiqueBankRevision)
        } else if (items) mathSupport(q, items[item.source.item])
        questions.push(q)
      }
    }
    if (questions.length + tasks.length === before && issues.length === start) issues.push({ source, reason: 'Support à travailler séparément.' })
  }
  return {
    origin: 'saved', title: sheet.name, ids: [], chapter, questions, tasks,
    source: {
      id: sheet.id, version: versionOf(sheet), seed,
      series: hash(canonicalJson([CONVERSION_VERSION, questions])),
      redraw,
      issues,
    },
  }
}
