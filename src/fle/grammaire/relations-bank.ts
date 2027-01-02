import { makeBank, type ExerciseCase } from './model'

// Une colonne par fonction pour équilibrer la découverte, y compris les petits tirages.
// Une durée passée peut aussi être un repère. Le contexte précise si elle est terminée.
export const markers = ['depuis','il y a','pendant','dans','en']
const timeline = [
  ['Je suis marié depuis cinq ans.', 'J’ai divorcé il y a deux ans.', 'J’ai été marié pendant dix ans. Aujourd’hui, je suis divorcé.', 'Je vais me marier dans trois mois.', 'Je me suis marié en 2020.'],
  ['Ma tante est fiancée depuis juin.', 'Mon neveu est né il y a deux jours.', 'Ma nièce a habité ici pendant un an. Elle est repartie hier.', 'Mon cousin va devenir papa dans deux semaines.', 'Ma marraine a déménagé en 2019.'],
  ['Mon oncle vit seul depuis son divorce.', 'Le mariage a eu lieu il y a une semaine.', 'Le repas de famille a duré deux heures. Nous avons chanté pendant tout le repas.', 'Ma sœur va voir son fiancé dans une heure.', 'Mes grands-parents ont pris cette photo en 1978.'],
  ['Nous sommes en couple depuis six mois.', 'Ma femme a rencontré mes parents il y a dix ans.', 'Les cousins sont restés chez moi pendant toutes les vacances.', 'Mes parents vont arriver dans dix minutes.', 'Mon père a rencontré ma mère en 1996.'],
  ['Mon frère est séparé depuis janvier.', 'Le bébé a fait ses premiers pas il y a trois jours.', 'Ma fille a vécu à Sion pendant toute son enfance.', 'Je vais accueillir ma belle-fille dans une semaine.', 'Ma belle-sœur a eu un fils en 2021.'],
  ['Ma cousine habite chez sa grand-mère depuis lundi.', 'Ma sœur a annoncé ses fiançailles il y a un mois.', 'Paul a gardé ses petits-enfants pendant tout le week-end.', 'Le mariage de mon frère va commencer dans vingt minutes.', 'Mes parents ont divorcé en 2015.'],
  ['Mes beaux-parents sont à Lausanne depuis le mois de mai.', 'Le frère de ma femme a appelé il y a dix minutes.', 'Mon mari a travaillé pendant toute la nuit.', 'Ma grand-mère va avoir 80 ans dans un mois.', 'Mon beau-frère est arrivé en Suisse en 2018.'],
  ['Mon parrain est veuf depuis trois ans.', 'J’ai présenté mon fiancé à ma mère il y a quinze jours.', 'Les enfants ont joué dehors pendant toute la fête.', 'La famille va se retrouver dans huit jours.', 'Ma tante est devenue grand-mère en 2023.'],
  ['Ma nièce porte ce nom depuis son mariage.', 'Mon gendre a changé de travail il y a une semaine.', 'Mon cousin a pris des photos pendant toute la cérémonie.', 'Mon neveu va partir chez sa marraine dans deux jours.', 'Mes cousins ont ouvert un café en 2014.'],
  ['Elles sont amies depuis l’école.', 'Mon petit-fils a eu un bébé il y a trois mois.', 'Le grand-père a lu des histoires pendant tout le voyage.', 'Vous allez rencontrer ma belle-famille dans quelques jours.', 'La famille a acheté cette maison en 2008.'],
]
const uses=['Une situation qui continue','Un événement passé','Une durée terminée','Un événement futur','Une année']
const timeCases=timeline.flatMap(group=>group.map((sentence,i):ExerciseCase=>{
  const marker=markers[i]
  const cut=sentence.lastIndexOf(' '+marker+' ')
  const marked=sentence.slice(0,cut)+' ['+marker+']'+sentence.slice(cut+1+marker.length)
  const others=markers.filter(w=>w!==marker)
  return [uses[i],marked,others[0],others[1],sentence,'Indiquez le moment ou la durée.',uses[i],
    '« '+marker+' » indique '+uses[i].toLowerCase()+'.']
}))

