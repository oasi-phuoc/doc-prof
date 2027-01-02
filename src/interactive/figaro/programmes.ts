import { prepareDomains } from '@/banks/load'
import { documentsFor, listeningOrder } from '@/fle/co/media'
import { listeningTopics } from '@/fle/co/selection'
import { documentPool } from '@/fle/co/document'
import { activities, genres, fleActivity, formatCounts, readingClock, transcriptFor, type Activity } from './fle-sheet'
import { lessonB1 } from '@/fle/b1/programme'
import { chapter, unitTitles } from '@/fle/dossier/parcours'
import { questionsOf, readingBank, writingBank } from '@/fle/ecrits'
import { logistiqueModulesForKind, logistiqueTopics, logistiqueTypes } from '@/logistique/catalog'
import { LOGISTIQUE_PQ_EXERCISE_TYPES, LOGISTIQUE_PQ_TOPICS } from '@/logistique-pq/catalog'
import { writingWithPictures } from './tcf-tasks'
import { practice } from './practice'
import { practicalTask, type Task } from './tasks'
import { writing } from '@/fle/dossier/ecrits'
import { courses } from '@/grammaire/theory/fle/course'
import { defaultPage, exerciseTypeById, topicsForDomain, typesForTopic } from '@/math/catalog'
import { createRng, shuffle } from '@/math/rng'
import type { PageConfig } from '@/math/types'
import { tcfMenuLabel, tcfSlotShownInMenu, tpfNiveauxForDomain } from '@/tcf/catalog'
import { canonicalJson, hash } from '../domain/seeds'
import type { Issue } from '../domain/types'
import { newPoolEntry, POOL_TYPES } from '../pools/config'
import { currentSupport, type SupportVersion, invalidQuestion, type Chapter, type Question } from './catalog'
import { allows, inventory, labels, type Access, type Subject } from './policy'
import { distribute, selectedSize, type Distribution } from './quantity'
import { copyWorksheet } from './worksheet'
import type { FicheRecipe } from '@/fiches/recipe'

export type EvaKind = 'verification' | 'situation' | 'maths'
type Unit = { id: string; name: string; page?: PageConfig; task?: Task; year?: number }
type Branch = { domain: Subject; topic: string; name: string; units: Unit[] }
export type Selection = { domain: Subject; topic: string; ids: string[]; seed: number; decisions?: boolean; listening?: boolean; evaKinds?: EvaKind[]; limit?: number; activity?: Activity; genre?: string; advanced?: boolean }
export type BankCopy = {
  title: string; chapter: Chapter; questions: Question[]; tasks: Task[]; issues: Issue[]
  ids: string[]; origin: 'bank'; bank: Selection; distribution: Distribution
}

export function branches(access: Access, domain: Subject): Branch[] {
  if (!allows(access, { domain })) return []
  if (domain === 'logistique-pq') {
    return LOGISTIQUE_PQ_TOPICS.map(({ id, label }) => {
      const units = LOGISTIQUE_PQ_EXERCISE_TYPES.filter(type => type.topic === id).flatMap(type => {
        const task = practicalTask(type.id)
        return task ? [{ id: type.id, name: type.label, task }] : []
      })
      return { domain, topic: id, name: label, units }
    })
  }
  if (domain === 'logistique-eva') {
    return logistiqueTopics.flatMap(({ id, label, domain: source }) => {
      const units = logistiqueTypes.filter(t => t.topic === id && t.kind === 'verification').flatMap(type => {
        const module = logistiqueModulesForKind(type).find(m => m.code === type.module)
        if (!module) return []
        const page: PageConfig = { ...defaultPage(domain), topic: id, exerciseType: type.id,
          count: 6, logistiquePresentation: 'qcm', logistiqueSelection: { modules: [module.code] } }
        return [{ id: type.id, name: module.label, page, year: module.year }]
      })
      return units.length ? [{ domain, topic: id, name: source.slice(-3).toUpperCase() + ' · ' + label, units }] : []
    })
  }
  const entries = inventory(access, POOL_TYPES).filter(row => row.domain === domain && !row.guided)
  return topicsForDomain(domain).flatMap(({ id: topic, label: name }) => {
    if (!allows(access, { domain, topic })) return []
    let units: Unit[]
    if (domain === 'fle-a1' || domain === 'fle-a2') {
      units = (unitTitles(topic) ?? []).map(([id, label]) => ({ id, name: label }))
    } else if (domain === 'fle-b1') {
      const lesson = lessonB1(topic)
      units = lesson ? [{ id: topic, name: lesson.title }] : []
    } else if (domain === 'tcf-b1' || domain === 'tcf-cfr' || domain === 'tcf-csc') {
      if (!['tcf-ce', 'tcf-co', 'tcf-pe', 'tcf-po'].includes(topic)) return []
      const level = tpfNiveauxForDomain(domain)[0]
      units = typesForTopic(topic).filter(type => /^tcf-(?:(?:co|ce|pe)-ex-\d+|po)$/.test(type.id) &&
        tcfSlotShownInMenu(type.id, level)).map(type => ({
        id: type.id, name: tcfMenuLabel(type.id, level) || type.label,
        page: { ...defaultPage(domain), topic, exerciseType: type.id, count: 1 },
      }))
    } else {
      units = entries.filter(entry => exerciseTypeById[entry.type]?.topic === topic).map(entry => ({
        id: entry.type, name: entry.label,
        page: { ...defaultPage(domain), topic, exerciseType: entry.type, difficulty: entry.difficulty,
          // This exercise needs four shapes to build its four answer choices.
          count: entry.type === 'tcm-csc-ex17' ? 4 : newPoolEntry(entry).count, columns: exerciseTypeById[entry.type].preferredColumns ?? 2 },
      }))
    }
    return units.length ? [{ domain, topic, name, units }] : []
  })
}


