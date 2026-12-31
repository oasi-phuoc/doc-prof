import { makeBank, type ExerciseCase } from '../model'

// Trois indices par bulletin sur papier, façon gazette locale. Le nom ou
// la température guide le choix de la tournure sans livrer le verbe.
const formes = {
  froid:['il fait froid','il y a froid','il font froid','Le thermomètre indique une température basse. Dites « il fait froid ».'],
  chaud:['il fait chaud','il font chaud','il y a chaud','Avec chaud pour le temps, dites « il fait ».'],
  beau:['il fait beau','il y a beau','il font beau','Avec beau pour le temps, dites « il fait ».'],
  vent:['il y a du vent','il y a de vent','il y a de la vent','Vent est masculin. Introduisez le nom avec « il y a du ».'],
  soleil:['il y a du soleil','il y a de la soleil','il a soleil','Soleil est masculin. Dites « il y a du soleil ».'],
  nuages:['il y a des nuages','il y a du nuages','il est des nuages','Il y a plusieurs nuages. Utilisez des.'],
  brouillard:['il y a du brouillard','il fait brouillard','il a du brouillard','Brouillard est masculin. Dites « il y a du brouillard ».'],
  pluie:['il pleut','il pluie','il fait pleut','Le verbe de la pluie est pleuvoir. Avec il, dites « pleut ».'],
  neige:['il neige','il fait neige','il a neige','Pour les flocons qui tombent, utilisez le verbe neiger.'],
  orage:['il y a un orage','il y a une orage','il fait un orage','Orage est masculin. Dites « il y a un orage ».'],
  averse:['il y a une averse','il y a un averse','il a une averse','Averse est féminin. Dites « il y a une averse ».'],
  couvert:['le ciel est couvert','le ciel a couvert','le ciel est couverte','Ciel est masculin singulier. Dites « le ciel est couvert ».'],
} as const

