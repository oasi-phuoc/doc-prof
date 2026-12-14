import { createRng, shuffle, type Rng } from './rng'
import type { ShapeAnswerFormat } from './visual-shapes'
import type { MathItem } from './types'

const vocab = '/lib/images/vocabulaire/'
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
  plant: ['la plante', locationObjects + 'plante.webp'],
  chair: ['la chaise', 'co/qcm/ecoutes-a1/extra-chaise-une-chaise-en-bois.webp'],
  screen: ['l’écran', vocab + 'technologie/écran.webp'],
  scanner: ['le scanner', vocab + 'technologie/lecteur-de-code-barres.webp'],
  letters: ['les lettres', 'co/qcm/mobile-a2/detoures/lettre-dans-une-enveloppe-047b.webp'],
  envelopes: ['les enveloppes jaunes', '/lib/images/maths/collections/problemes-illustres/enveloppe.webp'],
  tape: ['le ruban adhésif', '/lib/images/maths/grandeurs/choisir-une-unite/ruban-adhesif.webp'],
  string: ['la bobine de ficelle', locationObjects + 'bobine-de-ficelle.webp'],
  shelf: ['l’étagère', '/lib/images/maths/grandeurs/choisir-une-unite/bibliotheque-de-salon.webp'],
  window: ['la fenêtre', 'qcm-audit/co57-fenetre.webp'],
  table: ['la table', '/lib/images/maths/collections/table-classe-trois-quarts.webp'],
  counter: ['le comptoir', locationObjects + 'comptoir.webp'],
  stool: ['le tabouret', vocab + 'maison/tabouret.webp'],
  sofa: ['le canapé', 'co/qcm/ecoutes-a1/extra-canape-un-canape-vert.webp'],
  ladder: ['l’échelle', mobile + 'echelle.webp'],
  tent: ['la tente', vocab + 'loisirs/tente.webp'],
  piano: ['le piano', mobile + 'piano.webp'],
  dresser: ['la commode', locationObjects + 'commode.webp'],
  stove: ['la cuisinière', 'co/qcm/ecoutes-a1/95-1-un-refrigerateur-et-une-cuisiniere.webp'],
  nightstand: ['la table de nuit', '/lib/images/maths/grandeurs/choisir-une-unite/table-de-chevet.webp'],
  bed: ['le lit superposé', '/lib/images/maths/grandeurs/choisir-une-unite/lit-superpose.webp'],
  mirror: ['le miroir', '/lib/images/maths/grandeurs/choisir-une-unite/miroir.webp'],
  wardrobe: ['l’armoire', 'co/qcm/mobile-a2/detoures/armoire.webp'],
  laptop: ['l’ordinateur', 'co/qcm/ecoutes-a1/019-a-ordinateur-portable.webp'],
  crib: ['le berceau', '/lib/images/maths/grandeurs/choisir-une-unite/berceau.webp'],
  stand: ['le porte-manteau', locationObjects + 'porte-manteau.webp'],
  cabinet: ['le meuble à chaussures', '/lib/images/maths/grandeurs/choisir-une-unite/meuble-a-chaussures.webp'],
  door: ['la porte', vocab + 'actions/porte-fermee.webp'],
  board: ['le tableau', 'catalogue/objets/formes/rectangle-tableau-blanc.webp'],
  sink: ['le lavabo', vocab + 'hygiene/lavabo.webp'],
  lounger: ['la chaise longue', 'catalogue/objets/meubles/chaise-longue.webp'],
  sewing: ['la machine à coudre', locationObjects + 'machine-a-coudre.webp'],
  basket: ['le panier', '/lib/images/maths/grandeurs/choisir-une-unite/panier-a-linge.webp'],
  washer: ['la machine à laver', 'co/qcm/ecoutes-a1/95-3-un-lave-linge-et-une-table.webp'],
  blanket: ['la couverture', locationObjects + 'couverture.webp'],
  apple: ['les pommes', locationObjects + 'pommes.webp'],
  orange: ['les oranges', locationObjects + 'oranges.webp'],
  tree: ['l’arbre', locationObjects + 'arbre.webp'],
  cartons: ['les cartons bruns', locationObjects + 'cartons-bruns.webp'],
} as const

