import type { Etape } from '../parcours'
import type { Atelier } from './modele'
import { sandwichs } from './sandwichs'
import { plats } from './plats'
import { accessoires } from './accessoires'

export const ateliersDeterminants:Record<string,Record<number,Atelier>>={
  accessoires,
  'a1-l11':plats,
  'a1-l12':sandwichs,
}
export const parcoursDeterminants:Record<string,Record<number,Etape>>=Object.fromEntries(
  Object.entries(ateliersDeterminants).map(([unit,ateliers])=>
    [unit,Object.fromEntries(Object.entries(ateliers).map(([id,atelier])=>[id,atelier.etape]))]))
