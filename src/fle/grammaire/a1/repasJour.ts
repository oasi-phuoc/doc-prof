import {lines} from './support'

// Chaque ligne associe les horaires d’un foyer, un plat à repérer sur le
// menu, une action du groupe et une invitation qui nécessite une précision.
export const repasJour=lines(`
7,12,19/soupe du jour/manger/de la soupe/soir/à la maison/19
7:30,12:30,18/tartine au miel/prendre/une tartine/matin/au foyer/12:30
8,12,19:30/riz et légumes/manger/du riz/midi/chez les voisins/19:30
6,11:30,18:30/verre de lait/boire/du lait/matin/à la ferme/12
7,12:30,20/poulet au four/servir/du poulet/20 h/au restaurant du port/20
8,13,18:30/pâtes au fromage/préparer/des pâtes/midi/chez Mélanie/13
7:30,12,19/céréales au lait/choisir/des céréales/matin/avec le groupe/18
8,12:30,19:30/poisson grillé/cuisiner/du poisson/19 h/à la terrasse du lac/12:15
7,11:30,18/yaourt aux fruits/manger/un yaourt/matin/au jardin/18:30
8,13,20/salade de riz/partager/une salade de riz/midi/à la buvette/12:45
6:30,12,18:30/confiture de fraises/ouvrir/un pot de confiture/matin/chez ma sœur/19:15
7:30,12,20/tartine au beurre/préparer/une tartine au beurre/7 h/au chalet/12
6,12,19/café au lait/boire/un café au lait/matin/après le match/20
8,12,18/gâteau au yaourt/partager/un gâteau au yaourt/soir/au club de lecture/13
7,12:30,19:30/filet de poisson/servir/le poisson/midi/à la cafétéria/12:30
7,13,20/viande et pommes de terre/couper/la viande/soir/au bord du Rhône/19
6:30,12:30,18/bouillon de légumes/boire/un bol de bouillon/soir/en famille/18
7:30,11:30,19/pain et confiture/choisir/une confiture de cerises/matin/avec les élèves/12
8,12:30,19/riz au lait/finir/le riz au lait/midi/pour mon anniversaire/19:30
6,11:30,19:30/poulet aux épices/prendre/du poulet/soir/au petit café/13
7,13,19/fruits frais/couper/des fruits/matin/à la salle de quartier/12:45
8,12:30,18:30/œuf à la coque/manger/un œuf/8 h/chez mon frère/18:30
7:30,12,18/pâtes aux légumes/servir/les pâtes/18 h/à la cantine/12
6,12,19:30/poisson du lac/choisir/le poisson du lac/midi/sur la place du marché/12:15
7,12:30,18/verre de jus de pomme/partager/une bouteille de jus/soir/au camp/18
8,13,19:30/tartine à la confiture/manger/du pain et de la confiture/matin/avant le film/19
6:30,11:30,18:30/lait chaud/chauffer/le lait/6 h 30/à la cuisine commune/12:30
7:30,12:30,19/tarte aux pommes/préparer/une tarte aux pommes/midi/chez le boulanger/13
7,12,20/soupe de courge/servir/la soupe de courge/soir/au restaurant italien/20
8,13,18/viande en sauce/prendre/de la viande/midi/au centre sportif/12
6,12:30,18:30/salade verte/laver/la salade/18 h/avec la classe/12:30
7:30,13,20/salade de pâtes/choisir/une salade de pâtes/soir/chez ma tante/20
8,12,19/pain complet/couper/le pain/matin/à la maison de quartier/12:45
6:30,12:30,19:30/soupe de tomates/réchauffer/la soupe/soir/au club de sport/19:30
7,11:30,18:30/poulet et riz/partager/un poulet/midi/à la salle des fêtes/12
7:30,12,19:30/tartine au fromage/servir/des tartines/7 h 30/chez mes parents/19
6,12,18/poisson au citron/préparer/le poisson/midi/avec les collègues/12:15
7,12:30,19/eau fraîche/boire/de l’eau/19 h/sur le bateau/19
8,12,20/gratin de pâtes/finir/le gratin de pâtes/soir/chez Emma/19:45
6:30,12,19/bol de céréales/verser/du lait sur les céréales/matin/près de la gare/13
8,13,19/riz aux champignons/servir/le riz/13 h/à l’hôtel/19
7:30,12:30,18:30/yaourt nature/choisir/un yaourt nature/matin/chez les grands-parents/12:30
6,12:30,19/crêpes à la confiture/préparer/des crêpes/matin/à la crêperie/19:15
8,12,18:30/sandwich au poulet/manger/un sandwich/midi/pendant la pause/12
7,13,19:30/pain au lait/partager/du pain au lait/matin/chez moi/19:30
7,12,18:30/viande grillée/griller/la viande/18 h 30/au bord du lac/18:30
6:30,12,20/soupe de poisson/prendre/de la soupe de poisson/soir/au restaurant du musée/12
8,12:30,20/chocolat chaud/boire/un chocolat chaud/matin/à la cafétéria du théâtre/19:45
7:30,12,18:30/pâtes à la tomate/réchauffer/les pâtes/midi/dans le parc/12:30
7,12,19/yaourt à la vanille/finir/le yaourt/soir/chez nos amis/19`)
export const plats:Record<string,[string,string]>={
  manger:['mangeons','mange'],prendre:['prenons','prend'],boire:['buvons','boit'],servir:['servons','sert'],
  préparer:['préparons','prépare'],choisir:['choisissons','choisit'],cuisiner:['cuisinons','cuisine'],
  partager:['partageons','partage'],ouvrir:['ouvrons','ouvre'],couper:['coupons','coupe'],finir:['finissons','finit'],
  chauffer:['chauffons','chauffe'],laver:['lavons','lave'],réchauffer:['réchauffons','réchauffe'],
  verser:['versons','verse'],griller:['grillons','grille'],
}
export const horairesRepas=['Déjeuner','Dîner','Souper']
export const verbesRepas=['déjeune','dîne','soupe']
export const heureRepas=(s:string)=>s.replace(':',' h ')+(s.includes(':')?'':' h')
export const marqueMoment=(s:string)=>['matin','soir'].includes(s)?'le':'à'