export type SceneObject = keyof typeof objects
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
export type PositionSceneSelection = {
  scene?: PositionSceneId
  reference?: SceneObject
  questionIds?: (string | undefined)[]
  rightQuestionIds?: (string | undefined)[]
}
export type PositionScene = {
  kind: 'position-scene'
  id: PositionSceneId
  orders: SceneObject[][]
  format: ShapeAnswerFormat
  questionIds?: string[]
}
export const positionSceneIds = Object.keys(scenes) as PositionSceneId[]

// Each group is ordered as seen in the illustration. Depth groups run from front to back.
type SceneRelations = Partial<Record<'horizontal' | 'vertical' | 'depth' | 'on' | 'inside', SceneObject[][]>>
const relations: Record<PositionSceneId, SceneRelations> = {
  accueil: { horizontal: [['bouquet','shelf','window']], vertical: [['clock','book','bin']], on: [['book','shelf']] },
  aeroport: { horizontal: [['passport','bag']], vertical: [['bench','watch']], on: [['bag','bench'],['passport','bench']], depth: [['bench','window']] },
  animaux: { horizontal: [['plant','sofa','shelf']], vertical: [['tissues','cat'],['sofa','box']], on: [['cat','cushion'],['cushion','sofa']], depth: [['plant','window']] },
  anniversaire: { horizontal: [['cake','gift']], vertical: [['balloon','gift']], depth: [['gift','chair']], on: [['cake','table'],['gift','table']] },
  atelier: { horizontal: [['ruler','clay','scissors']], depth: [['pencil','scissors']], on: [['pencil','table'],['ruler','table'],['clay','table']] },
  bibliotheque: { horizontal: [['stool','shelf']], vertical: [['cup','book','box']], inside: [['box','shelf']] },
  boulangerie: { horizontal: [['cup','glass']], vertical: [['cake','cup'],['cake','glass']] },
  'bricolage-ampoule': { horizontal: [['bench','ladder','box']], on: [['lightbulb','bench'],['lantern','ladder']] },
  bureau: { horizontal: [['eraser','pencilCase','ruler']], vertical: [['table','box']], on: [['eraser','table'],['pencilCase','table'],['ruler','table']] },
  cafe: { horizontal: [['book','cake','cup']], vertical: [['table','bag']], on: [['book','table'],['cake','table'],['cup','table']] },
  campement: { horizontal: [['cap','lantern'],['tent','bench']], depth: [['lantern','tent']], inside: [['box','tent']] },
  cartable: { horizontal: [['eraser','pencilCase']], depth: [['ruler','pencilCase']], inside: [['pencil','pencilCase']] },
  'chambre-bebe': { horizontal: [['crib','rocker']], vertical: [['crib','box']], on: [['book','rocker']] },
  chaussures: { horizontal: [['boot','box'],['window','shelf']], vertical: [['boot','shoe']] },
  classe: { horizontal: [['plant','board','shelf'],['boardEraser','sharpener']], vertical: [['clock','board']], depth: [['plant','window']] },
  coiffeuse: { horizontal: [['tissues','watch','bouquet']], vertical: [['mirror','watch','box']] },
  colis: {
    horizontal: [['window','shelf','clock'],['chair','screen','scanner'],['letters','tape','string'],['envelopes','cartons'],['box','giftBag']],
    vertical: [['clock','giftBag'],['envelopes','letters'],['cartons','tape'],['shelf','chair']],
    depth: [['plant','window'],['counter','chair','shelf'],['counter','screen','shelf'],['counter','scanner']],
    on: [['box','counter'],['giftBag','counter']],
    inside: [['letters','shelf'],['tape','shelf'],['envelopes','shelf'],['cartons','shelf'],['string','shelf']],
  },
  'cour-ecole': { horizontal: [['tree','bench']], vertical: [['bench','book']], depth: [['cap','bench']], on: [['pencilCase','bench']] },
  couture: { horizontal: [['pencilCase','scissors','box']], vertical: [['table','basket']], depth: [['scissors','sewing']], inside: [['shirt','basket']] },
  cuisine: { horizontal: [['box','stove','bin']], on: [['cake','stove']] },
  eau: { horizontal: [['plant','shelf'],['bottle','glass']], vertical: [['shelf','boot']], depth: [['plant','window']] },
  entree: { horizontal: [['keys','cabinet','door']], depth: [['bag','cabinet']], on: [['cap','cabinet']] },
  epicerie: { horizontal: [['banana','jam','bottle']], vertical: [['banana','apple'],['bottle','orange']] },
  'fete-centre': { horizontal: [['bouquet','shelf']], vertical: [['balloon','gift','cake']], inside: [['cake','shelf'],['gift','shelf']] },
  'foot-banc': { horizontal: [['bin','bench']], vertical: [['cushion','bench','bottle']], depth: [['cap','bench']], on: [['cushion','bench']] },
  gare: { horizontal: [['box','bench','bag'],['window','bench']], vertical: [['clock','bench']] },
  hall: { horizontal: [['window','dresser','door']], vertical: [['clock','bouquet']], depth: [['bag','dresser']], on: [['bouquet','dresser']] },
  hygiene: { horizontal: [['tissues','soap']], vertical: [['lightbulb','mirror','tissues'],['mirror','sink']], on: [['tissues','shelf'],['soap','shelf']] },
  jardin: { horizontal: [['table','bench']], vertical: [['table','lantern'],['bench','box']], on: [['bouquet','table']] },
  jardinage: { horizontal: [['plant','cap','ladder','box'],['door','ladder','window']], vertical: [['lantern','ladder']] },
  laverie: { horizontal: [['basket','washer','sink'],['cap','box']], vertical: [['shirt','washer']], depth: [['box','washer'],['plant','window']] },
  lecture: { horizontal: [['lamp','rocker','shelf']], depth: [['book','rocker']], on: [['cushion','rocker']] },
  librairie: { horizontal: [['plant','shelf'],['gift','tissues']], vertical: [['book','gift'],['book','tissues']], depth: [['plant','window']] },
  linge: { horizontal: [['cap','wardrobe','bag']], depth: [['box','wardrobe']], inside: [['shirt','wardrobe']] },
  marche: { horizontal: [['banana','cup','jam']], vertical: [['bouquet','cup']] },
  musique: { horizontal: [['guitar','piano']], depth: [['bench','piano']], on: [['book','bench']] },
  nuit: { horizontal: [['bed','nightstand']], vertical: [['book','box']], on: [['lamp','nightstand'],['book','bed']] },
  papeterie: { horizontal: [['scissors','clay','ruler'],['plant','shelf']], depth: [['sharpener','clay'],['plant','window']], inside: [['tape','shelf']] },
  'petit-dejeuner': {
    horizontal: [['banana','jam','cup']],
    depth: [['jam','cake','chair'],['table','chair']],
    on: [['banana','table'],['cake','table'],['jam','table'],['cup','table']],
  },
  'pique-nique': { horizontal: [['cup','banana','jam']], depth: [['box','blanket']], on: [['cup','blanket'],['banana','blanket'],['jam','blanket']] },
  plage: { horizontal: [['lounger','bottle']], depth: [['cap','lounger']], on: [['book','lounger']] },
  recyclage: { horizontal: [['plant','bin','waterBottle']], vertical: [['box','bin']], depth: [['book','bin'],['plant','window']], on: [['box','shelf']] },
  'salle-fete': { horizontal: [['plant','table','chair']], vertical: [['balloon','cake'],['table','giftBag']], on: [['cake','table']] },
  salon: { depth: [['cat','table','sofa']], on: [['book','table'],['cushion','sofa']] },
  terrasse: { horizontal: [['cup','glass']], vertical: [['table','bag']], depth: [['table','chair']], on: [['cup','table'],['glass','table']] },
  travail: { horizontal: [['lamp','laptop','book']], depth: [['watch','laptop']], on: [['lamp','table'],['laptop','table'],['book','table']] },
  tri: { horizontal: [['bin','box']], depth: [['book','box']], inside: [['waterBottle','box']] },
  vestiaire: { horizontal: [['cabinet','stand','wardrobe']], vertical: [['cap','shirt'],['window','cabinet']], depth: [['bag','stand']] },
  vetements: { horizontal: [['plant','shirt','shelf']], vertical: [['cap','shirt','bag']] },
  voyage: { horizontal: [['watch','bag'],['dresser','box']], on: [['bag','dresser']], inside: [['passport','bag']] },
}

