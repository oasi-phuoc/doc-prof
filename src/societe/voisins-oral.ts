import type { Reference, Scenario } from './oral-bank'

export const voisinsReferences: readonly Reference[] = [
  ['tcf-a0a1-po-img-arret-de-bus', 'Vérifier le bus qui va vers Saint-Louis', {
    task: 'demander quel bus va vers Saint-Louis et dans quel pays est l’arrivée',
    echanges: [['Bonjour. Vous allez où ?', 'Je cherche le bus pour Saint-Louis, s’il vous plaît.'],
      ['Il part de cet arrêt.', 'Merci. Saint-Louis est en France ?']],
  }],
  ['tcf-a0a1-po-img-billet-bus-automate', 'Acheter à l’automate le billet de la frontière', {
    task: 'choisir la destination du billet d’automate pour un trajet vers Weil am Rhein',
    echanges: [['Quelle ville cherchez-vous sur l’écran ?', 'Weil am Rhein, en Allemagne. Où est le bouton ?'],
      ['Le nom est ici. Vous pouvez payer par carte.', 'Merci. Je prends un billet pour cette ville.']],
  }],
  ['tcf-a0a1-po-img-a-l-hotel', 'Comprendre le plan d’un hôtel après l’arrivée en Autriche', {
    task: 'indiquer que vous arrivez de Suisse et demander comment rejoindre la chambre déjà réservée',
    echanges: [['Bonsoir. Vous avez une réservation ?', 'Oui. Nous arrivons de Suisse. C’est au nom de Robin.'],
      ['Voici votre clé et le plan de l’hôtel.', 'Merci. La chambre est à quel étage ?']],
  }],
  ['delf-a1v-po-011', 'Réserver deux nuits à Genève pour des amis d’Italie', {
    task: 'réserver en Suisse deux nuits pour des amis qui viennent d’Italie et vérifier le petit-déjeuner',
    echanges: [['Bonjour. Pour combien de nuits ?', 'Deux nuits, s’il vous plaît. Mes amis arrivent d’Italie vendredi.'],
      ['Il reste une chambre pour deux.', 'Très bien. Il y a le petit-déjeuner ?']],
  }],
  ['delf-a1v-po-015', 'Réserver une place de camping en Valais pour un voyageur français', {
    task: 'dire d’où vous venez, demander une place pour une tente et repérer les douches',
    echanges: [['Bonjour. Vous venez d’où ?', 'Je viens de France. Je voudrais une place pour ma tente.'],
      ['Voici le plan du camping.', 'Merci. Les douches sont près de cette place ?']],
  }],
  ['tcf-a0a1-po-img-a-la-poste', 'Envoyer un colis du côté italien de la frontière', {
    task: 'dire le pays de destination d’un colis pour Côme et demander un reçu',
    echanges: [['Bonjour. Le colis va dans quel pays ?', 'En Italie, à Côme. Le pays est écrit sous la ville.'],
      ['Je pèse le colis. Voici le prix.', 'D’accord. Je peux avoir un reçu ?']],
  }],
  ['delf-a1s-po-022', 'Choisir un timbre pour une carte envoyée au Liechtenstein', {
    task: 'acheter une carte postale et demander un timbre pour Vaduz',
    echanges: [['Bonjour, vous voulez une carte ?', 'Oui, celle-ci, s’il vous plaît. Je l’envoie à Vaduz.'],
      ['Dans quel pays se trouve Vaduz ?', 'Au Liechtenstein. Quel timbre faut-il ?']],
  }],
  ['tcf-a0a1-po-img-distributeur-billets', 'Vérifier la monnaie proposée en voyage', {
    task: 'demander si le distributeur en Allemagne propose des euros et reconnaître le bouton',
    echanges: [['Vous avez besoin d’aide ?', 'Oui, je suis en Allemagne. Le distributeur donne des euros ?'],
      ['Regardez le sigle EUR ici.', 'Merci. Je choisis ce bouton.']],
  }],
  ['tcf-a0a1-po-img-au-cafe', 'Lire le prix d’une pause à la terrasse en France', {
    task: 'commander une glace après un trajet de Suisse et demander le prix de la commande en euros',
    echanges: [['Bonjour. Vous souhaitez autre chose avec la boisson ?', 'Oui, une glace, s’il vous plaît. Je viens de passer la frontière.'],
      ['Voici votre glace.', 'Merci. La glace et la boisson coûtent combien en euros ?']],
  }],
  ['tcf-a0a1-po-img-au-restaurant', 'Commander le repas pendant une visite en Italie', {
    task: 'choisir le repas du midi avec un compagnon et demander ce qui accompagne le plat',
    echanges: [['Vous avez choisi votre repas ?', 'Oui, nous visitons Côme. Je voudrais le plat du jour, s’il vous plaît.'],
      ['D’accord. Un plat du jour.', 'Il est avec une salade ?']],
  }],
  ['delf-a1s-po-008', 'Acheter un souvenir suisse pour la famille qui vous accueille en Allemagne', {
    task: 'choisir une petite boîte de chocolat à Vevey et dire à qui vous l’offrez en Allemagne',
    echanges: [['Bonjour. Vous cherchez un souvenir ?', 'Oui, une petite boîte de chocolat suisse, s’il vous plaît.'],
      ['Voici deux tailles. C’est pour qui ?', 'Pour la famille qui m’accueille en Allemagne. Je prends la petite.']],
  }],
  ['delf-a1s-po-014', 'Organiser une visite de musée à Bâle après l’arrivée de France', {
    task: 'annoncer une arrivée depuis Saint-Louis et vérifier dans quelle salle est l’exposition',
    echanges: [['Bonjour. Vous voulez un billet ?', 'Oui. J’arrive de Saint-Louis, en France. Un billet pour l’exposition, s’il vous plaît.'],
      ['Voici le billet.', 'Merci. Dans quelle salle est l’exposition ?']],
  }],
  ['delf-a1s-po-016', 'Choisir une visite de Genève avec une personne qui vient de France', {
    task: 'choisir une visite à pied à Genève et vérifier le lieu où elle commence',
    echanges: [['Bonjour. Vous préférez la vieille ville ou le bateau ?', 'Je viens de France avec une amie. Nous voulons visiter la vieille ville à pied.'],
      ['D’accord. Voici la brochure de la visite.', 'Merci. Où commence la visite ?']],
  }],
  ['delf-a1s-po-024', 'Préparer une promenade à vélo avec des visiteurs d’Autriche', {
    task: 'choisir deux vélos de ville à Neuchâtel pour la visite et demander l’heure de retour',
    echanges: [['Bonjour. Quel vélo voulez-vous ?', 'Je visite la Suisse avec une amie d’Autriche. Nous voulons deux vélos de ville.'],
      ['Voici deux vélos pour la promenade.', 'Merci. À quelle heure faut-il les rapporter ?']],
  }],
  ['delf-a1s-po-010', 'Choisir un vêtement chaud pour une sortie vers l’Italie', {
    task: 'demander un pantalon de ski et sa taille pour une sortie dans les montagnes en Italie',
    echanges: [['Bonjour. Vous cherchez un vêtement pour quel usage ?', 'Je vais skier en Italie. Je cherche un pantalon chaud.'],
      ['Voici un pantalon bleu.', 'Merci. Vous avez ma taille ?']],
  }],
  ['delf-a1s-po-003', 'Préparer un pique-nique avant le départ de Suisse', {
    task: 'acheter des fruits au marché suisse avant de partir en France et indiquer la quantité',
    echanges: [['Bonjour. Qu’est-ce que vous prenez ?', 'Je pars en France. Pour le pique-nique, quatre pommes, s’il vous plaît.'],
      ['Voici les pommes. Autre chose ?', 'Oui, deux tomates, merci.']],
  }],
  ['delf-a1s-po-006', 'Offrir un guide de Berne à une personne d’un pays voisin', {
    task: 'choisir un guide de Berne avec des photos et demander un paquet cadeau',
    echanges: [['Bonjour. Quel livre cherchez-vous ?', 'Un guide de Berne pour mon amie d’Autriche. Je voudrais beaucoup de photos.'],
      ['Ce guide montre la vieille ville.', 'Je le prends. Vous pouvez faire un paquet cadeau ?']],
  }],
  ['delf-a1s-po-017', 'Acheter deux places pour un concert en Suisse avec un visiteur italien', {
    task: 'acheter deux places de concert à Lausanne pour vous et votre ami qui vient d’Italie, puis demander l’heure',
    echanges: [['Bonjour. Combien de places voulez-vous ?', 'Deux places, s’il vous plaît. Je viens avec un ami qui arrive d’Italie.'],
      ['Voici vos billets pour le concert.', 'Merci. Le concert commence à quelle heure ?']],
  }],
  ['tcf-a0a1-po-img-au-commissariat', 'Signaler un portefeuille perdu pendant une visite en Allemagne', {
    task: 'décrire un portefeuille perdu pendant votre trajet depuis la Suisse et dire le dernier lieu où vous l’avez vu',
    echanges: [['Bonjour. Qu’avez-vous perdu ?', 'Mon portefeuille noir. Je suis arrivée de Suisse ce matin.'],
      ['Où l’avez-vous vu pour la dernière fois ?', 'À la gare, près du kiosque.']],
  }],
]

