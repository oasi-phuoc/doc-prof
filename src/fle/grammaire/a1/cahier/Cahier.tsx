import { rendus } from '../travail/registre'
import { Spectacles } from './SpectaclesFiche'
import { Sorties } from './SortiesFiche'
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

// Un support par sous-thème, indépendant de l’ordre des numéros du cahier.
const fiches:typeof rendus={
  ...rendus,
  monCorps:Corps, monVisage:Corps,
  'a1-l13':Cabinet, consultation:Cabinet, symptomes:Sante, soignants:Centres, centres:Centres,
  'a1-l14':Pharmacie, medicaments:Pharmacie, soins:Trousse, blessures:Trousse, garde:Garde,
  'a1-l15':Ville, itineraire:Ville, lieuxVille:Ville,
  'a1-l16':Train, billets:Train, voiture:Route, autocar:Route,
  'a1-l17':Avion, bagages:Avion, formalites:Avion,
  'a1-l18':Hotel, pension:Hotel, chambre:Sejour, paysages:Sejour,
  meteo:PleinAir, 'a1-l19':PleinAir,
  'a1-l20':Spectacles, musees:Spectacles, lieuxCulturels:Sorties, artistes:Sorties,
}

export function Cahier({unit,id,draw,correction,batch,quantity,practice,start}:{
  unit:string,id:number,draw:number,correction:boolean,batch?:GrammarBatch,quantity?:number,practice?:Picked,start?:number
}){
  const Fiche=fiches[unit]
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