export function positionSceneObject(id: SceneObject) {
  const [name, file] = objects[id]
  return { name, src: file ? file.startsWith('/') ? file : tcf + file : undefined }
}

const genitive = (name: string) => name.replace(/^le /u, 'du ').replace(/^les /u, 'des ').replace(/^(la |l’)/u, 'de $1')
type BankQuestion = { id: string; prompt: string; answer: SceneObject; references: SceneObject[]; choices: SceneObject[] }
const names = (id: SceneObject) => objects[id][0]

function createPositionScene(id: PositionSceneId) {
  const { title, questions } = scenes[id]
  const annotated = relations[id]
  const oldChoices = questions.map(([, answer]) => answer)
  const available = [...new Set([...oldChoices, ...Object.values(annotated).flat(2)])]
  const referenceNames = [...available].sort((a,b) => names(b).length - names(a).length)
  const bank: BankQuestion[] = questions.map(([prompt, answer], index) => {
    let remaining = prompt.toLowerCase()
    const references = referenceNames.filter(object => {
      if (object === answer) return false
      const name = names(object)
      const phrase = [genitive(name), name].find(form => remaining.includes(form))
      if (!phrase) return false
      remaining = remaining.replace(phrase, '')
      return true
    })
    return { id: `base-${index}`, prompt, answer, references, choices: oldChoices }
  })

  function add(answer: SceneObject, references: SceneObject[], relation: string, prompt: string, exclusions: SceneObject[]) {
    if (bank.filter(question => question.answer === answer).length >= 5 || bank.some(question => question.prompt === prompt)) return
    const choices = [...new Set([answer, ...references, ...available.filter(object => !exclusions.includes(object))])].slice(0, 3)
    if (choices.length !== 3) return
    bank.push({ id: [relation, answer, ...references].join(':'), prompt, answer, references, choices })
  }

  function addNeighbors(groups: SceneObject[][] = [], before: string, after: string, between = false) {
    for (const group of groups) group.forEach((reference, index) => {
      const previous = group[index - 1]
      const next = group[index + 1]
      if (previous) add(previous, [reference], before, `Qu’est-ce qui se trouve ${before} ${genitive(names(reference))} ?`, group.slice(0,index))
      if (next) add(next, [reference], after, `Qu’est-ce qui se trouve ${after} ${genitive(names(reference))} ?`, group.slice(index + 1))
      if (between && previous && next) add(reference, [previous,next], 'entre',
        `Qu’est-ce qui se trouve entre ${names(previous)} et ${names(next)} ?`, group)
    })
  }
  addNeighbors(annotated.horizontal, 'juste à gauche', 'juste à droite', true)
  addNeighbors(annotated.vertical, 'juste au-dessus', 'juste au-dessous')
  for (const group of annotated.depth ?? []) group.forEach((reference, index) => {
    const previous = group[index - 1]
    const next = group[index + 1]
    if (previous) add(previous, [reference], 'devant', `Qu’est-ce qui est juste devant ${names(reference)} ?`, group.slice(0,index))
    if (next) add(next, [reference], 'derrière', `Qu’est-ce qui est juste derrière ${names(reference)} ?`, group.slice(index + 1))
  })
  for (const [key, label] of [['on','sur'],['inside','dans']] as const) {
    const pairs = annotated[key] ?? []
    for (const pair of pairs) {
      const [answer, reference] = pair
      if (!answer || !reference) continue
      const shared = pairs.filter(other => other[1] === reference).map(other => other[0]!)
      // For supports carrying several objects, ask about the support itself.
      if (shared.length === 1) add(answer, [reference], key, `Qu’est-ce qui est ${label} ${names(reference)} ?`, [])
      add(reference, [answer], `${key}-support`,
        `${key === 'on' ? 'Sur quel support' : 'Dans quoi'} voyez-vous ${names(answer)} ?`, [])
    }
  }
  return { title, src: `/lib/images/maths/reperage/scenes/${id}.webp`, questions: bank, objects: available }
}

