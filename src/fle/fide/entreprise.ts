import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const entreprise: Partial<Record<MissionId,Atelier>> = {
  'atelier-entreprise-1':{
    start:'Awa commence son stage dans une menuiserie. Elle cherche monsieur Blanc, son responsable.',
    goals:[
      'Je peux expliquer ma visite.',
      'Je peux demander où aller.',
      'Je peux reconnaître le responsable.',
      'Je peux vérifier une consigne de sécurité.'
    ],
    priority:'Je veux trouver mon responsable et le saluer avant de commencer mon stage.',
    titles:{
      listening:'Je cherche monsieur Blanc',
      read:'Je vérifie les consignes du stage',
      dialogue:'Je me présente à mon arrivée',
      writing:'Je signale mon arrivée'
    },
    lexicon:[
      ['le sac à dos','grammaire/fle/parcours/a2-mot-sac-a-dos','Awa le porte sur ses épaules.'],
      ['le casque','vocabulaire/outils/casque-de-chantier','Il protège la tête dans l’atelier.'],
      ['la porte','grammaire/fle/parcours/a2-mot-porte','On l’ouvre pour entrer.'],
      ['la fenêtre','grammaire/fle/parcours/a2-mot-fenetre','On voit le paysage à travers la vitre.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Pourquoi Awa est-elle dans cette entreprise ?','Elle commence un stage.'],
        ['Dans quelle pièce travaille monsieur Blanc ?','Dans l’atelier.'],
        ['Près de quoi se trouve-t-il ?','Près de la grande fenêtre.'],
        ['Quelle est la couleur du casque d’Awa ?','Orange.'],
        ['Qui garde son sac ?','La personne à l’accueil.']
      ],
      sounds:[
        ['mon stage / mon badge','mon stage'],
        ['un casque bleu / un casque blanc','un casque blanc'],
        ['avant d’entrer / avant de rentrer','avant d’entrer']
      ]
    },
    document:{
      title:'Menuiserie du Lac · Premier jour',
      text:'Stagiaires, passez à l’accueil à 8 h. Laissez votre sac au comptoir et mettez un casque. Dans l’atelier, restez sur le chemin jaune. Attendez votre responsable avant de toucher les outils. La visite commence à 8 h 15.',
      questions:[
        ['À quelle heure faut-il arriver à l’accueil ?','À 8 h.'],
        ['Où faut-il déposer son sac ?','Au comptoir.'],
        ['Quelle couleur indique le chemin dans l’atelier ?','Le jaune.'],
        ['Quand commence la visite ?','À 8 h 15.']
      ],
      decision:['Vous arrivez devant les outils. Votre responsable est absent. Que faites-vous ?','J’attends mon responsable sans toucher les outils.']
    },
    languageTitle:'Je précise le lieu',
    language:{
      title:'Où est la personne ?',
      rule:'Dans indique un espace. Près de signifie tout près d’un lieu ou d’un objet. Marc est dans le hall. Monsieur Blanc est près de la fenêtre.',
      practice:[
        ['Marc travaille … le hall. (dans / près de)','Marc travaille dans le hall.'],
        ['Le casque est … la porte. (dans / près de)','Le casque est près de la porte.'],
        ['Awa entre … l’atelier. (près de / dans)','Awa entre dans l’atelier.'],
        ['Le responsable attend … la fenêtre. (près de / dans)','Le responsable attend près de la fenêtre.']
      ],
      change:['Remplacez le hall par l’atelier. Marc est dans le hall.','Marc est dans l’atelier.'],
      speak:['Demandez à Marc où se trouve votre responsable.','Où est mon responsable, s’il vous plaît ?'],
      tip:'Pour demander un lieu, commencez votre question par Où.'
    },
    writing:{
      draft:['Je suis dans le hall avec monsieur Blanc. J’ai un casque blanc. Awa','Je suis dans l’atelier avec monsieur Blanc. J’ai un casque orange. Awa'],
      fields:[
        ['Stagiaire','Awa'],
        ['Lieu actuel','Atelier'],
        ['Responsable','Monsieur Blanc'],
        ['Protection','Casque orange']
      ],
      taskTitle:'Un SMS à la personne qui suit votre stage',
      task:['Vous êtes Awa. Écrivez à votre formatrice pour la rassurer. Indiquez où vous êtes, qui vous avez trouvé et ce que vous portez pour protéger votre tête. Signez le message.','Bonjour, je suis dans l’atelier. J’ai trouvé monsieur Blanc et je porte mon casque orange. À bientôt ! Awa'],
      review:'Votre formatrice sait-elle que vous avez trouvé votre responsable et mis le casque ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Awa','Marc'],
      order:[4,2,1,3],
      lines:[
        'Bonjour, je suis Awa, la nouvelle stagiaire.',
        'Bienvenue, Awa ! Qui cherchez-vous ?',
        'Je cherche monsieur Blanc. Où est-il ?',
        'Dans l’atelier, près de la fenêtre.'
      ],
      change:['Vous cherchez madame Blanc. Posez votre question.','Je cherche madame Blanc. Où est-elle ?']
    },
    forms:[
      ['Expliquez votre visite.','Je commence mon stage aujourd’hui.'],
      ['Demandez le chemin.','Où est l’atelier, s’il vous plaît ?'],
      ['Demandez un signe pour reconnaître la personne.','Comment reconnaître monsieur Blanc ?'],
      ['Vérifiez une consigne.','Je mets le casque avant d’entrer ?']
    ],
    help:'Bonjour, je suis… · Je cherche… · Où est… ? · Je dois… ?',
    partner:'Vous connaissez déjà monsieur Blanc ?',
    reply:'Non. Comment puis-je le reconnaître ?',
    cards:['Awa','Marc','Observation'],
    roles:[
      'Vous êtes Awa. Présentez-vous à l’accueil. Cherchez monsieur Blanc et demandez comment le reconnaître. Vérifiez ce que vous devez faire avant d’entrer.',
      'Vous êtes Marc. Monsieur Blanc porte un casque blanc près de la fenêtre de l’atelier. Indiquez la porte à Awa et donnez-lui le casque orange. Gardez son sac.'
    ],
    observation:'Awa sait-elle où aller, comment reconnaître le responsable et quand mettre son casque ?',
    success:'Bonjour, je suis Awa, la stagiaire. Où est monsieur Blanc ? — Dans l’atelier, près de la fenêtre. — Comment le reconnaître ? — Il porte un casque blanc. — Et moi, je dois en mettre un ? — Oui, mettez ce casque orange avant d’entrer.',
    twistFor:'A',
    twist:'La porte de l’atelier est fermée. Revenez à l’accueil et demandez de l’aide.',
    outcome:'La porte est fermée. Vous pouvez m’aider à entrer ?',
    events:[
      'Porte fermée',
      {label:'Casque trop grand',twistFor:'A',twist:'Le casque glisse quand vous bougez la tête. Demandez une autre taille avant d’entrer.',outcome:'Ce casque est trop grand. Vous avez un casque plus petit ?'},
      {label:'Responsable en réunion',twistFor:'B',twist:'Monsieur Blanc est en réunion. Proposez à Awa de l’attendre à l’accueil.',outcome:'Il est en réunion. Attendez ici, s’il vous plaît.'}
    ],
    transfer:['Vous commencez un stage dans un hôtel. À la réception, demandez où se trouve la responsable de la salle et comment la reconnaître.','Bonjour, je suis la nouvelle stagiaire. Où est la responsable de la salle ? Comment puis-je la reconnaître ?'],
    field:'Repérez le point d’accueil à l’entrée d’une école ou d’une entreprise.',
    fieldQuestion:'À qui pouvez-vous demander votre chemin ?',
    guide:{
      first:'Demander où se présenter.',
      second:'Identifier une personne et une règle.',
      spot:'Suivre le sac et le casque orange.',
      hear:'Distinguer les deux casques.',
      read:'Séparer arrivée et visite.',
      teach:'Montrer un espace puis un repère.',
      check:'Relire le SMS en regardant la scène finale.',
      props:'Un sac et deux objets de couleurs différentes.',
      support:'Mimer le geste de mettre le casque.',
      game:'Guider sans entrer dans une zone de travail.',
      challenge:'Demander un casque ajusté.',
      result:'La stagiaire trouve son responsable en sécurité.'
    },
    criteria:[
      'Se présente à l’accueil.',
      'Demande un lieu.',
      'Identifie le responsable.',
      'Vérifie la protection.'
    ],
    follow:'Jouez à deux l’arrivée à l’hôtel. Inversez les rôles.'
  },
  'atelier-entreprise-2':{
    start:'Elsa visite une entreprise avec Hugo. Une collègue arrive plus tard. Elsa veut lui annoncer les étapes de la visite et lui dire où rendre son casque.',
    goals:[
      'Je peux demander le programme.',
      'Je peux nommer trois lieux de travail.',
      'Je peux annoncer les étapes dans l’ordre.',
      'Je peux dire où rendre le casque.'
    ],
    priority:'Je veux expliquer le parcours à ma collègue pour qu’elle puisse nous rejoindre.',
    titles:{
      listening:'Je repère les arrêts de la visite',
      read:'Je consulte le programme du groupe',
      dialogue:'J’annonce la suite de la visite',
      writing:'Je préviens ma collègue'
    },
    lexicon:[
      ['le bureau','grammaire/fle/parcours/a2-mot-bureau','On peut y poser un ordinateur et des dossiers.'],
      ['le carton','grammaire/fle/parcours/a2-mot-carton','On y met les objets à envoyer.'],
      ['la sortie','vocabulaire/ville/sortie','Cette porte permet de quitter le bâtiment.'],
      ['le casque','vocabulaire/outils/casque-de-chantier','On le met sur la tête avant la visite de l’atelier.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Dans quelle pièce commence la visite ?','Dans le bureau.'],
        ['Où va le groupe juste après le bureau ?','Dans l’atelier.'],
        ['Que faut-il mettre avant d’entrer dans l’atelier ?','Un casque bleu.'],
        ['Que montre Hugo au dépôt ?','Les cartons prêts à partir.'],
        ['Où faut-il rendre les casques ?','Près de la sortie.']
      ],
      sounds:[
        ['la visite / la liste','la visite'],
        ['votre sac bleu / votre casque bleu','votre casque bleu'],
        ['les cartons / les cartes','les cartons']
      ]
    },
    document:{
      title:'Groupe du matin · Visite avec Hugo',
      text:'À 9 h, accueil dans le bureau. À 9 h 15, visite de l’atelier. À 9 h 40, découverte du dépôt. Fin à 10 h. Vous arrivez en retard ? Attendez Hugo dans le bureau. Ne rejoignez pas le groupe sans lui.',
      questions:[
        ['À quelle heure commence la visite du matin ?','À 9 h.'],
        ['Quel lieu découvre-t-on à 9 h 15 ?','L’atelier.'],
        ['À quelle heure passe-t-on au dépôt ?','À 9 h 40.'],
        ['Quand la visite se termine-t-elle ?','À 10 h.']
      ],
      decision:['Vous arrivez à 9 h 20. Le groupe est déjà parti. Où attendez-vous Hugo ?','Je l’attends dans le bureau.']
    },
    languageTitle:'Je présente les étapes',
    language:{
      title:'D’abord, ensuite, enfin',
      rule:'D’abord annonce le début. Ensuite indique ce qui vient après. Enfin annonce la dernière étape. D’abord, on entre. Ensuite, on visite. Enfin, on sort.',
      practice:[
        ['…, on commence dans le bureau. (D’abord / Enfin)','D’abord, on commence dans le bureau.'],
        ['…, on passe à l’atelier avant le dépôt. (Enfin / Ensuite)','Ensuite, on passe à l’atelier avant le dépôt.'],
        ['…, on termine au dépôt. (Enfin / D’abord)','Enfin, on termine au dépôt.'],
        ['…, on met le casque. Ensuite, on entre. (Enfin / D’abord)','D’abord, on met le casque.']
      ],
      change:['La visite se termine à la sortie. Commencez par « Enfin, on… ».','Enfin, on termine la visite à la sortie.'],
      speak:['Présentez la première étape et la dernière.','D’abord, on visite le bureau. Enfin, on va au dépôt.'],
      tip:'Comptez les étapes sur vos doigts pour les annoncer dans l’ordre.'
    },
    writing:{
      draft:['Lina, on commence au dépôt. On finit dans le bureau. Elsa','Lina, on commence dans le bureau. On finit au dépôt. Elsa'],
      fields:[
        ['Première étape','Bureau'],
        ['Deuxième étape','Atelier'],
        ['Dernière étape','Dépôt'],
        ['Retour du casque','Près de la sortie']
      ],
      taskTitle:'Le programme pour Lina',
      task:['Vous êtes Elsa. Votre collègue Lina est en retard. Envoyez-lui un message. Présentez les trois étapes dans l’ordre. Dites où attendre Hugo et où rendre le casque.','Salut Lina ! D’abord, on visite le bureau. Ensuite, on passe à l’atelier. Enfin, on va au dépôt. Attends Hugo dans le bureau. On rend le casque près de la sortie. Elsa'],
      review:'Lina connaît-elle l’ordre de la visite et les deux consignes ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Elsa','Hugo'],
      order:[3,1,4,2],
      lines:[
        'On commence par le bureau ?',
        'Oui, puis on passe à l’atelier.',
        'Et après l’atelier, on termine où ?',
        'Au dépôt, avec les cartons.'
      ],
      change:['Le dépôt est fermé. Annoncez une fin de visite à l’atelier.','Le dépôt est fermé. On termine à l’atelier.']
    },
    forms:[
      ['Demandez le point de départ.','Où commence la visite ?'],
      ['Annoncez la deuxième étape.','Ensuite, on passe à l’atelier.'],
      ['Vérifiez la dernière étape.','On termine bien au dépôt ?'],
      ['Expliquez quand rendre les casques.','On les rend à la fin de la visite.']
    ],
    help:'On commence par… · Et après ? · Ensuite… · On termine…',
    partner:'Je peux laisser le casque à l’atelier ?',
    reply:'Non, gardez-le pour le dépôt. Rendez-le près de la sortie.',
    cards:['Elsa','Hugo','Observation'],
    roles:[
      'Vous êtes Elsa. Demandez les étapes de la visite à Hugo. Demandez quand mettre et rendre le casque. Répétez le parcours pour vérifier.',
      'Vous êtes Hugo. Annoncez le bureau, puis l’atelier et enfin le dépôt. Faites mettre le casque avant l’atelier. Expliquez où le rendre à la fin.'
    ],
    observation:'Elsa annonce-t-elle les trois lieux dans l’ordre et le moment de rendre le casque ?',
    success:'Par où commence-t-on ? — Ici, dans le bureau. Mettez votre casque avant l’atelier. — Donc le bureau, puis l’atelier. Et après ? — Le dépôt. — Quand est-ce que je rends le casque ? — À la fin, près de la sortie.',
    twistFor:'B',
    twist:'Le dépôt ferme plus tôt. Après le bureau, annoncez le dépôt puis l’atelier. Faites mettre le casque dès la sortie du bureau.',
    outcome:'On change le programme. Mettez le casque maintenant. On va au dépôt, puis à l’atelier.',
    events:[
      'Ordre modifié',
      {label:'Collègue en retard',twistFor:'A',twist:'Lina arrive à 9 h 25. Demandez où elle doit vous attendre.',outcome:'Lina est en retard. Où doit-elle nous attendre ?'},
      {label:'Sortie fermée',twistFor:'B',twist:'La sortie habituelle est fermée. Annoncez un retour des casques dans le bureau.',outcome:'La sortie est fermée. Rendez vos casques dans le bureau.'}
    ],
    transfer:['À la bibliothèque, vous accueillez un lecteur. Annoncez le parcours de la visite dans cet ordre. Accueil, livres, salle de lecture.','Bienvenue ! D’abord, on passe à l’accueil. Ensuite, je vous montre les livres. Enfin, on va dans la salle de lecture.'],
    field:'Choisissez trois lieux accessibles dans votre école.',
    fieldQuestion:'Dans quel ordre les montrez-vous à un nouveau groupe ?',
    guide:{
      first:'Repérer trois lieux et une consigne.',
      second:'Annoncer le parcours à une autre personne.',
      spot:'Suivre les casques du bureau à la sortie.',
      hear:'Identifier ce qui vient après l’atelier.',
      read:'Comparer l’heure d’arrivée et le programme.',
      teach:'Associer chaque étape à un doigt.',
      check:'Vérifier le parcours et le lieu d’attente.',
      props:'Trois étiquettes de lieux et un casque.',
      support:'Montrer une image à chaque étape.',
      game:'Faire répéter le parcours par la visiteuse.',
      challenge:'Inverser les deux derniers arrêts.',
      result:'Le groupe sait où aller et quand rendre le casque.'
    },
    criteria:[
      'Demande le parcours.',
      'Annonce les lieux dans l’ordre.',
      'Vérifie le port du casque.',
      'Indique le point de retour.'
    ],
    follow:'Changez de guide et présentez la bibliothèque.'
  },
  'atelier-entreprise-3':{
    start:'Inès reçoit un colis à l’accueil. Deux services attendent une livraison. Elle demande à Luc comment savoir à qui remettre le paquet.',
    goals:[
      'Je peux nommer un service.',
      'Je peux décrire le colis.',
      'Je peux demander le nom du destinataire.',
      'Je peux confirmer une remise.'
    ],
    priority:'Je veux que le colis arrive fermé dans les mains de la bonne personne.',
    titles:{
      listening:'Je cherche le bon service',
      read:'Je vérifie la liste des livraisons',
      dialogue:'Je remets le colis',
      writing:'Je confirme la livraison'
    },
    lexicon:[
      ['le livreur','grammaire/fle/parcours/a2-mot-livreur','Il apporte les commandes.'],
      ['le colis','grammaire/fle/parcours/a2-mot-colis','C’est un paquet que l’on envoie.'],
      ['le dossier','grammaire/fle/parcours/a2-mot-dossier','On y range les documents.'],
      ['le couloir','grammaire/fle/parcours/a2-mot-couloir','Il relie les bureaux.']
    ],
    listen:{
      scene:2,
      questions:[
        ['Quel service doit recevoir le colis d’Inès ?','La comptabilité.'],
        ['Que contient le colis ?','Des dossiers.'],
        ['Quelle est la couleur du ruban sur ce colis ?','Rouge.'],
        ['Où est le bureau de madame Blanc ?','Au bout du couloir, à droite.'],
        ['Que doit faire Inès si madame Blanc est absente ?','Rapporter le colis à Luc.']
      ],
      sounds:[
        ['le courrier / le colis','le colis'],
        ['des dossiers / des cahiers','des dossiers'],
        ['à gauche / à droite','à droite']
      ]
    },
    document:{
      title:'Accueil · Livraisons de ce mardi',
      text:'Ruban rouge — dossiers pour Mme Blanc, comptabilité, bureau 14. Ruban vert — deux lampes pour M. Lacroix, sécurité, bureau 3. Gardez les colis fermés. Après la remise, notez le nom de la personne et l’heure sur la liste de l’accueil.',
      questions:[
        ['Pour quel jour cette liste est-elle valable ?','Pour mardi.'],
        ['Quel est le numéro du bureau de Mme Blanc ?','Le 14.'],
        ['Que reçoit M. Lacroix ?','Deux lampes.'],
        ['Que faut-il noter au retour à l’accueil ?','Le nom de la personne et l’heure.']
      ],
      decision:['Un deuxième colis arrive. Le ruban est vert. À qui et où apportez-vous ce colis ?','À M. Lacroix, au bureau 3.']
    },
    languageTitle:'Je demande le destinataire',
    language:{
      title:'Pour qui ? À qui ?',
      rule:'Pour indique la personne qui doit recevoir le colis. Le colis est pour Inès. Avec donner ou remettre, on emploie à. Je remets le colis à Inès.',
      practice:[
        ['Ce colis est … Luc. (parmi / pour)','Ce colis est pour Luc.'],
        ['Je donne la liste … Inès. (à / avec)','Je donne la liste à Inès.'],
        ['… qui sont ces lampes ? (Pour / Où)','Pour qui sont ces lampes ?'],
        ['Je remets les lampes … monsieur Lacroix. (de / à)','Je remets les lampes à monsieur Lacroix.']
      ],
      change:['Utilisez « Je donne ». Ce carton est pour Luc.','Je donne ce carton à Luc.'],
      speak:['Demandez à Luc le nom de la personne qui reçoit le paquet.','À qui dois-je donner le paquet ?'],
      tip:'Choisissez une question courte. Pour qui est ce colis ? À qui je le donne ?'
    },
    writing:{
      draft:['Ruban rouge. Remis à M. Lacroix au bureau 3.','Ruban rouge. Remis à Mme Blanc au bureau 14.'],
      fields:[
        ['Ruban','Rouge'],
        ['Service','Comptabilité'],
        ['Destinataire','Mme Blanc'],
        ['Heure de remise','10 h 15']
      ],
      taskTitle:'Un message de retour pour Luc',
      task:['Vous êtes Inès. À 10 h 15, vous avez remis le colis à madame Blanc. Écrivez à Luc. Indiquez la couleur du ruban, le service, le nom de la personne et l’heure de la remise.','Bonjour Luc, j’ai remis le colis au ruban rouge à madame Blanc, à la comptabilité, à 10 h 15. Inès'],
      review:'Luc peut-il noter le nom et l’heure sans vous rappeler ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Inès','Madame Blanc'],
      order:[2,4,3,1],
      lines:[
        'Bonjour, vous êtes bien madame Blanc ?',
        'Oui, c’est moi. Vous avez mes dossiers ?',
        'Oui, voici votre colis. Vous pouvez signer ici ?',
        'Voilà ma signature. Merci beaucoup !'
      ],
      change:['Vous livrez le carton vert. Vérifiez l’identité du destinataire.','Bonjour, vous êtes bien monsieur Lacroix ?']
    },
    forms:[
      ['Identifiez le colis.','Il a un ruban rouge.'],
      ['Demandez le service.','Pour quel service est ce colis ?'],
      ['Vérifiez le nom de la personne.','C’est bien pour madame Blanc ?'],
      ['Signalez une absence.','Il n’y a personne au bureau 14.']
    ],
    help:'C’est pour… ? · Le ruban est… · À qui… ? · Je le rapporte ?',
    partner:'Le carton a un ruban vert ?',
    reply:'Non, il a un ruban rouge. À qui dois-je le donner ?',
    cards:['Inès','Luc','Observation'],
    roles:[
      'Vous êtes Inès. Décrivez le colis au ruban rouge. Demandez à Luc le service, le nom et le numéro du bureau. Vérifiez quoi faire en cas d’absence.',
      'Vous êtes Luc. Vérifiez la couleur. Rouge pour Mme Blanc à la comptabilité, bureau 14. Vert pour M. Lacroix à la sécurité, bureau 3. Si la personne est absente, reprenez le colis.'
    ],
    observation:'Inès vérifie-t-elle le ruban, le nom et le bureau avant de partir ?',
    success:'Pour qui est ce colis ? — Quelle est la couleur du ruban ? — Rouge. — C’est pour madame Blanc, à la comptabilité, bureau 14. — Et si elle est absente ? — Rapportez-moi le colis.',
    twistFor:'A',
    twist:'Vous arrivez au bureau 14. La porte est fermée. Revenez à l’accueil et expliquez la situation à Luc.',
    outcome:'Madame Blanc est absente. Je vous rapporte le colis.',
    events:[
      'Porte fermée',
      {label:'Ruban vert',twistFor:'A',twist:'Le livreur revient avec le deuxième carton. Vérifiez sa destination.',outcome:'Cette fois, le ruban est vert. C’est bien pour la sécurité ?'},
      {label:'Autre bureau',twistFor:'B',twist:'Mme Blanc travaille au bureau 12 aujourd’hui. Prévenez Inès avant son départ.',outcome:'Attention, aujourd’hui, madame Blanc est au bureau 12.'}
    ],
    transfer:['Vous apportez des ballons à un centre sportif. À l’accueil, expliquez ce que vous avez et demandez à qui et où les donner.','Bonjour, j’apporte les ballons. À qui dois-je les donner ? Où est cette personne ?'],
    field:'Observez le panneau des services à l’entrée d’un bâtiment public.',
    fieldQuestion:'À qui demander le chemin si le service indiqué a déménagé ?',
    guide:{
      first:'Identifier l’objet et le service.',
      second:'Remettre le colis et prévenir Luc.',
      spot:'Suivre le ruban rouge jusqu’au bureau.',
      hear:'Repérer les deux couleurs et la destination.',
      read:'Relier chaque couleur à un seul bureau.',
      teach:'Passer un objet en nommant la personne.',
      check:'Comparer le message et la liste de remise.',
      props:'Deux paquets avec des rubans différents.',
      support:'Montrer le paquet avant de poser la question.',
      game:'Faire confirmer le nom avant de donner le colis.',
      challenge:'Jouer le retour si la porte est fermée.',
      result:'Le colis est remis à la bonne personne.'
    },
    criteria:[
      'Décrit le ruban.',
      'Identifie le service.',
      'Vérifie le destinataire.',
      'Confirme la remise.'
    ],
    follow:'Changez de rôles et apportez le matériel au centre sportif.'
  },
}