type Signe=keyof typeof formes
const signes:Record<Signe,string>={
  pluie:'la pluie',neige:'la neige',vent:'le vent',brouillard:'le brouillard',nuages:'les nuages',
  orage:'un orage',averse:'une averse',couvert:'le ciel couvert',soleil:'le soleil',
  froid:'température • froid',chaud:'température • chaud',beau:'beau temps',
}
type Bulletin=[signe:Signe,repere:string,situation:string]
const bulletins:Bulletin[]=[
  ['pluie','À la sortie de l’école','Les parents ouvrent les parapluies à la sortie de l’école. Que dit un enfant en voyant tomber la pluie ?'],
  ['soleil','Sur la terrasse du café','On peut enlever sa veste sur la terrasse du café. Comment annoncer la présence du soleil ?'],
  ['neige','Ce matin à Sion','Les premiers flocons tombent à Sion ce matin. Quel temps annonce la radio ?'],
  ['vent','Près du pont','Le vent emporte une casquette près du pont. Quel renseignement donner aux cyclistes ?'],
  ['froid','Dans la cour de récréation','Les enfants mettent leurs gants dans la cour. Comment décrire la température avec « froid » ?'],
  ['brouillard','Sur la route de Bulle','Le conducteur voit à peine la route de Bulle. Quel danger signale-t-il en parlant du brouillard ?'],
  ['chaud','À midi sous la tente','À midi, le thermomètre indique trente degrés sous la tente. Que dites-vous avec « chaud » ?'],
  ['nuages','Au-dessus du Jura','Un pilote observe plusieurs nuages au-dessus du Jura. Quelle information donne-t-il aux passagers ?'],
  ['orage','Cet après-midi au lac','Une famille entend le tonnerre près du lac cet après-midi. Pourquoi quitte-t-elle la plage ?'],
  ['couvert','Depuis le lever du jour','Depuis le lever du jour, on ne voit pas le bleu du ciel. Comment le décrire avec « couvert » ?'],
  ['beau','Pour la fête du village','La fête du village peut commencer dehors. Comment annoncer le beau temps aux visiteurs ?'],
  ['averse','Pendant le match','Une courte pluie interrompt le match. Comment annoncer cette averse au journaliste ?'],
  ['vent','Dans le passage entre nos immeubles','Les portes claquent dans le passage entre nos immeubles. Quelle observation sur le vent faites-vous au voisin ?'],
  ['pluie','À la fin du concert','Le concert est terminé. La pluie tombe sur les musiciens. Comment expliquez-vous le départ rapide du public ?'],
  ['froid','La nuit au camping','Au camping, les nuits sont glacées. Quelle information donner à un ami qui prépare son sac ?'],
  ['neige','Au col du Simplon','On prépare les chaînes au col du Simplon. Comment signaler que la neige tombe ?'],
  ['soleil','Dans notre jardin','Votre balcon est à l’ombre. Il reste du soleil dans votre jardin. Quelle information donnez-vous pour le jardin ?'],
  ['brouillard','Avant le tunnel','Un panneau invite à ralentir avant le tunnel. Comment prévenir un ami de la présence de brouillard ?'],
  ['couvert','À Genève en ce moment','En direct de Genève, on voit un ciel gris. Comment décrire le ciel en ce moment avec « couvert » ?'],
  ['chaud','Dans le bus sans climatisation','Les voyageurs ouvrent les fenêtres du bus en panne de climatisation. Comment décrire la température avec « chaud » ?'],
  ['orage','À la montagne ce soir','Des éclairs et du tonnerre sont annoncés à la montagne ce soir. Quel événement annoncez-vous avec « orage » ?'],
  ['beau','Le dimanche du carnaval','Le défilé du carnaval a lieu sous un ciel bleu le dimanche. Quelle phrase employer avec « beau » ?'],
  ['nuages','Vers le sud','Le guide montre des nuages au sud. Quelle direction indiquez-vous à votre groupe pour les voir ?'],
  ['averse','Sur le marché de Lausanne','Au marché de Lausanne, les vendeurs couvrent les fruits quelques minutes. Comment parler de cette averse ?'],
  ['neige','Derrière la vitre du train','Un enfant montre les flocons derrière la vitre du train. Comment décrit-il le temps qu’il voit ?'],
  ['vent','Au décollage sur la piste','Les avions ont du mal à décoller sur la piste. Quel renseignement sur le vent donne le pilote ?'],
  ['soleil','Entre deux averses','La pluie s’arrête quelques minutes et le soleil revient. Quel temps observer entre deux averses ?'],
  ['chaud','En juillet dans la plaine','En juillet, la température monte souvent dans la plaine. Que dites-vous avec « chaud » à un visiteur ?'],
  ['brouillard','Le matin sur les champs','Le matin, on distingue mal les vaches dans les champs. Comment annoncer ce brouillard au fermier ?'],
  ['pluie','Devant la gare de Fribourg','On vous appelle depuis la gare de Fribourg pour demander un parapluie. Quel temps fait-il devant la gare ?'],
  ['froid','En haut du télésiège','Votre amie va skier sans bonnet. Comment lui dire que la température est basse en haut du télésiège ?'],
  ['nuages','Autour de la lune','Vous observez le ciel de nuit. Plusieurs nuages entourent la lune. Que voyez-vous avec vos jumelles ?'],
  ['beau','Après le passage de la tempête','Les terrasses rouvrent après la tempête. Comment annoncer le retour du beau temps ?'],
  ['couvert','Sur toute la Suisse romande','Le bulletin annonce du gris partout en Suisse romande. Que dites-vous du ciel avec « couvert » ?'],
  ['orage','Au village voisin','Vous voyez des éclairs et vous entendez le tonnerre au village voisin. Comment prévenir le facteur ?'],
  ['neige','Même au bord de la rivière','Des flocons tombent aussi au bord de la rivière. Que dit votre voisin, surpris de voir de la neige si bas ?'],
  ['averse','Au départ de la course','Les coureurs traversent une pluie courte et forte au départ. Quel incident racontez-vous avec « averse » ?'],
  ['brouillard','Dans la vallée du Rhône','Impossible de photographier les montagnes depuis la vallée du Rhône. Quel obstacle décrivez-vous avec « brouillard » ?'],
  ['soleil','Aux fenêtres exposées au sud','Une plante a besoin de lumière. Comment dire que le soleil brille aux fenêtres exposées au sud ?'],
  ['pluie','Sur le chemin du retour','Vous revenez à pied. La pluie commence et vous enfilez votre veste. Quelle phrase envoyer à la maison ?'],
  ['vent','Au port de Neuchâtel','Les voiliers avancent bien au port de Neuchâtel. Que dites-vous aux élèves qui attendent du vent ?'],
  ['beau','Ce samedi à la campagne','La sortie à la campagne est possible ce samedi. Comment annoncer le beau temps au groupe ?'],
  ['froid','À l’arrêt du tram','Les voyageurs mettent leur écharpe à l’arrêt du tram. Que dire de la température avec « froid » ?'],
  ['chaud','Pendant la pause de midi','À la pause de midi, tous les ouvriers cherchent de l’ombre. Quel temps fait-il avec « chaud » ?'],
  ['nuages','Sur la photo du ciel','Le photographe montre les nuages sur sa photo du ciel. Que voyez-vous sur la photo ?'],
  ['orage','Après deux heures de marche','La foudre tombe après deux heures de marche. Comment annoncer cet orage à la personne qui vient vous chercher ?'],
  ['couvert','De Lausanne à Montreux','Le ciel reste tout gris entre Lausanne et Montreux. Comment décrire le ciel avec « couvert » ?'],
  ['averse','Au moment du pique-nique','Le repas dehors est interrompu par une pluie de cinq minutes. Quel phénomène annoncez-vous au moment du pique-nique ?'],
  ['vent','À l’entrée du stade','Les drapeaux bougent à l’entrée du stade. Comment donner un indice sur le vent aux joueurs ?'],
  ['froid','Dès le mois de novembre','Les habitants remettent le chauffage dès novembre. Comment expliquez-vous ce changement avec « froid » ?'],
]

