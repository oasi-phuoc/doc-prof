import { shuffle, type Rng } from './rng'
import type { ShapeAnswerFormat } from './visual-shapes'
import type { MathItem } from './types'

const tcf = '/lib/images/tcf/'
const mobile = 'co/qcm/mobile-a2/detoures/'
const a1 = 'co/qcm/ecoutes-a1/suite/'
const locationObjects = 'catalogue/objets/reperage/'

const objects = {
  gift: ['le cadeau', locationObjects + 'gift.webp'],
  balloon: ['le ballon', locationObjects + 'balloon.webp'],
  cake: ['le gâteau', mobile + 'gateau-simple.webp'],
  eraser: ['la gomme', a1 + 'gomme.webp'],
  pencilCase: ['la trousse', a1 + 'trousse.webp'],
  ruler: ['la règle', a1 + 'regle.webp'],
  box: ['le carton', a1 + 'carton-jaune.webp'],
  cushion: ['le coussin', mobile + 'coussin.webp'],
  book: ['le livre', 'catalogue/objets/formes/rectangle-livre.webp'],
  lamp: ['la lampe', mobile + 'lampe.webp'],
  banana: ['la banane', mobile + 'banane.webp'],
  jam: ['le pot de confiture', mobile + 'confiture.webp'],
  cup: ['la tasse', mobile + 'tasse-de-cafe.webp'],
  cap: ['la casquette', locationObjects + 'cap.webp'],
  bag: ['le sac', locationObjects + 'bag.webp'],
  keys: ['les clés', locationObjects + 'keys.webp'],
  bouquet: ['le bouquet', mobile + 'bouquet.webp'],
  lantern: ['la lanterne', mobile + 'lanterne-solaire.webp'],
  bench: ['le banc', mobile + 'banc.webp'],
  clay: ['la pâte à modeler', mobile + 'pate-a-modeler.webp'],
  scissors: ['les ciseaux', mobile + 'ciseaux-et-papier.webp'],
  pencil: ['le crayon', a1 + 'crayon.webp'],
  bottle: ['la bouteille', mobile + 'co834-bouteille-jus-dessinee.webp'],
  waterBottle: ['la bouteille', 'co/qcm/ecoutes-a1/011-b-une-bouteille-d-eau.webp'],
  bin: ['la poubelle', mobile + 'poubelle.webp'],
  guitar: ['la guitare', mobile + 'guitare.webp'],
  passport: ['le passeport', mobile + 'passeport.webp'],
  watch: ['la montre', mobile + 'montre.webp'],
  tissues: ['la boîte de mouchoirs', locationObjects + 'tissues.webp'],
  cat: ['le chat', mobile + 'chat-noir.webp'],
  shirt: ['la chemise', mobile + 'chemise-rouge.webp'],
  lightbulb: ['l’ampoule', mobile + 'ampoule.webp'],
  rocker: ['le fauteuil', '/lib/images/maths/grandeurs/choisir-une-unite/fauteuil-a-bascule.webp'],
  clock: ['l’horloge', 'catalogue/objets/formes/circle-horloge.webp'],
  boardEraser: ['l’effaceur', '/lib/images/maths/grandeurs/choisir-une-unite/effaceur-de-tableau.webp'],
  sharpener: ['le taille-crayon', '/lib/images/maths/grandeurs/choisir-une-unite/taille-crayon.webp'],
  boot: ['la chaussure de marche', locationObjects + 'boot.webp'],
  shoe: ['la chaussure à talon', locationObjects + 'shoe.webp'],
  soap: ['le savon', 'catalogue/objets/formes/oval-savon.webp'],
  glass: ['le verre', mobile + 'co834-verre-eau-dessine.webp'],
  giftBag: ['le sac cadeau', locationObjects + 'giftBag.webp'],
} as const

type SceneObject = keyof typeof objects
type Question = readonly [prompt: string, answer: SceneObject]
type Scene = { title: string; questions: readonly [Question, Question, Question] }

