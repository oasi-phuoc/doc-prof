import { societeA2Oral, type SocieteA2Scene } from './a2-oral'

const scenes: readonly SocieteA2Scene[] = [
  {
    id: 'radiateur', titre: 'Faire vérifier un radiateur froid', image: 'societe/po/a2/logement-radiateur.webp',
    description: 'Un habitant montre le radiateur sous la fenêtre. Une technicienne se penche pour regarder la vanne.',
    lieu: 'dans la chambre du logement', candidat: 'le locataire qui a signalé le problème', interlocuteur: 'la technicienne',
    tache: 'expliquer depuis quand le radiateur reste froid et demander si vous devez laisser quelqu’un entrer à nouveau',
    dialogue: [
      ['Depuis quand ce radiateur ne chauffe-t-il plus ?', 'Depuis mardi soir. Le salon est chaud, mais cette chambre reste froide.'],
      ['Je vais vérifier la vanne. Si je dois commander une pièce, je reviendrai.', 'D’accord. Est-ce que je dois être à la maison lors du prochain passage ?'],
    ],
  },
  {
    id: 'etat-entree', titre: 'Faire noter une marque dans l’état des lieux', image: 'societe/po/a2/logement-etat-des-lieux.webp',
    description: 'Dans un appartement presque vide, une personne montre le bas du mur. L’autre prend des notes sur un support.',
    lieu: 'pendant l’état des lieux d’entrée', candidat: 'la nouvelle locataire', interlocuteur: 'le représentant de la régie',
    tache: 'montrer un défaut déjà présent et vérifier qu’il figure sur le document avant la remise des clés',
    dialogue: [
      ['Avez-vous remarqué quelque chose dans cette pièce ?', 'Oui, il y a une marque sous la fenêtre. Elle était déjà là quand nous sommes entrés. Pouvez-vous la noter ?'],
      ['J’indique exactement où elle se trouve.', 'Merci. Est-ce que je peux relire cette partie du document avant de recevoir les clés ?'],
    ],
  },
  {
    id: 'tour-arrosage', titre: 'Partager l’arrosage de la cour', image: 'societe/po/a2/logement-jardin-partage.webp',
    description: 'Deux voisins discutent près d’un carré de jardin. L’une tient un arrosoir et l’autre indique le robinet.',
    lieu: 'dans le jardin commun', candidat: 'une habitante qui veut aider', interlocuteur: 'un voisin qui s’occupe du jardin',
    tache: 'discuter de l’organisation de l’arrosage et convenir d’un jour où vous pouvez remplacer le voisin',
    dialogue: [
      ['Je ne pourrai pas arroser vendredi. Tu pourrais t’en occuper ?', 'Oui, je peux passer après 18 h. Où se trouve le robinet ?'],
      ['Juste derrière cette jardinière. Remets l’arrosoir sous l’abri après.', 'Entendu. Si la terre est encore humide, je te préviendrai et je n’arroserai pas.'],
    ],
  },
  {
    id: 'logement-sans-marche', titre: 'Repérer une entrée sans marche avant la visite', image: 'societe/po/a2/logement-visite-accessible.webp',
    description: 'Une visiteuse en fauteuil discute avec une personne qui montre un accès à côté de l’entrée principale.',
    lieu: 'devant l’immeuble à visiter', candidat: 'la visiteuse', interlocuteur: 'la personne qui présente le logement',
    tache: 'vérifier par quelle porte vous pouvez entrer et demander si le trajet jusqu’à l’appartement est accessible',
    dialogue: [
      ['Nous pouvons passer par la porte latérale. Ça vous convient ?', 'Oui, merci. Y a-t-il une marche après cette porte ou peut-on aller jusqu’à l’ascenseur au même niveau ?'],
      ['Le trajet jusqu’à l’ascenseur est sans marche.', 'Très bien. Pour sortir dans la cour ensuite, est-ce que je peux reprendre le même chemin ?'],
    ],
  },
  {
    id: 'eau-escalier', titre: 'Réagir à de l’eau sur une marche', image: 'grammaire/communication/imparfait-ou-pc-03-deux-voisins-devant-de-leau-dans-lescalier.webp',
    description: 'Deux voisins parlent dans le hall, près de l’escalier. L’un montre de l’eau sur une marche.',
    lieu: 'au pied de l’escalier', candidat: 'un voisin qui vient de voir l’eau', interlocuteur: 'une autre habitante',
    tache: 'indiquer le lieu exact du problème et vous répartir les démarches pour avertir les habitants et la régie',
    dialogue: [
      ['Qu’est-ce que vous avez vu ?', 'Il y a de l’eau sur la première marche. Je ne sais pas d’où elle vient. Je vais prévenir la régie.'],
      ['Je peux avertir les personnes qui descendent.', 'Bonne idée. Je leur dirai de garder le passage libre en attendant.'],
    ],
  },
  {
    id: 'ouvriers-entree', titre: 'Accueillir des ouvriers dans les parties communes', image: 'grammaire/communication/e2-05-une-femme-accueille-des-ouvriers-devant-son-immeuble.webp',
    description: 'Des habitants parlent à des ouvriers qui arrivent à l’entrée de l’immeuble avec leurs outils.',
    lieu: 'à la porte de l’immeuble', candidat: 'une habitante qui reçoit l’équipe', interlocuteur: 'la responsable des travaux',
    tache: 'montrer l’accès à la zone à réparer et demander comment l’équipe maintient l’entrée ouverte aux résidents',
    dialogue: [
      ['Bonjour, c’est ici qu’on doit réparer le mur ?', 'Oui, les dommages sont après la porte du fond. Est-ce que l’entrée principale restera ouverte ?'],
      ['Oui. Nous commençons au fond et gardons le passage devant la porte libre.', 'Merci, je vais avertir les autres habitants pour qu’ils continuent d’utiliser cette entrée.'],
    ],
  },
  {
    id: 'comparer-deux-pieces', titre: 'Comparer deux chambres pour une colocation', image: 'grammaire/communication/f10-05-deux-personnes-consultent-une-feuille-de-logements.webp',
    description: 'Deux personnes examinent une feuille avec des photos de logements. L’une montre une des photos.',
    lieu: 'au moment de choisir un logement à visiter', candidat: 'une personne qui cherche une chambre', interlocuteur: 'une future colocataire',
    tache: 'expliquer vos priorités, comparer la lumière et le calme de deux chambres, puis proposer un choix à visiter',
    dialogue: [
      ['La chambre sur rue est plus grande. Qu’est-ce que tu en penses ?', 'Je travaille souvent à la maison. Je préfère la petite chambre sur cour si elle est plus calme.'],
      ['Elle est plus calme, mais moins lumineuse.', 'Allons quand même la voir ce samedi. Je pourrais mettre mon bureau près de la fenêtre.'],
    ],
  },
  {
    id: 'cartons-passage', titre: 'Trouver une place pour les cartons', image: 'grammaire/communication/futur-proche-01-deux-femmes-parlent-pres-des-cartons-de-demenagement.webp',
    description: 'Deux femmes se parlent dans une pièce près de plusieurs cartons empilés.',
    lieu: 'dans un logement lors de l’emménagement', candidat: 'une personne qui vient d’emménager', interlocuteur: 'une personne qui aide',
    tache: 'repérer les cartons à ouvrir aujourd’hui et indiquer où placer les autres pour libérer le passage',
    dialogue: [
      ['On met tous les cartons dans le couloir ?', 'Je préfère garder le couloir libre. Mets ceux de la cuisine près de l’évier, je vais les ouvrir ce soir.'],
      ['Et les cartons de vêtements ?', 'La chambre est libre. On peut les poser contre le mur pour garder le chemin jusqu’à la porte.'],
    ],
  },
  {
    id: 'accueillir-voisine', titre: 'Souhaiter la bienvenue à une nouvelle voisine', image: 'grammaire/communication/description-physique-05-deux-femmes-saccueillent-dans-un-hall.webp',
    description: 'Deux personnes se saluent dans un hall. L’une vient d’arriver avec une valise.',
    lieu: 'dans le hall de l’immeuble', candidat: 'une habitante du bâtiment', interlocuteur: 'la nouvelle voisine',
    tache: 'vous présenter, indiquer les boîtes aux lettres et expliquer à qui demander de l’aide pour le badge',
    dialogue: [
      ['Bonjour, je viens d’arriver. Je cherche la boîte aux lettres de mon appartement.', 'Bienvenue ! J’habite au deuxième étage. Les boîtes sont derrière la porte vitrée, à droite.'],
      ['Merci. Mon badge n’ouvre pas cette porte.', 'La concierge est à la loge l’après-midi. Elle pourra vous aider. Je peux vous montrer où elle se trouve.'],
    ],
  },
  {
    id: 'annonce-charges', titre: 'Comprendre ce qui est compris dans le loyer', image: 'grammaire/communication/k2-02-un-homme-examine-une-annonce-de-logement.webp',
    description: 'Deux adultes consultent une annonce de logement sur papier. Une personne montre un détail à l’autre.',
    lieu: 'avant de décider de visiter le logement', candidat: 'une personne intéressée par l’annonce', interlocuteur: 'la personne qui présente l’annonce',
    tache: 'demander ce qui est compris dans le prix, vérifier si le chauffage est à part et reformuler le coût annoncé',
    dialogue: [
      ['Le logement vous intéresse ?', 'Oui. Sur l’annonce, je vois 1 180 francs plus 90 francs de charges. Qu’est-ce que ces charges couvrent ?'],
      ['Dans ce document, les charges de 90 francs couvrent le chauffage et l’eau.', 'Si j’ai bien compris, le total annoncé est de 1 270 francs avec le chauffage et l’eau. C’est bien cela ?'],
    ],
  },
  {
    id: 'monter-meuble', titre: 'Organiser le montage d’un meuble entre proches', image: 'grammaire/communication/j1-10-un-homme-assemble-un-meuble-dans-un-salon.webp',
    description: 'Plusieurs adultes montent un meuble dans un salon. Une personne suit les instructions pendant que les autres tiennent les pièces.',
    lieu: 'dans le salon d’un nouveau logement', candidat: 'une personne qui vient d’emménager', interlocuteur: 'une personne qui aide au montage',
    tache: 'demander de l’aide sur une étape précise et décider comment déplacer le meuble sans bloquer la porte',
    dialogue: [
      ['On peut poser le meuble le long de la porte ?', 'Pas encore. D’abord, peux-tu tenir le côté droit pendant que je fixe la tablette ?'],
      ['La tablette tient. On le déplace maintenant ?', 'Oui. Prenons-le ensemble par les deux côtés et posons-le contre le mur pour garder la porte libre.'],
    ],
  },
  {
    id: 'chaise-salle-commune', titre: 'Prévenir qu’une chaise est abîmée', image: 'grammaire/communication/j1-04-un-homme-repare-une-chaise-avec-un-tournevis.webp',
    description: 'Dans un atelier, plusieurs personnes observent un adulte qui travaille sur une chaise avec un outil.',
    lieu: 'lors d’un atelier de réparation', candidat: 'une personne qui a apporté une chaise de la salle commune', interlocuteur: 'une personne bénévole à l’atelier',
    tache: 'expliquer le problème de la chaise, demander quand la reprendre et prévenir le groupe avant de la remettre en circulation',
    dialogue: [
      ['Qu’est-ce qui ne va pas avec la chaise ?', 'Le pied bouge et la chaise est instable. Elle vient de la salle commune. Quand pourra-t-on la reprendre ?'],
      ['Je pourrai vérifier la réparation en fin d’après-midi.', 'Très bien. Je préviens les voisins de laisser cette chaise ici jusque-là.'],
    ],
  },
  {
    id: 'boite-livres-voisins', titre: 'Choisir une place pour une boîte à livres', image: 'tcf/co/scenes/delf-actif/scenario-b1-enquete-boites-livres.png',
    description: 'Deux personnes discutent dehors sur une place. L’une tient un carnet.',
    lieu: 'dans la cour du quartier', candidat: 'une personne qui donne son avis sur la boîte à livres', interlocuteur: 'une personne qui prend des notes',
    tache: 'proposer un endroit accessible pour la boîte et expliquer pourquoi vous écartez un autre emplacement',
    dialogue: [
      ['Où pourrait-on mettre la boîte à livres ?', 'Près du banc, à côté de l’entrée de la cour. On la verra en rentrant.'],
      ['Et devant la porte de l’immeuble ?', 'Je préfère éviter cet endroit. Il faut laisser la place aux personnes qui passent avec une poussette ou un fauteuil.'],
    ],
  },
]

export function logementOral(theme: string) {
  return societeA2Oral('logement', theme, scenes)
}
