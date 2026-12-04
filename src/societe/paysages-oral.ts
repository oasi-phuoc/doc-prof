import type { Reference, Scenario } from './oral-bank'

export const paysagesReferences: readonly Reference[] = [
  ['delf-a1v-po-003', 'Choisir des gants pour voir la neige dans les Alpes', {
    task: 'demander des gants et un bonnet pour une sortie dans les Alpes en hiver',
    echanges: [['Vous cherchez des gants pour la ville ?', 'Pour une sortie dans les Alpes. Il y a de la neige.'],
      ['Ceux-ci sont chauds. Vous voulez aussi un bonnet ?', 'Oui, le bonnet bleu, s’il vous plaît.']],
  }],
  ['delf-a1v-po-004', 'Repérer les légumes cultivés sur le Plateau', {
    task: 'acheter des légumes au marché et demander où ils poussent',
    echanges: [['Bonjour. Vous avez choisi ?', 'Je voudrais des tomates. Elles poussent où ?'],
      ['Dans la plaine, près d’ici. Vous voulez aussi des carottes ?', 'Oui. Je voudrais goûter les légumes du Plateau.']],
  }],
  ['delf-a1v-po-006', 'Trouver un livre illustré sur les montagnes', {
    task: 'demander un livre facile à lire pour reconnaître les paysages des Alpes',
    echanges: [['Quel livre cherchez-vous ?', 'Un livre avec des images des Alpes, s’il vous plaît.'],
      ['Voici un petit livre. Il y a une image sur chaque page.', 'Merci, je préfère celui-ci. Les images montrent bien les montagnes.']],
  }],
  ['delf-a1v-po-008', 'Préparer un carnet de croquis du Jura', {
    task: 'acheter le nécessaire pour dessiner des arbres et une vallée pendant une sortie',
    echanges: [['Bonjour. Qu’est-ce qu’il vous faut ?', 'Un carnet et des crayons pour dessiner dans le Jura.'],
      ['Un grand carnet ou un petit ?', 'Un petit. Je veux dessiner des arbres et une vallée.']],
  }],
  ['delf-a1v-po-009', 'Essayer des chaussures pour le chemin plat', {
    task: 'expliquer la forme du chemin sur le Plateau avant de choisir des chaussures',
    echanges: [['Vous allez marcher en montagne ?', 'Je vais marcher sur le Plateau. Le chemin est plat.'],
      ['Vous voulez essayer ces chaussures bleues ?', 'Oui, je cherche des chaussures légères.']],
  }],
  ['delf-a1v-po-010', 'Déjeuner après avoir vu les collines du Plateau', {
    task: 'commander un plat et raconter en une phrase ce que vous avez vu en chemin',
    echanges: [['Vous voulez commander maintenant ?', 'Oui, je voudrais le rösti. J’ai faim après la promenade.'],
      ['Où avez-vous marché ?', 'Sur le Plateau. J’ai vu des champs entre les collines.']],
  }],
  ['delf-a1v-po-011', 'Préciser la vue souhaitée pour deux nuits à Saanen', {
    task: 'réserver deux nuits à Saanen et demander une chambre avec vue sur les montagnes',
    echanges: [['Vous restez combien de nuits à Saanen ?', 'Deux nuits. On peut voir les montagnes depuis la chambre ?'],
      ['Oui, j’ai une chambre de ce côté.', 'Merci. Je réserve cette chambre.']],
  }],
  ['delf-a1v-po-013', 'S’inscrire au dessin avant une sortie de paysage', {
    task: 'choisir le dessin au centre de loisirs et dire quel paysage vous voulez dessiner',
    echanges: [['Vous voulez faire du tennis ou du dessin ?', 'Du dessin. Je veux dessiner une forêt du Jura.'],
      ['Je peux vous inscrire ici.', 'Merci. Je prends mon carnet pour la sortie.']],
  }],
  ['delf-a1v-po-015', 'Demander une place de camping sur un terrain plat', {
    task: 'choisir une place près des douches et vérifier si le terrain est plat',
    echanges: [['Voici le plan du camping. Où voulez-vous mettre la tente ?', 'Près des douches. Le terrain est plat de ce côté ?'],
      ['Oui, les places sont plates près de la piscine.', 'Très bien. Je prends une place de ce côté.']],
  }],
  ['tcf-a0a1-po-img-a-la-gare', 'Acheter un billet vers le Plateau de Diesse', {
    task: 'prendre un billet de train pour La Neuveville et vérifier où changer pour le bus',
    echanges: [['Bonjour, vous allez où ?', 'Un billet pour La Neuveville. Ensuite, je vais sur le Plateau de Diesse.'],
      ['Le bus part près de la gare de La Neuveville.', 'Parfait, je termine le trajet en bus.']],
  }],
  ['tcf-a0a1-po-img-arret-de-bus', 'Demander l’arrêt pour aller voir le Jura', {
    task: 'montrer votre plan et demander à quel arrêt descendre pour la balade à Sainte-Croix',
    echanges: [['Vous cherchez un arrêt ?', 'Oui, je veux marcher dans le Jura. Je descends où à Sainte-Croix ?'],
      ['Descendez à la gare. Le chemin commence près de là.', 'Merci, je marque la gare sur mon plan.']],
  }],
  ['tcf-a0a1-po-img-au-cafe', 'Raconter une promenade au bord des champs au café', {
    task: 'commander une glace et indiquer à la serveuse ce qui vous a plu dans la promenade',
    echanges: [['Bonjour, vous désirez ?', 'Une glace, s’il vous plaît. Je viens de marcher sur le Plateau.'],
      ['Vous avez aimé la balade ?', 'Oui, j’aime les chemins entre les champs.']],
  }],
  ['tcf-a0a1-po-img-au-cinema', 'Prendre deux billets pour un film sur un glacier', {
    task: 'demander des billets pour le film et identifier ce que le film montre dans les Alpes',
    echanges: [['Pour quel film voulez-vous deux billets ?', 'Le film sur le glacier dans les Alpes, s’il vous plaît.'],
      ['La séance commence dans dix minutes.', 'Très bien. Je veux voir la glace de près dans le film.']],
  }],
  ['tcf-a0a1-po-img-a-l-ecole', 'Expliquer un retard après une sortie dans le Jura', {
    task: 'expliquer pourquoi vous êtes en retard, montrer le message et nommer le lieu de la sortie',
    echanges: [['Pourquoi arrives-tu en retard ?', 'Le bus de la sortie dans le Jura est en retard. Voici le message.'],
      ['Vous étiez où ?', 'À Sainte-Croix. Nous avons marché dans la forêt.']],
  }],
  ['delf-a1s-po-002', 'Choisir un sac pour une sortie en montagne', {
    task: 'choisir un sac qui peut contenir de l’eau et un vêtement chaud',
    echanges: [['À quoi va servir le sac ?', 'Je monte dans les Alpes. Je prends de l’eau et une veste chaude.'],
      ['Ce sac noir est assez grand. Vous voulez l’essayer ?', 'Oui, je voudrais le porter avant de choisir.']],
  }],
  ['delf-a1s-po-008', 'Rapporter un souvenir d’une journée à Lavaux', {
    task: 'acheter un petit cadeau au bord du lac et expliquer le paysage que vous avez vu',
    echanges: [['Vous voulez la grande ou la petite boîte ?', 'La petite, s’il vous plaît. C’est un souvenir de Lavaux.'],
      ['Qu’avez-vous vu là-haut ?', 'Des vignes sur la pente et le Léman en bas.']],
  }],
  ['delf-a1s-po-014', 'Voir des tableaux de paysages au musée', {
    task: 'demander dans quelle salle on trouve les tableaux de paysages puis acheter un billet',
    echanges: [['Bonjour. Vous cherchez une salle ?', 'Oui, je veux voir les tableaux qui montrent la Suisse.'],
      ['Les paysages sont dans la salle à droite.', 'Un billet, s’il vous plaît. Je commence par les tableaux des Alpes.']],
  }],
  ['delf-a1s-po-016', 'Préférer la visite de Berne à une sortie en bateau', {
    task: 'comparer les deux propositions et choisir une visite de ville sur le Plateau',
    echanges: [['Vous préférez le bateau ou la visite de la vieille ville ?', 'La vieille ville, s’il vous plaît. Je veux visiter Berne.'],
      ['La visite part de l’office du tourisme.', 'Merci. Aujourd’hui, je reste sur le Plateau.']],
  }],
  ['delf-a1s-po-023', 'Acheter des titres de transport pour aller au pied du Gurten', {
    task: 'prendre un titre pour les quatre personnes et vérifier où commence la montée',
    echanges: [['Combien de personnes voyagent ?', 'Quatre. Nous allons au pied du Gurten.'],
      ['Descendez à l’arrêt Gurtenbahn.', 'Merci. La montée commence près de l’arrêt ?']],
  }],
  ['delf-a1s-po-024', 'Louer deux vélos pour une balade sur terrain plat', {
    task: 'choisir deux vélos adaptés à une sortie le long des champs du Plateau',
    echanges: [['Vous voulez deux VTT ?', 'Non, deux vélos de ville. Notre chemin le long des champs est plat.'],
      ['Voici deux vélos de ville à votre taille.', 'Parfait. On les prend pour la balade sur le Plateau.']],
  }],
]