const dessins:Record<Signe,string>={
  pluie:'grammaire/fle/lexique/pluie',neige:'grammaire/fle/parcours/a2-mot-neige',
  vent:'grammaire/fle/parcours/a2-mot-vent',brouillard:'grammaire/fle/parcours/a2-mot-brouillard',
  nuages:'grammaire/fle/parcours/a2-mot-nuage',orage:'grammaire/fle/parcours/a2-mot-orage',
  averse:'vocabulaire/meteo/averse',couvert:'vocabulaire/meteo/ciel-couvert',soleil:'grammaire/fle/lexique/soleil',
  froid:'vocabulaire/meteo/froid',chaud:'vocabulaire/meteo/chaud',beau:'grammaire/fle/lexique/soleil',
}
export const imagesBulletin=new Map(Object.entries(dessins).map(([signe,dessin])=>
  [signes[signe as Signe],'/lib/images/'+dessin+'.webp']))
function annoncer([signe,repere,situation]:Bulletin,i:number):ExerciseCase {
  const [answer,wrong,other,reason]=formes[signe]
  const indice=signes[signe]
  const depart=bulletins[(i+1)%bulletins.length][0]
  const changement=signe==='pluie' || signe==='neige' ? 'Utilisez le verbe de la météo.' : signe==='couvert' ? 'Commencez la description par « le ciel ».' : ['beau','chaud','froid'].includes(signe) ? 'Utilisez faire.' : 'Utilisez il y a.'
  return [situation,repere+', ['+answer+'].',wrong,other,repere+', '+formes[depart][0]+'.',
    'Nouveau bulletin • '+indice+'. '+changement,indice,reason]
}

export const meteo=makeBank('meteo',
  'Il fait beau ou froid. Il y a du vent. Il pleut. Il neige. Le ciel est couvert. Choisissez la formule qui présente le temps.',
  'Écrivez une phrase au présent pour le bulletin météo.',bulletins.map(annoncer),2)
