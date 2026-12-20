import words from '../../a2/words.json'
import type { Lesson } from '../debut'
import type { Text } from '../ecrits'
import type { Task } from '../pratique'

// La banque A2 conserve l'association entre chaque mot, son WebP et sa prononciation.
export function cards(...labels: (keyof typeof words)[]) {
  return labels.map(word => {
    const [image, audio] = words[word]
    return { word, image, audio }
  })
}

export type Unit = Lesson & {
  cards: ReturnType<typeof cards>
  material: string
  cue: string
  dialogue: string[]
  task: Task
  readings: [Text, Text]
}
