import type { Reference, Scenario } from './oral-bank'

export const cantonsReferences: readonly Reference[] = [
  ['tcf-a0a1-po-img-a-la-gare', 'Choisir un billet pour Delémont dans le Jura', {
    task: 'dire au guichet que vous allez à Delémont et vérifier le canton de destination',
    echanges: [['Quel billet souhaitez-vous ?', 'Un billet pour Delémont, s’il vous plaît.'],
      ['Voici votre billet.', 'Merci. Delémont est le chef-lieu du Jura ?']],
  }],
  ['tcf-a0a1-po-img-controle-train', 'Montrer son billet et vérifier que Sion est le prochain arrêt', {
    task: 'montrer votre billet pour Sion et demander quand le train arrive dans cette ville du Valais',
    echanges: [['Votre billet, s’il vous plaît.', 'Le voici. Je vais à Sion, dans le canton du Valais.'],
      ['Votre billet est bon.', 'Merci. Le train s’arrête à Sion dans combien de minutes ?']],
  }],
  ['tcf-a0a1-po-img-arret-de-bus', 'Demander le bus pour une autre ville du Jura', {
    task: 'demander quel bus va à Porrentruy et dire que vous restez dans le canton du Jura',
    echanges: [['Vous cherchez quelle ville ?', 'Je cherche le bus pour Porrentruy. C’est dans le Jura ?'],
      ['Oui. Regardez le panneau de cet arrêt.', 'Merci. À quelle heure passe le prochain bus ?']],
  }],
  ['tcf-a0a1-po-img-formulaire-admin', 'Écrire Liestal et Bâle-Campagne sur un formulaire', {
    task: 'demander dans quelles cases écrire Liestal comme ville et BL comme sigle cantonal',
    echanges: [['Vous habitez dans quelle ville ?', 'J’habite à Liestal. J’écris ce nom dans la première case ?'],
      ['Oui. Il y a une autre case pour le sigle du canton.', 'C’est BL pour Bâle-Campagne, c’est bien ça ?']],
  }],
  ['delf-a1s-po-022', 'Distinguer deux destinations pour des cartes postales', {
    task: 'acheter deux cartes et donner les sigles de Lausanne et de Sion pour les distinguer',
    echanges: [['Vous envoyez vos cartes dans quelles villes ?', 'Une carte à Lausanne, dans le canton de Vaud. L’autre à Sion, dans le Valais.'],
      ['Vous voulez les deux cartes et les timbres ?', 'Oui. Je note VD pour la première et VS pour la seconde.']],
  }],
  ['delf-a1v-po-006', 'Demander un livre illustré sur le canton de Berne', {
    task: 'choisir un livre facile sur Berne et demander si la carte du livre montre aussi Bienne',
    echanges: [['Bonjour. Quel livre cherchez-vous ?', 'Un livre facile sur le canton de Berne, avec une carte.'],
      ['Vous pouvez regarder celui-ci.', 'Merci. Est-ce que Bienne est sur la carte ?']],
  }],
  ['delf-a1v-po-007', 'Donner la ville et le canton pour une livraison à Zurich', {
    task: 'choisir une chaise et indiquer les repères de livraison en ville de Zurich',
    echanges: [['Vous prenez cette chaise ?', 'Oui. Vous pouvez la livrer à Zurich ?'],
      ['Précisez la ville et le canton pour la livraison.', 'La ville est Zurich et le canton est Zurich aussi. Le sigle est ZH.']],
  }],
  ['delf-a1v-po-010', 'Indiquer dans quel canton se trouve Montreux à l’heure du repas', {
    task: 'commander un plat à Montreux et préciser le nom du canton à une personne qui voyage avec vous',
    echanges: [['Vous avez choisi ?', 'Oui, le plat du jour, s’il vous plaît. Nous faisons une pause à Montreux.'],
      ['Et vous continuez votre visite après le repas ?', 'Oui, nous restons dans le canton de Vaud.']],
  }],
  ['delf-a1v-po-011', 'Préciser à la réception la ville où vous dormez après Nyon', {
    task: 'réserver à Genève deux nuits après un trajet depuis Nyon et dire que vous avez changé de canton',
    echanges: [['Bonjour. Vous venez d’où ?', 'J’arrive de Nyon, dans le canton de Vaud. Je voudrais deux nuits ici.'],
      ['Oui, vous pouvez dormir à Genève.', 'Merci. Je reste donc dans le canton de Genève ce week-end.']],
  }],
  ['delf-a1v-po-012', 'Attendre à la piscine de Fribourg une personne venue de Bulle', {
    task: 'acheter deux entrées à Fribourg et rappeler que votre ami vient d’une autre ville du même canton',
    echanges: [['Vous voulez combien de billets ?', 'Deux, s’il vous plaît. Mon ami vient de Bulle.'],
      ['Il peut vous retrouver devant la piscine.', 'Très bien. Il vient jusqu’à Fribourg, dans le même canton.']],
  }],
  ['delf-a1v-po-013', 'Donner le canton de Bienne lors d’une inscription', {
    task: 'vous inscrire à un loisir à Bienne et nommer le canton que vous inscrivez sur la fiche',
    echanges: [['Vous habitez dans quelle ville ?', 'À Bienne. Je veux m’inscrire à l’activité du mercredi.'],
      ['Oui. Indiquez aussi votre canton.', 'Berne. J’écris BE sur la fiche.']],
  }],
  ['delf-a1v-po-015', 'Repérer le camping valaisan sur une carte', {
    task: 'demander une place de camping en Valais et indiquer quel sigle chercher sur la carte',
    echanges: [['Bonjour. Vous cherchez une place pour une tente ?', 'Oui, dans ce camping. Il est bien dans le canton du Valais ?'],
      ['Oui. Le camping est sur cette carte.', 'Merci. Je prends la carte avec le sigle VS.']],
  }],
  ['delf-a1v-po-016', 'Vérifier l’adresse d’un théâtre genevois', {
    task: 'acheter un billet et s’assurer que la salle est à Genève, dans le canton GE',
    echanges: [['Pour quel jour voulez-vous un billet ?', 'Pour mardi, s’il vous plaît. La pièce est dans quelle ville ?'],
      ['À Genève. L’adresse est sur le billet.', 'Merci. Je note Genève avec le sigle GE.']],
  }],
  ['delf-a1s-po-005', 'Choisir les couleurs d’une carte des cantons à Sion', {
    task: 'acheter des crayons pour une carte et dire quelles couleurs vous mettez sur le Valais et Vaud',
    echanges: [['Vous cherchez quoi pour votre cours ?', 'Un crayon rouge pour le Valais et un crayon vert pour Vaud.'],
      ['Voici les deux crayons.', 'Merci. Je note VS en rouge et VD en vert.']],
  }],
  ['delf-a1s-po-008', 'Choisir à Vevey un souvenir portant la bonne ville', {
    task: 'acheter un souvenir à Vevey et indiquer la ville et le canton à la personne qui le reçoit',
    echanges: [['Une grande ou une petite boîte de chocolat ?', 'Une petite boîte. Je voudrais aussi écrire le lieu du cadeau.'],
      ['Vous pouvez mettre Vevey sur la carte.', 'Merci. J’écris Vevey, dans le canton de Vaud.']],
  }],
  ['delf-a1s-po-014', 'Vérifier dans quel canton se trouve le musée de Bâle', {
    task: 'demander au guichet si ce musée se trouve dans Bâle-Ville et prendre un billet',
    echanges: [['Bonjour. Vous voulez un billet pour l’exposition ?', 'Oui, s’il vous plaît. Le musée est dans le canton de Bâle-Ville ?'],
      ['Oui, dans le canton BS. Voici votre billet.', 'Merci. Sur mon plan, je choisis la carte BS.']],
  }],
  ['delf-a1s-po-018', 'Indiquer sa ville à l’accueil d’un club de Neuchâtel', {
    task: 'dire où vous habitez, préciser le sigle NE et choisir un jour pour essayer le club',
    echanges: [['Vous habitez à Neuchâtel ?', 'Oui, dans la ville de Neuchâtel. Le canton est NE.'],
      ['Quand voulez-vous venir au club ?', 'Samedi matin, si c’est possible.']],
  }],
  ['delf-a1s-po-023', 'Acheter des billets pour aller de Lausanne à Renens', {
    task: 'donner deux villes vaudoises au guichet et acheter les titres pour votre famille',
    echanges: [['D’où partez-vous et où allez-vous ?', 'On part de Lausanne et on va à Renens. Les deux villes sont dans le canton de Vaud.'],
      ['Combien de billets voulez-vous ?', 'Trois, s’il vous plaît.']],
  }],
  ['delf-a1s-po-025', 'Demander un document sur les communes genevoises', {
    task: 'demander une carte du canton à la médiathèque et retrouver le nom de Carouge',
    echanges: [['Bonjour. Quel document cherchez-vous ?', 'Une carte du canton de Genève. Vous avez une carte avec les communes ?'],
      ['Oui. Voici la carte. Quelle commune cherchez-vous ?', 'Carouge. Je voudrais la trouver sur cette carte.']],
  }],
  ['delf-a1s-po-024', 'Choisir deux vélos et repérer une autre ville du même canton', {
    task: 'louer deux vélos à Neuchâtel et vérifier où se trouve Colombier sur le plan',
    echanges: [['Bonjour. Deux vélos de ville pour la promenade ?', 'Oui, merci. On veut aller de Neuchâtel à Colombier.'],
      ['Les deux lieux sont dans le canton de Neuchâtel.', 'Merci. Vous pouvez montrer Colombier sur le plan ?']],
  }],
]

