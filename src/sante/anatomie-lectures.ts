import { pick, shuffle, type Rng } from '@/math/rng'
import { ANATOMY_IMAGES, anatomyVocabulary, type AnatomyTopic } from './anatomie'
import scenes from './anatomie-scenes.json'

const missingIllustrations = new Set<string>(scenes.missingIllustrations)

export const anatomyReadings = Object.fromEntries(
  Object.entries(scenes.phrases).map(([id, phrases]) => [id, phrases.flatMap(([sentence, alt], index) => {
    const scene = `${id}-${String(index + 1).padStart(2, '0')}`
    if (missingIllustrations.has(scene)) return []
    return [{
      sentence: sentence!.replace('___', `{${id}}`),
      image: { src: `${ANATOMY_IMAGES}texte/transparent/${scene}.webp`, alt: alt! },
    }]
  })]),
)

export function drawAnatomyReading(topic: AnatomyTopic, rng: Rng) {
  return shuffle(rng, [...anatomyVocabulary[topic]]).slice(0, 4).map(({ id }) => pick(rng, anatomyReadings[id]!))
}
