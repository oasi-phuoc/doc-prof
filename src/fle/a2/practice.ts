import { caption } from './captions'
import documents from './documents.json'
import listening from './listening.json'
import scenes from './scenes.json'
import lessons from './lessons.json'
import words from './words.json'
import { grammarRow } from './grammar'
import { correspondence } from './correspondence'
import type { Course } from '@/grammaire/theory/fle/course'

// Les rôles reprennent le message et le document de la première situation.
const healthOpenings: Record<string, {
  title: string; intro: string; roleA: string; roleB: string; oralModel: string; writing: string; writtenModel: string
}> = {
  'a2-l15': {
    title: 'Un changement de cabinet',
    intro: 'Lina a mal à la gorge depuis hier. Le cabinet lui annonce un changement. Elle vérifie son rendez-vous.',
    roleA: 'Vous êtes Lina. Précisez où vous avez mal et depuis quand. Faites confirmer le lieu et l’heure.',
    roleB: 'Vous êtes à l’accueil. Donnez la nouvelle adresse et rappelez ce qu’il faut apporter.',
    oralModel: 'J’ai mal à la gorge depuis hier. Je viens toujours à 15 h ? — Oui, au 12, rue du Lac. Il faut que vous apportiez votre carte d’assurance. — Merci, je note.',
    writing: 'Envoyez un message au cabinet. Confirmez l’heure et la nouvelle adresse. Demandez si l’accueil est toujours au premier étage.',
    writtenModel: 'Bonjour, je confirme ma venue à 15 h au 12, rue du Lac. L’accueil est-il toujours au premier étage ? Merci. Lina',
  },
  'a2-l19': {
    title: 'Trouver un endroit calme',
    intro: 'Karim prépare un exposé. Le bruit le gêne. Il cherche un endroit calme pour faire un essai.',
    roleA: 'Vous êtes Karim. Dites ce qui vous gêne. Proposez un lieu et demandez à un camarade de vous écouter.',
    roleB: 'Vous êtes son camarade. Proposez une pause et convenez ensemble du moment pour répéter.',
    oralModel: 'Le bruit me gêne. J’ai besoin de répéter au calme. Tu peux venir à la bibliothèque ? — Oui, fais une pause de trois minutes. Je t’écoute après.',
    writing: 'Écrivez à votre camarade. Précisez le lieu, la durée de la pause et la première chose que vous allez répéter.',
    writtenModel: 'Je vais à la bibliothèque. Je fais une pause de trois minutes. Après, je commence à lire ma première phrase. Tu peux m’écouter ? Karim',
  },
}

const media: Record<string, string[]> = words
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

  const activities = [0, 1, 2, 3, 4].flatMap(step => cases.map(([x, y, goal, problem, solution], index) => {
    const id = `${course.id}-${step + 1}-${index + 1}`
    const opening = !index && !step
    const name = opening ? alt.split(' ')[0] : id === 'a2-l02-1-2' ? 'Inès' : names[(index + 3 * step) % names.length]
    const context = { x, y, goal, problem, solution, name, index, step, id, lesson: course.n }
    const { reading, message, role, dialogue } = correspondence(context)
    const row = grammarRow(course.id, step, index)
    const scene = scenes[id as keyof typeof scenes]
    const image = scene || opening ? `/lib/images/grammaire/fle/parcours/${scene?.[0] ?? course.id}.webp`
      : step < 2 ? media[step ? y : x][0] : ''
    const health = opening ? healthOpenings[course.id] : undefined
    const situation = { ...role, ...health, id, image, alt: scene?.[1] ?? (opening ? alt : step ? y : x) }
    return {
      situation, row, dialogue,
      message: opening ? { ...message, ...scripts[course.id], title: health?.title ?? message.title } : message,
      reading: opening ? { ...reading, ...openings[course.id], title: health?.title ?? reading.title } : reading,
    }
  }))
  return {
    title: healthOpenings[course.id] ? course.title : title, grammar: course.sheets[0].titre, images, firstWords: [0, 1, 2], firstSituation: activities[0].situation.id,
    situations: activities.map(a => a.situation), readings: activities.map(a => a.reading),
    messages: activities.map(a => a.message), dialogues: activities.map(a => a.dialogue),
    grammarRows: activities.map(a => a.row),
  }
}
