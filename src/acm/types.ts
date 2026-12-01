export type AcmTheme =
  | 'origami'
  | 'peinture'
  | 'collage'
  | 'dessin'
  | 'quilling'
  | 'paper-layering'
  | 'cartes-pop-up'
  | 'pate-a-sel'
  | 'creations-saisonnieres'
  | 'perspective-espace'
  | 'ombrage-volume-lumiere'
  | 'paysage-papier-dechire'
  | 'illusions-optiques'
  | 'symetrie-a-completer'
  | 'arts-anciens'
  | 'arts-contemporains'
  | 'carton-recuperation'
  | 'animation-sur-papier'
  | 'tissage-et-tressage'
  | 'bande-dessinee-sans-paroles'
  | 'marionnettes-articulees'
  | 'sculpture-en-papier-mache'

export type AcmLevel = 'simple' | 'avance'

export type AcmFoldArrow = {
  from: readonly [x: number, y: number]
  to: readonly [x: number, y: number]
  ratio: number
}

export type AcmStepImage =
  | { src: string; alt: string; nextFold?: AcmFoldArrow }
  | { src?: never; brief: string }

export type AcmActivity = {
  id: string
  theme: AcmTheme
  level?: AcmLevel
  title: string
  description: string
  minutes: number
  drying?: string
  materials: string[]
  studentModelPdf?: string
  tutorialVideo?: { src: string; captions: string }
  steps: string[]
  stepImages?: Array<AcmStepImage | null>
}

export function isAcmType(typeId: string): boolean {
  return typeId.startsWith('acm-')
}
