import type { Situation } from '../model'

// Titres du menu et consignes communes à la fiche et au corrigé.
// L’ordre des cas et les choix de l’enseignant sont ceux du dossier.
type Atelier=[titre:string,consigne:string]
const ateliers:Record<string,Partial<Record<number,Atelier>>>={
  'a1-l02':{
    4:['Classer les proches','Lisez chaque légende. Écrivez le possessif et le nom dans la bonne colonne.'],
    7:['Présenter les photos avec « Voici »','Présentez le proche avec « Voici » et un possessif. Écrivez ensuite la phrase qui décrit son action.'],
    8:['Corriger les légendes de l’album','Corrigez la légende en gras. Complétez la seconde phrase.'],
    13:['Raconter une scène en famille','Présentez chaque photo de votre album en une phrase.'],
    14:['Écrire deux légendes','Écrivez deux légendes. Utilisez deux possessifs différents.'],
  },
  parente:{
    4:['Ma liste d’invités','Un ami vous parle de vos invités. Remplacez le premier mot par mon, ma ou mes.'],
    7:['Présenter les invités','Présentez chaque invité avec « Voici » et un possessif. Ajoutez une phrase pour dire ce qu’il fait.'],
    8:['Relire les présentations','Corrigez la présentation en gras. Complétez la seconde phrase. Vérifiez les voyelles et le pluriel.'],
    11:['De « ton » à « mon »','Remplacez ton, ta ou tes par mon, ma ou mes. Suivez le modèle.'],
    13:['Présenter mes invités','Présentez vos invités. Utilisez un possessif dans chaque phrase.'],
    14:['Un invité ou plusieurs ?','Présentez un invité puis un groupe, ou faites le contraire. Écrivez deux phrases.'],
  },
  etatCivil:{
    4:['Retrouver le bon statut','Lisez le statut indiqué. Complétez avec le verbe être et la forme qui convient.'],
    5:['Vérifier les déclarations','Comparez chaque déclaration et la fiche. Écrivez oui ou non. Corrigez les erreurs.'],
    7:['Compléter les fiches de famille','Complétez chaque fiche. Conjuguez être et accordez le mot si nécessaire.'],
    8:['Corriger le formulaire','Corrigez la partie en gras. Vérifiez le sujet et le statut indiqué.'],
    13:['Présenter une personne ou un couple','Lisez chaque dossier. Écrivez une phrase à partir des renseignements donnés.'],
    14:['Une nouvelle à annoncer','Écrivez le message de la personne ou du groupe indiqué.'],
  },
}
export function familyWorkshop(unit:string,id:number,revision=2) {
  return unit==='etatCivil' && revision===1 ? undefined : ateliers[unit]?.[id]
}

const photos:Record<string,[string,string]>={
  père:['la grand-mère','Voici ma grand-mère.'],
  mère:['le petit-fils','Voici mon petit-fils.'],
  sœur:['les parents','Ce sont mes parents.'],
  frère:['les grands-parents','Voici mes grands-parents.'],
  fils:['la fille','C’est ma fille.'],
  fille:['le fils','C’est mon fils.'],
  enfants:['la mère','Voici ma mère.'],
  frères:['la sœur','C’est ma sœur.'],
  sœurs:['le frère','C’est mon frère.'],
  parents:['le grand-père','Voici mon grand-père.'],
}
const invites:Record<string,[string,string]>={
  tante:['les tantes','Voici mes tantes.'],
  oncle:['les oncles','Voici mes oncles.'],
  amie:['les amies','Voici mes amies.'],
  neveu:['les neveux','Voici mes neveux.'],
  nièce:['les nièces','Voici mes nièces.'],
  'grand-père':['les grands-parents','Voici mes grands-parents.'],
  'grand-mère':['les grands-parents','Voici mes grands-parents.'],
  cousin:['les cousins','Voici mes cousins.'],
  'belle-sœur':['les belles-sœurs','Voici mes belles-sœurs.'],
  'beau-frère':['les beaux-frères','Voici mes beaux-frères.'],
  cousines:['la cousine','Voici ma cousine.'],
  oncles:['l’oncle','Voici mon oncle.'],
  'grands-parents':['la grand-mère','Voici ma grand-mère.'],
  nièces:['la nièce','Voici ma nièce.'],
}
// Préparer le second volet avant l’édition. Ainsi le modèle corrigé par
// l’enseignant reste la seule réponse affichée si la consigne est modifiée.
export function familyProduction(unit:string,c:Situation) {
  const album=unit==='a1-l02'
  const suite=album?photos:unit==='parente'?invites:undefined
  if (!suite) return c
  const [nom,exemple]=suite[c.full.split(' ')[1]]
  return {...c,production:c.cue+' '+(album?'Autre photo':'Autre présentation')+' • '+nom+'.',
    full:c.full+' '+exemple}
}
