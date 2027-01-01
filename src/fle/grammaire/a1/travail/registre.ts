import type { Lecon } from '../cahier/modele'
import { fournitures } from './fournitures'
import { equipe } from './equipe'
import { projets } from './projets'
import { essayage } from './cabine'
import { prixCadeaux } from './cadeaux'
import { nuancier } from './nuancier'
import { vitrine } from './accessoires'
import { composition } from './textile'
import { habits } from './tenues'
import { assiettes } from './assiette'
import { boissonsA1 } from './service'
import { marcheA1 } from './etal'

export const programmes:Record<string,Lecon>={...fournitures,...equipe,...projets,
  ...essayage,...prixCadeaux,...nuancier,...vitrine,...composition,...habits,
  ...assiettes,...boissonsA1,...marcheA1}
export { rendus } from './RegistreFiches'
