import { localTitles } from '../voix-provisoires'
import index from './annonces.json'
import temporary from './provisoires.json'

// Seuls les blocs de voix sont synthétisés. Les documents et le signal du TCF
// gardent leur son d’origine. Chaque libellé n’est enregistré qu’une fois.
export const consignesCO = {
  intro: 'Compréhension orale',
  instruction: 'Lisez les questions. Écoutez le document, puis répondez.',
  first: 'Écoute numéro un',
  second: 'Écoute numéro deux',
}

type Clip = { src: string, text: string, tag: string, speed: number, modelId: string, voiceId: string }
const clips = new Map<string, Clip>(Object.entries(index.clips))

export function annonce(text: string, fallback?: string) {
  const clip = clips.get(text)
  return clip?.text === text && clip.tag === 'v4' && clip.speed === 0.7 &&
    clip.modelId === 'eleven_v4' && clip.voiceId === index.voiceId ? clip.src : fallback ?? localTitles.get(text)
}

export const annoncesVocabulaire = new Map(Object.entries(temporary.annonces).map(([key,clip]) =>
  [key, { text: clip.text, src: annonce(clip.text, clip.src) ?? clip.src }]))

export function blocsCO(title: string, src: string) {
  const bell = '/lib/audio/tcf/consignes/bip-d-annonce.mp3'
  return [
    annonce(consignesCO.intro),
    annonce(title),
    annonce(consignesCO.instruction, '/lib/audio/tcf/consignes/ex3-lisez.mp3'),
    annonce(consignesCO.first, '/lib/audio/tcm-csc/denise/ecoute-1.mp3'), bell, src,
    annonce(consignesCO.second, '/lib/audio/tcm-csc/denise/ecoute-2.mp3'), bell, src,
  ].filter((track): track is string => !!track)
}
