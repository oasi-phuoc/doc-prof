import {makeBank,type ExerciseCase} from '../model'

// Chaque proposition associe un groupe, un créneau ou un lieu et une activité.
// La fiche courte sur la conjugaison de faire conserve ses autres rendez-vous.
const programme=[
  'Après le travail, je fais [du vélo] avec mes voisins.',
  'Pour ton premier cours, tu fais [de la natation] en groupe.',
  'Le mercredi, les élèves font [de l’escalade] au gymnase.',
  'Nous faisons [du ski] dès la première neige.',
  'Vous faites [de la gymnastique] avec le club du village.',
  'On fait [de l’équitation] le samedi matin.',
  'Ma sœur fait [du tennis] avec sa collègue.',
  'Je fais [de la danse] avant le souper.',
  'Les apprentis font [de l’athlétisme] chaque jeudi.',
  'Tu fais [du judo] à la maison de quartier.',
  'À la pause, nous faisons [de la marche] près du canal.',
  'Le groupe fait [du yoga] sur la terrasse.',
  'Vous faites [de l’aviron] au lever du soleil.',
  'Je fais [du patinage] avec les enfants.',
  'Au retour du printemps, ils font [de la randonnée] le dimanche.',
  'Elle fait [du basket] entre les cours.',
  'Tu fais [de l’aquagym] le mardi soir.',
  'Nous faisons [de la voile] sur le lac de Neuchâtel.',
  'Le club fait [du football] sur le terrain du collège.',
  'Vous faites [de la boxe] en salle à midi.',
  'Le week-end, on fait [du ski de fond] dans le Jura.',
  'Je fais [de l’escrime] avec des amis du lycée.',
  'Les enfants font [de la luge] derrière le chalet.',
  'Tu fais [du badminton] avant la réunion.',
  'Notre équipe fait [de la course à pied] pour se préparer.',
  'Nous faisons [du volley] à la plage en été.',
  'Le guide fait [de l’alpinisme] dans le Valais.',
  'Elles font [du roller] après le goûter.',
  'Vous faites [de la plongée] pendant le voyage.',
  'Je fais [du ping-pong] à la pause de dix heures.',
  'Les voisins font [de la pétanque] dans le parc.',
  'Le mardi, tu fais [de l’endurance] sur le terrain.',
  'Nous faisons [du VTT] dans les bois de notre commune.',
  'Mon père fait [de la marche rapide] en rentrant du travail.',
  'La classe fait [du snowboard] au camp de neige.',
  'Après le cours, vous faites [de la musculation] au centre sportif.',
  'Je fais [de l’escalade] le soir avec Léa.',
  'Il fait [du karaté] avec les débutants.',
  'Le dimanche, nous faisons [de la danse moderne] en famille.',
  'Les deux amies font [du vélo de course] sur la route du lac.',
  'Tu fais [de la planche à voile] avec ton cousin.',
  'On fait [du parapente] quand le vent est faible.',
  'Vous faites [de l’apnée] au club de plongée.',
  'Ma voisine fait [de la gymnastique douce] avec les aînés.',
  'Chaque été, je fais [du surf] au Portugal.',
  'Nous faisons [de l’aérobic] en musique chez nous.',
  'Le jeudi, elle fait [de la danse classique] au studio.',
  'Mon fils fait [du hockey] avec un casque rouge.',
  'Les apprenties font [de la course d’orientation] le matin.',
  'Tu fais [du canoë] avec le groupe de jeunes.',
]
function proposer(phrase:string):ExerciseCase {
  const [,partitif,activite]=phrase.match(/\[(du |de la |de l’)([^\]]+)\]/)!
  const nom=(partitif==='du '?'le ':partitif==='de la '?'la ':'l’')+activite
  const [premier,autre]=['du ','de la ','de l’'].filter(x=>x!==partitif)
  const source=phrase.replace(/\[.*\]/,'• '+nom+' •').replace(' •.','.')
  return ['Au club • '+source+' Comment proposer ce sport avec faire ?',
    phrase,premier+activite,autre+activite,source,'Mettez le sport après faire.',nom,
    'Après faire, « '+nom+' » devient « '+partitif+activite+' ».']
}
export const pratiqueSportive=makeBank('a1-l19',
  'Je fais du vélo. Tu fais de la natation. Nous faisons de l’escalade.',
  'Présentez le sport avec faire et son article.',programme.map(proposer),2)
