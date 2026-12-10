import { TcfImage } from './TcfImage'
import { ceArtFor } from '@/tcf/ce-art'
import type { TcfCeExercise } from '@/tcf/types'

/** Véritable document dessiné : le texte est intégré dans l’image générée. */
export function CePoster({ exercise, ceCfr }: { exercise: TcfCeExercise; ceCfr?: boolean }) {
  const artwork = ceArtFor(exercise, ceCfr)
  return artwork ? <div className="tcf-ce-art"><TcfImage className="tcf-ce-poster-image" src={artwork.src} alt={artwork.label} kind="document" placeholder={false} /></div> : null
}
