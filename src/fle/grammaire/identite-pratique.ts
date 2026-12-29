import { identity } from './identite'

// Un sujet, un verbe et un complément. La dernière colonne donne la nature
// de chaque mot du complément pour les étiquettes Gattegno.
export const identitySentences = [
  ['Je','parle','français','n'],
  ['Tu','portes','un badge','dn'],
  ['Il','habite','à Genève','sn'],
  ['Elle','épelle','son nom','dn'],
  ['Nous','avons','vingt ans','dn'],
  ['Vous','écrivez','votre prénom','dn'],
  ['Ils','sont','frères','n'],
  ['Elles','parlent','deux langues','dn'],
  ['On','demande','votre adresse','dn'],
  ['Lina','cherche','sa carte','dn'],
  ['Ali','montre','son passeport','dn'],
  ['Eva','donne','son numéro','dn'],
  ['Je','suis','suisse','a'],
  ['Tu','signes','le formulaire','dn'],
  ['Elle','remplit','la fiche','dn'],
  ['Il','est','italien','a'],
  ['Nous','habitons','à Lausanne','sn'],
  ['Vous','présentez','votre famille','dn'],
  ['Ils','écrivent','leur adresse','dn'],
  ['Elles','ont','douze ans','dn'],
]

// Les réponses du corrigé sont des exemples. Les crochets délimitent la lacune.
export const identityCloze = [
  ...identity.map(([,marked])=>marked),
  'Je m’appelle [Mina].', 'Mon nom de famille est [Rossi].',
  'Ma sœur s’appelle [Léa].', 'Mon fils se prénomme [Paul].',
  'Voici mon ami [Karim].', 'Mes enfants s’appellent Zoé et [Noé].',
  'Mes amis me surnomment [Lulu].', 'Le prénom de mon père est [Marc].',
  'Je signe avec mon prénom, [Nina].', 'La réservation est au nom de [Lima].',
  'J’ai trente [ans].', 'Mon frère a [dix] ans.',
  'Ma date de [naissance] est le 4 mai 2001.', 'Quel [âge] avez-vous ?',
  'Je suis née en [avril].', 'Mon anniversaire est le [six] juin.',
  'Nous avons le même [âge].', 'Mes deux filles ont [huit] ans.',
  'Mon grand-père a quatre-vingts [ans].', 'Je fête mes [vingt] ans demain.',
  'Je vis à [Berne].', 'Mon adresse est le 7, rue des [Lilas].',
  'Mon pays de naissance est le [Canada].', 'Elle vient de [France].',
  'Mon code [postal] est 1004.', 'Je parle [espagnol] à la maison.',
  'Ma langue maternelle est le [français].', 'Je suis de nationalité [suisse].',
  'Je suis né à [Lyon].', 'Mon village se trouve en [Suisse].',
  'Voici ma carte d’[identité].', 'Mon numéro de [téléphone] commence par 079.',
  'Je montre mon [passeport] au contrôle.', 'Paul est mon [frère].',
  'Sur mon badge, on lit mon [prénom].', 'Mon nom de [famille] commence par D.',
  'Mon prénom a cinq [lettres].', 'La première [lettre] de Sara est S.',
  'Hugo s’écrit avec un [H].', 'Léa s’écrit avec un [accent] sur le e.',
  'Nous [sommes] de la même famille.', 'Vous [avez] une pièce d’identité ?',
  'Je [remplis] ma fiche d’inscription.', 'Comment [écrivez]-vous votre nom ?',
  'Elles [habitent] à Fribourg.', 'Mon nom [figure] sur la liste.',
  'Je [donne] mon adresse au secrétariat.', 'Vous [parlez] quelle langue ?',
  'Elle [signe] en bas de la page.', 'Nous [présentons] notre famille.',
]

// Une seule occurrence par forme dans la banque à associer. Les phrases
// de l’ancienne activité à choix complètent celles de la fiche Identité.
export const identityForms = [...new Map([
  ...identity.map(([,marked])=>marked),
  ...identitySentences.map(([subject,verb,rest])=>subject+' ['+verb+'] '+rest+'.'),
].map(marked=>[marked.match(/\[(.+?)\]/)![1],marked])).values()]
