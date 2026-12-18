import { caption } from './captions'
import documents from './documents.json'
import listening from './listening.json'
import scenes from './scenes.json'
import lessons from './lessons.json'
import words from './words.json'
import grammar from './grammar.json'
import { correspondence } from './correspondence'
import type { Course } from '@/grammaire/theory/fle/course'

const media: Record<string, string[]> = words
const patterns: Record<string, string[]> = grammar
const names = ['Nora', 'Ali', 'Eva', 'Sami', 'Léa', 'Diego', 'Kim', 'Inès', 'Noé', 'Maya']
const openings: Record<string, typeof documents['a2-l01']> = documents
const scripts: Record<string, typeof listening['a2-l01']> = listening
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
function card(word: string, sentence: string) {
  const [image, audio] = media[word]!
  const group = image.startsWith('/lib/images/grammaire/fle/parcours/') ? 'illustrations' : 'lexique'
  return { word, image, audio, sentence, group }
}

// Chaque dossier se travaille en cinq étapes indépendantes. Les dix premiers
// parcours présentent le projet et les dix suivants traitent un imprévu.
export function a2Content(course: Course) {
  const lesson = lessons[course.id as keyof typeof lessons]
  if (!lesson) return
  const { title, cases, extra, alt } = lesson
  const images = cases.flatMap(([x, y, goal, problem, solution]) => [
    card(x, `Je voudrais ${goal}.`), card(y, `${cap(problem)}. Je propose de ${solution}.`.replace(/\bde ([aeiouéèê])/i, 'd’$1')),
  ])
  extra.forEach((word, i) => images.push(card(word, caption(course.id, word, i))))

  const activities = patterns[course.id].flatMap((pattern, step) => cases.map(([x, y, goal, problem, solution], index) => {
    const id = `${course.id}-${step + 1}-${index + 1}`
    const opening = !index && !step
    const name = opening ? alt.split(' ')[0] : id === 'a2-l02-1-2' ? 'Inès' : names[(index + 3 * step) % names.length]
    const context = { x, y, goal, problem, solution, name, index, step, id, lesson: course.n }
    const { reading, message, role, dialogue } = correspondence(context)
    const values: Record<string, string> = { X: x, Y: y, A: goal, B: solution, P: problem, N: name }
    const row = pattern.replace(/@([XYABPN])/g, (_, k) => values[k])
      .replace(/(?<![\p{L}’])(de|que) ([aeiouéèê])/giu, (_, w, vowel) => w.slice(0, -1) + '’' + vowel)
      .split('|')
    const scene = scenes[id as keyof typeof scenes]
    const image = scene || opening ? `/lib/images/grammaire/fle/parcours/${scene?.[0] ?? course.id}.webp`
      : step < 2 ? media[step ? y : x][0] : ''
    const situation = { ...role, id, image, alt: scene?.[1] ?? (opening ? alt : step ? y : x) }
    return {
      situation, row, dialogue,
      message: opening ? { ...message, ...scripts[course.id] } : message,
      reading: opening ? { ...reading, ...openings[course.id] } : reading,
    }
  }))
  return {
    title, grammar: course.sheets[0].titre, images, firstWords: [0, 1, 2], firstSituation: activities[0].situation.id,
    situations: activities.map(a => a.situation), readings: activities.map(a => a.reading),
    messages: activities.map(a => a.message), dialogues: activities.map(a => a.dialogue),
    grammarRows: activities.map(a => a.row),
  }
}
