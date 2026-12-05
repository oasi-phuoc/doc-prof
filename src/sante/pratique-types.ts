import type { AnatomyTopic } from './anatomie'

export type SantePracticeKind =
  | 'vocabulaire' | 'relier' | 'genre' | 'reperes' | 'reperes-qcm' | 'texte'
  | 'singulier' | 'pluriel' | 'articles' | 'definition' | 'definition-images' | 'definition-relier'
  | 'phrases' | 'dessiner' | 'verbes' | 'ecouter'
  | 'mal-preposition' | 'mal-personne' | 'mal-nombre'
  | 'mal-image' | 'mal-comprendre' | 'mal-ecouter' | 'mal-ecouter-situations' | 'mal-situation' | 'mal-scene' | 'barrer' | 'repondre'

export type SantePracticeActivity = { kind: SantePracticeKind; anatomy?: AnatomyTopic; lexicon?: 'maladies' | 'specialistes' | 'dentiste' | 'deplacements' | 'soins' | 'pharmacie'; defaultCount: number }
export type SanteDefinitionFormat = 'definition' | 'definition-qcm' | 'definition-images' | 'definition-relier'
export type SanteDiagramFormat = 'texte' | 'qcm'
export type SantePainFormat = 'texte' | 'qcm'
export type SanteListeningFormat = 'images' | 'texte'
export type SanteListeningTrack = 'echauffement' | 'stand' | 'phrases'
export type SanteImage = { src: string; alt: string }
export type SanteMatchEdit = { label: string; imageSrc: string }
type MatchValue = { id?: string; text?: string; image?: SanteImage }
export type SanteChoice = { value: string; image?: SanteImage; correct: boolean }
export type SanteGap = { text: string; blank?: string; choices?: readonly SanteChoice[]; clue?: { letters?: string; image?: SanteImage } }
export type SanteListeningRow = { audio: string; choices: readonly SanteChoice[]; transcript: string }

export type SantePracticeItem =
  | { kind: 'match'; left: readonly MatchValue[]; right: readonly string[]; links: readonly number[]; offset?: number }
  | { kind: 'gender'; entries: readonly { label: string; gender: 'm' | 'f' }[] }
  | { kind: 'classification'; words: readonly string[]; groups: readonly { label: string; words: readonly string[] }[] }
  | { kind: 'diagram'; image: SanteImage; markers: readonly { x: number; y: number; label: string; choices?: readonly SanteChoice[] }[]; offset?: number }
  | { kind: 'reading-table'; rows: readonly { image: SanteImage; parts: readonly SanteGap[] }[]; wordBank: readonly string[]; offset?: number }
  | { kind: 'gaps'; parts: readonly SanteGap[]; wordBank?: readonly string[]; image?: SanteImage; answerFormat?: SantePainFormat }
  | { kind: 'number-table'; plural: boolean; rows: readonly { source: string; answer: string }[]; offset?: number }
  | { kind: 'listening-table'; rows: readonly SanteListeningRow[]; offset?: number }
  | { kind: 'image-phrase'; image: SanteImage; verb: string; parts: readonly SanteGap[] }
  | { kind: 'line'; prompt?: string; image?: SanteImage; prefix?: string; answer: string }
  | { kind: 'alternatives'; before: string; after: string; options: readonly string[]; answer: string }
  | { kind: 'draw'; label: string; image: SanteImage }
  | { kind: 'choice'; prompt: string; passage?: string; audio?: string; transcript?: string; choices: readonly SanteChoice[]; stacked?: boolean; display?: 'texte' | 'images' }
