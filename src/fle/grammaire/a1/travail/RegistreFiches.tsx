import type { ComponentType } from 'react'
import type { Cas } from '../cahier/Elements'
import { Bureau, Collegues, Entreprise } from './Chapitres'
import { Cabine,Cadeaux,Couleurs,Accessoires,Matieres,Tenue } from './BoutiqueFiches'
import { Plat,Boisson,Fruits } from './MarcheFiches'
import { Pain,Sachet,Vote,Portions } from './BoulangerieFiches'

export const rendus:Record<string,ComponentType<Cas>>={outilsBureau:Bureau,'a1-l09':Collegues,entreprise:Entreprise,
  'a1-l10':Cabine,cadeaux:Cadeaux,couleurs:Couleurs,accessoires:Accessoires,matieres:Matieres,tenue:Tenue,
  'a1-l11':Plat,boissons:Boisson,marche:Fruits,
  'a1-l12':Pain,viennoiseries:Sachet,patisseries:Vote,recette:Portions}
