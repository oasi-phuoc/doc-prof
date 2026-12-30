import { VOCAB_IMAGE_THEMES } from '../../jeux/vocab-images'
import type { Subject } from './policy'

// Only public vocabulary illustrations. In particular a TCF override in the
// vocabulary index does not make exam artwork available to another course.
const math = new Set(['formes', 'nombres-mesures', 'heure-horloge', 'couleurs', 'orientation',
  'temps-calendrier', 'argent-administration', 'objets', 'fruits', 'transports'])
const logistics = new Set(['actions', 'transports', 'objets', 'outils', 'materiaux', 'metiers', 'orientation', 'technologie',
  'nombres-mesures', 'heure-horloge', 'temps-calendrier', 'ecole-bureau', 'argent-administration', 'hygiene'])
type Picture = { label: string; src: string; theme: string }
function index(groups?: Set<string>) {
  const map = new Map<string, Picture>()
  for (const theme of VOCAB_IMAGE_THEMES) {
    if (groups && !groups.has(theme.id)) continue
    for (const { src, label } of theme.words) {
      if (!map.has(src) && src.startsWith('/lib/images/vocabulaire/')) map.set(src, { src, label, theme: theme.label })
    }
  }
  return map
}
const languagePictures = index()
const mathPictures = index(math)
const logisticsPictures = index(logistics)
export function pictures(domain: Subject): ReadonlyMap<string, Picture> {
  return domain.startsWith('fle-') || domain.startsWith('tcf-') ? languagePictures
    : domain.startsWith('logistique-') ? logisticsPictures : mathPictures
}
