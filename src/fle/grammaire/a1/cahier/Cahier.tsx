import { rendus } from '../travail/registre'
import { PleinAir } from './PleinAirFiche'
import { Hotel } from './HotelFiche'
import { Sejour } from './SejourFiche'
import { Avion } from './AvionFiche'
import { Route } from './RouteFiche'
import { Train } from './TrainFiche'
import { Ville } from './VilleFiche'
import { Pharmacie } from './PharmacieFiche'
import { Trousse } from './TrousseFiche'
import { Garde } from './GardeFiche'
import type { Picked } from '../../../comprehension/questions'
import type { GrammarBatch } from '../../questions'
import { parcoursCahier, pratiqueModeleA1 } from './index'
import { Cabinet } from './CabinetFiche'
import { Sante } from './SanteFiche'
import { Centres } from './CentresFiche'
import { Corps } from './CorpsFiche'
import './cahier.css'

export function Cahier({unit,id,draw,correction,batch,quantity,practice,start}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const Fiche=rendus[unit]??(id<621?Corps:id<641?Cabinet:id<651?Sante:id<671?Centres:id<691?Pharmacie:id<711?Trousse:id<721?Garde:id<751?Ville:id<771?Train:id<791?Route:id<821?Avion:id<841?Hotel:id<861?Sejour:PleinAir)
  const [,,initial,,critere]=parcoursCahier[unit][id]
  const {offset,length}=batch??{offset:0,length:quantity??initial}
  const cas=pratiqueModeleA1(unit,id,draw,quantity,start).select(practice).slice(offset,offset+length)
  return <div className="ft-guichet fgc-cahier" data-atelier={id}>
    {cas.map(({ref,texte},i)=><div key={ref} className="fgc-cas" data-case={unit+'/'+id+'/'+ref}>
      <b className="fle-num">{offset+i+1}.</b>
      <div><Fiche {...{id,texte,correction}} inverse={(draw+ref*3+i+offset)%7<3}/></div>
    </div>)}
    {correction&&<p className="fd-key">{critere}</p>}
  </div>
}
