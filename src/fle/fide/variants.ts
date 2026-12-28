import type { Parcours } from './catalogue'
import { alternatives, type Twist } from './imprevus'
import { scenarios } from './parcours'

const initial:Record<Parcours,string> = {
  ecole:'Sam est pressé', visiteur:'Arrivée avant l’ouverture', nouvelles:'Elena est fatiguée',
  fermeture:'Visite après la fermeture', amis:'Une seule place devant',
  cartecours:'Imprimante en panne', retrait:'Mauvaise étiquette', homonymes:'Changement de salle',
  agesport:'Groupe complet', attestation:'Erreur de code postal', portraits:'Une langue oubliée',
  cafe:'Une seule ligne',
  binomes:'Une carte manque',
  interprete:'Une heure mal comprise',
  carte:'Un pays en double',
  boulangerie:'Entrée par la cour',
  horlogere:'Un numéro mal entendu',
  affichepro:'Une photo à retirer',
  menuisier:'Un portrait sans prénom',
  jardinage:'Une seule place',
  vue:'Créneau déjà pris', retour:'Pointure indisponible',
}

// L’index 0 conserve l’imprévu des fiches enregistrées avant le sélecteur.
export function twistsFor(id:Parcours): Twist[] {
  const {twist,twistFor='B',outcome}=scenarios[id]
  return [{label:initial[id],twist,twistFor,outcome},...(alternatives[id] ?? [])]
}

export function selectedTwist(id:Parcours,index=0) {
  const choices=twistsFor(id)
  return choices[Number.isInteger(index) ? index : 0] ?? choices[0]
}