export const cantonsSequences: Readonly<Record<string, Scenario>> = {
  'expo-bellinzone': {
    titre: 'Préparer une affiche sur la ville de Bellinzone',
    consigne: 'Dites où la photo a été prise et indiquez le canton sur la carte.',
    task: 'présenter la photo de Bellinzone et expliquer que la ville est le chef-lieu du Tessin',
    lieu: 'dans la salle de classe devant l’affiche', eleve: 'une personne qui présente l’affiche', interlocuteur: 'une personne de la classe',
    description: 'D’abord, deux femmes prennent une photo du château à Bellinzone. Ensuite, elles regardent la photo et une carte. Puis, elles accrochent la photo près de la carte. À la fin, elles présentent leur affiche à la classe.',
    echanges: [['Dans quelle ville est le château ?', 'À Bellinzone. C’est le chef-lieu du Tessin.'],
      ['Quel est le sigle du Tessin ?', 'TI. Voici le canton sur la carte.']],
  },
  'voyage-yverdon': {
    titre: 'Reconnaître le canton d’arrivée à Yverdon-les-Bains',
    consigne: 'Nommez le canton de départ et le canton d’arrivée du trajet.',
    task: 'montrer le trajet de Neuchâtel à Yverdon-les-Bains et dire que vous arrivez dans le canton de Vaud',
    lieu: 'à la gare de départ, devant le plan', eleve: 'une personne qui prend le train', interlocuteur: 'une autre personne qui voyage avec vous',
    description: 'D’abord, deux personnes regardent le plan à la gare de Neuchâtel. Ensuite, elles voyagent en train. Puis, elles sortent de la gare d’Yverdon-les-Bains. À la fin, elles regardent le château sur la place.',
    echanges: [['On part de Neuchâtel. On va dans le même canton ?', 'Non. Nous allons à Yverdon-les-Bains.'],
      ['Yverdon-les-Bains est dans quel canton ?', 'Dans le canton de Vaud, VD.']],
  },
  'colis-coire': {
    titre: 'Vérifier une destination pour un colis à Coire',
    consigne: 'Racontez la préparation du colis et indiquez le nom du canton au guichet.',
    task: 'expliquer que Coire et Chur sont deux noms de la même ville et confirmer le sigle GR',
    lieu: 'à la poste avec votre colis', eleve: 'une personne qui envoie un colis', interlocuteur: 'une employée de la poste',
    description: 'D’abord, deux personnes préparent l’adresse d’un colis à la maison. Ensuite, elles emportent le colis à la poste. Puis, elles le donnent à l’employée. À la fin, elles regardent leur reçu devant la poste.',
    echanges: [['Dans quelle ville va le colis ?', 'À Coire. Sur l’adresse, on lit aussi Chur.'],
      ['Quel canton voulez-vous indiquer ?', 'Les Grisons. Le sigle est GR.']],
  },
}
