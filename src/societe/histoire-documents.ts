import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'pacte-copie', titre: 'Lire une copie du pacte de 1291', genre: 'panneau',
      texte: 'Vous regardez une copie du pacte de 1291. Le texte original est en latin. Pour lire un passage en français, ouvrez le livret près de la vitrine à la page 4. Sur cette page, une carte montre les régions dont les communautés ont conclu le pacte.',
      questions: [
        ['Dans quelle langue le pacte original est-il écrit ?', 'En latin', 'En français', 'En allemand'],
        ['Où lire un passage en français ?', 'À la page 4 du livret', 'Derrière la vitrine', 'Sur la couverture'],
        ['Qu’est-ce que la carte permet de situer ?', 'Les régions des communautés du pacte'],
      ],
    },
    ecriture: {
      titre: 'Expliquer la copie du pacte à un autre groupe', a: 'L’équipe de la visite', objet: 'Petit texte pour le livret',
      consigne: 'Écrivez trois phrases pour le livret. Donnez la date du pacte, nommez la langue de l’original et expliquez à quoi sert la carte.',
      modele: 'Ce pacte date de 1291. Le document original est écrit en latin. Sur la carte, on voit les régions dont les communautés ont conclu le pacte.',
    },
  },
  {
    document: {
      id: 'atelier-frise', titre: 'Construire une frise en équipe', genre: 'affiche',
      texte: 'Samedi à 11 h, construisez une frise de l’histoire suisse. Par équipe, associez des dates à des événements, puis placez les cartes de gauche à droite. L’atelier dure 45 minutes. Apportez vos lunettes si vous en avez besoin. Le musée fournit les cartes, la colle et le papier.',
      questions: [
        ['Comment trier les cartes sur la frise ?', 'De gauche à droite', 'De haut en bas', 'Par couleur'],
        ['Combien de temps dure l’atelier ?', '45 minutes', 'Une heure', 'Deux heures'],
        ['Qui fournit le papier ?', 'Le musée'],
      ],
    },
    ecriture: {
      titre: 'Inscrire un groupe à un atelier de frise',
      consigne: 'Jamil Benali inscrit quatre personnes à l’atelier de samedi à 11 h. Deux personnes ont besoin de cartes en grands caractères. Complétez sa fiche.',
      champs: [['Nom du contact', 'Benali'], ['Jour et heure', 'Samedi à 11 h'], ['Nombre de personnes', '4'],
        ['Adaptation demandée', 'Deux jeux de cartes en grands caractères']],
    },
  },
  {
    document: {
      id: '1848-1849', titre: 'Deux dates dans un dossier des archives', genre: 'email', de: 'Aïcha, médiatrice', a: 'Groupe de Nadia',
      texte: 'Bonjour,\nDans notre dossier de visite, le texte de la Constitution est daté de 1848. La lettre placée juste après date de 1849. Elle montre comment une personne parle de ce changement un an plus tard. Pendant l’atelier, notez la date sur chaque document avant de lire la lettre.\nÀ bientôt, Aïcha',
      questions: [
        ['Quel document date de 1848 ?', 'Le texte de la Constitution', 'La lettre', 'Le courriel de la médiatrice'],
        ['Combien de temps après a été écrite la lettre ?', 'Un an après', 'Le même jour', 'Dix ans après'],
        ['Qu’écrit-on avant de lire la lettre ?', 'La date de chaque document'],
      ],
    },
    ecriture: {
      titre: 'Remettre dans l’ordre les pièces d’un dossier', a: 'Nadia', objet: 'Ordre de lecture',
      consigne: 'Un membre du groupe a classé la lettre en premier. Écrivez-lui pour expliquer dans quel ordre classer les deux pièces et ce qu’on apprend dans la lettre.',
      modele: 'Bonjour Nadia, je mettrais le texte de la Constitution de 1848 en premier. La lettre est de 1849 et vient donc après. Elle montre comment une personne parle de ce changement un an plus tard.',
    },
  },
  {
    document: {
      id: 'bulletins-1971', titre: 'Observer des bulletins de vote de 1971', genre: 'panneau',
      texte: 'Dans la vitrine, des bulletins et des photographies présentent le droit de vote fédéral des femmes en 1971. Les reproductions à droite se prennent en main. Pour entendre un témoignage sur cette période, choisissez la piste 6 de l’audioguide.',
      questions: [
        ['Que présente la vitrine ?', 'Le droit de vote fédéral des femmes en 1971', 'La construction du bâtiment', 'L’entrée du Jura dans la Confédération'],
        ['Qu’est-ce qu’on peut prendre en main ?', 'Les reproductions à droite', 'Les photographies dans la vitrine', 'Les bulletins originaux'],
        ['Quelle piste contient un témoignage ?', 'La piste 6'],
      ],
    },
    ecriture: {
      titre: 'Présenter la vitrine sur le vote fédéral', a: 'Camarades absents', objet: 'Notre découverte au musée',
      consigne: 'Décrivez la vitrine à une personne qui n’est pas venue. Expliquez ce qui a changé en 1971 et proposez une manière de découvrir un témoignage.',
      modele: 'Nous avons vu des bulletins et des photographies. En 1971, les femmes ont obtenu le droit de voter et d’être élues au niveau fédéral. Tu peux écouter un témoignage sur la piste 6 de l’audioguide.',
    },
  },
  {
    document: {
      id: 'anniversaire-jura', titre: 'Une exposition sur le canton du Jura', genre: 'publicite',
      texte: 'Le Jura devient canton en 1979. Découvrez des affiches, des articles et des photos de cette période dans notre exposition. Le dimanche, une médiatrice présente une photographie à 14 h. L’exposition est gratuite. Pour la présentation, réservez une place à l’accueil.',
      questions: [
        ['De quel changement parle l’exposition ?', 'De la création du canton du Jura', 'De la construction du musée', 'Du droit de vote fédéral des femmes'],
        ['Quel jour une médiatrice présente-t-elle une photo ?', 'Le dimanche', 'Le lundi', 'Le samedi'],
        ['Où réserve-t-on pour la présentation ?', 'À l’accueil'],
      ],
    },
    ecriture: {
      titre: 'Organiser une visite sur la création du Jura', a: 'Mina', objet: 'Exposition dimanche',
      consigne: 'Invitez Mina à une exposition sur la naissance du canton du Jura. Donnez la date historique, proposez de la retrouver dimanche avant la présentation et expliquez comment réserver.',
      modele: 'Salut Mina, veux-tu voir l’exposition sur la création du canton du Jura en 1979 ? On peut se retrouver dimanche à 13 h 45 devant le musée. Il faut réserver une place à l’accueil pour la présentation de 14 h.',
    },
  },
  {
    document: {
      id: 'une-photo-deux-epoques', titre: 'Retrouver le point de vue d’une photo ancienne', genre: 'whatsapp', de: 'Émile',
      texte: 'Je suis devant la vieille fontaine. Sur la photo de 1930, on voit une boulangerie à gauche et un arbre derrière la fontaine. Aujourd’hui, la boulangerie a changé de place et l’arbre est toujours là. Pour prendre la même photo, rejoins-moi près du banc en pierre.',
      questions: [
        ['Que voit-on à gauche sur la photo de 1930 ?', 'Une boulangerie', 'Une gare', 'Une mairie'],
        ['Quel élément est toujours là ?', 'L’arbre', 'La boulangerie au même endroit', 'Un kiosque'],
        ['Où Émile demande-t-il de le rejoindre ?', 'Près du banc en pierre'],
      ],
    },
    ecriture: {
      titre: 'Décrire ce qui a changé sur la place', a: 'Émile', objet: 'La fontaine aujourd’hui', repondre: true,
      consigne: 'Confirmez que vous avez trouvé le banc. Comparez la place autrefois et aujourd’hui, puis dites quel détail vous voulez mettre au centre de la photo.',
      modele: 'Salut Émile, j’ai trouvé le banc. La boulangerie a changé de place mais je reconnais l’arbre derrière la fontaine. Je voudrais placer la fontaine au centre de la photo, comme en 1930.',
    },
  },
  {
    document: {
      id: 'adapter-visite', titre: 'Découvrir les objets avec un plan tactile', genre: 'annonce',
      texte: 'Une visite adaptée commence à 10 h au rez-de-chaussée. Un plan en relief permet de reconnaître les anciennes rues et les portes de la ville. La guide décrit trois objets à voix haute. Pour demander un accompagnement dès l’entrée, prévenez l’accueil avant mercredi.',
      questions: [
        ['À quel étage commence la visite ?', 'Au rez-de-chaussée', 'Au premier étage', 'Au sous-sol'],
        ['Qu’est-ce que le plan en relief montre ?', 'Les anciennes rues et portes', 'Les salles du musée', 'Le trajet du bus'],
        ['À qui demande-t-on un accompagnement ?', 'À l’accueil'],
      ],
    },
    ecriture: {
      titre: 'Préparer une visite avec un plan tactile', a: 'Accueil du musée', objet: 'Visite adaptée à 10 h',
      consigne: 'Vous voulez participer à la visite adaptée. Dites comment vous vous déplacez, demandez de l’aide depuis l’entrée et vérifiez si vous pourrez toucher le plan.',
      modele: 'Bonjour, je voudrais faire la visite de 10 h et je me déplace avec une canne blanche. Quelqu’un peut-il me retrouver à l’entrée ? Est-ce que je pourrai toucher le plan des anciennes rues ? Merci.',
    },
  },
  {
    document: {
      id: 'appel-souvenirs', titre: 'Prêter des photos au musée de quartier', genre: 'affiche',
      texte: 'Le musée prépare une exposition sur les anciens commerces. Vous avez une photo d’un atelier ou d’une boutique du quartier ? Apportez-la le vendredi matin. Notez au dos du papier joint le nom de la rue et une année approximative. L’équipe numérise la photo et vous la rend sur place.',
      questions: [
        ['Sur quoi porte l’exposition ?', 'Les anciens commerces', 'Les écoles de montagne', 'Les transports actuels'],
        ['Que faut-il noter avec l’année ?', 'Le nom de la rue', 'Le prix de la photo', 'Le nom de l’exposition'],
        ['Quand la photo est-elle rendue ?', 'Sur place après la numérisation'],
      ],
    },
    ecriture: {
      titre: 'Identifier une photo à prêter au musée',
      consigne: 'Sara Okafor apporte une photo de l’atelier de couture de son grand-père. Elle pense qu’elle date de 1965 et situe l’atelier rue du Moulin. Elle peut passer vendredi à 9 h 30. Complétez le bordereau.',
      champs: [['Nom', 'Okafor'], ['Lieu sur la photo', 'Rue du Moulin'], ['Année approximative', '1965'],
        ['Sujet de la photo', 'Un atelier de couture'], ['Heure du dépôt', '9 h 30']],
    },
  },
  {
    document: {
      id: 'ecouter-temoignage', titre: 'Préparer un entretien de mémoire', genre: 'email', de: 'Salim, animateur', a: 'Groupe Mémoire',
      texte: 'Bonjour,\nMme Ferreira viendra raconter comment elle allait à l’école quand elle était enfant. Chaque groupe prépare deux questions, dont une sur le trajet. Demandez son accord avant d’enregistrer. À la fin, choisissez ensemble un court passage que la classe pourra écouter.',
      questions: [
        ['Sur quel souvenir porte l’entretien ?', 'L’école pendant l’enfance', 'Un voyage récent', 'Un nouveau travail'],
        ['Que faut-il faire avant d’enregistrer ?', 'Demander son accord', 'Envoyer le fichier', 'Choisir un titre'],
        ['Combien de questions prépare chaque groupe ?', 'Deux'],
      ],
    },
    ecriture: {
      titre: 'Écrire les questions d’un entretien', a: 'Mme Ferreira', objet: 'Deux questions pour le groupe Mémoire',
      consigne: 'Écrivez une question sur le trajet et une question sur la salle de classe. Demandez l’autorisation d’enregistrer ses réponses.',
      modele: 'Bonjour Mme Ferreira. Comment alliez-vous à l’école quand vous étiez enfant ? Combien d’élèves y avait-il dans votre classe ? Est-ce que nous pouvons enregistrer vos réponses pour les faire écouter à notre classe ?',
    },
  },
  {
    document: {
      id: 'rue-change-nom', titre: 'Une rue qui a changé de nom', genre: 'panneau',
      texte: 'Cette rue s’appelait autrefois « chemin du Lavoir ». Le lavoir a fermé quand l’eau est arrivée dans les maisons. Plus tard, la rue a pris son nom actuel. Une plaque près du pont garde l’ancien nom. Lisez-la pour retrouver le chemin sur le plan de 1910.',
      questions: [
        ['Comment s’appelait la rue autrefois ?', 'Chemin du Lavoir', 'Rue du Pont', 'Chemin des Écoles'],
        ['Pourquoi le lavoir a-t-il fermé ?', 'L’eau est arrivée dans les maisons', 'Le pont était en travaux', 'Le lavoir a déménagé au musée'],
        ['Où se trouve la plaque ?', 'Près du pont'],
      ],
    },
    ecriture: {
      titre: 'Rédiger une note pour un plan du quartier', a: 'Groupe du rallye', objet: 'Le nom de la rue',
      consigne: 'Expliquez l’ancien nom de la rue et pourquoi le lavoir a fermé. Indiquez aussi où regarder pour retrouver cet ancien nom.',
      modele: 'Sur le plan ancien, cette rue s’appelle chemin du Lavoir. Le lavoir a fermé quand les maisons ont eu l’eau. Pour voir le nom ancien, lisez la plaque près du pont.',
    },
  },
  {
    document: {
      id: 'journal-date', titre: 'Identifier la date d’une coupure de journal', genre: 'whatsapp', de: 'Rita',
      texte: 'J’ai remis la coupure du journal dans la chemise bleue. La date est cachée dans le coin supérieur droit parce que le papier est replié. Ne le déplie pas toi-même, il est fragile. Le fichier envoyé hier par la bibliothèque montre la page entière et sa date.',
      questions: [
        ['Dans quelle chemise se trouve la coupure ?', 'La chemise bleue', 'La chemise rouge', 'La chemise jaune'],
        ['Pourquoi éviter de déplier le papier ?', 'Il est fragile', 'Il est trop lourd', 'Il est encore mouillé'],
        ['Où trouver la date sans toucher le papier ?', 'Sur le fichier de la bibliothèque'],
      ],
    },
    ecriture: {
      titre: 'Demander une copie numérique à la bibliothèque', a: 'Service du patrimoine', objet: 'Coupure sans date visible',
      consigne: 'Le fichier est arrivé chez Rita seulement. Écrivez à la bibliothèque pour décrire la coupure sur une fête de village et demander la page entière avec sa date.',
      modele: 'Bonjour, nous travaillons sur une ancienne fête de village. La date de notre coupure est cachée et le papier est fragile. Pouvez-vous m’envoyer la page numérisée en entier, avec la date visible ? Merci.',
    },
  },
  {
    document: {
      id: 'horloge-atelier', titre: 'Voir une horloge démontée', genre: 'publicite',
      texte: 'Découvrez comment fonctionnait l’ancienne horloge de l’école. Un horloger montre les roues et explique pourquoi il fallait remonter le mécanisme. Le groupe de 15 h suit la démonstration à l’intérieur. Par beau temps, le groupe de 16 h peut ensuite voir le cadran depuis la cour.',
      questions: [
        ['Quel objet est présenté ?', 'L’ancienne horloge de l’école', 'Une montre de sport', 'Une cloche de la mairie'],
        ['Que montre l’horloger ?', 'Les roues du mécanisme', 'Les cahiers de l’école', 'La date des examens'],
        ['Quel groupe peut voir le cadran depuis la cour ?', 'Le groupe de 16 h'],
      ],
    },
    ecriture: {
      titre: 'Corriger l’horaire d’une réservation de groupe',
      a: 'Atelier du musée', objet: 'Changement de groupe',
      consigne: 'Vous avez réservé quatre places à 15 h. Vous aimeriez voir le cadran depuis la cour. Demandez un changement d’horaire et vérifiez ce qui est prévu si la pluie arrive.',
      modele: 'Bonjour, j’ai réservé quatre places à 15 h. Pour voir le cadran depuis la cour, nous aimerions venir à 16 h. Pouvez-vous changer notre réservation ? Quelle activité est prévue s’il pleut ?',
    },
  },
  {
    document: {
      id: 'rallye-porte', titre: 'Un rallye des portes de la vieille ville', genre: 'affiche',
      texte: 'Partez de la porte nord. Trouvez sur le mur une date gravée, puis reportez-la sur la fiche du rallye. Comparez-la avec celle de la porte sud. Pour ce parcours de 30 minutes, suivez les flèches vertes. Les fiches se rendent au kiosque près de la dernière porte.',
      questions: [
        ['D’où part le parcours ?', 'De la porte nord', 'De la porte sud', 'Du kiosque'],
        ['Que compare-t-on entre les deux portes ?', 'Deux dates gravées', 'Deux couleurs', 'Deux prix'],
        ['Où rendre la fiche à la fin ?', 'Au kiosque'],
      ],
    },
    ecriture: {
      titre: 'Compléter le carnet du rallye',
      consigne: 'Ana Kovač voit 1662 sur la porte nord et 1728 sur la porte sud. Elle termine le parcours à 14 h 40. Indiquez aussi quelle date est la plus ancienne.',
      champs: [['Nom', 'Kovač'], ['Date de la porte nord', '1662'], ['Date de la porte sud', '1728'],
        ['Date la plus ancienne', '1662'], ['Heure de fin', '14 h 40']],
    },
  },
  {
    document: {
      id: 'ecole-autrefois', titre: 'Écrire comme dans une ancienne salle de classe', genre: 'annonce',
      texte: 'Essayez la plume et l’encre sur une feuille d’exercice. Les cahiers anciens restent dans la vitrine, car le papier est fragile. À côté, on peut toucher et essayer l’ardoise moderne. À la fin, emportez votre propre feuille avec la date écrite à la plume.',
      questions: [
        ['Sur quoi écrit-on à la plume ?', 'Une feuille d’exercice', 'Un cahier ancien', 'L’ardoise'],
        ['Pourquoi les cahiers anciens restent-ils en vitrine ?', 'Le papier est fragile', 'Les cahiers sont à vendre', 'La vitrine est trop haute'],
        ['Que peut-on emporter ?', 'Sa feuille d’exercice'],
      ],
    },
    ecriture: {
      titre: 'Comparer deux manières d’écrire à l’école', a: 'Classe partenaire', objet: 'Notre essai avec une plume',
      consigne: 'Racontez en quelques phrases votre essai à la plume. Comparez avec votre stylo habituel et dites ce que vous avez rapporté.',
      modele: 'Au musée, j’ai écrit la date à la plume. Je devais tremper la plume dans l’encre, alors qu’avec mon stylo je peux écrire tout de suite. J’ai rapporté ma feuille pour la montrer en classe.',
    },
  },
  {
    document: {
      id: 'carte-visite', titre: 'Choisir entre une carte et l’audioguide', genre: 'panneau',
      texte: 'Prenez la carte du circuit à l’entrée. Elle indique les quatre étapes et les sorties. L’audioguide, lui, raconte une histoire courte devant chaque objet. Pour changer de langue, demandez de l’aide au comptoir. Rapportez l’appareil avant de quitter le bâtiment.',
      questions: [
        ['Où sont indiquées les sorties ?', 'Sur la carte', 'Sur l’appareil', 'Sur le billet'],
        ['Quel support raconte une histoire devant chaque objet ?', 'L’audioguide', 'La carte', 'Le panneau des sorties'],
        ['Que doit-on rendre avant de quitter le bâtiment ?', 'L’audioguide'],
      ],
    },
    ecriture: {
      titre: 'Conseiller une visite à une personne qui lit peu le français', a: 'Ibrahim', objet: 'Les aides pour la visite',
      consigne: 'Expliquez la différence entre la carte et l’audioguide. Conseillez un outil à Ibrahim et indiquez où il peut demander un changement de langue.',
      modele: 'Salut Ibrahim, la carte montre où se trouvent les étapes et les sorties. Pour comprendre les objets, je te conseille l’audioguide. Demande au comptoir si tu peux l’écouter dans une langue qui te convient.',
    },
  },
  {
    document: {
      id: 'carte-frontiere-jura', titre: 'Comparer deux cartes du Jura', genre: 'panneau',
      texte: 'Sur la carte de gauche, le canton du Jura n’existe pas encore. Sur la carte de droite, il apparaît avec sa frontière dessinée en violet. Pour comparer les deux cartes, cherchez la ville de Delémont sur chacune. Cette ville est aujourd’hui le chef-lieu du canton du Jura.',
      questions: [
        ['Sur quelle carte le canton du Jura apparaît-il ?', 'La carte de droite', 'La carte de gauche', 'Les deux cartes'],
        ['Quelle couleur indique la frontière du canton ?', 'Le violet', 'Le vert', 'Le rouge'],
        ['Quelle ville faut-il chercher sur les deux cartes ?', 'Delémont'],
      ],
    },
    ecriture: {
      titre: 'Écrire une légende pour les deux cartes', a: 'Groupe de visite', objet: 'Le Jura avant et après',
      consigne: 'Proposez deux légendes courtes. Indiquez sur quelle carte le Jura est un canton et ce que représente Delémont aujourd’hui.',
      modele: 'À gauche, la carte montre cette région avant la création du canton du Jura. À droite, on voit le canton avec sa frontière en violet. Delémont est aujourd’hui son chef-lieu.',
    },
  },
  {
    document: {
      id: 'filmer-maquette', titre: 'Préparer un court film sur la maquette', genre: 'whatsapp', de: 'Leïla',
      texte: 'On peut filmer la maquette de la ville, mais seulement sans éclairage supplémentaire. Fais d’abord un plan de la porte et ensuite un plan de la rivière. Ne filme pas les visiteurs. Si la salle est pleine, attends que le groupe sorte.',
      questions: [
        ['Quelle partie de la maquette faut-il filmer en premier ?', 'La porte', 'La rivière', 'Le marché'],
        ['Qu’est-ce qu’on ne doit pas filmer ?', 'Les visiteurs', 'Le mur de la ville', 'La rivière'],
        ['Que fait-on si la salle est pleine ?', 'On attend que le groupe sorte'],
      ],
    },
    ecriture: {
      titre: 'Préparer deux phrases pour commenter la maquette', a: 'Leïla', objet: 'Voix du court film', repondre: true,
      consigne: 'Écrivez deux courtes phrases pour accompagner le film. Décrivez la porte et dites où passe la rivière. Puis confirmez que vous avez compris la règle sur les visiteurs.',
      modele: 'La porte en pierre permet d’entrer dans la vieille ville. La rivière passe le long du mur. Je filmerai uniquement la maquette, sans visiteurs.',
    },
  },
  {
    document: {
      id: 'fermeture-salle', titre: 'Des documents déplacés pendant les travaux', genre: 'email', de: 'Accueil des archives', a: 'Groupe du jeudi',
      texte: 'Bonjour,\nLa salle des lettres est fermée jeudi. Pour notre visite, retrouvez deux copies au premier étage, dans la salle de lecture : une lettre de 1942 et une carte postale de 1963. La médiatrice attend le groupe près de l’ascenseur à 13 h 45. Le rendez-vous commence dix minutes plus tôt que prévu.',
      questions: [
        ['Pourquoi le groupe change-t-il de salle ?', 'La salle des lettres est fermée', 'La visite est annulée', 'Il vient un autre jour'],
        ['Quel document date de 1963 ?', 'Une carte postale', 'Une lettre', 'Un journal'],
        ['Où la médiatrice attend-elle le groupe ?', 'Près de l’ascenseur'],
      ],
    },
    ecriture: {
      titre: 'Transmettre le changement de salle à son groupe', a: 'Groupe du jeudi', objet: 'Nouveau rendez-vous aux archives',
      consigne: 'Prévenez votre groupe que la visite est maintenue. Donnez le nouvel horaire, le repère et le document que vous aimeriez voir en premier.',
      modele: 'Bonjour à tous, la visite de jeudi a bien lieu. Rendez-vous à 13 h 45 près de l’ascenseur. Nous monterons dans la salle de lecture au premier étage. J’aimerais commencer par la carte postale de 1963.',
    },
  },
  {
    document: {
      id: 'restaurer-affiche', titre: 'Un atelier pour conserver les vieilles affiches', genre: 'publicite',
      texte: 'Observez le travail de la restauratrice sur une affiche de fête abîmée. Elle explique pourquoi elle utilise un pinceau très doux. Les visiteurs essaient ensuite le geste sur un papier d’exercice. Il y a huit places par séance. Pour les groupes plus grands, choisissez deux créneaux.',
      questions: [
        ['Qu’est-ce qui est abîmé ?', 'Une affiche de fête', 'Une photographie', 'Un meuble'],
        ['Sur quoi les visiteurs essaient-ils le geste ?', 'Un papier d’exercice', 'L’affiche originale', 'La table'],
        ['Que faut-il faire pour un groupe de dix personnes ?', 'Choisir deux créneaux'],
      ],
    },
    ecriture: {
      titre: 'Répartir un groupe entre deux séances',
      consigne: 'Hugo Meier vient avec onze adultes. Sept veulent la séance de 9 h et quatre celle de 10 h. Le groupe veut apporter un carnet pour prendre des notes. Complétez le formulaire.',
      champs: [['Nom du contact', 'Meier'], ['Nombre de participants', '11'], ['Participants à 9 h', '7'],
        ['Participants à 10 h', '4'], ['Matériel apporté', 'Un carnet']],
    },
  },
]

export function histoireDocuments(theme: string) {
  return societeBankDocuments('histoire', theme, situations)
}
