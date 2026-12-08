import ARTWORKS from './content/ce-art.json'
import CFR_ARTWORKS from './content/ce-cfr-art.json'
import FORMATS from './content/ce-document-formats.json'
import SANTE_ARTWORKS from '@/sante/ce-art.json'
import SOCIETE_ARTWORKS from '@/societe/ce-art.json'
import SCHOOL_ARTWORKS from '@/vie-scolaire/ce-art.json'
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
const domainArtById = new Map<string, CeArtwork>(([...SANTE_ARTWORKS, ...SOCIETE_ARTWORKS, ...SCHOOL_ARTWORKS] as CeArtwork[]).map(art => [art.id, art]))
const cfrArtById = new Map<string, CeArtwork>((CFR_ARTWORKS as CeArtwork[]).map(art => [art.id, art]))
export function ceArtKey(ex: TcfCeExercise): string {
  return JSON.stringify({ support: ex.support, scene: ex.scene, theme: ex.theme })
}
/** Une modification du texte ne doit jamais afficher une ancienne image contenant d’autres informations. */
export function ceArtFor(ex: TcfCeExercise, cfr = false): CeArtwork | undefined {
  const key = ceArtKey(ex)
  if (cfr) {
    const artwork = cfrArtById.get(ex.id)
    return artwork?.sourceKey === key ? artwork : undefined
  }
  const existing = CE_ARTWORKS.find((art) => art.id === ex.id && art.sourceKey === key && art.genre === formats[ex.id]?.genre)
  if (existing) return existing
  const domainDocument = domainArtById.get(ex.id)
  return domainDocument?.sourceKey === key ? domainDocument : undefined
}
