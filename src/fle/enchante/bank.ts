import { illustratedCard } from '../vocabulaire/dessins'
import { complete, question, type QuestionEdits, type Skill } from '../comprehension/questions'
import { isVocabularyPage, hasVocabulary } from '../vocabulaire'
import { registrationImage } from '../vocabulaire/identite'
import { healthUnits, isHealthPage } from '../health-units'
import { isPilotPage, nextPerson, people, personFor, portrait, portraitPrompt, registration, type PilotPage } from './inscription'
import { a2Content } from '../a2/practice'
import { lessonSituations } from '../grammaire/banks'
import { parcours } from '../parcours'
import { accordEntries, accordTitles, type Accord } from './accords'
import { createRng, shuffle } from '@/math/rng'
import type { FleActivity } from '../catalog'
import type { GrammarSkill } from '@/grammaire/exercises/skill-banks'
import images from './images.json'
import phrases from './phrases.json'
import dialogues from './dialogues.json'
import readings from './lectures.json'
import messages from './oral.json'
import situations from './situations.json'

import shopImages from '../achats/images.json'
import shopPhrases from '../achats/phrases.json'
import shopDialogues from '../achats/dialogues.json'
import shopReadings from '../achats/lectures.json'
import shopMessages from '../achats/oral.json'
import shopScenes from '../achats/situations.json'
import { courses, fleSheets } from '@/grammaire/theory/fle/course'

export const skills = ['CO', 'CE', 'PO', 'PE'] as const
export type Practice = PilotPage | 'words' | 'images' | 'scenes' | 'text' | 'write' | 'dialogue'
export type Exercise = Practice | 'task' | GrammarSkill
export type Selection = {
  grammarRevision?: 1|2|3
  id?: string
  rows?: number[]
  drill?: string[]
  edits?: Partial<Record<Skill,QuestionEdits>>
  CO?: number[]
  CE?: number[]
}
export type Draw = {
  sheetId?: string
  topic: string
  accord?: Accord
  exercise: Exercise
  avoir: boolean
  selection: Selection
  skill?: GrammarSkill
  seed: number
}

export function exerciseOf(activity: FleActivity): Exercise | undefined {
  if (activity.kind === 'page' && (activity.page === 'text' || activity.page === 'write') && shortOnly.has(activity.sheet.id)) return activity.page
  if (!lessonBank(activity.topic)) return
  if (activity.kind === 'skill') return activity.skill
  if (activity.kind === 'page' && !isVocabularyPage(activity.page) && !isHealthPage(activity.page) && activity.page !== 'guide' && activity.page !== 'theory') return activity.page
}

export function sample(length: number, count: number, seed: number, previous: number[] = []) {
  const pool = shuffle(createRng(seed), Array.from({ length }, (_, i) => i))
  const draw = [...pool.filter(i => !previous.includes(i)), ...pool.filter(i => previous.includes(i))].slice(0, count)
  if (draw.length > 1 && draw.every((i, n) => i === previous[n])) draw.push(draw.shift()!)
  return draw
}

type Scene = Omit<typeof situations[number], 'sheet'> & { image: string }
type Content = {
  grammar?: string
  title: string
  pairs?: ReturnType<typeof accordEntries>
  images: Array<typeof shopImages[number] & { group: string; secondSentence?: string }>
  dialogues: string[][]
  readings: typeof readings
  messages: typeof messages
  situations: Scene[]
  grammarRows?: string[][]
  automaticCards?: number
  firstWords: number[]
  firstRows?: (exercise: Exercise, avoir: boolean) => number[] | undefined
  firstSituation: string
}

