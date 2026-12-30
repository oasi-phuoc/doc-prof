import {makeBank, type ExerciseCase} from '../model'

const cycle = ['printemps','été','automne','hiver'] as const
type Saison = (typeof cycle)[number]
type Ligne = [evenement:string,operation:'pendant'|'avant'|'apres',repere:Saison]
  | [evenement:string,operation:'mois',repere:keyof typeof mois]
const mois = {
  janvier:'hiver',février:'hiver',avril:'printemps',mai:'printemps',
  juillet:'été',août:'été',octobre:'automne',novembre:'automne',
} as const

// Dans le calendrier, seuls les mois entièrement compris dans une saison
// en Suisse servent de repères. Un rendez-vous en mars serait ambigu.
const programme:Ligne[]=[
  ['Le club reprend le vélo','pendant','printemps'],
  ['On fête le Nouvel An','mois','janvier'],
  ['Les enfants préparent des masques de carnaval','pendant','hiver'],
  ['Les jardins ouvrent leurs portes','apres','hiver'],
  ['Ma classe visite les vignes','avant','hiver'],
  ['Nous regardons les feux du premier août','mois','août'],
  ['La station propose des cours de ski','apres','automne'],
  ['Les vaches rentrent au village pour la désalpe','pendant','automne'],
  ['Les voisins organisent une chasse aux œufs','avant','été'],
  ['Nous fêtons Noël en famille','pendant','hiver'],
  ['La piscine en plein air ouvre','mois','mai'],
  ['Je monte au chalet avec mon frère','apres','printemps'],
  ['Le dernier bateau quitte le port','mois','octobre'],
  ['Les enfants ramassent des pommes','pendant','automne'],
  ['La patinoire accueille les familles','avant','printemps'],
  ['Lina plante des fleurs sur son balcon','mois','avril'],
  ['Tu sors les skis de la cave','pendant','hiver'],
  ['Le marché vend des cerises','avant','automne'],
  ['Le théâtre ferme pour les vacances','mois','juillet'],
  ['Nous cherchons des champignons','apres','été'],
  ['Nous préparons les costumes de la Saint-Nicolas','mois','novembre'],
  ['Les élèves apprennent à patiner','mois','février'],
  ['Nos amis préparent le repas de Pâques','apres','hiver'],
  ['Un concert a lieu sur la plage','pendant','été'],
  ['Le café sert de la soupe à la courge','mois','novembre'],
  ['Je range mes bottes de neige','avant','été'],
  ['La fanfare joue pour la fête nationale suisse','pendant','été'],
  ['Les oiseaux reviennent au bord du lac','apres','hiver'],
  ['Le magasin présente ses nouveaux manteaux','avant','hiver'],
  ['Le centre organise une course à pied','mois','mai'],
  ['Le premier télésiège ouvre','apres','automne'],
  ['Ma famille campe au Tessin','mois','juillet'],
  ['On fête la fin des vendanges','pendant','automne'],
  ['Nous installons les tables sur la terrasse','avant','été'],
  ['Le musée propose un atelier de bougies','mois','novembre'],
  ['Les cours de natation commencent','apres','printemps'],
  ['Le magasin loue des raquettes à neige','pendant','hiver'],
  ['Mon père récolte des noix','apres','été'],
  ['Les tulipes fleurissent à Morges','mois','avril'],
  ['Le groupe part en randonnée','avant','automne'],
  ['Il apprend à conduire sur la neige','mois','janvier'],
  ['Un nouveau sentier ouvre en montagne','pendant','été'],
  ['Les magasins préparent les fêtes de fin d’année','avant','hiver'],
  ['La commune nettoie les chemins','pendant','printemps'],
  ['Les amis se retrouvent à la piscine','mois','août'],
  ['La famille achète des billets pour le carnaval','avant','printemps'],
  ['Je commence le jardinage','apres','hiver'],
  ['Les vendangeurs prennent le repas au village','mois','octobre'],
  ['On prépare un pique-nique pour la fête du lac','apres','printemps'],
  ['Nous célébrons la fin du cours au parc','pendant','printemps'],
]

const groupes = ['au printemps','en été','en automne','en hiver']
function saison([event,op,repere]:typeof programme[number]):ExerciseCase {
  const calendar = op==='mois'
  const offset = op==='avant' ? -1 : op==='apres' ? 1 : 0
  const start = cycle.indexOf(op==='mois' ? mois[repere] : repere)
  const index = (start+offset+4)%4
  const mot = cycle[index]
  const before = op==='avant' ? 'avant' : 'après'
  const repereAvecArticle = repere==='printemps' ? 'le printemps' : 'l’'+repere
  const hint = calendar ? 'En Suisse · '+repere : op==='pendant' ? 'Saison · '+repere : 'Juste '+before+' '+repereAvecArticle
  const form = groupes[index]
  const question = calendar ? 'En quelle saison a lieu cette activité en Suisse ?'
    : op==='pendant' ? 'Comment préciser la saison ?' : 'Quelle saison faut-il proposer ?'
  const cue = hint+'. '+event+'. '+question
  const source = calendar ? event+' en '+repere+'.' : event+'. '+hint+'.'
  const change = calendar ? 'Remplacez le mois par la saison.' : 'Ajoutez la saison à la fin de la phrase.'
  const reason = calendar ? 'En Suisse, '+repere+' est un mois '+(index===0 ? 'de ' : 'd’')+mot+'. '
    : offset ? 'Juste '+before+' '+repereAvecArticle+', c’est '+(index===0 ? 'le ' : 'l’')+mot+'. ' : ''
  return [cue,event+' ['+form+'].',(index ? 'au ' : 'en ')+mot,groupes[(index+1)%4],
    source,change,hint,reason+'Dites « '+form+' ».']
}
export const saisons = makeBank('saisons',
  'Dans l’ordre, on a le printemps, l’été, l’automne et l’hiver. Pour dire quand, utilisez au printemps, en été, en automne ou en hiver.',
  'Écrivez la phrase avec au ou en et le nom de la saison.',programme.map(saison),2)