export const voisinsSequences: Readonly<Record<string, Scenario>> = {
  'pont-allemagne': {
    titre: 'Traverser le Rhin à pied entre deux pays',
    consigne: 'Indiquez à votre partenaire le pays de départ et le pays d’arrivée.',
    task: 'dire de quel côté du pont vous êtes et où vous allez à pied',
    lieu: 'sur la rive du Rhin à Rheinfelden', eleve: 'une personne qui suit le plan', interlocuteur: 'une personne qui marche avec vous',
    description: 'D’abord, deux personnes regardent un plan du côté suisse. Ensuite, elles suivent le Rhin jusqu’au pont. Puis, elles regardent la carte sur l’autre rive. À la fin, elles font une pause sur un banc en Allemagne.',
    echanges: [['On part de quel pays ?', 'On part de Suisse. Le pont est devant nous.'],
      ['Dans quel pays arrive-t-on à pied ?', 'En Allemagne. On peut s’asseoir au bord du Rhin.']],
  },
  'bus-vaduz': {
    titre: 'Rejoindre Vaduz en changeant de bus',
    consigne: 'Dites dans quelle ville les voyageuses changent de bus, puis où elles arrivent.',
    task: 'vérifier le changement de bus à Schaan et situer Vaduz au Liechtenstein',
    lieu: 'près des bus à Buchs', eleve: 'une personne qui prépare le trajet', interlocuteur: 'une autre personne du groupe',
    description: 'D’abord, deux femmes arrivent aux arrêts de bus de Buchs. Ensuite, elles regardent le trajet sur un plan et montent dans le premier bus. Puis, elles descendent à Schaan et cherchent le bus pour Vaduz. À la fin, elles arrivent à Vaduz et regardent la colline.',
    echanges: [['On va à Vaduz avec le même bus ?', 'Non. On descend à Schaan et on change de bus.'],
      ['Vaduz est dans quel pays ?', 'Au Liechtenstein. Nous partons de Suisse.']],
  },
  'rencontre-autriche': {
    titre: 'Retrouver une amie au bord du lac en Autriche',
    consigne: 'Racontez le trajet, puis expliquez où a lieu le rendez-vous à Bregenz.',
    task: 'annoncer votre arrivée en Autriche et préciser le rendez-vous au bord du lac',
    lieu: 'à la sortie vers le lac de la gare de Bregenz', eleve: 'une personne qui arrive de Suisse', interlocuteur: 'votre amie à Bregenz',
    description: 'D’abord, deux personnes regardent le trajet dans la gare en Suisse. Ensuite, elles montent dans le train. Puis, elles sortent de la gare à Bregenz et se dirigent vers le lac. À la fin, elles retrouvent leur amie près d’un banc.',
    echanges: [['Tu es encore en Suisse ?', 'Non, je suis en Autriche. Je viens d’arriver à Bregenz.'],
      ['Où est-ce qu’on se retrouve ?', 'Près du banc au bord du lac. À tout de suite !']],
  },
}
