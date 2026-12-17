import { acceptedSounds, groupMatches, READING_WORDS, wordReading } from './word-reading'

type Lesson = { sound: string; graphemes: readonly string[] }

/** Un mot doit porter la bonne lettre au bon endroit. Un autre /s/ ailleurs
 * dans le mot ne transforme pas le s de « saison » en deux /s/. */
export function hasLessonSpelling(word: string, { sound, graphemes }: Lesson) {
  return wordReading(word)?.groups.some(group => groupMatches(group, graphemes, sound)) ?? false
}

export function hasLessonSound(word: string, lesson: Lesson) {
  // H isolé est une leçon d’orthographe, jamais un son dans la transcription.
  if (lesson.sound === '/∅/') return hasLessonSpelling(word, lesson)
  const accepted = acceptedSounds(lesson.sound)
  return wordReading(word)?.item.phonemes.some(phone => accepted.includes(phone)) ?? false
}

const pools = new Map<string, { written: string[]; oral: string[] }>()
export function wordsForLesson(lesson: Lesson) {
  const key = [lesson.sound, ...lesson.graphemes].join(':')
  const cached = pools.get(key)
  if (cached) return cached
  const written: string[] = [], oral: string[] = []
  for (const { label } of READING_WORDS) {
    const reading = wordReading(label)!
    if (reading.groups.some(group => groupMatches(group, lesson.graphemes, lesson.sound))) written.push(label)
    if (hasLessonSound(label, lesson)) oral.push(label)
  }
  const result = { written, oral }
  pools.set(key, result)
  return result
}