const scenes = {
  anniversaire: { title: 'Un anniversaire', questions: [
    ['Qu’est-ce qui est au-dessus du cadeau ?', 'balloon'],
    ['Qu’est-ce qui est posé sur la table, sous les ballons ?', 'gift'],
    ['Qu’est-ce qui est à gauche du cadeau ?', 'cake'],
  ] },
  bureau: { title: 'Un bureau d’école', questions: [
    ['Qu’est-ce qui est à gauche de la trousse ?', 'eraser'],
    ['Qu’est-ce qui est à droite de la trousse ?', 'ruler'],
    ['Qu’est-ce qui est sous le bureau ?', 'box'],
  ] },
  lecture: { title: 'Un coin lecture', questions: [
    ['Qu’est-ce qui est sur le fauteuil ?', 'cushion'],
    ['Qu’est-ce qui est par terre devant le fauteuil ?', 'book'],
    ['Qu’est-ce qui est à gauche du fauteuil ?', 'lamp'],
  ] },
  'petit-dejeuner': { title: 'Le petit déjeuner', questions: [
    ['Qu’est-ce qui est à gauche du pot de confiture ?', 'banana'],
    ['Qu’est-ce qui est à droite du pot de confiture ?', 'cup'],
    ['Qu’est-ce qui se trouve entre la banane et la tasse ?', 'jam'],
  ] },
  entree: { title: 'Une entrée', questions: [
    ['Qu’est-ce qui est sur le meuble à chaussures ?', 'cap'],
    ['Qu’est-ce qui est au sol devant le meuble ?', 'bag'],
    ['Qu’est-ce qui est au sol à gauche du meuble ?', 'keys'],
  ] },
  'pique-nique': { title: 'Un pique-nique', questions: [
    ['Qu’est-ce qui est hors de la couverture ?', 'box'],
    ['Qu’est-ce qui est au milieu de la couverture ?', 'banana'],
    ['Qu’est-ce qui est à droite de la banane ?', 'jam'],
  ] },
  jardin: { title: 'Une table de jardin', questions: [
    ['Qu’est-ce qui est sous la table ?', 'lantern'],
    ['Qu’est-ce qui est sur la table ?', 'bouquet'],
    ['Qu’est-ce qui est à droite de la table ?', 'bench'],
  ] },
  bibliotheque: { title: 'Une bibliothèque', questions: [
    ['Qu’est-ce qui est sur l’étagère du haut ?', 'cup'],
    ['Qu’est-ce qui se trouve entre la tasse et le carton ?', 'book'],
    ['Qu’est-ce qui est dans la bibliothèque, tout en bas ?', 'box'],
  ] },
  atelier: { title: 'Une table de bricolage', questions: [
    ['Qu’est-ce qui est à gauche de la pâte à modeler ?', 'ruler'],
    ['Qu’est-ce qui est entre la règle et les ciseaux ?', 'clay'],
    ['Qu’est-ce qui est sur la feuille devant les ciseaux ?', 'pencil'],
  ] },
  'foot-banc': { title: 'Une pause au parc', questions: [
    ['Qu’est-ce qui est sur le banc ?', 'cushion'],
    ['Qu’est-ce qui est sous le banc ?', 'bottle'],
    ['Qu’est-ce qui est par terre devant le banc ?', 'cap'],
  ] },
  campement: { title: 'Un campement', questions: [
    ['Qu’est-ce qui est dans la tente ?', 'box'],
    ['Qu’est-ce qui est juste devant l’entrée ?', 'lantern'],
    ['Qu’est-ce qui est à droite de la tente ?', 'bench'],
  ] },
  musique: { title: 'Une salle de musique', questions: [
    ['Qu’est-ce qui est à gauche du piano ?', 'guitar'],
    ['Qu’est-ce qui est juste devant le piano ?', 'bench'],
    ['Qu’est-ce qui est sur le banc ?', 'book'],
  ] },
  voyage: { title: 'Préparer son voyage', questions: [
    ['Qu’est-ce qui dépasse de la poche du sac ?', 'passport'],
    ['Qu’est-ce qui est juste à gauche du sac ?', 'watch'],
    ['Qu’est-ce qui est par terre à droite de la commode ?', 'box'],
  ] },
  cuisine: { title: 'Dans la cuisine', questions: [
    ['Qu’est-ce qui est sur la cuisinière ?', 'cake'],
    ['Qu’est-ce qui est à gauche de la cuisinière ?', 'box'],
    ['Qu’est-ce qui est à droite de la cuisinière ?', 'bin'],
  ] },
  nuit: { title: 'Près du lit', questions: [
    ['Qu’est-ce qui est sur la table de nuit ?', 'lamp'],
    ['Qu’est-ce qui est sur le lit du bas ?', 'book'],
    ['Qu’est-ce qui est sous le lit ?', 'box'],
  ] },
  coiffeuse: { title: 'Se préparer le matin', questions: [
    ['Qu’est-ce qui est au milieu du meuble, sur le dessus ?', 'watch'],
    ['Qu’est-ce qui est à gauche de la montre ?', 'tissues'],
    ['Qu’est-ce qui est sous le meuble ?', 'box'],
  ] },
  salon: { title: 'Un salon', questions: [
    ['Qui est par terre devant la table ?', 'cat'],
    ['Qu’est-ce qui est sur la table ?', 'book'],
    ['Qu’est-ce qui est derrière la table, sur le canapé ?', 'cushion'],
  ] },
  linge: { title: 'Ranger les vêtements', questions: [
    ['Qu’est-ce qui est dans l’armoire ?', 'shirt'],
    ['Qu’est-ce qui est à droite de l’armoire ?', 'bag'],
    ['Qu’est-ce qui est au sol devant l’armoire ?', 'box'],
  ] },
  travail: { title: 'Une table de travail', questions: [
    ['Qu’est-ce qui est à gauche de l’ordinateur ?', 'lamp'],
    ['Qu’est-ce qui est à droite de l’ordinateur ?', 'book'],
    ['Qu’est-ce qui est sur le bureau devant l’ordinateur ?', 'watch'],
  ] },
  cafe: { title: 'La table du café', questions: [
    ['Qu’est-ce qui est entre le livre et la tasse ?', 'cake'],
    ['Qu’est-ce qui est à gauche du gâteau ?', 'book'],
    ['Qu’est-ce qui est sous la table ?', 'bag'],
  ] },
  'fete-centre': { title: 'Préparer une fête', questions: [
    ['Qu’est-ce qui flotte au-dessus du cadeau ?', 'balloon'],
    ['Qu’est-ce qui est au-dessous du cadeau, sur l’étagère du bas ?', 'cake'],
    ['Qu’est-ce qui est à gauche du meuble ?', 'bouquet'],
  ] },
  'bricolage-ampoule': { title: 'Changer une ampoule', questions: [
    ['Qu’est-ce qui est sur le banc ?', 'lightbulb'],
    ['Qu’est-ce qui est sur la marche du haut ?', 'lantern'],
    ['Qu’est-ce qui est au sol à droite de l’échelle ?', 'box'],
  ] },
  'chambre-bebe': { title: 'La chambre du bébé', questions: [
    ['Qu’est-ce qui est à droite du berceau ?', 'rocker'],
    ['Qu’est-ce qui est sous le berceau ?', 'box'],
    ['Qu’est-ce qui est sur le siège du fauteuil ?', 'book'],
  ] },
  vestiaire: { title: 'Le vestiaire', questions: [
    ['Qu’est-ce qui est accroché au-dessus de la chemise ?', 'cap'],
    ['Qu’est-ce qui est accroché au-dessous de la casquette ?', 'shirt'],
    ['Qu’est-ce qui est devant le porte-manteau ?', 'bag'],
  ] },
  tri: { title: 'Faire le tri', questions: [
    ['Qu’est-ce qui dépasse du carton ?', 'waterBottle'],
    ['Qu’est-ce qui est à gauche du carton ?', 'bin'],
    ['Qu’est-ce qui est par terre devant le carton ?', 'book'],
  ] },
  classe: { title: 'Une salle de classe', questions: [
    ['Qu’est-ce qui est au-dessus du tableau ?', 'clock'],
    ['Qu’est-ce qui est sur le rebord du tableau, à gauche ?', 'boardEraser'],
    ['Qu’est-ce qui est à droite de l’effaceur ?', 'sharpener'],
  ] },
  cartable: { title: 'Sortir ses affaires', questions: [
    ['Qu’est-ce qui est dans la trousse ?', 'pencil'],
    ['Qu’est-ce qui est à gauche de la trousse ?', 'eraser'],
    ['Qu’est-ce qui est devant la trousse ?', 'ruler'],
  ] },
  librairie: { title: 'À la librairie', questions: [
    ['Qu’est-ce qui est au-dessus du cadeau ?', 'book'],
    ['Qu’est-ce qui est sous le livre, à gauche ?', 'gift'],
    ['Qu’est-ce qui est à droite du cadeau ?', 'tissues'],
  ] },
  epicerie: { title: 'À l’épicerie', questions: [
    ['Qu’est-ce qui est entre la banane et la bouteille ?', 'jam'],
    ['Qu’est-ce qui est à gauche du pot de confiture ?', 'banana'],
    ['Qu’est-ce qui est à droite du pot de confiture ?', 'bottle'],
  ] },
  vetements: { title: 'Dans un magasin de vêtements', questions: [
    ['Qu’est-ce qui est au-dessus de la chemise ?', 'cap'],
    ['Qu’est-ce qui est au-dessous de la chemise ?', 'bag'],
    ['Qu’est-ce qui est suspendu entre la casquette et le sac ?', 'shirt'],
  ] },
  chaussures: { title: 'Dans un magasin de chaussures', questions: [
    ['Qu’est-ce qui est sur l’étagère du bas ?', 'shoe'],
    ['Qu’est-ce qui est au-dessus de la chaussure à talon ?', 'boot'],
    ['Qu’est-ce qui est à droite de la chaussure de marche ?', 'box'],
  ] },
  papeterie: { title: 'À la papeterie', questions: [
    ['Qu’est-ce qui est entre les ciseaux et la règle ?', 'clay'],
    ['Qu’est-ce qui est à gauche de la pâte à modeler ?', 'scissors'],
    ['Qu’est-ce qui est à droite de la pâte à modeler ?', 'ruler'],
  ] },
  aeroport: { title: 'À l’aéroport', questions: [
    ['Qu’est-ce qui est posé à gauche du sac ?', 'passport'],
    ['Qu’est-ce qui est à droite du passeport ?', 'bag'],
    ['Qu’est-ce qui est sous le banc ?', 'watch'],
  ] },
  hygiene: { title: 'Près du lavabo', questions: [
    ['Qu’est-ce qui est au-dessus du miroir ?', 'lightbulb'],
    ['Qu’est-ce qui est sur l’étagère sous le miroir, à gauche ?', 'tissues'],
    ['Qu’est-ce qui est à droite de la boîte de mouchoirs ?', 'soap'],
  ] },
  boulangerie: { title: 'À la boulangerie', questions: [
    ['Qu’est-ce qui est au-dessus de la tasse et du verre ?', 'cake'],
    ['Qu’est-ce qui est à gauche du verre ?', 'cup'],
    ['Qu’est-ce qui est à droite de la tasse ?', 'glass'],
  ] },
  terrasse: { title: 'Sur une terrasse', questions: [
    ['Qu’est-ce qui est à gauche du verre ?', 'cup'],
    ['Qu’est-ce qui est à droite de la tasse ?', 'glass'],
    ['Qu’est-ce qui est sous la table ?', 'bag'],
  ] },
  'cour-ecole': { title: 'Dans la cour d’école', questions: [
    ['Qu’est-ce qui est posé sur le banc ?', 'pencilCase'],
    ['Qu’est-ce qui est sous le banc ?', 'book'],
    ['Qu’est-ce qui est devant le banc ?', 'cap'],
  ] },
  gare: { title: 'À la gare', questions: [
    ['Qu’est-ce qui est au-dessus du banc ?', 'clock'],
    ['Qu’est-ce qui est à gauche du banc ?', 'box'],
    ['Qu’est-ce qui est à droite du banc ?', 'bag'],
  ] },
  plage: { title: 'À la plage', questions: [
    ['Qu’est-ce qui est sur la chaise longue ?', 'book'],
    ['Qu’est-ce qui est devant la chaise longue ?', 'cap'],
    ['Qu’est-ce qui est à droite de la chaise longue ?', 'bottle'],
  ] },
  marche: { title: 'Au marché', questions: [
    ['Qu’est-ce qui est au-dessus de la tasse ?', 'bouquet'],
    ['Qu’est-ce qui est à gauche de la tasse ?', 'banana'],
    ['Qu’est-ce qui est à droite de la tasse ?', 'jam'],
  ] },
  jardinage: { title: 'Dans un abri de jardin', questions: [
    ['Qu’est-ce qui est au-dessus de l’échelle ?', 'lantern'],
    ['Qu’est-ce qui est à droite de l’échelle ?', 'box'],
    ['Qu’est-ce qui est à gauche de l’échelle ?', 'cap'],
  ] },
  hall: { title: 'Dans le hall', questions: [
    ['Qu’est-ce qui est accroché au-dessus du bouquet ?', 'clock'],
    ['Qu’est-ce qui est sur la commode ?', 'bouquet'],
    ['Qu’est-ce qui est au sol devant la commode ?', 'bag'],
  ] },
  couture: { title: 'Dans un atelier de couture', questions: [
    ['Qu’est-ce qui est posé entre la trousse et le carton ?', 'scissors'],
    ['Qu’est-ce qui est à gauche des ciseaux ?', 'pencilCase'],
    ['Qu’est-ce qui est dans le panier sous la table ?', 'shirt'],
  ] },
  laverie: { title: 'À la laverie', questions: [
    ['Qu’est-ce qui est au-dessus de la machine ?', 'shirt'],
    ['Qu’est-ce qui est devant la machine ?', 'box'],
    ['Qu’est-ce qui est à gauche du carton ?', 'cap'],
  ] },
  recyclage: { title: 'Dans le local de tri', questions: [
    ['Qu’est-ce qui est au-dessus de la poubelle ?', 'box'],
    ['Qu’est-ce qui est devant la poubelle ?', 'book'],
    ['Qu’est-ce qui est à droite de la poubelle ?', 'waterBottle'],
  ] },
  colis: { title: 'Au guichet de la poste', questions: [
    ['Qu’est-ce qui est posé à gauche du sac cadeau ?', 'box'],
    ['Qu’est-ce qui est à droite du carton ?', 'giftBag'],
    ['Qu’est-ce qui est au-dessus du sac cadeau ?', 'clock'],
  ] },
  animaux: { title: 'Chez le vétérinaire', questions: [
    ['Qui est assis sur le coussin ?', 'cat'],
    ['Qu’est-ce qui est sous le siège ?', 'box'],
    ['Qu’est-ce qui se trouve plus haut que le chat ?', 'tissues'],
  ] },
  'salle-fete': { title: 'Dans la salle des fêtes', questions: [
    ['Qu’est-ce qui flotte au-dessus du gâteau ?', 'balloon'],
    ['Qu’est-ce qui est sur la table ?', 'cake'],
    ['Qu’est-ce qui est sous la table ?', 'giftBag'],
  ] },
  eau: { title: 'Au centre sportif', questions: [
    ['Qu’est-ce qui est à gauche du verre ?', 'bottle'],
    ['Qu’est-ce qui est à droite de la bouteille ?', 'glass'],
    ['Qu’est-ce qui est au-dessous de l’étagère ?', 'boot'],
  ] },
  accueil: { title: 'À l’accueil du musée', questions: [
    ['Qu’est-ce qui est au-dessus du livre ?', 'clock'],
    ['Qu’est-ce qui est sur l’étagère ?', 'book'],
    ['Qu’est-ce qui est sous l’étagère ?', 'bin'],
  ] },
} satisfies Record<string, Scene>

