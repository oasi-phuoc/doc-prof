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

export const saisons:Record<number,Etape>={
  1351:['La bonne forme','Soulignez la bonne préposition et réécrivez la phrase.',6,100,'La préposition doit convenir à la saison ou à la fête.'],
  1352:['Compléter avec une aide','Complétez les phrases avec les prépositions proposées. Vous pouvez les réutiliser.',10,100,'Les trois prépositions apparaissent dans la série de base.'],
  1353:['Compléter sans aide','Complétez chaque phrase avec la préposition qui convient.',10,100,'Au printemps et au Nouvel An, en été, en automne et en hiver, à Noël et à Pâques.'],
  1354:['Relier les deux parties','Reliez chaque dessin au groupe de mots qui indique le moment.',7,8,'Chaque image correspond à un seul groupe de temps.'],
  1355:['Cocher l’intrus','Cochez la seule phrase incorrecte de chaque groupe.',6,33,'Une seule des trois phrases emploie une préposition incorrecte.'],
  1356:['Observer un calendrier','Observez chaque calendrier. Complétez les trois phrases avec la préposition et le moment.',2,12,'Chaque phrase reprend un moment du calendrier avec sa préposition.'],
  1357:['Lire une fiche d’activités','Écrivez trois phrases pour présenter le programme, comme dans l’exemple.',1,1,'Les trois activités sont associées au bon moment sur la fiche et le calendrier.'],
  1358:['Remettre les mots dans l’ordre','Remettez les mots dans l’ordre et écrivez la phrase.',4,24,'La phrase doit contenir une activité et un groupe de temps.'],
  1359:['Changer de saison','Réécrivez la phrase pour la saison entre parenthèses. Adaptez la préposition.',5,50,'Le printemps prend au. Les trois autres saisons prennent en.'],
  1360:['Présenter un programme','Écrivez trois phrases avec « on » pour chaque calendrier. Utilisez les trois activités proposées, dans l’ordre.',2,12,'Les trois phrases indiquent quand ont lieu les activités proposées.'],
}

export function prepositionFormat(unit:string,id:number){
  if(unit==='saisons' && saisons[id]) return formats[id-1351]
  if(unit==='descriptionLieu' && lieux[id]) return formats[id-1301]
}
