import { parenteTwists } from './parente'
import { etatTwists } from './etat'
import { familleTwists } from './famille'
import { ateliersPersonnalises } from './ateliersPersonnalises'
import { missions, type MissionId, type Parcours } from './catalogue'
import { alternatives, type Twist } from './imprevus'
import { scenarios } from './parcours'

const familyEvents = { ...familleTwists, ...etatTwists, ...parenteTwists }

const initial:Record<Exclude<Parcours,MissionId | keyof typeof familyEvents>,string> = {
  ecole:'Sam est pressé', visiteur:'Arrivée avant l’ouverture', nouvelles:'Elena est fatiguée',
  fermeture:'Visite après la fermeture', amis:'Une seule place devant',
  cartecours:'Imprimante en panne', retrait:'Mauvaise étiquette', homonymes:'Changement de salle',
  agesport:'Groupe complet', attestation:'Erreur de code postal', portraits:'Une langue oubliée',
  cafe:'Une seule ligne',
  binomes:'Une carte manque',
  interprete:'Une heure mal comprise',
  carte:'Un pays en double',
  canari:'Une direction mal comprise',
  boulangerie:'Entrée par la cour',
  horlogere:'Un numéro mal entendu',
  affichepro:'Une photo à retirer',
  menuisier:'Un portrait sans prénom',
  jardinage:'Une seule place',
  vue:'Créneau déjà pris', retour:'Pointure indisponible',
}

export function isFamilyEvent(id:Parcours): id is keyof typeof familyEvents {
  return Object.hasOwn(familyEvents,id)
}

// L’index 0 conserve l’imprévu des fiches enregistrées avant le sélecteur.
export function twistsFor(id:Parcours): Twist[] {
  if (isFamilyEvent(id)) return familyEvents[id]
  const {twist,twistFor='B',outcome}=scenarios[id]
  const mission=missions.get(id as MissionId)
  const events=ateliersPersonnalises[id as MissionId]?.events
  if(events){
    const [label,second,third]=events
    return [{label,twist,twistFor,outcome},second,third]
  }
  if(mission){
    const {question,answer,alternative,detail}=mission.item
    return [
      {label:'Une erreur dans les notes',twist,twistFor,outcome},
      {label:'Un mot mal entendu',twistFor:'A',
        twist:'Vous entendez seulement « '+alternative+' ». Vérifiez la réponse et demandez une précision.',
        outcome:'« '+alternative+' », c’est bien ça ? — Non. '+answer+'. '+detail+'.'},
      {label:'Un message à transmettre',twistFor:'B',
        twist:'Vous devez partir. Laissez un message très court. Demandez à A de le répéter avant de partir.',
        outcome:question+' — '+answer+'. — Je répète, « '+answer+' ». C’est bien ça ?'},
    ]
  }
  return [{label:initial[id as keyof typeof initial],twist,twistFor,outcome},...(alternatives[id] ?? [])]
}

export function selectedTwist(id:Parcours,index=0) {
  const choices=twistsFor(id)
  return choices[Number.isInteger(index) ? index : 0] ?? choices[0]
}
