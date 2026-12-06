import type { TheoryImageCell, TheoryImageRow } from '@/francais/grammar-theory'
import { falcDiagramVisuals, falcVisualPlans } from './falc-visuels'

function figures(label: string, cells: TheoryImageCell[]): TheoryImageRow {
  return { kind: 'image-row', label, headers: cells.map(({ caption }) => caption), cells }
}

const transparentScenes: Record<string, TheoryImageRow> = {}
for (const [id, entries] of Object.entries(falcVisualPlans)) {
  const cutouts = entries?.filter(({ src }) => src.includes('/theorie/detourees/'))
  if (cutouts?.length) transparentScenes[id] = figures(cutouts.map(({ caption }) => caption).join(' et '), cutouts)
}

const illustrationLabels: Record<string, string[]> = {
  i1: ['Travailler à la poste'],
  i6: ['Quelqu’un sonne', 'Chercher quelque chose'],
  i8: ['Montrer le livre'],
  j8: ['Demander un verre d’eau', 'Remplir une gourde'],
  j9: ['Venir à vélo'],
  k9: ['Donner un livre à Lina'],
}
for (const [id, images] of Object.entries(falcDiagramVisuals)) {
  if (!images) continue
  const labels = illustrationLabels[id]!
  transparentScenes[id] = figures(labels.join(' et '), images.map((image, index) => ({ ...image, caption: labels[index]! })))
}

const etre = '/lib/images/grammaire/falc/etre'
const illustrationDir = '/lib/images/grammaire/theorie/source'

function scene(file: string, caption: string, alt: string, example: string): TheoryImageCell {
  return { src: `${illustrationDir}/${file}.webp`, caption, alt, example }
}

function exchange(cell: TheoryImageCell, reply: string): TheoryImageCell {
  return { ...cell, turns: [cell.example ?? '', reply] }
}

function illustration(file: string, caption: string, alt: string, example: string): TheoryImageRow {
  return figures(caption, [scene(file, caption, alt, example)])
}

function cutout(src: string, caption: string, alt: string, example: string): TheoryImageRow {
  return figures(caption, [{ src: `/lib/images/${src}`, caption, alt, example }])
}