function createBank({ images, dialogues, readings, messages, situations, grammarRows, pairs, ...info }: Content, seriesId = '') {
  images = images.map(illustratedCard)
  function grammarFor(exercise: Exercise, selection?: Selection) {
    if (exercise !== 'text' && exercise !== 'write') return
    if (selection?.rows && !selection.grammarRevision) return
    const current = lessonSituations(seriesId)
    if (selection?.grammarRevision && selection.grammarRevision !== current?.revision) {
      return lessonSituations(seriesId, selection.grammarRevision)
    }
    return current
  }
  function casesFor(exercise: Exercise, selection?: Selection) {
    return grammarFor(exercise, selection)?.cases
  }
  const health = healthUnits[seriesId.slice(4)]
  const openingImages = health?.practice.map(([word]) => images.findIndex(img => img.word === word))
  if (health && openingImages) {
    images = images.map((image, index) => {
      const sentence = health.practice[openingImages.indexOf(index)]?.[1]
      return sentence ? { ...image, sentence } : image
    })
    dialogues = [...health.exchanges, ...dialogues.slice(health.exchanges.length)]
    info.firstWords = openingImages.slice(0, 3)
  }
  const seriesOffset = [...seriesId].reduce((n, c) => (31 * n + c.charCodeAt(0)) | 0, 0)
  function agreementRow(exercise: Exercise, index: number) {
    const { masculine, feminine } = pairs![index]!
    const toFeminine = (index % 2 === 0) === (exercise === 'text')
    const prompt = toFeminine ? `Il est ${masculine}. Elle est …` : `Elle est ${feminine}. Il est …`
    const answer = toFeminine ? feminine : masculine
    const other = masculine === feminine ? pairs![(index + 1) % pairs!.length]![toFeminine ? 'feminine' : 'masculine']
      : toFeminine ? masculine : feminine
    const plural = feminine === 'aide-soignante' ? 'aides-soignantes' : feminine.replace(/^(\S+)/, '$1s')
    return [prompt, answer, other, plural]
  }

  const reading = (id?: string) => readings.find(r => r.id === id) ?? readings[0]!
  const message = (id?: string) => messages.find(r => r.id === id) ?? messages[0]!
  const situation = (id?: string) => situations.find(r => r.id === id) ?? situations[0]!

  function comprehension(skill:Skill, id?:string) {
    const source=skill==='CO'?message(id):reading(id)
    const rows=source.questions.map(row=>question(row,source.text))
    const questions=complete(source.text,skill,rows)
    const person=personFor(id)
    if(!person || skill!=='CE')return questions
    // La liste, l’éditeur et le corrigé utilisent la même question de portrait.
    return questions.map(q=>{
      if(q.prompt!==portraitPrompt)return q
      const list=[person,nextPerson(person),nextPerson(person,2)]
      const offset=person.age%list.length
      const choices=[...list.slice(offset),...list.slice(0,offset)].map(p=>({
        text:portrait(p),correct:portrait(p)===q.answer,
      }))
      return {...q,initial:'qcm_texte' as const,prompt:'Quelle phrase correspond à la fiche ?',choices}
    })
  }

  function supports(exercise: Exercise) {
    if (isPilotPage(exercise)) return people.map(p => ({ id: p.id, title: p.town, genre: '' }))
    if (exercise === 'CO') return messages.map(m => ({ id: m.id, title: m.title, genre: '' }))
    if (exercise === 'CE') return readings
    if (exercise === 'task') return situations.filter(s => s.image).map(s => reading(s.id))
    if (exercise === 'PO' || exercise === 'PE') return situations.map(s => reading(s.id))
    return []
  }

  const forms = [['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ['ai', 'as', 'a', 'avons', 'avez', 'ont']]

  function practiceRows(exercise: Exercise, avoir: boolean, selection?: Selection): string[] {
    const cases = casesFor(exercise, selection)
    if (cases) return cases.map(c => c.prompt)
    if (exercise === 'dialogue') return dialogues.map(([prompt]) => prompt!)
    if (exercise === 'images' || exercise === 'words') return images.map(image => image.word)
    if (exercise === 'scenes') return images.map(image => avoir && image.secondSentence ? image.secondSentence : image.sentence)
    if (pairs) return pairs.map((_, i) => agreementRow(exercise, i)[0]!)
    if (grammarRows) return grammarRows.map(([prompt]) => prompt!)
    return phrases.map(pair => pair[Number(avoir)]!.replace(/\[.+?\]/, '…'))
  }

  function questionRow(draw: Draw, index: number) {
    const item = casesFor(draw.exercise, draw.selection)?.[index]
    if (item) return [item.prompt, item.answer, item.wrong, item.other]
    if (draw.exercise === 'dialogue') return dialogues[index]!
    if (pairs) return agreementRow(draw.exercise, index)
    if (grammarRows) return grammarRows[index]!
    const verb = Number(draw.avoir)
    const text = phrases[index]![verb]!
    const answer = text.match(/\[(.+?)\]/)![1]!
    const others = shuffle(createRng(draw.seed + 103 * index), forms[verb]!.filter(f => f !== answer))
    return [text.replace('[' + answer + ']', '…'), answer, ...others.slice(0, 2)]
  }

  function pictureOptions(draw: Draw, index: number) {
    const target = images[index]!
    const rng = createRng(draw.seed + 173 * index)
    // Une même phrase peut mentionner le train et le quai. Ne proposez
    // jamais le deuxième mot de la phrase comme mauvaise réponse.
    const context = info.grammar && draw.exercise === 'scenes' ? target.sentence.toLowerCase() : ''
    const candidates = images.filter(img => {
      if (img.image === target.image || img.group !== target.group) return false
      const noun = img.word.replace(/^(?:les? |la |l’)/, '')
      return !context || !context.includes(noun)
    })
    const related = openingImages?.includes(index)
      ? candidates.filter(image => openingImages.includes(images.indexOf(image))) : []
    const others = shuffle(rng, related.length >= 2 ? related : candidates)
    return shuffle(rng, [target, ...others.slice(0, 2)])
  }

  function drawSelection(exercise: Exercise, seed: number, saved: Selection = {}, previous: Selection = {}): Selection {
    const sources = supports(exercise)
    if (!sources.length) {
      const length = practiceRows(exercise, false, saved).length
      const rows = saved.rows
      // Conserver les quatre lignes des fiches déjà personnalisées.
      const count = exercise !== 'write' ? 3 : (pairs && !casesFor(exercise,saved)) || rows?.length === 4 ? 4 : 2
      const valid = rows?.length === count && new Set(rows).size === count &&
        rows.every(i => Number.isInteger(i) && i >= 0 && i < length)
      if (valid) return saved.grammarRevision ? { rows, grammarRevision:saved.grammarRevision } : { rows }
      const grammar = grammarFor(exercise)
      const cases = grammar?.cases
      if ((!pairs || cases) && (exercise === 'text' || exercise === 'write')) {
        // Le QCM et le réemploi ne doivent pas demander deux fois la même phrase.
        // Dans les séries par blocs, varier à la fois la construction et le vocabulaire.
        const pool = shuffle(createRng(seed + seriesOffset), Array.from({ length }, (_, i) => i))
        const distinct: number[] = []
        for (const row of pool) {
          if (previous.rows?.includes(row)) continue
          if (!cases && grammarRows && distinct.some(i => Math.floor(i / 10) === Math.floor(row / 10) || i % 10 === row % 10)) continue
          distinct.push(row)
          if (distinct.length === 5) break
        }
        // Avec une seule réponse possible (p. ex. « en »), l’aide donnerait la solution.
        // Varier les deux réponses lorsque la notion le permet.
        const answer = (i:number) => cases?.[i].answer ?? grammarRows?.[i]?.[1]
        if ((cases || grammarRows) && answer(distinct[3]) === answer(distinct[4])) {
          const swap = distinct.findIndex(i => answer(i) !== answer(distinct[3]))
          if (swap >= 0) [distinct[swap], distinct[4]] = [distinct[4]!, distinct[swap]!]
        }
        return { ...(grammar && { grammarRevision:grammar.revision }), rows: exercise === 'write' ? distinct.slice(3) : distinct.slice(0, 3) }
      }
      // Les cartes déplacées vers un autre sous-thème restent accessibles aux anciennes sélections.
      const vocabulary = exercise === 'words' || exercise === 'images' || exercise === 'scenes'
      return { rows: sample(vocabulary ? info.automaticCards ?? length : length, count, seed, previous.rows) }
    }
    const keepRegistration = personFor(info.firstSituation) && personFor(previous.id)
    const options = sources.filter(row => row.id !== previous.id && (!keepRegistration || personFor(row.id)))
    const id = sources.find(row => row.id === saved.id)?.id ?? options[Math.abs(seed) % options.length]!.id
    const result: Selection = { id }
    if (saved.id === id && saved.edits) result.edits = saved.edits
    for (const skill of ['CO', 'CE'] as const) {
      if (exercise !== 'task' && exercise !== skill) continue
      const length = comprehension(skill,id).length
      const picked = [...new Set(saved[skill])].filter(i => Number.isInteger(i) && i >= 0 && i < length)
      result[skill] = picked.length ? picked : personFor(id)
        ? Array.from({ length: Math.min(5,length) }, (_, i) => i)
        : sample(length, Math.min(5,length), seed + length * 293)
    }
    return result
  }
  function opening(exercise: Exercise, avoir: boolean): Selection {
    if (casesFor(exercise)) return {}
    if (exercise === 'words' || (!openingImages && hasVocabulary(seriesId) && exercise === 'images')) return { rows: info.firstWords }
    if (openingImages) {
      if (exercise === 'images') return { rows: openingImages.slice(3, 6) }
      if (exercise === 'scenes') return { rows: openingImages.slice(6, 9) }
      if (exercise === 'dialogue') return { rows: [0, 1, 2] }
      if (skills.some(s => s === exercise)) return { id: info.firstSituation }
    }
    if (exercise === 'task' || (personFor(info.firstSituation) && (isPilotPage(exercise) || skills.some(s => s === exercise)))) {
      return { id: info.firstSituation }
    }
    const rows = info.firstRows?.(exercise, avoir)
    return rows ? { rows } : {}
  }
  return { ...info, comprehension, opening, images, pairs, reading, message, situation, supports, practiceRows, questionRow, pictureOptions, drawSelection, casesFor }
}

const registrations = people.map(registration)
const introductionContent: Content = {
  title: 'Faire connaissance', dialogues,
  readings: [...registrations.map(r => r.reading), ...readings],
  messages: [...registrations.map(r => r.message), ...messages],
  images: images.map(({ etre, avoir, ...entry }) => ({
    ...entry, image: registrationImage(entry.word, entry.image), sentence: etre, secondSentence: avoir,
  })),
  situations: [
    ...registrations.map(r => r.situation),
    ...situations.map(({ sheet, ...scene }) => ({ ...scene, image: fleSheets.find(s => s.id === sheet)!.image })),
  ],
  firstWords: [45, 46, 49], firstSituation: people[0]!.id,
  // Le premier dossier prépare l’accueil. Le renouvellement ouvre toute la banque.
  firstRows(exercise, avoir) {
    switch (exercise) {
      case 'images': return [45, 46, 49] // carte d’identité, alphabet, badge
      case 'scenes': return avoir ? [1, 9, 10] : [14, 15, 2]
      case 'text': return avoir ? [25, 22, 0] : [1, 2, 15]
      case 'write': return avoir ? [2, 15] : [14, 21]
      case 'dialogue': return [0, 34, 8]
    }
  },
}
export const introductions = createBank(introductionContent, 'fle-a1-l01-1')
const withAvoir = createBank(introductionContent, 'fle-a1-l01-2')

const shopping = createBank({
  title: 'Ça me plaît !', dialogues: shopDialogues, grammarRows: shopPhrases,
  readings: shopReadings, messages: shopMessages, situations: shopScenes,
  images: shopImages.map(entry => ({ ...entry, group: 'achats' })),
  firstWords: [0, 1, 2], firstSituation: 'veste',
}, 'fle-a1-l10')

function agreementBank(accord: Accord) {
  const entries = accordEntries(accord)
  return createBank({
    title: accordTitles[accord], pairs: entries, images: entries,
    dialogues: [], readings: [], messages: [], situations: [],
    firstWords: accord === 'metiers' ? [3, 17, 8] : [0, 1, 2], firstSituation: '',
    firstRows(exercise) {
      const jobs = accord === 'metiers'
      if (exercise === 'images') return jobs ? [8, 3, 17] : [2, 0, 1]
      if (exercise === 'text') return jobs ? [17, 8, 3] : [1, 2, 0]
      if (exercise === 'write') return jobs ? [7, 14, 21, 11] : [3, 5, 4, 8]
    },
  }, 'fle-'+accord)
}

const agreements = { nationalites: agreementBank('nationalites'), metiers: agreementBank('metiers') }

// Ces leçons ont un dossier complet mais pas de banque de dialogues courts.
const shortOnly = new Map(['a1-l21-1','a1-l22-1','a1-l22-2','a1-l23-1','a1-l24-1'].map(id =>
  [id, createBank({ title:courses.find(course=>course.sheets.some(s=>s.id===id))!.title, images:[], dialogues:[], readings:[], messages:[], situations:[], firstWords:[], firstSituation:'' }, 'fle-'+id)]))

const otherBanks = Object.fromEntries(Object.entries(parcours).map(([topic, data]) => [topic, createBank(data, topic)]))

const a2Banks = new Map<string, ReturnType<typeof createBank>>()

export function lessonBank(topic: string, accord?: Accord, sheetId?: string) {
  if (topic.startsWith('fle-a2-l')) {
    if (!a2Banks.has(topic)) {
      const course = courses.find(c => 'fle-' + c.id === topic)
      const content = course && a2Content(course)
      if (content) a2Banks.set(topic, createBank(content, topic))
    }
    return a2Banks.get(topic)
  }
  if (topic === 'fle-a1-l01') return accord ? agreements[accord] : sheetId === 'a1-l01-2' ? withAvoir : introductions
  if (topic === 'fle-a1-l10') return shopping
  if (sheetId && shortOnly.has(sheetId)) return shortOnly.get(sheetId)
  return (sheetId && otherBanks['fle-' + sheetId]) || otherBanks[topic]
}

// Les fiches enregistrées avant le deuxième thème ne contenaient pas de clé de leçon.
export const bankOf = (draw: Draw) => lessonBank(draw.topic, draw.accord, draw.sheetId) ?? introductions