const bankByScene = new Map<PositionSceneId, ReturnType<typeof createPositionScene>>()

export function positionSceneDetails(id: PositionSceneId) {
  const existing = bankByScene.get(id)
  if (existing) return existing
  const details = createPositionScene(id)
  bankByScene.set(id, details)
  return details
}

export function positionSceneQuestions(scene: PositionScene) {
  const { questions } = positionSceneDetails(scene.id)
  if (!scene.questionIds) return questions.slice(0, 3)
  return scene.questionIds.flatMap(id => {
    const question = questions.find(entry => entry.id === id)
    return question ? [question] : []
  })
}

export function positionSceneInstruction(format: ShapeAnswerFormat) {
  return format === 'phrase' ? 'Observez l’image. Répondez par une phrase.'
    : 'Observez l’image. Pour chaque question, cochez une réponse.'
}

export function positionSceneItem(id: PositionSceneId | undefined, rng: Rng, format: ShapeAnswerFormat,
  count: number, selection?: PositionSceneSelection): MathItem & { reperageVisual: PositionScene } {
  const sceneId = selection?.scene ?? id ?? shuffle(rng, positionSceneIds)[0]!
  const { questions } = positionSceneDetails(sceneId)
  const limit = Math.min(count, questions.length)
  const ordered = shuffle(rng, questions)
  const reference = selection?.reference
  const preferred = reference ? ordered.filter(question => question.references.includes(reference)) : ordered
  const answers = new Set<SceneObject>()
  const firstByObject = [...preferred, ...ordered].filter(({ answer }) => {
    if (answers.has(answer)) return false
    answers.add(answer)
    return true
  })
  const queue = [...new Set([...preferred.filter((question) => firstByObject.includes(question)),
    ...(reference ? preferred : []), ...firstByObject, ...ordered])]
  const requested = (selection?.questionIds ?? []).slice(0, limit).map((id, index, ids) =>
    ids.indexOf(id) === index ? questions.find(question => question.id === id) : undefined)
  const used = new Set(requested)
  const remaining = queue.filter(question => !used.has(question))
  const chosen = Array.from({ length: limit }, (_, index) =>
    requested[index] ?? remaining.shift()!)
  const orders = chosen.map(({ choices }) => shuffle(rng, choices))
  return { layout: 'text', hideItemNumber: true,
    reperageVisual: { kind: 'position-scene', id: sceneId, orders, format, questionIds: chosen.map(({ id }) => id) },
    answer: chosen.map(({ answer }) => names(answer)).join(' · ') }
}

export function positionSceneRefreshSeed(seed: number, format: ShapeAnswerFormat, count: number,
  selection: PositionSceneSelection | undefined, previous: PositionScene): number {
  const previousQuestions = positionSceneQuestions(previous).map(({ id }) => id).join()
  const previousOrder = JSON.stringify(previous.orders)
  let choiceOrderSeed: number | undefined
  for (let offset = 0; offset < 24; offset++) {
    const candidateSeed = seed + offset * 7919
    const next = positionSceneItem(undefined, createRng(candidateSeed), format, count, selection).reperageVisual
    if (next.id !== previous.id || selection?.scene && next.questionIds?.join() !== previousQuestions) return candidateSeed
    if (format !== 'phrase' && JSON.stringify(next.orders) !== previousOrder) choiceOrderSeed ??= candidateSeed
  }
  return choiceOrderSeed ?? seed
}
