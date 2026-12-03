import ARTWORKS from './content/ce-art.json'
import FORMATS from './content/ce-document-formats.json'
import SANTE_ARTWORKS from '@/sante/ce-art.json'
import type { TcfCeExercise } from './types'

export type CeArtwork = {
  id: string
  label: string
  src: string
  sourceKey: string
  genre: string
  engine: 'imagegen' | 'document-render'
  fontFamily?: string
  fontHash?: string
  documentLayout?: 'compact'
  width: number
  height: number
}
export const CE_ARTWORKS: CeArtwork[] = ARTWORKS as CeArtwork[]
const formats: Record<string, { genre: string }> = FORMATS
const santeArtById = new Map<string, CeArtwork>((SANTE_ARTWORKS as CeArtwork[]).map(art => [art.id, art]))
export function ceArtKey(ex: TcfCeExercise): string {
  return JSON.stringify({ support: ex.support, scene: ex.scene, theme: ex.theme })
}
/** Une modification du texte ne doit jamais afficher une ancienne image contenant d’autres informations. */
export function ceArtFor(ex: TcfCeExercise): CeArtwork | undefined {
  const key = ceArtKey(ex)
  const existing = CE_ARTWORKS.find((art) => art.id === ex.id && art.sourceKey === key && art.genre === formats[ex.id]?.genre)
  if (existing) return existing
  const healthDocument = santeArtById.get(ex.id)
  return healthDocument?.sourceKey === key ? healthDocument : undefined
}
