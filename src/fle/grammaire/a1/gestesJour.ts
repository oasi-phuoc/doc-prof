import {lines} from './support'
import lexique from '../../dossier/banques.json'

// Singulier, pluriel et repère visuel sont liés au geste.
export const gestes:Record<string,[string,string,string,string,string]>={
  lever:['se lever','lève','levons','lèvent','le réveil'],
  coucher:['se coucher','couche','couchons','couchent','le pyjama'],
  brosser:['se brosser','brosse','brossons','brossent','la brosse à dents'],
  laver:['se laver','lave','lavons','lavent','le lavabo'],
  coiffer:['se coiffer','coiffe','coiffons','coiffent','la brosse à cheveux'],
  préparer:['se préparer','prépare','préparons','préparent','le déodorant'],
  doucher:['se doucher','douche','douchons','douchent','le shampoing'],
  sécher:['se sécher','sèche','séchons','sèchent','le sèche-cheveux'],
  rincer:['se rincer','rince','rinçons','rincent','le dentifrice'],
  détendre:['se détendre','détends','détendons','détendent','le bain'],
  réveiller:['se réveiller','réveille','réveillons','réveillent','le réveil'],
  reposer:['se reposer','repose','reposons','reposent','le matelas'],
  changer:['se changer','change','changeons','changent','le pyjama'],
  nettoyer:['se nettoyer','nettoie','nettoyons','nettoient','le fil dentaire'],
}
export const repereGeste=(action:string)=>[...lexique.rituels,...lexique['a1-l08']].find(c=>c.word===gestes[action][4])!.image
// Le complément doit convenir aussi bien à « je » qu’au pluriel.
export const routinesJour=lines(`
coucher/après le film/Mila/21/Léo et Ali/23
lever/avant le soleil/Noé/5/Lina et Karim/6
brosser/les dents après le repas/Lou/13/Inès et Rosa/14
laver/les mains avant le déjeuner/Emma/7/Léo et Sami/8
réveiller/à la première sonnerie/Adam/6/Jade et Noé/7
coiffer/devant le miroir/Célia/9/Ali et Paul/7
préparer/pour la journée/Milo/8/Yara et Léa/6
doucher/après le sport/Zoé/17/Nina et Louis/18
sécher/les cheveux après le bain/Yan/20/Marc et Ilan/19
rincer/la bouche après le brossage/Anna/7/Rita et Liam/8
détendre/dans le bain/Marc/19/Ana et Jules/20
reposer/sur le canapé/Samia/14/Maël et Loïc/13
changer/après le travail/Alex/17/Sarah et Abel/18
nettoyer/les dents avec du fil dentaire/Laurent/9/Sam et Julie/7
lever/sans réveil le dimanche/Julia/9/Paul et Tom/10
brosser/les dents avant le départ/Luc/6/Yan et Samia/7
coucher/avec un livre/Ali/22/Zélie et Elsa/20
laver/le visage au lavabo/Inès/8/Marc et Mila/9
coiffer/avec une brosse à cheveux/Noah/7/Luc et Léo/8
doucher/au vestiaire de la piscine/Eva/16/Hugo et Zoé/17
préparer/pour le cours du soir/Rami/18/Noé et Léa/17
sécher/la tête avec une serviette/Sara/10/Lina et Sana/11
réveiller/avec la lumière du jour/Rita/6/Camille et Jules/7
rincer/les cheveux à l’eau froide/Tom/8/Lou et Sam/10
reposer/après une longue marche/Inès/15/Alain et Benoît/14
détendre/avec de la musique/Léo/18/Mila et Yara/20
laver/les cheveux avec du shampoing/Lina/9/Anne et Anna/8
nettoyer/les mains avec du savon/Zoé/12/Sacha et Aline/13
lever/tôt le jour du départ/Éva/4/Lou et Malik/5
changer/dans la salle de bains/Hugo/20/Ina et Ana/21
brosser/les dents avec du dentifrice/Samir/8/Lise et Elsa/7
doucher/avant le travail/Lila/6/Marc et Luc/5
coucher/tard le samedi/Noé/23/Jade et Rami/22
laver/les pieds dans la baignoire/Luisa/18/Noé et Tom/20
réveiller/au bruit du train/Abel/7/Luc et Mila/8
reposer/un peu après le dîner de midi/Yara/13/Zoé et Yan/14
préparer/pour le trajet en bus/Yoan/7/Éva et Loïc/6
coiffer/avant de mettre un bonnet/Léa/9/Rami et Zoé/8
brosser/les dents avant le coucher/Maël/21/Sara et Jules/22
sécher/les cheveux avec le sèche-cheveux/Nina/17/Adam et Maya/19
lever/au son de la radio/Jules/8/Amir et Lou/6
coucher/après une histoire/Zoé/20/Inès et Lina/21
doucher/avec de l’eau chaude/Sami/9/Marc et Léa/10
réveiller/pendant la nuit/Marie/2/Adam et Ali/3
préparer/pour une fête/Julien/17/Noé et Lou/18
laver/les mains au retour de l’école/Luc/16/Zoé et Jules/17
rincer/le visage à l’eau claire/Lise/8/Marc et Rami/7
détendre/avant de dormir/Marie/21/Sara et Lise/20
changer/avant le cours de danse/Rita/18/Adam et Rose/17
reposer/sur le matelas du salon/Hana/15/Nina et Maya/16`)

