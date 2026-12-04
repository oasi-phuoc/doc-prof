import type { ReviewBlock } from '../revue-pdf-100-200-v143'

type Tone = NonNullable<Extract<ReviewBlock, { kind: 'heading' }>['logistiqueFalcTone']>

export type FalcIdea = {
  tone: Tone
  title: string
  points: readonly string[]
  figure?: string
}

export const notion = (title: string, ...points: string[]): FalcIdea => ({ tone: 'notion', title, points })
export const geste = (title: string, ...points: string[]): FalcIdea => ({ tone: 'action', title, points })
export const vigilance = (title: string, ...points: string[]): FalcIdea => ({ tone: 'vigilance', title, points })
export const chiffres = (title: string, ...points: string[]): FalcIdea => ({ tone: 'chiffre', title, points })

export function illustre(idea: FalcIdea, figure: string): FalcIdea {
  return { ...idea, figure }
}

export type FalcModules = Readonly<Partial<Record<string, readonly FalcIdea[]>>>