export type PositionSceneId = keyof typeof scenes
export type PositionScene = { kind: 'position-scene'; id: PositionSceneId; orders: SceneObject[][]; format: ShapeAnswerFormat }
export const positionSceneIds = Object.keys(scenes) as PositionSceneId[]

export function positionSceneObject(id: SceneObject) {
  const [name, file] = objects[id]
  return { name, src: file.startsWith('/') ? file : tcf + file }
}

export function positionSceneDetails(id: PositionSceneId) {
  return { ...scenes[id], src: `/lib/images/maths/reperage/scenes/${id}.webp` }
}

export function positionSceneInstruction(format: ShapeAnswerFormat) {
  return format === 'phrase' ? 'Observez chaque image. Répondez par une phrase.'
    : 'Observez chaque image. Pour chaque question, cochez une réponse.'
}

export function positionSceneItems(total: number, rng: Rng, format: ShapeAnswerFormat): MathItem[] {
  return shuffle(rng, positionSceneIds).slice(0, total).map(id => positionSceneItem(id, rng, format))
}

export function positionSceneItem(id: PositionSceneId, rng: Rng, format: ShapeAnswerFormat): MathItem {
  const choices = scenes[id].questions.map(([, answer]) => answer)
  const orders = choices.map(() => shuffle(rng, choices))
  return { layout: 'text', hideItemNumber: true, reperageVisual: { kind: 'position-scene', id, orders, format },
    answer: choices.map(answer => objects[answer][0]).join(' · ') }
}
