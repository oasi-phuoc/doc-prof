import images from '../../a2/words.json'
import type { Ecrit } from '../../ecriture/bank'
import type { Assignment } from '../index'

// Le dessin du mot est partagé par les deux situations et leurs deux corrigés.
export function sujet(mot: keyof typeof images, row: Ecrit): Assignment {
  return { genre:'situation', image:[images[mot][0],mot.charAt(0).toUpperCase()+mot.slice(1)+'.'], row }
}
