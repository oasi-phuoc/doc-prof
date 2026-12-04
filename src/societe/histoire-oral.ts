import { societeA2Oral, type SocieteA2Scene } from './a2-oral'

const scenes: readonly SocieteA2Scene[] = [
  {
    id: 'lire-fac-simile', titre: 'Choisir entre un original et une copie',
    image: 'societe/po/a2/histoire-fac-simile.webp',
    description: 'Dans une salle d’archives, une archiviste présente un document manuscrit dans un grand dossier à un visiteur.',
    lieu: 'dans la salle de lecture des archives', candidat: 'une personne qui cherche la date du pacte', interlocuteur: 'une archiviste',
    tache: 'identifier la copie que vous pouvez consulter et demander comment retrouver la date du pacte',
    dialogue: [
      ['Bonjour, qu’aimeriez-vous consulter ?', 'Je travaille sur le pacte de 1291. Est-ce que la feuille devant moi est le document original ?'],
      ['C’est une reproduction. Vous pouvez la regarder de près.', 'Merci. Où puis-je voir la date si je ne lis pas le latin ?'],
    ],
  },
  {
    id: 'retrouver-bulletin', titre: 'Comprendre à quoi servait un bulletin',
    image: 'societe/po/a2/histoire-bulletin.webp',
    description: 'Deux personnes discutent devant une vitrine. On y voit une boîte de vote et des bulletins sous le verre.',
    lieu: 'devant une vitrine sur le droit de vote', candidat: 'une jeune visiteuse', interlocuteur: 'une aînée qui visite le musée',
    tache: 'identifier l’objet qui recevait les bulletins et demander ce qui a changé en 1971',
    dialogue: [
      ['Qu’est-ce que tu regardes dans cette vitrine ?', 'La boîte et les feuilles. On mettait le bulletin dans cette boîte pour voter ?'],
      ['Oui. La boîte s’appelle une urne.', 'Merci. En 1971, qu’est-ce qui a changé pour les femmes au niveau fédéral ?'],
    ],
  },
  {
    id: 'placer-date', titre: 'Placer la naissance du canton du Jura sur une frise',
    image: 'societe/po/a2/histoire-frise.webp',
    description: 'Une femme déplace une carte sur une frise posée sur la table. Le médiateur lui montre un emplacement.',
    lieu: 'à la table d’un atelier du musée', candidat: 'une personne qui construit une frise', interlocuteur: 'le médiateur de l’atelier',
    tache: 'placer la date de la création du canton du Jura et expliquer sa place par rapport à 1971',
    dialogue: [
      ['Quel événement figure sur la carte que vous avez choisie ?', 'La création du canton du Jura en 1979. Est-ce que je la place après 1971 ?'],
      ['Oui. Pourquoi l’avez-vous mise à droite ?', 'Parce que 1979 vient après 1971. Sur notre frise, la date la plus ancienne est à gauche.'],
    ],
  },
  {
    id: 'comparer-fontaine', titre: 'Retrouver une fontaine sur une photo ancienne',
    image: 'societe/po/a2/histoire-photo-ancienne.webp',
    description: 'Sur une place, un homme montre une photo. Une femme indique la fontaine en pierre, visible derrière eux.',
    lieu: 'près de la fontaine du village', candidat: 'une personne qui tient une photo ancienne', interlocuteur: 'une habitante du village',
    tache: 'montrer un détail commun à la photo et à la place et vérifier ce qui a changé autour',
    dialogue: [
      ['Est-ce que tu reconnais quelque chose sur ta photo ?', 'Oui. La fontaine a le même bassin rond. Est-ce que la maison derrière était déjà là ?'],
      ['Oui, mais elle n’avait pas de volets bleus avant.', 'D’accord. Je vais noter que la fontaine est restée et que les volets ont changé.'],
    ],
  },
  {
    id: 'recueillir-souvenir', titre: 'Demander la permission de garder un témoignage',
    image: 'societe/po/a2/histoire-temoignage.webp',
    description: 'Deux personnes se parlent à une table. Une photo et un petit enregistreur sont posés devant elles.',
    lieu: 'dans le local des archives du quartier', candidat: 'une personne qui recueille des souvenirs', interlocuteur: 'un habitant qui a apporté une photo',
    tache: 'demander son accord avant d’enregistrer et poser une question sur son ancien commerce',
    dialogue: [
      ['J’ai apporté une photo du magasin où je travaillais.', 'Merci. Est-ce que je peux enregistrer ce que vous allez me raconter pour le groupe ?'],
      ['Oui, c’est d’accord. Que voulez-vous savoir ?', 'À quoi ressemblait ce magasin quand vous avez commencé à y travailler ?'],
    ],
  },
  {
    id: 'explorer-relief', titre: 'Se repérer sur une maquette tactile',
    image: 'societe/po/a2/histoire-plan-relief.webp',
    description: 'Un visiteur tient une canne blanche et touche une maquette. La guide lui indique une partie de la ville en relief.',
    lieu: 'devant la maquette tactile du musée', candidat: 'une personne qui explore le plan avec les mains', interlocuteur: 'une guide du musée',
    tache: 'repérer la rivière sur la maquette et demander vers quelle porte mène la rue qui suit le mur',
    dialogue: [
      ['Que repérez-vous sous votre main ?', 'Je sens des maisons. Pourriez-vous me dire de quel côté se trouve la rivière ?'],
      ['La rivière est du côté de la fenêtre. Suivez le mur près de l’eau.', 'Je suis arrivé au bout du mur. Quelle porte est-ce que je touche ?'],
    ],
  },
  {
    id: 'retrouver-oeuvre', titre: 'Retrouver une œuvre pour prendre des notes',
    image: 'grammaire/communication/e2-04-un-visiteur-montre-un-billet-dans-une-galerie.webp',
    description: 'Dans une galerie, un homme montre un papier à une femme. Des paysages sont accrochés derrière eux.',
    lieu: 'dans la salle des paysages', candidat: 'une personne qui cherche l’œuvre indiquée sur son billet de groupe', interlocuteur: 'la guide de la galerie',
    tache: 'retrouver le tableau noté sur votre billet et vérifier si vous pouvez prendre des notes près de l’œuvre',
    dialogue: [
      ['Vous cherchez un tableau particulier ?', 'Oui, celui qui montre notre lac avant la construction du port. Sur mon billet, j’ai noté le numéro 8.'],
      ['Il est à droite de la porte, à côté du banc.', 'Merci. Est-ce que je peux m’asseoir là pour écrire ce que je vois ?'],
    ],
  },
  {
    id: 'suivre-sentier-ancien', titre: 'Suivre les étapes d’un sentier historique',
    image: 'grammaire/communication/e2-07-deux-femmes-regardent-un-livret-au-debut-dun-sentier.webp',
    description: 'Deux randonneuses regardent un livret au bord d’un sentier de montagne.',
    lieu: 'au début d’un sentier historique', candidat: 'une personne qui suit un circuit', interlocuteur: 'une personne qui marche avec vous',
    tache: 'identifier ce qu’il faut chercher au premier arrêt et expliquer comment reconnaître le bon chemin',
    dialogue: [
      ['Tu comprends ce qu’on doit chercher au premier arrêt ?', 'Oui, le livret parle d’un ancien passage en pierre. Il est après le premier virage.'],
      ['Comment sait-on si on suit le bon chemin ?', 'Regarde la flèche avec le cercle sur le plan. C’est le même cercle que sur la borne.'],
    ],
  },
  {
    id: 'dater-photo-livre', titre: 'Retrouver l’année d’une photo dans un livre',
    image: 'grammaire/communication/f10-02-un-lecteur-et-une-bibliothecaire-regardent-un-livre-illustre.webp',
    description: 'À la bibliothèque, deux personnes regardent un livre illustré ouvert sur le comptoir.',
    lieu: 'au comptoir de la bibliothèque', candidat: 'une personne qui étudie une photo dans un livre', interlocuteur: 'la bibliothécaire',
    tache: 'faire la différence entre la date de publication du livre et la date de la photo',
    dialogue: [
      ['Bonjour, quelle date cherchez-vous ?', 'Le livre est de 2005. Est-ce aussi la date de cette photo de la place ?'],
      ['Non, l’année de la photo est écrite sous l’image.', 'Je vois 1952 sous la photo. Donc je note 1952 pour la place, et 2005 pour le livre ?'],
    ],
  },
  {
    id: 'ajouter-accompagnant', titre: 'Ajouter une personne à une visite réservée',
    image: 'grammaire/communication/futur-proche-04-un-visiteur-presente-son-billet-reserve-au-musee.webp',
    description: 'Un visiteur montre son billet au comptoir. Une employée lui répond. On voit les salles du musée derrière elle.',
    lieu: 'à la billetterie du musée', candidat: 'une personne avec un billet pour une visite', interlocuteur: 'une employée de la billetterie',
    tache: 'demander une place supplémentaire pour la même visite et vérifier comment payer',
    dialogue: [
      ['Bonjour, vous avez réservé pour la visite sur le Jura ?', 'Oui, voici ma réservation pour 14 h. Une amie vient avec moi. Reste-t-il une place pour elle ?'],
      ['Oui, je peux ajouter une place à la même visite.', 'Merci. Est-ce qu’elle peut payer séparément en arrivant ?'],
    ],
  },
  {
    id: 'decrire-place-tableau', titre: 'Comparer le marché d’un tableau et celui d’aujourd’hui',
    image: 'grammaire/communication/imparfait-ou-pc-06-deux-visiteurs-parlent-dun-tableau-au-musee.webp',
    description: 'Deux visiteurs parlent devant les tableaux d’une galerie. L’un d’eux indique un détail sur un tableau.',
    lieu: 'devant un tableau de la place du marché', candidat: 'une personne qui connaît le marché actuel', interlocuteur: 'une autre personne qui visite',
    tache: 'comparer un détail du tableau avec la place actuelle et demander à votre partenaire son observation',
    dialogue: [
      ['Reconnaissez-vous la place du marché sur ce tableau ?', 'Oui. À l’époque, on voyait des chariots. Aujourd’hui, il y a des vélos près des étals.'],
      ['Oui, et les étals sont encore sur la même place.', 'Vous voyez d’autres choses qui sont restées au même endroit ?'],
    ],
  },
  {
    id: 'rejoindre-visite', titre: 'Rejoindre un groupe de visite après une pause',
    image: 'grammaire/communication/j7-07-une-visiteuse-tient-son-billet-pendant-un-echange-au-musee.webp',
    description: 'Dans un musée, une visiteuse tient un billet. Elle parle à un homme près d’une statue, devant le groupe.',
    lieu: 'dans le musée, près de la statue', candidat: 'une personne qui doit sortir un moment', interlocuteur: 'le guide du groupe',
    tache: 'prévenir le guide que vous sortez, trouver où rejoindre le groupe et vérifier si le même billet suffit',
    dialogue: [
      ['Qu’est-ce que je peux faire pour vous ?', 'Je dois sortir quelques minutes. Dans quelle salle est-ce que je peux vous retrouver ?'],
      ['Dans la salle des affiches, juste après celle-ci.', 'Merci. Est-ce que je peux rentrer à nouveau avec le même billet ?'],
    ],
  },
  {
    id: 'prolonger-balade', titre: 'Demander la source d’une histoire entendue en visite',
    image: 'tcf/co/scenes/delf-actif/scenario-a2-remercier-guide-ville.png',
    description: 'Une guide et un groupe se trouvent près d’une fontaine sur une place de la vieille ville.',
    lieu: 'sur la place où se termine la visite guidée', candidat: 'une personne qui vient de suivre la visite', interlocuteur: 'la guide',
    tache: 'citer un détail de la visite et demander où retrouver un document sur le même sujet',
    dialogue: [
      ['Avez-vous une question avant la fin de la visite ?', 'Vous avez parlé des anciens noms des rues près de la fontaine. Où puis-je les retrouver ?'],
      ['Le musée a un ancien plan de cette partie de la ville.', 'Merci. Est-ce que le plan peut aussi être consulté sur le site du musée ?'],
    ],
  },
  {
    id: 'choisir-deux-reperes', titre: 'Choisir deux repères pour un exposé',
    image: 'tcf/co/scenes/delf-actif/scenario-aide-expose.png',
    description: 'Deux personnes regardent des feuilles près d’une table. L’une d’elles propose une idée.',
    lieu: 'à une table de la bibliothèque', candidat: 'une personne qui prépare un exposé de deux minutes', interlocuteur: 'votre partenaire',
    tache: 'choisir deux dates, expliquer ce qu’elles représentent et les mettre dans l’ordre de votre exposé',
    dialogue: [
      ['L’exposé est très court. Quelles dates gardons-nous ?', 'Je garderais 1848 pour la naissance de l’État fédéral et 1971 pour le droit de vote fédéral des femmes.'],
      ['Laquelle voulons-nous présenter d’abord ?', 'Commençons par 1848, la plus ancienne. Ensuite, passons à 1971.'],
    ],
  },
  {
    id: 'organiser-ordre-expo', titre: 'Donner un ordre aux objets d’une exposition',
    image: 'tcf/co/scenes/delf-actif/scenario-preparer-exposition-matisse.png',
    description: 'Une personne tient un dossier ouvert devant trois personnes assises à une table.',
    lieu: 'dans une salle de préparation de l’exposition', candidat: 'une personne qui présente le projet', interlocuteur: 'une autre personne du groupe',
    tache: 'proposer un ordre aux visiteurs pour comprendre comment un atelier a évolué',
    dialogue: [
      ['Que montrerons-nous au début de notre exposition ?', 'Cette photo de l’atelier est la plus ancienne. Elle permet de voir comment on travaillait avant.'],
      ['Où mettons-nous les outils récents ?', 'À la fin du parcours. Les visiteurs pourront comparer les outils modernes et les anciens.'],
    ],
  },
  {
    id: 'expliquer-repere-1291', titre: 'Comprendre pourquoi le cours retient 1291',
    image: 'tcf/co/scenes/ecole/23-ecole-professeure-d-histoire.webp',
    description: 'Deux jeunes qui portent des livres parlent avec une enseignante près de la bibliothèque.',
    lieu: 'dans la bibliothèque de l’école', candidat: 'une personne qui prépare un résumé du cours', interlocuteur: 'la professeure d’histoire',
    tache: 'demander pourquoi on retient 1291 et vérifier en quoi cette date diffère de 1848',
    dialogue: [
      ['Quelle date de ton résumé veux-tu vérifier ?', '1291. Pourquoi cette date est-elle importante si l’État fédéral date de 1848 ?'],
      ['1291 rappelle un accord entre des communautés. C’est devenu un symbole.', 'Je comprends. Je peux donc mettre le pacte en 1291 et l’État fédéral moderne en 1848 ?'],
    ],
  },
  {
    id: 'identifier-objet-artisan', titre: 'Demander l’usage d’un objet exposé',
    image: 'tcf/co/scenes/fetes/exposition-du-village-devant-la-mairie.webp',
    description: 'Des visiteurs s’arrêtent devant une table où sont exposés des objets sur la place du village.',
    lieu: 'à un stand de l’exposition du village', candidat: 'une personne qui découvre d’anciens ustensiles', interlocuteur: 'une personne qui tient le stand',
    tache: 'demander à quoi servait un ustensile et vérifier si l’objet exposé est ancien ou récent',
    dialogue: [
      ['Bonjour, qu’est-ce qui vous intéresse sur la table ?', 'Cette cuillère en bois est très grande. À quoi servait-elle ?'],
      ['On l’utilisait pour mélanger la soupe dans une grande marmite.', 'Merci. Est-ce que celle que je vois est une vieille cuillère ou une copie récente ?'],
    ],
  },
  {
    id: 'prioriser-salle', titre: 'Choisir la salle à voir avant sa fermeture',
    image: 'tcf/co/scenes/reprises/dialogue-horaires-exposition-musee.png',
    description: 'Dans une galerie, un homme indique une porte à une femme. Plusieurs tableaux sont accrochés aux murs.',
    lieu: 'dans le hall de l’exposition', candidat: 'une personne qui vient avant la fermeture', interlocuteur: 'un employé du musée',
    tache: 'demander quelle salle ferme en premier et choisir un ordre de visite compatible',
    dialogue: [
      ['Bonjour. Vous voulez voir toutes les salles ?', 'J’ai vingt minutes et je souhaite voir les affiches et les photos. Est-ce que les deux salles ferment en même temps ?'],
      ['Non, la salle des affiches ferme dans dix minutes.', 'Alors, je commence par les affiches et je garde les photos pour la fin. Les affiches sont derrière cette porte ?'],
    ],
  },
  {
    id: 'annoter-album', titre: 'Écrire une légende pour un album de souvenirs',
    image: 'tcf/co/scenes/reprises/dialogue-kate-photos-voyage-en-pied.png',
    description: 'Deux femmes assises en face à face se montrent quelque chose sur un téléphone.',
    lieu: 'dans le salon, devant un album en préparation', candidat: 'une personne qui rassemble des souvenirs en photo', interlocuteur: 'une amie qui connaît les lieux',
    tache: 'proposer une légende qui indique le lieu et une période, et signaler si la date est approximative',
    dialogue: [
      ['Tu veux garder cette photo pour ton album ?', 'Oui. Je vais écrire que c’est la cour de notre ancienne école. Te souviens-tu de l’année ?'],
      ['Je pense que c’était vers 2012.', 'Alors j’écris « cour de l’école, vers 2012 », parce qu’on n’est pas certaines du jour ou de l’année.'],
    ],
  },
]

export const histoireOral = (theme: string) => societeA2Oral('histoire', theme, scenes)
