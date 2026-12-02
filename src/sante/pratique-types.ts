import type { AnatomyTopic } from './anatomie'

export type SantePracticeKind =
  | 'vocabulaire' | 'relier' | 'genre' | 'reperes' | 'reperes-qcm' | 'texte'
  | 'singulier' | 'pluriel' | 'articles' | 'definition' | 'definition-qcm' | 'definition-images'
  | 'phrases' | 'phrases-orale' | 'dessiner' | 'verbes' | 'ecouter'
  | 'mal-preposition' | 'mal-preposition-qcm' | 'mal-personne' | 'mal-nombre'
  | 'mal-image' | 'mal-comprendre' | 'mal-ecouter' | 'mal-situation' | 'mal-scene'

export type SantePracticeActivity = { kind: SantePracticeKind; anatomy?: AnatomyTopic; defaultCount: number }
export type SanteImage = { src: string; alt: string }
type MatchValue = { text?: string; image?: SanteImage }
export type SanteChoice = { value: string; image?: SanteImage; correct: boolean }
export type SanteGap = { text: string; blank?: string; choices?: readonly SanteChoice[] }

export type SantePracticeItem =
  | { kind: 'match'; left: readonly MatchValue[]; right: readonly string[]; links: readonly number[] }
  | { kind: 'gender'; entries: readonly { label: string; gender: 'm' | 'f' }[] }
  | { kind: 'diagram'; image: SanteImage; markers: readonly { x: number; y: number; label: string; choices?: readonly SanteChoice[] }[] }
  | { kind: 'gaps'; parts: readonly SanteGap[]; wordBank?: readonly string[] }
  | { kind: 'line'; prompt?: string; image?: SanteImage; prefix?: string; answer: string }
  | { kind: 'draw'; label: string; image: SanteImage }
  | { kind: 'choice'; prompt: string; passage?: string; audio?: string; choices: readonly SanteChoice[] }