/** Keep the entire original document. An open question cannot be turned into
 * a multiple choice question by inventing distractors or dropping it. */
function listeningDocument(unit: Unit, seed: number, used: Set<string>): Question[] {
  // The authoring editor falls back to Salutations when no recording is known.
  // For play we may only serve documents tagged with the selected unit.
  if (!listeningTopics(unit.id).units.split(' ').includes(unit.id)) return []
  const documents = documentsFor(unit.id)
  for (const index of listeningOrder(unit.id, ((seed ^ hash(unit.id)) >>> 0) % documents.length)) {
    const doc = documents[index]
    if (!doc?.src || used.has(doc.src)) continue
    const pool = documentPool(unit.id, index, seed)
    if (!pool.questions.length || pool.questions.some(q => q.choices.filter(c => c.correct).length !== 1)) continue
    const group = 'fle-co/' + doc.code
    const questions: Question[] = pool.questions.map((q, item) => ({
      group, unit: unit.name, prompt: q.prompt, choices: q.choices.map(c => c.text),
      choiceImages: q.choices.some(c => c.image) ? q.choices.map(c => c.image) : undefined,
      images: q.image ? [q.image] : undefined, audio: doc.src, maxListens: 2, transcript: transcriptFor(doc.src),
      correct: q.choices.findIndex(c => c.correct), explanation: '', hint: '',
      origin: { id: group + '/' + item, source: { page: 0, block: 0, item, part: 0, exerciseType: unit.id } },
    }))
    if (questions.some(q => invalidQuestion(q, [], false))) continue
    used.add(doc.src)
    return questions
  }
  return []
}

