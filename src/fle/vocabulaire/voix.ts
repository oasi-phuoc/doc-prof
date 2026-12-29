import { localWords } from '../voix-provisoires'
import temporary from './provisoires.json'
import index from './voix.json'
import copies from './ralentis.json'
import complements from './complements.json'
import { libelleMot } from './articles'
import { greetingUnit } from '../salutations'

type Clip = { src: string, tag?: string, modelId?: string, voiceId?: string, speed?: number }
const recordings = new Map<string, Clip>(Object.entries(index.clips))
const temporaryClips = new Map<string, Clip>(Object.entries(temporary.clips))
const supplements = new Map<string, string>(Object.entries(complements))
const slow = new Map<string, string>(Object.entries(copies))

// Une nouvelle prise correspond au libellé entier, y compris son article.
// À défaut, ralentir uniquement la piste de la carte, sans changer la banque partagée.
export function libelleAudio(label: string, unit?: string) {
  // Les salutations affichent « le matin » et « le soir » tels quels.
  return unit === greetingUnit ? label : libelleMot(label)
}

export function audioMot(label: string, fallback?: string, unit?: string) {
  const key = libelleAudio(label, unit)
  const clip = recordings.get(key)
  const previous = temporaryClips.get(key) ?? temporaryClips.get(label)
  const source = previous?.src ?? fallback ?? supplements.get(key)
  return clip?.tag === 'v4' && clip.speed === 0.7 && clip.modelId === 'eleven_v4' && clip.voiceId === index.voiceId
    ? clip.src : source ? (slow.get(source) ?? source) : localWords.get(key)
}

export function pistesMots(words: string[][]) {
  // Les numéros des cartes doivent rester stables même sans enregistrement.
  return words.map(([label, image, audio, ...rest]) =>
    [libelleMot(label), image, audioMot(label, audio) ?? '', ...rest])
}
