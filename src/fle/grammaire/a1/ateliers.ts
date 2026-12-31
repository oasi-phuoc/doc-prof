import {familyWorkshop} from './famille'

// Une seule définition pour le menu, les pages, le guide et l’inventaire.
// Une fiche d’une ancienne révision ou modifiée à la main garde un énoncé
// compatible avec ses questions, y compris sur la page suivante.
type Atelier = [titre:string,consigne:string]
const heure='Lisez les aiguilles. Complétez avec à et l’heure en lettres.'
const legende='Écrivez chaque légende avec être ou avoir au présent.'
const meteo='Complétez le bulletin de chaque lieu ou moment. Utilisez une formule météo au présent.'
const ateliers:Record<string,Partial<Record<number,Atelier>>>={
  dateInvitation:{
    4:['Les jours de mon agenda','Complétez avec le jour proposé, avec ou sans « le ». Observez les indices de fréquence.'],
    7:['Un rendez-vous ou une habitude ?','Pour chaque activité, indiquez le jour ou la date. Vérifiez si « le » est nécessaire.'],
    16:['Compléter mon agenda sans aide','Complétez chaque phrase avec le jour ou la date.'],
  },
  heureInvitation:{
    4:['Associer les heures aux cadrans',heure],
    7:['Lire les aiguilles et compléter',heure],
    16:['Donner le rendez-vous sans aide',heure],
  },
  portrait:{
    4:['Classer les détails du portrait','Écrivez le verbe conjugué dans la bonne colonne.'],
    7:['Écrire les légendes',legende],
    16:['Décrire une personne sans aide',legende],
  },
  meteo:{
    4:['Associer les formules météo','Choisissez une formule pour chaque bulletin. Une formule peut servir plusieurs fois.'],
    7:['Compléter les bulletins',meteo],
    16:['Annoncer le temps sans aide',meteo],
  },
}
export function atelierA1(unit:string,id:number,revision=2,edite=false):Atelier|undefined {
  if (ateliers[unit]) return revision===2 && !edite ? ateliers[unit][id] : undefined
  if (edite && (unit==='a1-l02' || unit==='parente') && [4,7,8,14].includes(id)) return
  return familyWorkshop(unit,id,revision)
}
