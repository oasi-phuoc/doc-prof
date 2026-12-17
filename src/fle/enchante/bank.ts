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
import { fleSheets } from '@/grammaire/theory/fle/course'

export const skills = ['CO', 'CE', 'PO', 'PE'] as const
export type Practice = 'words' | 'images' | 'scenes' | 'text' | 'write' | 'dialogue'
export type Exercise = Practice | 'task' | GrammarSkill
export type Selection = {
  id?: string
  rows?: number[]
  drill?: string[]
  CO?: number[]
  CE?: number[]
}
export type Draw = {
  topic: string
  exercise: Exercise
  avoir: boolean
  selection: Selection
  skill?: GrammarSkill
  seed: number
}

export function exerciseOf(activity: FleActivity): Exercise | undefined {
  if (!lessonBank(activity.topic)) return
  if (activity.kind === 'skill') return activity.skill
  if (activity.kind === 'page' && activity.page !== 'guide' && activity.page !== 'theory') return activity.page
}

export function sample(length: number, count: number, seed: number, previous: number[] = []) {
  const pool = shuffle(createRng(seed), Array.from({ length }, (_, i) => i))
  const draw = [...pool.filter(i => !previous.includes(i)), ...pool.filter(i => previous.includes(i))].slice(0, count)
  if (draw.length > 1 && draw.every((i, n) => i === previous[n])) draw.push(draw.shift()!)
  return draw
}

type Scene = Omit<typeof situations[number], 'sheet'> & { image: string }
type Content = {
  title: string
  images: Array<typeof shopImages[number] & { group: string; secondSentence?: string }>
  dialogues: string[][]
  readings: typeof readings
  messages: typeof messages
  situations: Scene[]
  grammarRows?: string[][]
  firstWords: number[]
  firstSituation: string
}

function createBank({ images, dialogues, readings, messages, situations, grammarRows, ...info }: Content) {
  const reading = (id?: string) => readings.find(r => r.id === id) ?? readings[0]!
  const message = (id?: string) => messages.find(r => r.id === id) ?? messages[0]!
  const situation = (id?: string) => situations.find(r => r.id === id) ?? situations[0]!

  function supports(exercise: Exercise) {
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
    if (grammarRows) return grammarRows.map(([prompt]) => prompt!)
    return phrases.map(pair => pair[Number(avoir)]!.replace(/\[.+?\]/, '…'))
  }

  function questionRow(draw: Draw, index: number) {
    if (draw.exercise === 'dialogue') return dialogues[index]!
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
    const others = shuffle(rng, images.filter(img => img !== target && img.group === target.group))
    return shuffle(rng, [target, ...others.slice(0, 2)])
  }

  function drawSelection(exercise: Exercise, seed: number, saved: Selection = {}, previous: Selection = {}): Selection {
    const sources = supports(exercise)
    if (!sources.length) {
      const length = practiceRows(exercise, false).length
      const count = exercise === 'write' ? 4 : 3
      const rows = saved.rows
      const valid = rows?.length === count && new Set(rows).size === count &&
        rows.every(i => Number.isInteger(i) && i >= 0 && i < length)
      return { rows: valid ? rows : sample(length, count, seed, previous.rows) }
    }
    const options = sources.filter(row => row.id !== previous.id)
    const id = sources.find(row => row.id === saved.id)?.id ?? options[Math.abs(seed) % options.length]!.id
    const result: Selection = { id }
    for (const skill of ['CO', 'CE'] as const) {
      if (exercise !== 'task' && exercise !== skill) continue
      const length = (skill === 'CO' ? message(id) : reading(id)).questions.length
      const picked = [...new Set(saved[skill])].filter(i => Number.isInteger(i) && i >= 0 && i < length)
      result[skill] = picked.length ? picked : sample(length, length - 1, seed + length * 293)
    }
    return result
  }
  return { ...info, images, reading, message, situation, supports, practiceRows, questionRow, pictureOptions, drawSelection }
}

export const introductions = createBank({
  title: 'Enchanté !', dialogues, readings, messages,
  images: images.map(({ etre, avoir, ...entry }) => ({ ...entry, sentence: etre, secondSentence: avoir })),
  situations: situations.map(({ sheet, ...scene }) => ({ ...scene, image: fleSheets.find(s => s.id === sheet)!.image })),
  firstWords: [45, 46, 47], firstSituation: 'badge',
})

const shopping = createBank({
  title: 'Ça me plaît !', dialogues: shopDialogues, grammarRows: shopPhrases,
  readings: shopReadings, messages: shopMessages, situations: shopScenes,
  images: shopImages.map(entry => ({ ...entry, group: 'achats' })),
  firstWords: [0, 1, 2], firstSituation: 'veste',
})

export function lessonBank(topic: string) {
  if (topic === 'fle-a1-l01') return introductions
  if (topic === 'fle-a1-l10') return shopping
}

// Les fiches enregistrées avant le deuxième thème ne contenaient pas de clé de leçon.
export const bankOf = (draw: Draw) => lessonBank(draw.topic) ?? introductions