// Formes visées dans cette leçon. On évite « marié avec » comme distracteur.
export const preps=['à','de','avec']
const links=[
  ['Je suis marié à Sophie.', 'Paul est fiancé à Marie.', 'Elle est séparée de son mari.', 'Lucas est en couple avec Emma.', 'Marc est le père de Julie.'],
  ['Elle est mariée à Paul.', 'Lila est fiancée à Marc.', 'Il est séparé de sa femme.', 'Je suis en couple avec Tom.', 'Sophie est la sœur de Paul.'],
  ['Vous êtes mariée à Luc ?', 'Tu es fiancé à Nina ?', 'Léo est séparé de sa copine.', 'Samia est en couple avec Louis.', 'Marie est la mère de Lucas.'],
  ['Ma tante est mariée à Samir.', 'Mon frère est fiancé à Fatou.', 'Mon oncle est séparé de son épouse.', 'Elle est en couple avec Ana.', 'Paul est le beau-frère de Sophie.'],
  ['Ma sœur est mariée à Léa.', 'Inès est fiancée à Paul.', 'Ma cousine est séparée de son mari.', 'Mon cousin est en couple avec Lila.', 'Julie est la fille de Marc.'],
  ['Tu es marié à Mina ?', 'Je suis fiancée à Noé.', 'Sara est séparée de son compagnon.', 'Maya est en couple avec David.', 'Thomas est le frère de Julie.'],
  ['Nora est mariée à Rachid.', 'Ma nièce est fiancée à Jules.', 'Mon fils est séparé de sa femme.', 'Vous êtes en couple avec Alice ?', 'Farid est le grand-père de Nora.'],
  ['Ma cousine est mariée à Rose.', 'Ton oncle est fiancé à Julie ?', 'Ma tante est séparée de son mari.', 'Ali est en couple avec Léa.', 'Lina est la marraine de Sami.'],
  ['Il est marié à Aïcha.', 'Sa fille est fiancée à Hugo.', 'Je suis séparée de mon mari.', 'Tu es en couple avec Marc ?', 'Nina est la tante de Kim.'],
  ['Mon père est marié à Lucie.', 'Son fils est fiancé à Salma.', 'Mon beau-frère est séparé de sa femme.', 'Ton amie est en couple avec Adam ?', 'Diego est le gendre de Carlos.'],
]
const frames=['être marié à','être fiancé à','être séparé de','être en couple avec','indiquer un lien avec « de »']
const relationCases=links.flatMap(group=>group.map((sentence,i):ExerciseCase=>{
  const prep=['à','à','de','avec','de'][i]
  const [wrong,other]=preps.filter(p=>p!==prep)
  return ['Présentez ces personnes.',sentence.replace(' '+prep+' ',' ['+prep+'] '),wrong,other,sentence,
    'Retrouvez la préposition.',frames[i],'Modèle à utiliser dans cette leçon : '+frames[i]+'.']
}))

for(const [situation,people] of [
  ['divorcé de',['Marc est divorcé de Léa.', 'Ma tante est divorcée de Luc.', 'Paul est divorcé de Louise.', 'Ma sœur est divorcée de Samir.']],
  ['veuf de',['Jean est veuf de Rose.', 'Ma tante est veuve de Louis.', 'Marc est veuf de Lina.', 'La grand-mère est veuve de Paul.']],
] as const){
  for(const sentence of people)relationCases.push(['Présentez ces personnes.',sentence.replace(' de ',' [de] '),
    'à','avec',sentence,'Retrouvez la préposition.',situation,'On dit « '+situation+' ».'])
}

export const timeBank=makeBank('famille-temps','Je distingue une date, une durée et un événement.',
  'Situez un événement de famille dans le temps.',timeCases)
export const relationBank=makeBank('famille-prepositions','Je choisis la préposition selon le lien entre les personnes.',
  'Présentez les liens de cette famille fictive.',relationCases)
