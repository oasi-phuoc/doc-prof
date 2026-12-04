import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'verger-vully', titre: 'Une visite au verger du Vully', genre: 'affiche',
      texte: 'Les pommes du Plateau. Samedi à 10 h, entrez par la petite porte en bois. Marie montre les pommiers. Après la visite, goûtez un morceau de pomme. Le panier est prêt sur la table.',
      questions: [['Dans quelle région se trouve le verger ?', 'Sur le Plateau', 'Dans les Alpes', 'Dans le Jura'],
        ['Par où entre-t-on ?', 'Par la petite porte en bois', 'Par la grande grille', 'Par la cuisine'], ['Quel fruit peut-on goûter ?', 'Une pomme.']],
    },
    ecriture: {
      titre: 'Prévenir le verger que vous venez avec une classe', a: 'Marie', objet: 'Visite du verger',
      consigne: 'Demandez si la classe de huit personnes peut venir samedi. Précisez que vous voulez voir les pommiers.',
      modele: 'Bonjour Marie, nous sommes huit. Est-ce que nous pouvons venir samedi à 10 h ? Nous voulons voir les pommiers. Merci !',
    },
  },
  {
    document: {
      id: 'belvedere-creux-du-van', titre: 'Suivre le chemin du belvédère du Jura', genre: 'panneau',
      texte: 'Creux du Van, massif du Jura. Belvédère par le chemin vert. Restez sur le chemin et derrière la limite en pierre. Pour manger, utilisez les tables près du départ.',
      questions: [['Quelle couleur indique le belvédère ?', 'Le vert', 'Le rouge', 'Le jaune'],
        ['Dans quel massif se trouve le Creux du Van ?', 'Le Jura', 'Les Alpes', 'Le Plateau'], ['Où se trouvent les tables ?', 'Près du départ.']],
    },
    ecriture: {
      titre: 'Annoter le plan de la sortie au Creux du Van',
      consigne: 'Sur la fiche du groupe, notez le nom du point de vue, la couleur du chemin, la région et la place des tables.',
      champs: [['Point de vue', 'Creux du Van'], ['Région', 'Jura'], ['Couleur du chemin', 'Verte'], ['Tables', 'Près du départ']],
    },
  },
  {
    document: {
      id: 'telepherique-champery', titre: 'Une consigne avant de prendre le téléphérique', genre: 'annonce',
      texte: 'Sortie dans les Alpes, à Champéry. Le groupe monte en téléphérique à 11 h. Attendez devant le guichet. À l’arrivée, regardez la vallée depuis la terrasse.',
      questions: [['Comment monte le groupe ?', 'En téléphérique', 'En train', 'À vélo'],
        ['Où faut-il attendre ?', 'Devant le guichet', 'Dans la vallée', 'Sur la terrasse'], ['Que peut-on regarder depuis la terrasse ?', 'La vallée.']],
    },
    ecriture: {
      titre: 'Donner les renseignements de départ à une personne en retard', a: 'Yasmine', objet: 'Départ à Champéry',
      consigne: 'Yasmine arrive après vous. Indiquez-lui le moyen de transport, l’heure de départ et le lieu où vous attendez.',
      modele: 'Salut Yasmine ! Le téléphérique part à 11 h. Je t’attends devant le guichet, à Champéry.',
    },
  },
  {
    document: {
      id: 'franches-montagnes-chevaux', titre: 'Les chevaux dans les pâturages du Jura', genre: 'whatsapp', de: 'Éloïse',
      texte: 'Je suis aux Franches-Montagnes, dans le Jura. Ici, je vois des chevaux dans les prés. Ils sont derrière une clôture. Viens par le chemin près du gros sapin, je t’y attends.',
      questions: [['Quels animaux Éloïse voit-elle ?', 'Des chevaux', 'Des chèvres', 'Des moutons'],
        ['Qu’est-ce qui sépare les chevaux du chemin ?', 'Une clôture', 'Un ruisseau', 'Une route'], ['Où attend Éloïse ?', 'Sur le chemin près du gros sapin.']],
    },
    ecriture: {
      titre: 'Répondre à une personne qui vous attend près d’un pâturage', a: 'Éloïse', objet: 'Depuis le chemin', repondre: true,
      consigne: 'Dites à Éloïse où vous la rejoignez et demandez-lui si vous pouvez voir les chevaux depuis le chemin.',
      modele: 'Salut Éloïse ! Je te rejoins près du gros sapin. On peut voir les chevaux depuis le chemin ?',
    },
  },
  {
    document: {
      id: 'terrasses-lavaux', titre: 'Monter entre les terrasses de Lavaux', genre: 'email', de: 'Ismaël', a: 'Camille',
      texte: 'Bonjour Camille, pour notre sortie à Lavaux, nous marchons entre les vignes au-dessus du Léman. Le chemin monte. Si tu veux marcher moins, je te retrouve en haut, près du banc. Ismaël',
      questions: [['Qu’est-ce qui pousse dans les terrasses ?', 'Des vignes', 'Des sapins', 'Des pommiers'],
        ['Comment est le chemin ?', 'Il monte', 'Il est plat', 'Il descend vers le départ'], ['Quel lac voit-on en bas ?', 'Le Léman.']],
    },
    ecriture: {
      titre: 'Choisir de retrouver votre ami en haut', a: 'Ismaël', objet: 'La sortie à Lavaux', repondre: true,
      consigne: 'Prévenez Ismaël que vous préférez le rendez-vous en haut. Dites-lui où attendre et ce que vous voulez voir.',
      modele: 'Bonjour Ismaël. Je préfère te retrouver en haut, près du banc. Je veux voir les vignes et le Léman.',
    },
  },
  {
    document: {
      id: 'tiers-paysages-maquettes', titre: 'Lire les étiquettes de trois maquettes', genre: 'affiche',
      texte: 'Atelier maquettes. Table 1 : le Jura, des forêts et des crêtes. Table 2 : le Plateau, des champs et des collines. Table 3 : les Alpes, de hauts sommets et de grandes vallées. Regardez les trois tables avant de toucher la maquette.',
      questions: [['Sur quelle table trouve-t-on le Plateau ?', 'Sur la table 2', 'Sur la table 1', 'Sur la table 3'],
        ['Où voit-on de hauts sommets ?', 'Dans les Alpes', 'Sur le Plateau', 'Dans le Jura'], ['Que faire avant de toucher une maquette ?', 'Regarder les trois tables.']],
    },
    ecriture: {
      titre: 'Rédiger des étiquettes pour les maquettes',
      consigne: 'Associez chaque table à sa région. Ajoutez un élément du paysage de la table 2.',
      champs: [['Table 1', 'Le Jura'], ['Table 2', 'Le Plateau'], ['Table 3', 'Les Alpes'], ['Un élément de la table 2', 'Des champs ou des collines']],
    },
  },
  {
    document: {
      id: 'gurten-vue-berne', titre: 'Observer Berne depuis une colline', genre: 'publicite',
      texte: 'Depuis le Gurten, regardez Berne et le Plateau. Montez avec le petit train ou à pied. La marche part du bas de la colline. Au sommet, il y a une prairie pour la pause.',
      questions: [['Que voit-on depuis le Gurten ?', 'Berne', 'Genève', 'Zermatt'],
        ['Où peut-on faire une pause ?', 'Dans une prairie', 'Dans le train', 'Dans un tunnel'], ['Comment peut-on monter ?', 'Avec le petit train ou à pied.']],
    },
    ecriture: {
      titre: 'Proposer une pause à une personne qui monte à pied', a: 'Saïd', objet: 'Le Gurten',
      consigne: 'Saïd monte à pied et vous prenez le petit train. Donnez-lui un rendez-vous au sommet et dites ce que vous verrez.',
      modele: 'Salut Saïd ! Retrouvons-nous dans la prairie au sommet. On peut voir Berne et le Plateau.',
    },
  },
  {
    document: {
      id: 'aigle-vallee-deux-vues', titre: 'Comparer le fond de la vallée et les montagnes', genre: 'panneau',
      texte: 'Point de vue au-dessus d’Aigle. En bas, la vallée est large et plate. Regardez les champs dans la plaine. En face, les montagnes montent au-dessus de la vallée.',
      questions: [['Que voit-on dans la plaine ?', 'Des champs', 'Des sommets', 'Des falaises'], ['Comment est le fond de la vallée ?', 'Plat', 'Très haut', 'Très raide'],
        ['Quelle ville est près du point de vue ?', 'Aigle.']],
    },
    ecriture: {
      titre: 'Écrire une carte postale depuis le point de vue', a: 'Mina', objet: 'Une vue au-dessus d’Aigle',
      consigne: 'Écrivez à Mina. Dites où vous êtes, ce que vous voyez en bas et ce que vous voyez en face.',
      modele: 'Salut Mina ! Je suis au-dessus d’Aigle. En bas, il y a des champs. En face, je vois les montagnes.',
    },
  },
  {
    document: {
      id: 'col-furka-hiver', titre: 'Lire un avis de fermeture au col', genre: 'panneau',
      texte: 'Col de la Furka. Route fermée en hiver à cause de la neige. Les voitures font demi-tour ici. La gare est ouverte. Suivez la flèche à gauche pour rejoindre le train.',
      questions: [['Pourquoi la route est-elle fermée ?', 'À cause de la neige', 'À cause du vent', 'À cause d’un marché'],
        ['Quelle direction indique la gare ?', 'La gauche', 'La droite', 'Tout droit'], ['Que doivent faire les voitures ?', 'Faire demi-tour.']],
    },
    ecriture: {
      titre: 'Corriger un itinéraire quand le col est fermé',
      consigne: 'Rayez la route dans votre plan. Écrivez le nom du col, la raison de la fermeture et l’autre moyen de transport indiqué.',
      champs: [['Col', 'La Furka'], ['Route', 'Fermée'], ['Raison', 'La neige'], ['Autre trajet', 'En train']],
    },
  },
  {
    document: {
      id: 'broye-sentier-plat', titre: 'Un chemin plat entre les champs de la Broye', genre: 'annonce',
      texte: 'Balade dans la plaine de la Broye, sur le Plateau. Le chemin est plat. Il passe entre deux champs. Pour revenir au village, suivez la petite route derrière la grange.',
      questions: [['Comment est le chemin ?', 'Plat', 'Raide', 'En escalier'],
        ['Que longe le chemin ?', 'Deux champs', 'Deux tunnels', 'Deux immeubles'], ['Par où revient-on au village ?', 'Par la petite route derrière la grange.']],
    },
    ecriture: {
      titre: 'Répondre à une personne qui cherche un trajet plat', a: 'Jo', objet: 'Chemin de la Broye',
      consigne: 'Jo cherche une promenade sans montée. Décrivez le chemin et indiquez comment revenir au village.',
      modele: 'Salut Jo. Le chemin entre les champs est plat. On peut revenir au village par la route derrière la grange.',
    },
  },
  {
    document: {
      id: 'les-pleiades-brouillard', titre: 'Modifier une sortie à cause du brouillard', genre: 'whatsapp', de: 'Nina',
      texte: 'Je suis aux Pléiades. Il y a du brouillard en haut. On ne voit pas les montagnes. Retrouvons-nous plus bas, à la gare de Blonay. Prends ton parapluie.',
      questions: [['Quel temps fait-il en haut ?', 'Il y a du brouillard', 'Il fait beau', 'Il neige'],
        ['Où est le nouveau rendez-vous ?', 'À la gare de Blonay', 'Au sommet', 'Au café des Pléiades'], ['Qu’est-ce que Nina demande de prendre ?', 'Un parapluie.']],
    },
    ecriture: {
      titre: 'Transmettre le nouveau rendez-vous', a: 'Léo', objet: 'Changement de lieu',
      consigne: 'Léo n’a pas reçu le message de Nina. Dites-lui où retrouver le groupe et pourquoi la vue est mauvaise en haut.',
      modele: 'Salut Léo ! On se retrouve à la gare de Blonay. En haut, il y a du brouillard. On ne voit pas les montagnes.',
    },
  },
  {
    document: {
      id: 'val-de-travers-roche', titre: 'Observer les roches du Jura à l’abri de la pluie', genre: 'publicite',
      texte: 'Atelier des roches au Val-de-Travers. Voyez le calcaire, une roche claire du Jura. Rendez-vous sous le toit du pavillon. Les enfants participent avec un adulte. Durée : 30 minutes.',
      questions: [['Quelle roche peut-on observer ?', 'Le calcaire', 'Le granit', 'L’ardoise'],
        ['Combien de temps dure l’atelier ?', '30 minutes', 'Une heure', 'Une journée'], ['Où commence l’atelier ?', 'Sous le toit du pavillon.']],
    },
    ecriture: {
      titre: 'Inscrire deux personnes à un atelier sur les roches', a: 'Accueil du pavillon', objet: 'Atelier calcaire',
      consigne: 'Écrivez pour réserver une place pour vous et une pour un enfant. Demandez où aller au début.',
      modele: 'Bonjour, je voudrais deux places pour l’atelier, une pour moi et une pour un enfant. Le rendez-vous est sous le pavillon ?',
    },
  },
  {
    document: {
      id: 'saanen-chalets', titre: 'Dessiner un chalet dans les Alpes', genre: 'email', de: 'Tom', a: 'Le groupe de dessin',
      texte: 'Bonjour, mercredi nous dessinons les chalets de Saanen, dans les Alpes. Regardez les balcons en bois. Apportez un crayon gris et un carnet. S’il pleut, dessinez depuis la place couverte.',
      questions: [['Que dessine le groupe ?', 'Des chalets', 'Des trains', 'Des vaches'],
        ['Que faut-il regarder ?', 'Les balcons en bois', 'Les toits des trains', 'Les ponts'], ['Où peut-on dessiner s’il pleut ?', 'Depuis la place couverte.']],
    },
    ecriture: {
      titre: 'Noter le matériel et le lieu de repli pour le dessin',
      consigne: 'Préparez la note de mercredi. Copiez le lieu, le sujet du dessin, ce qu’il faut apporter et le lieu prévu en cas de pluie.',
      champs: [['Lieu', 'Saanen'], ['Sujet', 'Les chalets'], ['Matériel', 'Un crayon gris et un carnet'], ['S’il pleut', 'La place couverte']],
    },
  },
  {
    document: {
      id: 'tourbiere-ponts-de-martel', titre: 'Rester sur la passerelle de la tourbière', genre: 'panneau',
      texte: 'Bienvenue aux Ponts-de-Martel, dans le Jura. Une passerelle en bois traverse la tourbière. Le sol est humide à côté. Restez sur le bois et gardez le chien en laisse.',
      questions: [['En quoi est la passerelle ?', 'En bois', 'En pierre', 'En verre'],
        ['Comment est le sol à côté ?', 'Humide', 'Sec', 'Gelé'], ['Que faire avec le chien ?', 'Le garder en laisse.']],
    },
    ecriture: {
      titre: 'Expliquer à un ami comment marcher près de la tourbière', a: 'Olivier', objet: 'Promenade avec ton chien',
      consigne: 'Votre ami veut venir avec un chien. Écrivez deux consignes du panneau avec « tu peux » ou « tu dois ».',
      modele: 'Salut Olivier. Tu peux passer sur la passerelle en bois. Tu dois garder ton chien en laisse, s’il te plaît.',
    },
  },
  {
    document: {
      id: 'cretes-chasseral-vent', titre: 'Choisir entre un chemin de crête et un chemin abrité', genre: 'annonce',
      texte: 'Deux chemins au Chasseral, dans le Jura. En haut, le chemin de crête est ouvert, mais il y a beaucoup de vent. En bas, le chemin entre les arbres est abrité. Les deux chemins partent du même arrêt.',
      questions: [['Où y a-t-il beaucoup de vent ?', 'Sur la crête', 'Entre les arbres', 'Dans la gare'],
        ['Quel chemin est abrité ?', 'Celui du bas', 'Celui du haut', 'Celui des crêtes'], ['D’où partent les deux chemins ?', 'Du même arrêt.']],
    },
    ecriture: {
      titre: 'Expliquer votre choix de chemin au Chasseral', a: 'Rosa', objet: 'Deux chemins',
      consigne: 'Choisissez le chemin du bas parce que votre amie n’aime pas le vent. Dites ce que vous verrez sur ce chemin.',
      modele: 'Salut Rosa. Prenons le chemin du bas : il y a moins de vent. On marche entre les arbres.',
    },
  },
  {
    document: {
      id: 'thurgovie-pommes-velo', titre: 'Suivre les flèches entre les vergers', genre: 'affiche',
      texte: 'Boucle à vélo en Thurgovie. Suivez les flèches bleues entre les vergers du Plateau. Faites une pause près du kiosque à jus. Après le kiosque, prenez le chemin à gauche pour revenir au départ.',
      questions: [['De quelle couleur sont les flèches ?', 'Bleues', 'Vertes', 'Noires'],
        ['Où peut-on faire une pause ?', 'Près du kiosque à jus', 'À la piscine', 'Devant le téléphérique'], ['De quel côté tourne-t-on après le kiosque ?', 'À gauche.']],
    },
    ecriture: {
      titre: 'Écrire les repères sur votre carte de vélo',
      consigne: 'Ajoutez sur votre carte la couleur des flèches, le type de paysage, la pause et le dernier changement de direction.',
      champs: [['Flèches', 'Bleues'], ['Paysage', 'Des vergers'], ['Pause', 'Près du kiosque à jus'], ['Après le kiosque', 'À gauche']],
    },
  },
  {
    document: {
      id: 'aletsch-jumelles', titre: 'Regarder le glacier depuis une terrasse', genre: 'email', de: 'Guide de la sortie', a: 'Les participantes et participants',
      texte: 'Pour la sortie d’Aletsch, on reste sur la terrasse face au glacier. Vous pouvez prendre des jumelles. Le guide montre la glace au loin. À 15 h, le groupe rentre ensemble à la station.',
      questions: [['Qu’est-ce que le guide montre ?', 'La glace', 'Un château', 'Un champ'],
        ['Qu’est-ce qui peut aider à voir de loin ?', 'Des jumelles', 'Une lampe', 'Un panier'], ['Quand rentre le groupe ?', 'À 15 h.']],
    },
    ecriture: {
      titre: 'Demander une paire de jumelles pour la sortie', a: 'Guide de la sortie', objet: 'Observation du glacier', repondre: true,
      consigne: 'Vous venez à la sortie. Demandez si le guide peut vous prêter des jumelles. Confirmez que vous rentrez à 15 h.',
      modele: 'Bonjour, je viens voir le glacier. Vous pouvez me prêter des jumelles ? Je rentre avec le groupe à 15 h.',
    },
  },
  {
    document: {
      id: 'saviese-bisse', titre: 'Distinguer un sentier et un canal dans le Valais', genre: 'panneau',
      texte: 'Près de Savièse, suivez le balisage jaune le long du bisse. Un bisse est un petit canal. L’eau va vers les prés. Le groupe s’arrête au premier pont pour regarder le canal.',
      questions: [['Qu’est-ce qu’un bisse ?', 'Un petit canal', 'Un grand lac', 'Une haute montagne'],
        ['Vers quoi va l’eau ?', 'Vers les prés', 'Vers la gare', 'Vers les glaciers'], ['Où s’arrête le groupe ?', 'Au premier pont.']],
    },
    ecriture: {
      titre: 'Donner une indication près du bisse à Savièse', a: 'Célia', objet: 'Retrouver le groupe',
      consigne: 'Célia veut rejoindre le groupe. Indiquez la couleur à suivre et où le groupe s’arrête.',
      modele: 'Salut Célia. Suis les marques jaunes le long du bisse. Nous t’attendons au premier pont.',
    },
  },
  {
    document: {
      id: 'emmental-collines', titre: 'Repérer les collines sur des photos de l’Emmental', genre: 'whatsapp', de: 'Daniel',
      texte: 'Je t’envoie trois photos. Sur la première, on voit les collines de l’Emmental. Sur la deuxième, il y a une ferme au milieu des prés. La dernière montre notre arrêt de bus. Mets les deux premières dans l’album « Paysages du Plateau ».',
      questions: [['Qu’est-ce qui est sur la première photo ?', 'Des collines', 'Une ferme', 'Un arrêt'],
        ['Que montre la dernière photo ?', 'L’arrêt de bus', 'Les prés', 'Un lac'], ['Quel est le nom de l’album ?', 'Paysages du Plateau.']],
    },
    ecriture: {
      titre: 'Légender les deux images que vous gardez',
      consigne: 'Écrivez une légende pour chacune des deux photos retenues et donnez le nom de leur album.',
      champs: [['Photo 1', 'Les collines de l’Emmental'], ['Photo 2', 'Une ferme au milieu des prés'], ['Album', 'Paysages du Plateau']],
    },
  },
  {
    document: {
      id: 'saentis-nuages', titre: 'Choisir une carte postale au Säntis', genre: 'publicite',
      texte: 'Cartes postales du Säntis. Une vue d’été montre des prés verts au pied des Alpes. La carte d’hiver montre le sommet dans la neige. Une troisième image montre le village sous les nuages. Demandez votre image au comptoir.',
      questions: [['Sur quelle carte voit-on la neige ?', 'La carte d’hiver', 'La carte d’été', 'La carte du village'],
        ['Où demande-t-on une carte ?', 'Au comptoir', 'Dans les prés', 'Au sommet'], ['Que voit-on sur la carte d’été ?', 'Des prés verts.']],
    },
    ecriture: {
      titre: 'Commander une carte où le sommet est visible', a: 'Boutique du Säntis', objet: 'Carte d’hiver',
      consigne: 'Vous voulez offrir la photo avec la neige. Nommez la saison et décrivez la carte que vous cherchez.',
      modele: 'Bonjour, je cherche la carte d’hiver. Je voudrais l’image avec le sommet dans la neige. Est-ce que vous l’avez ?',
    },
  },
  {
    document: {
      id: 'bus-jura-plateau', titre: 'Suivre un trajet du Plateau au Jura', genre: 'annonce',
      texte: 'Sortie de la classe. Départ à Yverdon-les-Bains, sur le Plateau. Le bus monte vers Sainte-Croix, dans le Jura. Sur le trajet, regardez les champs en bas et les sapins plus haut. Descendez à l’arrêt de la gare.',
      questions: [['D’où part le bus ?', 'D’Yverdon-les-Bains', 'De Sainte-Croix', 'De Zermatt'],
        ['Dans quelle région monte le bus ?', 'Dans le Jura', 'Sur le Plateau', 'Dans les Alpes'], ['Que voit-on plus haut ?', 'Des sapins.']],
    },
    ecriture: {
      titre: 'Compléter le carnet du trajet de classe',
      consigne: 'Notez le lieu de départ et la région d’arrivée. Notez aussi le paysage en bas et le nom de l’arrêt final.',
      champs: [['Départ', 'Yverdon-les-Bains'], ['Région d’arrivée', 'Le Jura'], ['Paysage en bas', 'Des champs'], ['Arrêt final', 'La gare']],
    },
  },
]

export function paysagesDocuments(theme: string) {
  return societeBankDocuments('paysages', theme, situations, 'A0-A1')
}
