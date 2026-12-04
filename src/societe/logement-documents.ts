import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'etat-des-lieux', titre: 'Préparer l’état des lieux d’entrée', genre: 'email', de: 'Régie du Verger', a: 'Lina Haddad',
      texte: 'Bonjour,\nNous vous attendons mardi à 17 h devant le logement. Prévoyez environ quarante minutes. Nous regarderons les pièces et noterons ensemble l’état des équipements avant la remise des clés. Si vous devez déplacer le rendez-vous, téléphonez au bureau avant lundi midi.\nMeilleures salutations',
      questions: [
        ['Où se trouve le point de rendez-vous ?', 'Devant le logement', 'Au bureau de la régie', 'Dans la buanderie'],
        ['Quand les clés seront-elles remises ?', 'Après la visite des pièces', 'Avant la visite des pièces', 'La semaine suivante'],
        ['Jusqu’à quand peut-on téléphoner pour déplacer le rendez-vous ?', 'Avant lundi midi'],
      ],
    },
    ecriture: {
      titre: 'Demander de noter un défaut à l’entrée', a: 'Régie du Verger', objet: 'État des lieux de mardi',
      consigne: 'Avant votre installation, vous avez remarqué une fissure dans la vitre de la chambre. Confirmez l’heure de la visite et demandez comment faire inscrire ce défaut dans le document.',
      modele: 'Bonjour, je confirme notre rendez-vous mardi à 17 h devant le logement. J’ai remarqué une fissure dans la vitre de la chambre. Pourriez-vous la noter pendant l’état des lieux ? Je peux vous montrer la vitre pendant la visite. Merci.',
    },
  },
  {
    document: {
      id: 'decompte-charges', titre: 'Rendez-vous pour lire le décompte', genre: 'email', de: 'Comptabilité de la régie', a: 'Paulo Neves',
      texte: 'Bonjour,\nNous avons reçu votre demande au sujet du décompte de chauffage. Le document que vous nous avez envoyé concerne l’année précédente. Apportez le nouveau décompte au rendez-vous du 22 octobre à 14 h. Si vous souhaitez venir avec une personne qui vous aide à lire le document, précisez-le dans votre réponse.\nCordialement',
      questions: [
        ['De quoi parle le décompte ?', 'Du chauffage', 'Du loyer du garage', 'De la facture du téléphone'],
        ['Quel document faut-il apporter ?', 'Le nouveau décompte', 'Le décompte de l’année précédente', 'Une copie du bail'],
        ['À quelle heure a lieu le rendez-vous ?', 'À 14 h'],
      ],
    },
    ecriture: {
      titre: 'Demander de l’aide pour le rendez-vous sur les charges', a: 'Comptabilité de la régie', objet: 'Rendez-vous du 22 octobre', repondre: true,
      consigne: 'Vous avez retrouvé le nouveau décompte. Confirmez votre venue, annoncez que votre frère vous accompagne et demandez si vous devez apporter aussi les factures de paiement.',
      modele: 'Bonjour, j’ai retrouvé le nouveau décompte de chauffage. Je confirme le rendez-vous du 22 octobre à 14 h. Mon frère m’accompagnera pour m’aider à lire le document. Faut-il apporter aussi les preuves de paiement ? Merci.',
    },
  },
  {
    document: {
      id: 'colocation-calme', titre: 'Chambre libre dans une colocation', genre: 'publicite',
      texte: 'Trois personnes partagent déjà l’appartement. La chambre libre donne sur le jardin. Le loyer annoncé comprend Internet. Les colocataires cuisinent chacun à leur tour et tiennent à garder l’appartement calme après 22 h. Les visites se font dimanche, sur rendez-vous.',
      questions: [
        ['Sur quoi donne la chambre ?', 'Sur le jardin', 'Sur la rue', 'Sur le parking'],
        ['Quel service est compris dans le loyer annoncé ?', 'Internet', 'Une place de garage', 'Le ménage de la chambre'],
        ['Que faut-il respecter après 22 h ?', 'Le calme dans l’appartement'],
      ],
    },
    ecriture: {
      titre: 'Prendre contact avec une colocation', a: 'Colocataires de l’annonce', objet: 'Chambre et visite',
      consigne: 'Présentez-vous et dites à quelle heure vous pourriez venir dimanche. Expliquez que vous travaillez tôt et posez une question sur le partage de la cuisine.',
      modele: 'Bonjour, je m’appelle Jorge et je cherche une chambre à partir de mai. Je travaille tôt, donc une colocation calme me convient. Puis-je visiter dimanche à 11 h ? Comment choisissez-vous les jours de cuisine ? Merci.',
    },
  },
  {
    document: {
      id: 'radiateur-froid', titre: 'Passage pour vérifier les radiateurs', genre: 'annonce',
      texte: 'Le technicien vérifiera les radiateurs mercredi. Il commence au rez-de-chaussée à 8 h et passera au deuxième étage à partir de 10 h. Dégagez l’espace devant les radiateurs. Si personne ne peut ouvrir, appelez la régie pour convenir d’un autre rendez-vous.',
      questions: [
        ['Quel étage est prévu à partir de 10 h ?', 'Le deuxième étage', 'Le premier étage', 'Le rez-de-chaussée'],
        ['Que faut-il libérer avant la visite ?', 'L’espace devant les radiateurs', 'Le local à vélos', 'La place de parking'],
        ['Qui appeler si personne ne peut ouvrir ?', 'La régie'],
      ],
    },
    ecriture: {
      titre: 'Ouvrir une demande pour un chauffage froid',
      consigne: 'Mina Nguyen habite au deuxième étage, porte 6. Depuis mardi, le radiateur de sa chambre reste froid. Elle est disponible le jeudi après 15 h. Complétez son signalement.',
      champs: [['Nom de famille', 'Nguyen'], ['Étage et porte', 'Deuxième étage, porte 6'], ['Pièce', 'La chambre'],
        ['Depuis quand ?', 'Depuis mardi'], ['Disponibilité', 'Jeudi après 15 h', 'Jeudi avant 8 h', 'Mercredi à 10 h']],
    },
  },
  {
    document: {
      id: 'objets-encombrants', titre: 'Déposer un meuble le jour de la collecte', genre: 'panneau',
      texte: 'La collecte des encombrants aura lieu mardi matin. Déposez les meubles lundi entre 18 h et 20 h sur la zone marquée près du portail. Gardez le passage libre. Les appareils électriques doivent être repris par le point de collecte, rue des Lilas.',
      questions: [
        ['Quand peut-on déposer un meuble près du portail ?', 'Lundi entre 18 h et 20 h', 'Lundi matin', 'Mardi entre 18 h et 20 h'],
        ['Que doit-on laisser libre ?', 'Le passage près du portail', 'La rue des Lilas', 'Le bureau de la régie'],
        ['Où vont les appareils électriques ?', 'Au point de collecte, rue des Lilas'],
      ],
    },
    ecriture: {
      titre: 'Demander un autre créneau pour débarrasser un meuble', a: 'Conciergerie', objet: 'Collecte de la semaine prochaine',
      consigne: 'Vous travaillez lundi soir et vous voulez déposer une petite armoire. Demandez s’il existe un autre créneau et dites où vous pouvez garder l’armoire en attendant.',
      modele: 'Bonjour, je travaille lundi soir et je ne pourrai pas déposer mon armoire entre 18 h et 20 h. Y a-t-il un autre créneau prévu ? En attendant, je peux la garder dans mon appartement pour ne pas bloquer le passage.',
    },
  },
  {
    document: {
      id: 'boite-a-livres', titre: 'Une boîte à livres dans le hall', genre: 'affiche',
      texte: 'Prenez un livre ou déposez-en un en bon état. Glissez-le sur l’étagère et ne laissez rien devant la boîte. Le petit bac du bas est réservé aux livres pour enfants. Si la boîte est pleine, rapportez votre livre et réessayez un autre jour.',
      questions: [
        ['Quels livres peut-on déposer ?', 'Des livres en bon état', 'Seulement des livres neufs', 'Les livres abîmés'],
        ['À quoi sert le bac du bas ?', 'Aux livres pour enfants', 'Aux journaux du jour', 'Aux livres à emporter à la cave'],
        ['Que faire si la boîte est pleine ?', 'Rapporter le livre et réessayer un autre jour'],
      ],
    },
    ecriture: {
      titre: 'Proposer son aide pour la boîte à livres', a: 'Groupe du hall', objet: 'Rangement des livres',
      consigne: 'Vous avez remarqué des piles devant la boîte à livres. Proposez un jour pour les ranger et une façon de garder l’entrée accessible.',
      modele: 'Bonjour, j’ai vu des livres posés devant la boîte. Je peux venir les ranger jeudi après 18 h. Pour garder l’entrée libre, je propose de laisser un rappel sur la porte et de mettre les livres pour enfants dans le bac du bas.',
    },
  },
  {
    document: {
      id: 'jardin-arrosage', titre: 'Le tableau d’arrosage du jardin commun', genre: 'whatsapp', de: 'Sofia',
      texte: 'Salut tout le monde ! Il n’y a personne pour arroser mercredi soir. Le robinet est derrière la cabane. Prenez l’arrosoir vert et remettez-le près de la porte après usage. Si la terre est encore humide, inutile d’arroser. Qui peut passer mercredi ?',
      questions: [
        ['Quel soir est encore libre ?', 'Mercredi', 'Jeudi', 'Vendredi'],
        ['Où se trouve le robinet ?', 'Derrière la cabane', 'Devant la boîte à livres', 'Sous l’escalier'],
        ['Dans quel cas peut-on éviter d’arroser ?', 'Si la terre est encore humide'],
      ],
    },
    ecriture: {
      titre: 'Organiser un relais pour arroser le jardin', a: 'Sofia', objet: 'Mercredi au jardin', repondre: true,
      consigne: 'Vous ne rentrez que vers 20 h, mais pouvez passer ensuite. Répondez à Sofia, demandez si le jardin est encore accessible à cette heure et proposez de vérifier l’humidité de la terre.',
      modele: 'Salut Sofia, je rentre vers 20 h et je peux passer juste après. Le jardin est-il encore accessible à cette heure ? Je vérifierai la terre avant d’arroser et je remettrai l’arrosoir à sa place.',
    },
  },
  {
    document: {
      id: 'badge-entree', titre: 'Retirer le nouveau badge de l’immeuble', genre: 'panneau',
      texte: 'Les nouveaux badges sont disponibles jeudi de 16 h à 19 h à la loge. Apportez votre ancien badge, même s’il fonctionne encore. Les personnes absentes peuvent prendre rendez-vous avec la conciergerie le vendredi. La clé de l’appartement ne change pas.',
      questions: [
        ['Où retirer un badge jeudi ?', 'À la loge', 'Dans la cour', 'Au bureau de poste'],
        ['Que faut-il présenter à la remise ?', 'L’ancien badge', 'La clé du local à vélos', 'Une facture de chauffage'],
        ['Quelle clé reste la même ?', 'La clé de l’appartement'],
      ],
    },
    ecriture: {
      titre: 'Demander un badge de remplacement',
      consigne: 'Dimitri Lopes habite au numéro 12, appartement 4. Il a perdu son badge dimanche, mais il a toujours sa clé. Il peut venir vendredi à 17 h. Complétez sa demande.',
      champs: [['Nom', 'Lopes'], ['Adresse et appartement', 'Numéro 12, appartement 4'], ['Jour de la perte', 'Dimanche'],
        ['Équipement demandé', 'Badge d’entrée', 'Clé d’appartement', 'Clé de cave'], ['Créneau proposé', 'Vendredi à 17 h']],
    },
  },
  {
    document: {
      id: 'entree-accessible', titre: 'Accès sans marche pour la visite', genre: 'email', de: 'Accueil des visites', a: 'Amal Said',
      texte: 'Bonjour,\nLa porte principale a une marche. Pour entrer sans marche, contournez le bâtiment par la droite jusqu’à la porte latérale. Une sonnette permet d’appeler la personne qui assure la visite. Merci de nous indiquer avant jeudi si vous avez besoin de cette entrée.\nCordialement',
      questions: [
        ['Quelle porte a une marche ?', 'La porte principale', 'La porte latérale', 'Les deux portes'],
        ['Par quel côté doit-on contourner le bâtiment ?', 'Par la droite', 'Par la gauche', 'Par l’arrière du parking'],
        ['Que trouve-t-on à côté de la porte latérale ?', 'Une sonnette'],
      ],
    },
    ecriture: {
      titre: 'Vérifier l’accès avant une visite', a: 'Accueil des visites', objet: 'Accès au logement pour samedi', repondre: true,
      consigne: 'Vous êtes en fauteuil roulant. Confirmez que vous utiliserez la porte latérale. Demandez si toutes les pièces sont accessibles sans marche et où retrouver la personne qui fait visiter.',
      modele: 'Bonjour, merci pour ces précisions. J’utiliserai la porte latérale samedi. Une fois à l’intérieur, peut-on rejoindre toutes les pièces sans marche ? Dois-je vous attendre près de la sonnette ou devant le logement ?',
    },
  },
  {
    document: {
      id: 'place-demenagement', titre: 'Un véhicule de déménagement dans la cour', genre: 'whatsapp', de: 'Ismaël, appartement 8',
      texte: 'Bonjour, je déménage samedi matin. Le véhicule restera dans la cour de 9 h à 11 h. Je laisse libre le passage de gauche pour la sortie des vélos. Si vous attendez une livraison à cette heure, écrivez-moi vendredi pour qu’on s’organise.',
      questions: [
        ['Combien de temps le véhicule reste-t-il dans la cour ?', 'Deux heures', 'Une heure', 'Trois heures'],
        ['Quel passage doit rester libre ?', 'Celui de gauche', 'Celui de droite', 'Le passage vers la cave'],
        ['Quel jour faut-il écrire si on attend une livraison ?', 'Vendredi'],
      ],
    },
    ecriture: {
      titre: 'Informer ses voisins de son déménagement', a: 'Habitants de l’immeuble', objet: 'Passage de meubles samedi',
      consigne: 'Pendant votre déménagement, vous utilisez l’ascenseur de 10 h à 11 h, avec une pause à 10 h 30. Prévenez les voisins et proposez une façon de vous joindre si quelqu’un a besoin de passer.',
      modele: 'Bonjour, samedi je transporterai mes meubles de 10 h à 11 h par l’ascenseur. Je le laisserai libre à 10 h 30. Si vous avez besoin de l’utiliser avant, sonnez chez moi à l’appartement 3. Merci de votre patience.',
    },
  },
  {
    document: {
      id: 'coupure-eau', titre: 'Coupure d’eau annoncée pour jeudi', genre: 'panneau',
      texte: 'Jeudi, l’eau sera coupée de 8 h 30 à 11 h dans le bâtiment B. Pendant ce temps, la buanderie de ce bâtiment restera fermée. Si la coupure dure plus longtemps que prévu, un nouvel avis sera affiché dans le hall.',
      questions: [
        ['Quel bâtiment est concerné ?', 'Le bâtiment B', 'Le bâtiment A', 'Les deux bâtiments'],
        ['Quel local sera fermé pendant la coupure ?', 'La buanderie', 'La cave', 'Le garage'],
        ['Où trouver une information si la coupure dure plus longtemps ?', 'Dans le hall'],
      ],
    },
    ecriture: {
      titre: 'Déplacer un rendez-vous pendant la coupure', a: 'Service d’aide à domicile', objet: 'Visite de jeudi',
      consigne: 'Une personne doit venir nettoyer votre logement jeudi à 9 h. La coupure d’eau dure jusqu’à 11 h. Expliquez la situation et proposez jeudi à 13 h ou vendredi matin.',
      modele: 'Bonjour, l’eau sera coupée jeudi de 8 h 30 à 11 h dans mon immeuble. Pouvez-vous déplacer notre rendez-vous de 9 h ? Je suis disponible jeudi à 13 h ou vendredi matin. Merci de me dire quel horaire vous convient.',
    },
  },
  {
    document: {
      id: 'bruit-reunion', titre: 'Un message à propos du bruit', genre: 'whatsapp', de: 'Sarah, au-dessous',
      texte: 'Bonjour, ce matin j’ai entendu de la musique très forte au-dessus de chez moi. Demain j’ai un entretien en ligne de 9 h à 10 h. Pourriez-vous baisser le volume pendant ce créneau ? Ensuite, je serai sortie. Merci !',
      questions: [
        ['Quel bruit Sarah a-t-elle entendu ?', 'De la musique', 'Un aspirateur', 'Des travaux de plomberie'],
        ['Pourquoi a-t-elle besoin de calme demain ?', 'Elle a un entretien en ligne', 'Elle reçoit des ouvriers', 'Elle va déménager'],
        ['Sur quelle tranche demande-t-elle de baisser le volume ?', 'De 9 h à 10 h'],
      ],
    },
    ecriture: {
      titre: 'Trouver un arrangement pour le bruit', a: 'Sarah', objet: 'Demain matin', repondre: true,
      consigne: 'Répondez à Sarah. Dites que vous avez compris, expliquez que vous pouvez utiliser un casque et proposez d’échanger si le bruit revient.',
      modele: 'Bonjour Sarah, merci de m’avoir prévenu. Demain matin, j’utiliserai un casque au lieu d’écouter la musique avec les enceintes. Si vous entendez encore du bruit pendant votre entretien, envoyez-moi un message. Bonne chance pour demain.',
    },
  },
  {
    document: {
      id: 'local-velos', titre: 'Les places dans le local à vélos', genre: 'affiche',
      texte: 'Les vélos de tous les jours vont sur les supports proches de la porte. Les vélos rarement utilisés vont au fond du local. Ne mettez rien devant le tableau électrique. Pour demander une place pour un vélo cargo, passez à la loge le mardi soir.',
      questions: [
        ['Où placer un vélo utilisé tous les jours ?', 'Près de la porte', 'Devant le tableau électrique', 'Au fond du local'],
        ['Quel équipement doit rester accessible ?', 'Le tableau électrique', 'Le robinet du jardin', 'La boîte à livres'],
        ['Quand peut-on demander une place pour un vélo cargo ?', 'Le mardi soir'],
      ],
    },
    ecriture: {
      titre: 'Demander une place pour un vélo cargo',
      consigne: 'Iris Gomez demande une place pour un vélo cargo au bâtiment C. Le vélo mesure 2 mètres et elle l’utilise chaque matin. Elle peut passer à la loge mardi à 18 h 15. Complétez sa demande.',
      champs: [['Nom', 'Gomez'], ['Bâtiment', 'C'], ['Longueur du vélo', '2 mètres'], ['Fréquence', 'Chaque matin', 'Une fois par mois', 'Jamais'],
        ['Créneau', 'Mardi à 18 h 15']],
    },
  },
  {
    document: {
      id: 'colis-chez-voisin', titre: 'Le colis chez un voisin', genre: 'whatsapp', de: 'Deniz, appartement 5',
      texte: 'Salut ! La livreuse est passée pour ton colis de livres. Comme tu étais absent, elle me l’a confié. Tu peux le reprendre aujourd’hui entre 18 h et 20 h. Si tu arrives après, écris-moi et on choisira un autre moment demain.',
      questions: [
        ['Que contient le colis ?', 'Des livres', 'Du linge', 'Des outils'],
        ['Qui a reçu le colis ?', 'Deniz', 'La régie', 'La personne absente'],
        ['Quand peut-on reprendre le colis aujourd’hui ?', 'Entre 18 h et 20 h'],
      ],
    },
    ecriture: {
      titre: 'Fixer une autre heure pour reprendre son colis', a: 'Deniz', objet: 'Mon colis de livres', repondre: true,
      consigne: 'Remerciez Deniz. Vous rentrez ce soir à 21 h. Proposez de reprendre le colis demain à 8 h ou à midi et attendez sa confirmation.',
      modele: 'Merci Deniz d’avoir pris mon colis ! Je rentre seulement vers 21 h ce soir. Est-ce que je peux venir demain à 8 h ou à midi ? Dis-moi ce qui t’arrange et j’attendrai ta réponse.',
    },
  },
  {
    document: {
      id: 'prise-mesures', titre: 'Prendre les mesures d’une fenêtre', genre: 'email', de: 'Menuiserie du Parc', a: 'Chloé Varga',
      texte: 'Bonjour,\nLe menuisier souhaite mesurer la fenêtre du salon vendredi vers 16 h. Il n’effectuera pas encore la réparation. Prévoyez un accès libre devant la fenêtre. S’il n’y a personne dans le logement, nous reprendrons contact pour une nouvelle date.\nMeilleures salutations',
      questions: [
        ['Que fera le menuisier vendredi ?', 'Il mesurera la fenêtre', 'Il remplacera la fenêtre', 'Il réparera le radiateur'],
        ['Dans quelle pièce doit-il passer ?', 'Dans le salon', 'Dans la chambre', 'Dans la cuisine'],
        ['Que se passe-t-il si personne n’est là ?', 'L’entreprise reprendra contact pour une nouvelle date'],
      ],
    },
    ecriture: {
      titre: 'Confirmer une intervention en précisant l’accès', a: 'Menuiserie du Parc', objet: 'Mesures de vendredi', repondre: true,
      consigne: 'Confirmez que vous serez là à 16 h. Le nom n’est pas encore sur la sonnette. Expliquez comment vous appeler en arrivant, puis demandez combien de temps la visite prendra.',
      modele: 'Bonjour, je serai chez moi vendredi à 16 h et je vais libérer l’accès à la fenêtre du salon. Mon nom n’est pas sur la sonnette. Appelez-moi en arrivant devant l’entrée. Combien de temps faut-il prévoir pour la visite ?',
    },
  },
  {
    document: {
      id: 'quitter-logement', titre: 'Préparer le départ du logement', genre: 'email', de: 'Régie des Saules', a: 'Matteo Ramos',
      texte: 'Bonjour,\nPour notre rendez-vous du 30 juin, apportez toutes les clés reçues lors de votre arrivée, y compris celle de la cave. Nous regarderons ensemble le logement, puis nous noterons sur le document les clés rendues. Merci de nous communiquer une adresse pour votre courrier après le déménagement.\nCordialement',
      questions: [
        ['Quelle clé la régie cite-t-elle en plus ?', 'Celle de la cave', 'Celle du local à vélos', 'Celle de la boîte aux livres'],
        ['Que va noter la régie sur le document ?', 'Les clés rendues', 'Le nouveau prix du loyer', 'Le nombre de cartons'],
        ['Pourquoi faut-il une adresse après le déménagement ?', 'Pour le courrier'],
      ],
    },
    ecriture: {
      titre: 'Confirmer sa remise de clés', a: 'Régie des Saules', objet: 'Remise des clés du 30 juin', repondre: true,
      consigne: 'Confirmez la date et annoncez que vous avez retrouvé la clé de la cave. Votre nouvelle adresse n’est pas encore confirmée. Demandez si vous pouvez l’envoyer la semaine suivante.',
      modele: 'Bonjour, je confirme le rendez-vous du 30 juin. J’ai retrouvé la clé de la cave et je l’apporterai avec les autres clés. Ma nouvelle adresse n’est pas encore confirmée. Puis-je vous la communiquer la semaine prochaine ? Merci.',
    },
  },
  {
    document: {
      id: 'caves-numerotees', titre: 'Mieux reconnaître sa cave', genre: 'annonce',
      texte: 'Les caves portent désormais le numéro de l’appartement. Vous trouverez le numéro en haut de la porte. Si votre clé n’ouvre pas la cave qui porte votre numéro, notez les deux numéros et signalez-le à la loge. Les couloirs restent ouverts, mais ils ne servent pas au rangement.',
      questions: [
        ['À quoi correspondent les nouveaux numéros ?', 'Aux numéros des appartements', 'Aux étages', 'Aux numéros des badges'],
        ['Où lit-on le numéro de la cave ?', 'En haut de sa porte', 'Sur la clé', 'À côté du portail'],
        ['Où signaler une clé qui ne correspond pas au numéro ?', 'À la loge'],
      ],
    },
    ecriture: {
      titre: 'Déclarer une erreur de numéro de cave',
      consigne: 'La clé d’Emel Kaya ouvre la cave 8. Elle habite l’appartement 6 et sa clé n’ouvre pas la porte 6. Elle est passée mercredi à 17 h. Complétez le signalement.',
      champs: [['Nom', 'Kaya'], ['Appartement', '6'], ['Numéro de la cave qui s’ouvre', '8'], ['Numéro attendu', '6'],
        ['Date du constat', 'Mercredi à 17 h']],
    },
  },
  {
    document: {
      id: 'reunion-entree', titre: 'Réunion au sujet de l’entrée commune', genre: 'affiche',
      texte: 'Mercredi à 19 h dans la salle commune, nous parlerons de l’éclairage à l’entrée et des objets laissés dans le passage. Les habitants peuvent venir ou remettre une proposition écrite à la loge avant mardi soir. Le résumé sera affiché la semaine suivante.',
      questions: [
        ['Quel équipement est à l’ordre du jour ?', 'L’éclairage à l’entrée', 'Les radiateurs', 'Le badge de la cave'],
        ['Comment participer si on ne peut pas venir ?', 'Déposer une proposition à la loge', 'Téléphoner au menuisier', 'Écrire sur le mur du hall'],
        ['Quand le résumé sera-t-il affiché ?', 'La semaine suivante'],
      ],
    },
    ecriture: {
      titre: 'Proposer un changement dans l’entrée', a: 'Groupe de l’immeuble', objet: 'Éclairage près des boîtes aux lettres',
      consigne: 'Vous ne pouvez pas venir mercredi. Signalez que l’entrée reste sombre près des boîtes aux lettres et proposez une action. Demandez où consulter le résumé.',
      modele: 'Bonjour, je ne peux pas venir mercredi. Le soir, on voit mal les noms près des boîtes aux lettres. Je propose d’ajouter une lampe dans ce coin, sans gêner le passage. Où pourrai-je lire le résumé de la réunion ?',
    },
  },
]

export function logementDocuments(theme: string) {
  return societeBankDocuments('logement', theme, situations)
}
