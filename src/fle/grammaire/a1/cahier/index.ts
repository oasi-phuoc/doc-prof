import { programmes } from '../travail/registre'
import { spectacles } from './spectacles'
import { sorties } from './sorties'
import { pleinair } from './pleinair'
import { hotel } from './hotel'
import { sejour } from './sejour'
import { avion } from './avion'
import { transport } from './train'
import { route } from './route'
import { villeA1 } from './ville'
import { pharmacie } from './pharmacie'
import { trousse } from './trousse'
import { garde } from './garde'
import { createRng, shuffle } from '@/math/rng'
import { series } from '../../../comprehension/practice'
import type { Notion } from '../../../theorie/model'
import type { Etape } from '../parcours'
import type { Lecon } from './modele'
import { cabinet, sante } from './cabinet'
import { centres } from './centres'
import { corps } from './corps'

const lecons:Record<string,Lecon>={...programmes,...corps,...cabinet,...sante,...centres,...pharmacie,...trousse,...garde,...villeA1,...transport,...route,...avion,...hotel,...sejour,...pleinair,...spectacles,...sorties}
export const notionsCahier:Record<string,Notion[]>={}
export const parcoursCahier:Record<string,Record<number,Etape>>={}
for(const [unit,{notion,exercices}] of Object.entries(lecons)){
  notionsCahier[unit]=[notion]
  parcoursCahier[unit]=Object.fromEntries(Object.entries(exercices).map(([id,m])=>[id,m.etape]))
}

export function pratiqueModeleA1(unit:string,id:number,draw:number,quantity?:number,start=0) {
  const {champs,fiches,etape,verifier}=lecons[unit].exercices[id]
  const ordre=shuffle(createRng(draw+id),fiches.map((texte,i)=>({texte,ref:i+1})))
  const offset=start%ordre.length
  const rows=ordre.slice(offset).concat(ordre.slice(0,offset))
  const practice=series(unit+'-g'+id,rows,quantity??etape[2],champs,r=>r.texte,
    (r,texte)=>verifier(texte)?r:{...r,texte},1,verifier)
  practice.pool.preview=texte=>texte.join(' · ')
  return practice
}
