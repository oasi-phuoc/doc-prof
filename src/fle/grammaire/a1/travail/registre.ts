import type { Lecon } from '../cahier/modele'
import { fournitures } from './fournitures'
import { equipe } from './equipe'
import { projets } from './projets'

export const programmes:Record<string,Lecon>={...fournitures,...equipe,...projets}
export { rendus } from './RegistreFiches'