export const sourceTheoryScenes: Readonly<Record<string, TheoryImageRow | undefined>> = {
  ...transparentScenes,
  a2: figures('Une personne ou plusieurs personnes', [
    { src: `${etre}/je.webp`, alt: 'Une femme parle d’elle et pose la main sur sa poitrine.', caption: 'Une personne', example: '{c}Je{/c} parle de moi.' },
    { src: `${etre}/nous.webp`, alt: 'Deux élèves côte à côte, dont l’un parle au nom du groupe.', caption: 'Plusieurs personnes', example: '{c}Nous{/c} parlons de nous.' },
  ]),
  b1: figures('Tutoyer et vouvoyer', [
    exchange(scene('tu-amis', 'Avec un ami', 'Deux amis se saluent dans la rue.', 'Salut ! Comment {c}tu{/c} vas ?'), 'Salut ! Je vais bien.'),
    exchange(scene('vous-rue', 'Avec une personne inconnue', 'Un passant demande poliment son chemin à une personne qu’il ne connaît pas.', 'Bonjour ! {c}Vous{/c} savez où est la gare ?'), 'Oui. Allez tout droit.'),
  ]),
  b2: figures('Saluer en arrivant', [
    exchange(scene('bonjour-jour', 'Pendant la journée', 'Deux personnes se saluent à l’entrée d’un bâtiment éclairé par le jour.', '{c}Bonjour{/c} !'), '{c}Bonjour{/c} ! Vous allez bien ?'),
    exchange(scene('bonsoir-soir', 'Le soir', 'Deux voisins se saluent près d’une lanterne allumée.', '{c}Bonsoir{/c} !'), '{c}Bonsoir{/c} ! Vous rentrez ?'),
  ]),
  m2: figures('Trois emplois du verbe être', [
    scene('etre-fatiguee', 'Un état', 'Une femme fatiguée est assise sur une chaise, le sac posé au sol.', 'Je {c}suis{/c} fatiguée.'),
    scene('etre-cuisinier', 'Un métier', 'Un cuisinier prépare un plat à son plan de travail.', 'Tu {c}es{/c} cuisinier.'),
    scene('etre-suisse', 'Une nationalité', 'Une femme présente son passeport suisse.', 'Je {c}suis{/c} suisse.'),
  ]),
  c1: figures('Poser la même question de trois façons', [
    { src: '/lib/images/societe/theorie/detourees/guichet-communal.webp', caption: 'Au guichet',
      alt: 'Une personne s’adresse à un agent au guichet communal.',
      example: 'Vous {c}habitez{/c} à Sion ?' },
  ]),
  e2: figures('Situer un moment', [
    { src: '/lib/images/grammaire/theorie/detourees/manger-a-midi.webp', caption: 'À midi',
      alt: 'Une femme mange. L’horloge indique midi.', example: 'Je mange {c}à midi{/c}.' },
  ]),
  f2: figures('Proposer de l’aide', [
    { src: '/lib/images/societe/theorie/detourees/se-renseigner-sur-un-cours.webp', caption: 'À l’accueil',
      alt: 'Une personne se renseigne sur un cours auprès de l’accueil.', example: 'Je {c}peux{/c} vous aider.' },
  ]),
  f8: figures('Dire un métier', [
    scene('etre-cuisinier', 'En cuisine', 'Un cuisinier prépare un plat à son plan de travail.', 'Je {c}suis cuisinier{/c}.'),
    { src: '/lib/images/sante/theorie/detourees/personne-pediatre.webp', caption: 'Au cabinet', alt: 'Portrait d’une personne qui exerce la pédiatrie.', example: 'Cette personne {c}est médecin{/c}.' },
  ]),
  c4: illustration('exclamation-surprise', 'Une surprise', 'Une femme ouvre un cadeau et découvre son contenu avec surprise.', '{c}Quelle{/c} surprise !'),
  d1: illustration('faire-du-velo', 'Une activité', 'Deux amis roulent à vélo avec un casque.', 'Ils font {c}du{/c} vélo.'),
  e1: illustration('sur-et-sous', 'Sur et sous', 'Un livre rouge est posé sur la table. Un sac bleu est sous la chaise.', 'Le livre est {c}sur{/c} la table./nLe sac est {c}sous{/c} la chaise.'),
  f10: illustration('conseil-repos', 'Un conseil', 'Une collègue parle à un homme fatigué assis sur un banc.', 'Tu {c}devrais{/c} te reposer.'),
  g4: illustration('quantite-pommes', 'Une quantité', 'Au marché, la cliente regarde les pommes que l’on pèse.', 'Elle achète {c}un kilo de{/c} pommes.'),
  j1: illustration('action-telephoner', 'En ce moment', 'Un homme parle au téléphone.', 'Il {c}est en train de{/c} téléphoner.'),
  k1: illustration('avis-en-reunion', 'Donner son avis', 'Trois personnes discutent à une table de réunion.', '{c}Je pense que{/c} c’est une bonne idée.'),
  a1: illustration('se-presenter-cours', 'Au premier cours', 'Une élève se présente à une autre élève qui tient un cahier.', 'Je {c}m’appelle{/c} Yara.'),
  a3: illustration('etre-suisse', 'Dire sa nationalité', 'Une femme tient son passeport suisse.', 'Je suis {c}suisse{/c}.'),
  a6: illustration('lire-carte', 'Dire d’où on vient', 'Deux personnes regardent une carte et montrent un endroit.', 'Je viens {c}de{/c} Sion.'),
  famille: illustration('ma-famille', 'Présenter sa famille', 'Une mère pose avec ses deux enfants adultes.', 'Voici {c}ma{/c} mère et {c}mon{/c} frère.'),
  m3: illustration('action-telephoner', 'Dire ce qu’on a', 'Un homme tient un téléphone contre son oreille.', 'J’{c}ai{/c} un téléphone.'),
  a4: cutout('sante/theorie/detourees/lieu-pharmacie.webp', 'Dire où je vais', 'L’entrée d’une pharmacie.', 'Je {c}vais à la{/c} pharmacie.'),
  m6: cutout('grammaire/theorie/detourees/ranger-la-salle.webp', 'Terminer le travail', 'Une élève range les derniers livres de la salle.', 'Elle {c}finit{/c} de ranger la salle.'),
  modaux: cutout('societe/theorie/detourees/guichet-communal.webp', 'Proposer son aide', 'Un échange au guichet communal.', 'Je {c}peux{/c} vous aider.'),
  pronominaux: illustration('se-brosser', 'Une action sur soi', 'Un homme se brosse les dents devant un lavabo.', 'Il {c}se{/c} brosse les dents.'),
  a8: illustration('sur-et-sous', 'Dire où le sac n’est pas', 'Le sac est sous la chaise, pas sur la table.', 'Le sac {c}n’est pas{/c} sur la table.'),
  a9: illustration('faire-du-velo', 'Dire ce qu’on ne fait jamais', 'Deux personnes se déplacent à vélo.', 'Je vais à vélo. Je {c}ne{/c} prends {c}jamais{/c} le bus.'),
  b3: illustration('merci-regle', 'Remercier', 'Un élève prête une règle à une camarade.', '{c}Merci{/c} pour la règle !'),
  c2: illustration('lire-carte', 'Deux façons de demander un renseignement', 'Deux personnes cherchent un lieu sur une carte.', 'Tu connais cet endroit ?/n{c}Où{/c} est la gare ?'),
  c3: cutout('societe/theorie/detourees/se-renseigner-sur-un-cours.webp', 'Demander une précision', 'Une personne demande des renseignements sur des cours.', '{c}Quel{/c} cours choisissez-vous ?'),
  d2: illustration('se-brosser', 'Parler d’une action sur soi', 'Un homme se brosse les dents.', 'Il {c}se{/c} brosse les dents.'),
  d3: illustration('faire-du-velo', 'Parler à un ami', 'Deux amis font du vélo ensemble.', 'Je fais du vélo {c}avec toi{/c}.'),
  e6: figures('Devant et derrière la maison', [
    scene('velo-devant-maison', 'Devant', 'Le vélo rouge est du côté de l’entrée bleue de la maison.', 'Le vélo est {c}devant{/c} la maison.'),
    scene('velo-derriere-maison', 'Derrière', 'La maison cache une partie du vélo rouge placé de l’autre côté.', 'Le vélo est {c}derrière{/c} la maison.'),
  ]),
  e7: illustration('quantite-pommes', 'Aller au marché', 'Une cliente achète des pommes à un étal.', 'Elle va {c}au{/c} marché.'),
  e3: illustration('projet-cours', 'Prévoir une durée', 'Deux personnes préparent un planning dans un carnet.', 'Je vais étudier {c}pendant{/c} deux heures.'),
  e4: cutout('grammaire/theorie/detourees/prendre-le-bus.webp', 'Un trajet habituel', 'Un voyageur monte dans un bus.', 'Il prend {c}souvent{/c} le bus.'),
  e5: illustration('porte-ouverte', 'Dire ce qu’on fait en premier', 'Une personne ouvre la porte.', '{c}D’abord{/c}, j’ouvre la porte. {c}Ensuite{/c}, j’entre.'),
  f1: illustration('sac-et-cle', 'Montrer deux objets', 'Une femme montre un sac et une clé.', '{c}Ce{/c} sac est à moi. {c}Cette{/c} clé aussi.'),
  f3: illustration('avis-en-reunion', 'Accepter une proposition', 'Une participante fait un signe de tête pendant la discussion.', 'Oui, {c}d’accord{/c}.'),
  f4: illustration('averse-parapluie', 'Le temps qu’il fait', 'Une personne s’abrite sous un parapluie pendant une averse.', 'Il {c}pleut{/c}.'),
  f5: illustration('ma-famille', 'Présenter et compter les personnes', 'Trois membres d’une famille posent ensemble.', '{c}C’est{/c} ma famille. {c}Il y a{/c} trois personnes sur la photo.'),
  f6: illustration('sac-et-cle', 'Indiquer à qui appartient un objet', 'Une femme reconnaît son sac et montre sa clé.', 'C’est {c}mon{/c} sac. C’est {c}ma{/c} clé.'),
  f7: illustration('sur-et-sous', 'Décrire deux objets', 'Un livre rouge et un sac bleu sont près d’une chaise.', 'Un livre {c}rouge{/c}. Un sac {c}bleu{/c}.'),
  f12: illustration('etre-suisse', 'Placer l’adjectif', 'Une femme avec un pull rouge présente un petit passeport.', 'Un {c}petit{/c} passeport. Un pull {c}rouge{/c}.'),
  'description-physique': illustration('tu-amis', 'Décrire une personne', 'Une femme aux cheveux bouclés parle avec un homme aux cheveux courts.', 'Elle a les cheveux {c}bouclés{/c}. Il a les cheveux {c}courts{/c}.'),
  f11: illustration('porte-ouverte', 'Donner une consigne', 'Une personne actionne la poignée et ouvre une porte.', '{c}Ouvre{/c} la porte.'),
  g1: cutout('grammaire/theorie/detourees/manger-une-pomme.webp', 'Parler d’un aliment',
    'Une femme tient une pomme.', 'Elle mange {c}une{/c} pomme.'),
  g2: cutout('grammaire/theorie/detourees/montrer-le-livre.webp', 'Parler d’un objet connu',
    'Une personne montre le livre bleu à une autre personne.', '{c}Le{/c} livre est bleu.'),
  g3: illustration('pain-et-lait', 'Une partie d’un aliment', 'Du pain est coupé et du lait a été versé dans un verre.', 'Je prends {c}du{/c} pain et {c}du{/c} lait.'),
  g5: illustration('quantite-pommes', 'Une quantité imprécise', 'Une cliente choisit des pommes.', 'Elle achète {c}quelques{/c} pommes.'),
  g6: cutout('societe/theorie/detourees/reperer-son-quai.webp', 'Parler d’un trajet', 'Un voyageur repère son quai à la gare.', 'Il revient {c}du{/c} quai.'),
  h1: illustration('porte-ouverte', 'Dire ce qu’on a fait', 'Une personne ouvre une porte chez elle.', 'J’{c}ai ouvert{/c} la porte.'),
  h3: illustration('faire-du-velo', 'Un déplacement terminé', 'Deux amis partent à vélo.', 'Ils {c}sont partis{/c} à vélo.'),
  h4: illustration('lecture-sonnerie', 'Une habitude dans le passé', 'Une femme lit assise dans un fauteuil.', 'Le soir, elle {c}lisait{/c} dans son fauteuil.'),
  h5: illustration('bus-parti', 'Une action avant une autre', 'Une personne voit le bus s’éloigner de l’arrêt.', 'Quand je suis arrivé, le bus {c}était déjà parti{/c}.'),
  h6: cutout('grammaire/theorie/detourees/prendre-le-bus.webp', 'Monter avec être', 'Un homme met le pied sur la marche du bus.', 'Il {c}est monté{/c} dans le bus.'),
  h7: illustration('se-brosser', 'Une action sur soi au passé', 'Un homme se brosse les dents devant le lavabo.', 'Il {c}s’est brossé{/c} les dents.'),
  h8: illustration('lecture-sonnerie', 'Deux actions dans le passé', 'Une femme lève les yeux de son livre au moment où son téléphone s’allume.', 'Elle {c}lisait{/c} quand le téléphone {c}a sonné{/c}.'),
  i2: illustration('sac-et-cle', 'Remplacer le nom d’un objet', 'Une femme reconnaît son sac à un comptoir.', 'Ce sac est {c}le mien{/c}.'),
  i3: illustration('sac-et-cle', 'Désigner un objet', 'Une femme choisit le sac qui est tout près d’elle.', 'Je prends {c}celui-ci{/c}.'),
  i4: cutout('grammaire/theorie/detourees/montrer-le-livre.webp', 'Remplacer « le livre »', 'Une femme montre un livre bleu à un homme.', 'Je montre le livre. Je {c}le{/c} montre.'),
  i5: illustration('projet-cours', 'Remplacer « à l’élève »', 'Une personne montre un carnet à une élève.', 'Je montre le carnet à l’élève. Je {c}lui{/c} montre le carnet.'),
  i7: cutout('sante/theorie/detourees/lieu-pharmacie.webp', 'Remplacer un lieu', 'L’entrée d’une pharmacie.', 'Je vais à la pharmacie. J’{c}y{/c} vais.'),
  i9: illustration('sur-et-sous', 'Relier deux informations', 'Un sac est sous la chaise, à côté de la table.', 'La chaise sous {c}laquelle{/c} est le sac.'),
  j2: illustration('porte-ouverte', 'Une action toute récente', 'Une personne ouvre une porte.', 'Je {c}viens d’ouvrir{/c} la porte.'),
  j3: illustration('lire-carte', 'Deux actions en même temps', 'Un homme parle à une femme et lui montre un endroit sur une carte.', 'Il parle {c}en montrant{/c} la carte.'),
  j4: cutout('grammaire/theorie/detourees/prendre-le-bus.webp', 'Une action bientôt', 'Un voyageur s’apprête à monter dans un bus.', 'Je {c}vais prendre{/c} le bus.'),
  j5: illustration('projet-cours', 'Annoncer un projet', 'Deux personnes notent une date dans un carnet.', 'Demain, nous {c}irons{/c} en cours.'),
  o2: illustration('bus-parti', 'Une action finie avant une autre', 'Le bus s’éloigne quand le voyageur arrive à l’arrêt.', 'Quand j’arriverai à l’arrêt, le bus {c}sera parti{/c}.'),
  o3: illustration('averse-parapluie', 'Une condition et sa suite', 'Une femme s’abrite de la pluie avec un parapluie.', 'S’il pleut, je {c}prendrai{/c} mon parapluie.'),
  j6: illustration('porte-ouverte', 'L’action et la personne', 'Une femme ouvre une porte.', 'La porte {c}est ouverte par{/c} la femme.'),
  j7: illustration('action-telephoner', 'Rapporter une parole', 'Un homme tient un téléphone et parle.', 'Il dit : « J’appelle Paul. »/nIl dit {c}qu’{/c}il appelle Paul.'),
  j10: illustration('bus-parti', 'Une action qu’on n’a pas faite', 'Le bus part sans le voyageur.', 'J’{c}aurais dû{/c} arriver plus tôt.'),
  k3: illustration('averse-parapluie', 'Donner une raison', 'Une personne prend un parapluie sous la pluie.', 'Je prends mon parapluie {c}parce qu’{/c}il pleut.'),
  k4: illustration('averse-parapluie', 'Dire le résultat', 'Une personne se protège de la pluie avec un parapluie.', 'Il pleut, {c}donc{/c} je prends mon parapluie.'),
  k5: illustration('quantite-pommes', 'Dire le but', 'Une cliente choisit ses pommes au marché.', 'Elle va au marché {c}pour{/c} acheter des pommes.'),
  k7: illustration('averse-parapluie', 'Dire qu’on agit malgré une difficulté', 'Une personne est dehors avec son parapluie malgré la pluie.', '{c}Même s’{/c}il pleut, elle sort.'),
  k8: illustration('avis-en-reunion', 'Parler d’une idée', 'Trois personnes échangent leurs avis autour d’une table.', '{c}Ce qui{/c} me plaît, c’est cette idée.'),
  k10: illustration('conseil-repos', 'Exprimer ce qu’il faut faire', 'Une personne parle à un collègue qui a l’air fatigué.', 'Il faut que tu {c}te reposes{/c}.'),
  k11: cutout('grammaire/theorie/detourees/manger-a-midi.webp', 'Choisir une préposition', 'Une femme commence à manger son repas.', 'Je commence {c}à{/c} manger.'),
  k12: illustration('se-presenter-cours', 'Parler d’une action déjà faite', 'Deux personnes se retrouvent et se saluent.', 'Je suis contente que tu {c}sois venue{/c}.'),
  f9: illustration('comparer-sacs', 'Comparer deux sacs', 'Deux personnes tiennent chacune un sac. Le sac bleu est beaucoup plus grand.', 'Le sac bleu est {c}plus grand que{/c} le sac rouge.'),
  f13: illustration('plus-grande-bouteille', 'Choisir parmi trois bouteilles', 'La bouteille verte est plus haute que les bouteilles bleue et jaune.', 'La bouteille verte est {c}la plus grande{/c}.'),
  f14: illustration('quantites-de-livres', 'Comparer deux quantités', 'Une personne a un livre. L’autre a une petite pile de livres.', 'Il a {c}plus de{/c} livres qu’elle.'),
  k2: illustration('discussion-projet', 'Présenter les étapes d’un projet', 'Des élèves discutent des étapes d’un projet autour d’un carnet.', '{c}D’abord{/c}, on choisit le sujet. {c}Ensuite{/c}, on prépare le travail.'),
  k6: illustration('avis-opposes', 'Exprimer deux avis différents', 'Deux collègues donnent des avis différents pendant une discussion.', 'Je suis pour, {c}alors que{/c} tu es contre.'),
  k13: illustration('pense-et-doute', 'Exprimer une opinion ou un doute', 'Deux personnes regardent la même valise. L’une semble convaincue, l’autre hésite.', 'Je pense que la valise {c}est{/c} prête./nJe doute qu’elle {c}soit{/c} prête.'),
}
