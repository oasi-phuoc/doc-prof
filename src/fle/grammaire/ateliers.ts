import { atelierA1 } from './a1/ateliers'

type Atelier = [titre:string,consigne:string]
const ateliersA2:Record<string,Partial<Record<number,Atelier>>>={
  loyersA2:{
    4:['Lire deux annonces','Lisez les deux offres. Choisissez plus, moins ou aussi.'],
    7:['Comparer les logements','Lisez les prix et les mesures. Complétez la comparaison.'],
    8:['Corriger le descriptif','Le mot en gras est faux. Réécrivez la phrase en respectant les deux offres.'],
    16:['Vérifier le logement choisi','Comparez les offres sans la liste de mots. Gardez le même ordre.'],
  },
  'a2-l18':{
    4:['Lire les temps de trajet','Comparez les durées. Choisissez plus, moins ou aussi.'],
    7:['Expliquer une différence de durée','Lisez les minutes. Complétez la phrase en tenant compte de l’adjectif.'],
    8:['Rectifier un conseil de trajet','Vérifiez les temps de trajet. Corrigez le mot en gras et réécrivez la phrase.'],
    16:['Comparer deux parcours sans aide','Lisez les deux durées. Complétez chaque phrase sans la liste de mots.'],
  },
}

export function atelierGrammaire(unit:string,id:number,revision=2,edite=false):Atelier|undefined {
  if (ateliersA2[unit]) return revision===2 && !edite ? ateliersA2[unit][id] : undefined
  return atelierA1(unit,id,revision,edite)
}