export const personnes=['Je','Tu','Elle','Il','Ils','Elles']
export function formeGeste(action:string,sujet:string){
  const [,je,nous,ils]=gestes[action]
  if(sujet==='Nous')return ['nous',nous]
  if(sujet==='Je')return ['me',je]
  if(sujet==='Tu')return ['te',je.endsWith('s')?je:je+'s']
  if(sujet==='Ils'||sujet==='Elles'||sujet.includes(' et '))return ['se',ils]
  return ['se',action==='détendre'?'détend':je]
}

const image=(slug:string)=>'/lib/images/gattegno/verbe-'+slug+'.webp'
// Verbes réguliers en -er. Chaque dessin est accompagné du verbe à l’infinitif.
export const toiletteJour:Record<string,[string,string,string]>={
  laver:['se laver','lave',image('se-laver')],
  doucher:['se doucher','douche',image('se-doucher')],
  coiffer:['se coiffer','coiffe',image('se-coiffer')],
  peigner:['se peigner','peigne',lexique['a1-l08'][3].image],
  raser:['se raser','rase',image('se-raser')],
  préparer:['se préparer','prépare',image('se-preparer')],
  changer:['se changer','change',image('se-changer')],
  déshabiller:['se déshabiller','déshabille',image('se-deshabiller')],
  habiller:['s’habiller','habille',image('s-habiller')],
  essuyer:['s’essuyer','essuie',lexique['a1-l08'][2].image],
  installer:['s’installer','installe',image('s-installer')],
}
export function conjuguerToilette(sujet:string,geste:string){
  const [mot,forme]=toiletteJour[geste]
  const pronom=sujet==='Je'?'me':sujet==='Tu'?'te':'se'
  return [mot.startsWith('s’')?pronom[0]+'’':pronom,forme+(sujet==='Tu'?'s':sujet.endsWith('s')?'nt':'')]
}
export const pairesToilette=lines(`
peigner/essuyer/devant le miroir
laver/habiller/dans la salle de bains
doucher/essuyer/après la piscine
coiffer/habiller/avant de partir
laver/essuyer/au lavabo
préparer/habiller/pour la fête
changer/installer/dans la cabine
raser/essuyer/au lavabo
déshabiller/habiller/dans la chambre
peigner/installer/devant la glace
laver/habiller/avant le cours
doucher/habiller/au vestiaire
coiffer/installer/dans le salon
préparer/installer/devant le grand miroir
peigner/habiller/pour la photo de classe
laver/essuyer/après le travail
peigner/habiller/avant le sport
raser/habiller/avant le rendez-vous
doucher/essuyer/à la fin du match
coiffer/essuyer/après le bain
changer/installer/dans la salle de massage
laver/habiller/au réveil
préparer/habiller/avant le concert
peigner/essuyer/près du lavabo
doucher/habiller/au camping
raser/essuyer/après la douche
coiffer/habiller/dans la loge
laver/essuyer/avec une petite serviette
changer/installer/au vestiaire du club
peigner/habiller/avant de sortir
déshabiller/habiller/derrière le rideau
laver/habiller/après la sieste
coiffer/installer/sur le banc de la chambre
préparer/installer/dans la salle de maquillage
doucher/essuyer/avant de mettre le peignoir
raser/habiller/pour la cérémonie
peigner/installer/près de la fenêtre
laver/essuyer/le soir
coiffer/habiller/avant le défilé
doucher/habiller/à l’hôtel
doucher/habiller/après la course
peigner/essuyer/après la baignade
laver/habiller/avant le déjeuner
préparer/habiller/pour le spectacle
raser/essuyer/devant le petit miroir
changer/installer/près de la baignoire
coiffer/essuyer/après le cours de natation
doucher/habiller/au centre sportif
laver/essuyer/dans les vestiaires
peigner/habiller/avant le mariage`)