export const paysagesSequences: Readonly<Record<string, Scenario>> = {
  'verger-plateau': {
    titre: 'Découvrir un verger sur le Plateau',
    consigne: 'Racontez la visite du verger. Demandez ensuite quel fruit vous pouvez cueillir.',
    task: 'dire ce que vous voyez dans le verger et demander quoi faire avec le panier',
    lieu: 'près des pommiers dans le verger', eleve: 'une visiteuse', interlocuteur: 'la personne qui tient le verger',
    description: 'D’abord, deux femmes se rencontrent à l’entrée du verger. Ensuite, elles cueillent des pommes. Puis, elles apportent les pommes à la table. À la fin, elles goûtent des morceaux de pomme.',
    echanges: [['Qu’est-ce que vous voyez dans notre verger ?', 'Des pommiers. Je peux prendre des pommes ?'],
      ['Oui, prenez le panier. Que faites-vous après ?', 'Je pose le panier sur la table.']],
  },
  'belvedere-jura': {
    titre: 'Aller au belvédère du Creux du Van',
    consigne: 'Suivez les étapes de la promenade. Demandez le chemin du belvédère et dites ce que vous y voyez.',
    task: 'demander le chemin du belvédère et parler des falaises du Jura',
    lieu: 'au départ du sentier dans le Jura', eleve: 'une personne qui fait la promenade', interlocuteur: 'une personne qui connaît le chemin',
    description: 'D’abord, deux hommes regardent le plan au départ. Ensuite, ils marchent dans la forêt. Puis, ils regardent les falaises au belvédère. À la fin, ils regardent une photo à la table de pique-nique.',
    echanges: [['Quel lieu cherchez-vous ?', 'Le belvédère du Creux du Van. On passe dans la forêt ?'],
      ['Oui, puis regardez les falaises depuis le belvédère.', 'Merci. Je pourrai prendre une photo.']],
  },
  'telepherique-alpes': {
    titre: 'Monter au-dessus de Champéry en téléphérique',
    consigne: 'Racontez le trajet. Demandez où monter et expliquez ce que vous voyez depuis la cabine.',
    task: 'vérifier où prendre le téléphérique de Champéry et nommer le paysage visible en montant',
    lieu: 'au guichet du téléphérique', eleve: 'une personne qui prend le téléphérique', interlocuteur: 'une employée de la station',
    description: 'D’abord, deux personnes se renseignent au guichet. Ensuite, elles montent dans la cabine. Puis, elles regardent la vallée depuis le téléphérique. À la fin, elles observent les sommets depuis la terrasse.',
    echanges: [['Bonjour, vous voulez monter ?', 'Oui. Où est la cabine, s’il vous plaît ?'],
      ['Au bout du quai. Qu’est-ce que vous voulez voir ?', 'La vallée de Champéry et les sommets des Alpes.']],
  },
}