function language(unit: Unit, domain: Subject, seed: number, topic: string) {
  const questions: Question[] = []
  const tasks: Task[] = []
  const rng = createRng(seed ^ hash(unit.id))
  const add = (prompt: string, options: string[], hint: string, explanation: string, context?: string, clock?: Question['clock']) => {
    const choices = shuffle(rng, options)
    const q: Question = {
      unit: unit.name, group: context ? unit.id : undefined, prompt, choices, correct: choices.indexOf(options[0]), hint, explanation, context, clock,
      origin: { id: domain + '/' + unit.id + '/' + hash(canonicalJson([context, prompt, options])),
        source: { page: 0, block: 0, item: questions.length, part: 0, exerciseType: unit.id } },
    }
    if (!invalidQuestion(q, questions)) questions.push(q)
  }
  const b1 = lessonB1(unit.id)
  if (b1) {
    const expressions = b1.expressions.map(([word]) => word)
    for (const [word, definition] of b1.expressions) {
      add('Quelle expression signifie « ' + definition + ' » ?', [word, ...expressions.filter(w => w !== word)],
        'Pense au contexte de la leçon. ' + b1.goal, '« ' + word + ' » signifie « ' + definition + ' ».')
    }
    for (const [notion, rule, phrase, answer] of b1.points) {
      add('Quelle notion faut-il appliquer ? ' + phrase, [notion, ...b1.points.map(([n]) => n).filter(n => n !== notion)],
        'Observe le verbe et les repères de temps dans la phrase.', rule + ' Ici, on écrit « ' + answer + ' ».')
    }
    tasks.push({ unit: unit.name, skill: 'CE', context: b1.document, prompt: b1.question, model: b1.answer },
      { unit: unit.name, skill: 'PO', context: b1.goal, prompt: b1.roles.join('\n'), model: b1.check },
      { unit: unit.name, skill: 'PE', prompt: b1.writing, model: b1.model, criteria: [b1.check] })
  } else {
    const readings = readingBank(unit.id)
    if (readings?.length) {
      const index = Math.abs(seed) % readings.length
      const reading = readings[index]
      const text = reading[0] + '\n\n' + reading[1]
      for (const [prompt, sentence, answer, a, b] of questionsOf(reading)) {
        const hint = /^Qui /i.test(prompt) ? 'Repère les noms et regarde qui parle.'
          : /heure|quand|jour/i.test(prompt) ? 'Repère les indications de temps.'
          : 'Cherche dans le texte les mots de la question. Relis la phrase qui les contient.'
        add(prompt, [answer, a, b], hint, sentence.replace('~', answer), text, readingClock(unit.id, index))
      }
    }
    const texts = writingBank(unit.id)
    if (texts?.length) {
      const [, context, , prompt, model] = texts[Math.abs(seed) % texts.length]
      tasks.push({ unit: unit.name, skill: 'PE', context, prompt, model })
    } else {
      const course = courses.find(c => 'fle-' + c.id === topic)
      if (course) {
        const document = writing(course, unit.id, false)
        tasks.push({ unit: unit.name, skill: 'PE', context: document.text, prompt: document.task, model: document.model })
      }
    }
    if (unit.id === 'salutations') tasks.push({
      unit: unit.name, skill: 'PO', context: 'Vous arrivez en classe le matin.',
      prompt: 'Saluez votre professeur, puis un ami. Changez de rôle et recommencez.',
      model: 'Bonjour, Madame ! Comment allez-vous ?\nSalut, Lucas ! Ça va ?',
      criteria: ['Distinguer tu et vous.', 'Choisir une salutation adaptée à la personne et au moment.'],
    })
    const lesson = chapter(unit.id)
    if (lesson) {
      if (!questions.length) for (const [prompt, answer, other] of lesson.exercises) {
        add(prompt, [answer, other], 'Rappelle-toi la règle de la leçon. ' + lesson.heading, lesson.rule)
      }
      tasks.push({ unit: unit.name, skill: 'PO', context: lesson.situation, prompt: lesson.roles.join('\n'),
        model: lesson.example, criteria: [...lesson.check] })
    }
  }
  return { questions, tasks }
}

export function selectedUnits(access: Access, { domain, topic, ids }: Selection) {
  const branch = branches(access, domain).find(b => b.topic === topic)
  const units = branch?.units.filter(u => ids.includes(u.id))
  if (!branch || !units?.length || units.length !== ids.length ||
    (domain === 'logistique-pq' && units.length !== 1)) throw Error('Sélection inaccessible.')
  return { branch, units }
}

export async function formatInventory(access: Access, domain: Subject, topic: string, activity: keyof typeof genres) {
  const branch = domain.startsWith('fle-') && branches(access, domain).find(b => b.topic === topic)
  if (!branch || !Object.hasOwn(genres, activity)) throw Error('Format inaccessible.')
  await prepareDomains([domain])
  return new Map(branch.units.map(unit => [unit.id, formatCounts(unit.id, activity)]))
}

