import { isVocabularyPage, hasVocabulary } from '../vocabulaire'
import { registrationImage } from '../vocabulaire/identite'
import { healthUnits, isHealthPage } from '../health-units'
import { isPilotPage, people, personFor, registration, type PilotPage } from './inscription'
import { a2Content } from '../a2/practice'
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
  id?: string
  rows?: number[]
  drill?: string[]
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
  firstWords: number[]
  firstRows?: (exercise: Exercise, avoir: boolean) => number[] | undefined
  firstSituation: string
}

function createBank({ images, dialogues, readings, messages, situations, grammarRows, pairs, ...info }: Content, seriesId = '') {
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

  function supports(exercise: Exercise) {
    if (isPilotPage(exercise)) return people.map(p => ({ id: p.id, title: p.town, genre: '' }))
    if (exercise === 'CO') return messages.map(m => ({ id: m.id, title: m.title, genre: '' }))
    if (exercise === 'CE') return readings
    if (exercise === 'task') return situations.filter(s => s.image).map(s => reading(s.id))
    if (exercise === 'PO' || exercise === 'PE') return situations.map(s => reading(s.id))
    return []
  }

  const forms = [['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ['ai', 'as', 'a', 'avons', 'avez', 'ont']]

  function practiceRows(exercise: Exercise, avoir: boolean): string[] {
    if (exercise === 'dialogue') return dialogues.map(([prompt]) => prompt!)
    if (exercise === 'images' || exercise === 'words') return images.map(image => image.word)
    if (exercise === 'scenes') return images.map(image => avoir && image.secondSentence ? image.secondSentence : image.sentence)
    if (pairs) return pairs.map((_, i) => agreementRow(exercise, i)[0]!)
    if (grammarRows) return grammarRows.map(([prompt]) => prompt!)
    return phrases.map(pair => pair[Number(avoir)]!.replace(/\[.+?\]/, '…'))
  }

  function questionRow(draw: Draw, index: number) {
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
      const length = practiceRows(exercise, false).length
      const rows = saved.rows
      // Conserver les quatre lignes des fiches déjà personnalisées.
      const count = exercise !== 'write' ? 3 : pairs || rows?.length === 4 ? 4 : 2
      const valid = rows?.length === count && new Set(rows).size === count &&
        rows.every(i => Number.isInteger(i) && i >= 0 && i < length)
      if (valid) return { rows }
      if (!pairs && (exercise === 'text' || exercise === 'write')) {
        // Le QCM et le réemploi ne doivent pas demander deux fois la même phrase.
        // Dans les séries par blocs, varier à la fois la construction et le vocabulaire.
        const pool = shuffle(createRng(seed + seriesOffset), Array.from({ length }, (_, i) => i))
        const distinct: number[] = []
        for (const row of pool) {
          if (previous.rows?.includes(row)) continue
          if (grammarRows && distinct.some(i => Math.floor(i / 10) === Math.floor(row / 10) || i % 10 === row % 10)) continue
          distinct.push(row)
          if (distinct.length === 5) break
        }
        // Avec une seule réponse possible (p. ex. « en »), l’aide donnerait la solution.
        // Varier les deux réponses lorsque la notion le permet.
        if (grammarRows && grammarRows[distinct[3]!]![1] === grammarRows[distinct[4]!]![1]) {
          const swap = distinct.findIndex(i => grammarRows[i]![1] !== grammarRows[distinct[3]!]![1])
          if (swap >= 0) [distinct[swap], distinct[4]] = [distinct[4]!, distinct[swap]!]
        }
        return { rows: exercise === 'write' ? distinct.slice(3) : distinct.slice(0, 3) }
      }
      if (images.some(img => img.group === 'illustrations')
          && (exercise === 'images' || exercise === 'scenes' || exercise === 'words')) {
        // Les fiches enregistrées gardent leur sélection. Pour un tirage,
        // privilégier trois dessins différents de ceux de la fiche précédente.
        const first = previous.rows?.length ? images[sample(images.length, 1, seed)[0]].group : 'illustrations'
        for (const group of [first, first === 'illustrations' ? 'lexique' : 'illustrations']) {
          const pool = images.flatMap((img, i) => img.group === group && !previous.rows?.includes(i) ? [i] : [])
          if (pool.length >= count) return { rows: shuffle(createRng(seed), pool).slice(0, count) }
        }
      }
      return { rows: sample(length, count, seed, previous.rows) }
    }
    const keepRegistration = personFor(info.firstSituation) && personFor(previous.id)
    const options = sources.filter(row => row.id !== previous.id && (!keepRegistration || personFor(row.id)))
    const id = sources.find(row => row.id === saved.id)?.id ?? options[Math.abs(seed) % options.length]!.id
    const result: Selection = { id }
    for (const skill of ['CO', 'CE'] as const) {
      if (exercise !== 'task' && exercise !== skill) continue
      const length = (skill === 'CO' ? message(id) : reading(id)).questions.length
      const picked = [...new Set(saved[skill])].filter(i => Number.isInteger(i) && i >= 0 && i < length)
      result[skill] = picked.length ? picked : personFor(id)
        ? Array.from({ length: length - 1 }, (_, i) => i)
        : sample(length, length - 1, seed + length * 293)
    }
    return result
  }
  function opening(exercise: Exercise, avoir: boolean): Selection {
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
  return { ...info, opening, images, pairs, reading, message, situation, supports, practiceRows, questionRow, pictureOptions, drawSelection }
}

const registrations = people.map(registration)
export const introductions = createBank({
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
})

const shopping = createBank({
  title: 'Ça me plaît !', dialogues: shopDialogues, grammarRows: shopPhrases,
  readings: shopReadings, messages: shopMessages, situations: shopScenes,
  images: shopImages.map(entry => ({ ...entry, group: 'achats' })),
  firstWords: [0, 1, 2], firstSituation: 'veste',
})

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
  })
}

const agreements = { nationalites: agreementBank('nationalites'), metiers: agreementBank('metiers') }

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
  if (topic === 'fle-a1-l01') return accord ? agreements[accord] : introductions
  if (topic === 'fle-a1-l10') return shopping
  return (sheetId && otherBanks['fle-' + sheetId]) || otherBanks[topic]
}

// Les fiches enregistrées avant le deuxième thème ne contenaient pas de clé de leçon.
export const bankOf = (draw: Draw) => lessonBank(draw.topic, draw.accord, draw.sheetId) ?? introductions
