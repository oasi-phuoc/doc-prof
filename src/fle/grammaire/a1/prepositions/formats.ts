import type { Etape } from '../parcours'

// Même ordre de progression que « Les prépositions et la famille ».
export const formats=['choix','aide','seul','relier','intrus','observer','carte','ordre','inverse','presenter'] as const
export type Format=typeof formats[number]
export const lieux:Record<number,Etape>={
  1301:['La bonne forme','Observez chaque dessin. Soulignez le bon mot ou groupe de mots et réécrivez la phrase.',6,10,'Le choix et la phrase recopiée doivent correspondre au dessin.'],
  1302:['Compléter avec une aide','Complétez les phrases avec les mots proposés. Aidez-vous des dessins ou des indices.',10,20,'Chaque groupe de mots est illustré une fois dans la série de base.'],
  1303:['Compléter sans aide','Lisez chaque indice et complétez la phrase avec le mot ou le groupe de mots qui indique la position.',10,20,'L’indice précise la position de chaque objet.'],
  1304:['Relier les deux parties','Reliez chaque dessin à la phrase qui décrit la position du canari. Soyez précis.',7,9,'Choisir la légende qui situe précisément le canari.'],
  1305:['Cocher l’intrus','Dans chaque groupe, cochez la légende qui ne correspond pas au dessin.',6,10,'Deux légendes sont exactes et une seule contredit le dessin.'],
  1306:['Observer un plan','Observez chaque plan et complétez les trois phrases. Indiquez le côté ou la hauteur.',2,12,'Prendre comme repère l’objet au centre du plan.'],
  1307:['Lire une fiche de lieu','Écrivez trois phrases pour situer les objets, comme dans l’exemple.',1,1,'Le nom et la position de chaque objet doivent correspondre à la fiche.'],
  1308:['Remettre les mots dans l’ordre','Remettez les mots dans l’ordre et écrivez la phrase.',4,20,'Conserver les petits mots dans les groupes qui expriment une position.'],
  1309:['Inverser les positions','Changez de point de vue. Commencez par le deuxième objet et gardez le même sens.',5,50,'Quand le point de vue change, la droite devient la gauche et inversement.'],
  1310:['Décrire un lieu','Écrivez trois phrases pour décrire chaque plan. Utilisez les trois expressions proposées.',2,12,'Chaque phrase situe un objet par rapport au repère central.'],
}

export function prepositionFormat(unit:string,id:number){
  if(unit==='descriptionLieu' && lieux[id]) return formats[id-1301]
}