export async function prepareSelection(access: Access, selection: Selection, support: SupportVersion = currentSupport): Promise<BankCopy> {
  const { domain, seed, ids, topic, limit } = selection
  if (!Array.isArray(ids) || !Number.isSafeInteger(seed) || seed < 0 || seed > 0xffffffff ||
    (limit !== undefined && (domain === 'logistique-pq' || !Number.isSafeInteger(limit) || limit < 1))) {
    throw Error('Sélection invalide.')
  }
  const activity = selection.activity ?? (selection.listening ? 'co' : undefined)
  const formats = activity === 'ce' || activity === 'pe' || activity === 'co' ? genres[activity] : undefined
  if ((activity && !domain.startsWith('fle-')) ||
      (selection.activity !== undefined && (!Object.hasOwn(activities, selection.activity) || selection.listening)) ||
      (selection.genre !== undefined && (!formats || !Object.hasOwn(formats, selection.genre)))) {
    throw Error('Format de compétence indisponible.')
  }
  const { branch, units } = selectedUnits(access, selection)
  const evaKinds = new Set(selection.evaKinds ?? ['verification'])
  if (!evaKinds.size || [...evaKinds].some(k => !['verification', 'maths', 'situation'].includes(k))) {
    throw Error('Choisis une activité du test.')
  }
  await prepareDomains([domain])
  const name = units.length === 1 ? units[0].name : branch.name
  const title = labels[domain] + ' · ' + name
  const questions: Question[] = []
  const tasks: Task[] = []
  const issues: Issue[] = []
  const used = new Set<string>()
  let context: string | undefined
  if (selection.decisions && (domain !== 'logistique-pq' || !units[0].task || selection.listening)) throw Error('Mission inaccessible.')
  const offsets: number[] = []
  for (const unit of units) {
    offsets.push(questions.length)
    if (unit.task) {
      tasks.push(unit.task)
      if (selection.decisions) {
        const training = practice(topic, unit.id, unit.name, seed)
        context = training.context
        questions.push(...training.questions)
      }
      continue
    }
    if (!unit.page) {
      if (activity && (activity !== 'co' || selection.genre)) {
        const content = fleActivity(unit, activity, selection.genre, seed, used, domain==='fle-a1' && activity==='ce' && !!selection.advanced)
        questions.push(...content.questions)
        tasks.push(...content.tasks)
        issues.push(...content.issues)
        continue
      }
      if (selection.listening) {
        const document = listeningDocument(unit, seed, used)
        if (!document.length) issues.push({ source: unit.name, reason: 'Aucun autre document audio entier disponible en QCM pour cette rubrique.' })
        questions.push(...document)
        continue
      }
      const content = language(unit, domain, seed, topic)
      questions.push(...content.questions)
      tasks.push(...content.tasks)
      continue
    }
    // Independent draws keep the same questions when a neighbouring unit is unchecked.
    const pages: PageConfig[] = []
    if (domain === 'logistique-eva') {
      const selected = logistiqueTypes.find(t => t.id === unit.id)!
      for (const kind of ['verification', 'maths', 'situation'] as const) {
        if (!evaKinds.has(kind)) continue
        const type = logistiqueTypes.find(t => t.topic === topic && t.module === selected.module && t.kind === kind)
        if (!type) { issues.push({ source: unit.name, reason: 'Activité indisponible · ' + kind }); continue }
        pages.push(kind === 'verification' ? unit.page : { ...unit.page, exerciseType: type.id,
          logistiquePresentation: undefined, count: 1 })
      }
    } else pages.push(unit.page)
    const recipe: FicheRecipe = { version: 1, pages, seed: (seed ^ hash(unit.id)) >>> 0,
      institutional: {} as FicheRecipe['institutional'], evalMode: domain === 'logistique-eva',
      pointsPerQuestion: 1, libreMode: false, libreSnapshot: null }
    const copy = copyWorksheet(access, { id: unit.id, name, domains: [domain], updatedAt: '', createdAt: '', recipe },
      recipe.seed, false, support)
    if (domain === 'tcf-cfr' && unit.id === 'tcf-pe-ex-2' && !copy.questions.length && !copy.tasks.length &&
      copy.source.issues.some(issue => issue.reason.includes('Aucun exercice dans la banque'))) {
      tasks.push(writingWithPictures(seed))
    }
    for (const q of copy.questions) questions.push({ ...q, group: q.group && unit.id + '/' + q.group, unit: unit.name })
    for (const t of copy.tasks) tasks.push({ ...t, unit: unit.name + ' · ' + t.unit })
    issues.push(...copy.source.issues.map(issue => ({ ...issue, source: unit.name + ' · ' + issue.source })))
  }
  const distribution = distribute(units.map((u, i) => ({
    name: u.name, items: questions.slice(offsets[i], offsets[i + 1]),
  })))
  const bank = limit == null ? selection : { ...selection, limit: undefined }
  return selectedSize({ origin: 'bank', title, chapter: { domain, topic, name, units: [], context }, ids,
    questions, tasks, issues, bank, distribution }, limit)
}
