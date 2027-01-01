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
  'atelier-entreprise-4':{
    start:'Nora commence un stage dans une menuiserie. Elle téléphone à Bruno, le responsable, pour savoir comment se préparer à la visite de l’atelier.',
    goals:[
      'Je peux demander ce qu’il faut apporter.',
      'Je peux vérifier une heure.',
      'Je peux dire ce que l’entreprise prête.',
      'Je peux prévenir un autre stagiaire.'
    ],
    priority:'Je veux arriver à l’heure avec le bon équipement pour la visite.',
    titles:{
      listening:'Je prépare mon sac',
      read:'Je vérifie le programme du premier jour',
      dialogue:'Je demande le matériel à l’accueil',
      writing:'Je préviens un autre stagiaire'
    },
    lexicon:[
      ['les chaussures fermées','grammaire/fle/parcours/a2-mot-chaussures','Elles couvrent tout le pied.'],
      ['les sandales','vocabulaire/vetements/sandales','Elles laissent les pieds à l’air.'],
      ['le carnet','vocabulaire/ecole-bureau/carnet','On y note les consignes.'],
      ['le sac à dos','vocabulaire/accessoires/sac-a-dos','On le porte sur les épaules.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Où va le groupe le matin ?','Dans l’atelier.'],
        ['Pourquoi faut-il des chaussures fermées ?','Pour protéger les pieds.'],
        ['Où peut-on emprunter les lunettes ?','À l’accueil.'],
        ['À quelle heure Bruno attend-il Nora ?','À 7 h 45.'],
        ['Que doit encore prendre Nora pour écrire ?','Un carnet.']
      ],
      sounds:[
        ['des chaussures fermées / des chaussures légères','des chaussures fermées'],
        ['vos mains / vos pieds','vos pieds'],
        ['un cahier / un carnet','un carnet']
      ]
    },
    document:{
      title:'Menuiserie du Lac · Lundi, accueil des stagiaires',
      text:'7 h 45 — Rendez-vous à l’accueil, entrée nord. Prenez vos lunettes de protection et laissez votre sac au vestiaire. 8 h — Départ avec Bruno pour la visite. 9 h 30 — Retour à l’accueil. Rendez les lunettes avant la pause. En cas de retard, attendez à l’accueil.',
      questions:[
        ['Quelle entrée faut-il prendre ?','L’entrée nord.'],
        ['Où faut-il laisser son sac ?','Au vestiaire.'],
        ['À quelle heure commence la visite ?','À 8 h.'],
        ['Quand faut-il rendre les lunettes ?','Au retour à 9 h 30, avant la pause.']
      ],
      decision:['Votre bus arrive à 8 h 10. Faut-il rejoindre seul le groupe dans l’atelier ? Que faites-vous ?','Non. J’attends à l’accueil.']
    },
    languageTitle:'Je vérifie ce qu’il faut faire',
    language:{
      title:'Il faut + verbe',
      rule:'Pour dire ce qui est nécessaire, utilisez il faut et un verbe à l’infinitif. Il faut prendre un carnet. Pour poser une question, dites « Est-ce qu’il faut… ? »',
      practice:[
        ['Il faut … les pieds. (protège / protéger)','Il faut protéger les pieds.'],
        ['Il faut … le sac ici. (laisser / laisse)','Il faut laisser le sac ici.'],
        ['Est-ce qu’il faut … les lunettes ? (achète / acheter)','Est-ce qu’il faut acheter les lunettes ?'],
        ['Il faut … à l’accueil. (attendre / attends)','Il faut attendre à l’accueil.']
      ],
      change:['Utilisez « Il faut ». Rendez les lunettes avant la pause.','Il faut rendre les lunettes avant la pause.'],
      speak:['Demandez si vous devez venir en chaussures fermées.','Est-ce qu’il faut venir en chaussures fermées ?'],
      tip:'Après il faut, gardez la forme du dictionnaire. Il faut venir. Il faut attendre.'
    },
    writing:{
      draft:['Arrive à 8 h avec tes sandales.','Arrive à 7 h 45 avec tes chaussures fermées.'],
      fields:[
        ['Rendez-vous','7 h 45'],
        ['Lieu','Accueil, entrée nord'],
        ['À apporter','Chaussures fermées et carnet'],
        ['Sur place','Lunettes de protection']
      ],
      taskTitle:'Un message pour Ali',
      task:['Vous êtes Nora. Ali commence aussi son stage lundi. Écrivez-lui un message. Donnez l’heure et le lieu du rendez-vous. Dites quoi apporter et ce que la menuiserie prête.','Salut Ali, rendez-vous lundi à 7 h 45 à l’accueil, entrée nord. Mets des chaussures fermées et prends un carnet. On nous prête les lunettes de protection. Nora'],
      review:'Ali sait-il où aller et ce qu’il peut laisser à la maison ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Nora','Bruno'],
      order:[3,1,4,2],
      lines:[
        'Bonjour Bruno, je viens pour la visite. Je peux avoir des lunettes ?',
        'Oui, les voici. Laissez votre sac au vestiaire.',
        'D’accord. Et à quelle heure faut-il rendre les lunettes ?',
        'À neuf heures et demie, ici, avant la pause.'
      ],
      change:['Demandez où laisser votre sac.','Excusez-moi, où faut-il laisser mon sac ?']
    },
    forms:[
      ['Demandez ce qu’il faut apporter.','Que faut-il apporter lundi ?'],
      ['Proposez des sandales.','Je peux venir en sandales ?'],
      ['Vérifiez le prêt.','Vous prêtez les lunettes ?'],
      ['Confirmez l’heure.','D’accord, je viens à 7 h 45.']
    ],
    help:'Il faut… ? · Est-ce que je peux… ? · Vous prêtez… ? · À quelle heure ?',
    partner:'Vous avez des chaussures fermées ?',
    reply:'Oui, je les mets lundi. Est-ce qu’il faut apporter des lunettes ?',
    cards:['Nora','Bruno','Observation'],
    roles:[
      'Vous êtes Nora. Vous hésitez entre deux paires de chaussures. Téléphonez à Bruno. Vérifiez les chaussures, les lunettes et le rendez-vous.',
      'Vous êtes Bruno. Expliquez pourquoi il faut des chaussures fermées. Vous prêtez les lunettes. Donnez rendez-vous à 7 h 45 à l’accueil et rappelez de prendre un carnet.'
    ],
    observation:'Nora distingue-t-elle ce qu’elle doit apporter et ce qu’elle peut emprunter ?',
    success:'Les sandales, ça va ? — Non, il faut des chaussures fermées pour protéger vos pieds. — Vous prêtez les lunettes ? — Oui. Prenez un carnet et venez à l’accueil à 7 h 45. — D’accord, à lundi !',
    twistFor:'A',
    twist:'Votre bus arrive à 8 h 10. Annoncez le retard et demandez où attendre.',
    outcome:'Je vais arriver à 8 h 10. Où est-ce que je vous attends ?',
    events:[
      'Bus en retard',
      {label:'Carnet oublié',twistFor:'A',twist:'Vous avez oublié votre carnet. Demandez une feuille pour prendre des notes.',outcome:'Je n’ai pas mon carnet. Vous avez une feuille pour moi ?'},
      {label:'Entrée fermée',twistFor:'B',twist:'Des travaux bloquent l’entrée nord. Indiquez l’entrée sud et confirmez l’heure.',outcome:'Venez à l’entrée sud. On se retrouve toujours à 7 h 45.'}
    ],
    transfer:['Vous allez apprendre à faire du pain. Demandez à la boulangère si elle prête un tablier et ce qu’il faut apporter pour le premier cours.','Bonjour, est-ce que vous prêtez un tablier ? Que faut-il apporter au premier cours ?'],
    field:'Repérez les vêtements de protection dessinés sur un panneau à l’entrée d’un atelier.',
    fieldQuestion:'Quel équipement faut-il mettre avant d’entrer ?',
    guide:{
      first:'Choisir la tenue pour la visite.',
      second:'Transmettre les consignes à Ali.',
      spot:'Comparer les deux paires puis repérer le prêt.',
      hear:'Distinguer l’heure proposée et l’heure retenue.',
      read:'Séparer le rendez-vous du début de la visite.',
      teach:'Associer il faut à un geste et à un verbe.',
      check:'Vérifier qui fournit chaque objet.',
      props:'Un sac, un carnet et deux photos de chaussures.',
      support:'Faire deux piles, à apporter et à emprunter.',
      game:'Annoncer un objet et faire préciser son usage.',
      challenge:'Signaler un retard et demander où attendre.',
      result:'La tenue et le rendez-vous sont confirmés.'
    },
    criteria:[
      'Demande le matériel.',
      'Vérifie le prêt.',
      'Confirme le rendez-vous.',
      'Transmet les consignes.'
    ],
    follow:'Changez de rôles pour le premier cours de boulangerie.'
  },
  'atelier-entreprise-5':{
    start:'Ana change de service. Hugo veut déposer un dossier et ne trouve plus Ana à son bureau. Rose lui explique comment informer les collègues.',
    goals:[
      'Je peux annoncer un changement.',
      'Je peux préciser le premier jour.',
      'Je peux diriger un appel.',
      'Je peux écrire à toute l’équipe.'
    ],
    priority:'Je veux que les collègues sachent où trouver Ana et qui reçoit les dossiers.',
    titles:{
      listening:'Je repère les nouvelles tâches',
      read:'Je consulte la liste des postes',
      dialogue:'Je dirige un appel',
      writing:'Je préviens les collègues'
    },
    lexicon:[
      ['la vendeuse','vocabulaire/metiers/vendeuse','Elle aide les clients à choisir.'],
      ['la caisse','vocabulaire/objets/caisse-enregistreuse','On y paie ses achats.'],
      ['le dossier','grammaire/fle/parcours/a2-mot-dossier','Il regroupe les papiers d’un client.'],
      ['le téléphone','grammaire/fle/parcours/a2-mot-telephone','On l’utilise pour appeler.']
    ],
    listen:{
      scene:1,
      questions:[
        ['À partir de quel jour Ana change-t-elle de service ?','Dès lundi.'],
        ['Où Ana conseille-t-elle les clients ?','À la vente, près de la caisse.'],
        ['Qui reçoit les dossiers des clients ?','Rose.'],
        ['Quel est le nouveau numéro d’Ana ?','Le 24.'],
        ['Comment Hugo prévient-il ses collègues ?','Il envoie un message à toute l’équipe.']
      ],
      sounds:[
        ['à la vente / à la banque','à la vente'],
        ['les commandes / les dossiers','les dossiers'],
        ['le vingt-deux / le vingt-quatre','le vingt-quatre']
      ]
    },
    document:{
      title:'Magasin du Pont · Téléphones dès lundi',
      text:'12 — Rose, secrétariat. Déposez les dossiers dans le bac bleu de son bureau. 24 — Ana, vente de vaisselle, près de la caisse. Le mercredi, Ana est absente. Pour un conseil ce jour-là, appelez Paul au 25. 31 — Samia, livraisons. Utilisez cette liste à la place de l’ancienne.',
      questions:[
        ['Quel est le numéro du secrétariat ?','Le 12.'],
        ['Où faut-il poser les dossiers ?','Dans le bac bleu du bureau de Rose.'],
        ['Que vend Ana ?','De la vaisselle.'],
        ['Quelle personne s’occupe des livraisons ?','Samia, au 31.']
      ],
      decision:['Un client demande conseil pour des assiettes mercredi. À qui passez-vous l’appel et à quel numéro ?','À Paul, au 25, car Ana est absente le mercredi.']
    },
    languageTitle:'Je situe le changement',
    language:{
      title:'Avant, maintenant et dès',
      rule:'Avant présente l’ancienne situation. Maintenant présente la situation actuelle. Dès indique le début du changement. Dès lundi, Ana travaille à la vente.',
      practice:[
        ['… lundi, Rose reçoit les dossiers. (Dès / Maintenant)','Dès lundi, Rose reçoit les dossiers.'],
        ['…, Ana était au secrétariat. (Maintenant / Avant)','Avant, Ana était au secrétariat.'],
        ['…, elle est à la vente. (Maintenant / Dès)','Maintenant, elle est à la vente.'],
        ['Je prends les appels … demain. (maintenant / dès)','Je prends les appels dès demain.']
      ],
      change:['Remplacez « à partir de ». À partir de mardi, Hugo reçoit les clients.','Dès mardi, Hugo reçoit les clients.'],
      speak:['Indiquez quand la nouvelle liste commence à servir.','Nous utilisons la nouvelle liste dès lundi.'],
      tip:'Montrez le jour sur le calendrier et dites « dès lundi ».'
    },
    writing:{
      draft:['Dès lundi, laissez vos dossiers à Ana au 12.','Dès lundi, laissez vos dossiers à Rose au 12.'],
      fields:[
        ['Premier jour','Lundi'],
        ['Nouveau service d’Ana','Vente'],
        ['Téléphone d’Ana','24'],
        ['Dossiers','Rose, secrétariat']
      ],
      taskTitle:'Un courriel à l’équipe',
      task:['Vous êtes Hugo. Annoncez le changement de poste d’Ana aux collègues. Donnez le jour, le nouveau service et le numéro. Précisez à qui remettre les dossiers.','Bonjour à tous, dès lundi, Ana travaille à la vente. Vous pouvez la joindre au 24. Merci de donner vos dossiers à Rose au secrétariat. Bonne journée ! Hugo'],
      review:'Le message indique-t-il qui reçoit les appels pour la vente et qui garde les dossiers ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Hugo','Une cliente'],
      order:[4,2,1,3],
      lines:[
        'Magasin du Pont, bonjour ! Que puis-je faire pour vous ?',
        'Bonjour, je souhaite parler à Ana pour acheter des tasses.',
        'Elle est à la vente maintenant. Je vous la passe.',
        'Merci, je reste en ligne.'
      ],
      change:['La cliente demande la date de sa livraison. Orientez-la vers le bon service.','Je vous passe Samia, aux livraisons.']
    },
    forms:[
      ['Annoncez le changement.','Ana change de service.'],
      ['Donnez la date de début.','Elle commence lundi.'],
      ['Indiquez un numéro.','Appelez Ana au 24.'],
      ['Dirigez un dossier.','Laissez-le à Rose, au secrétariat.']
    ],
    help:'Dès… · Elle travaille… · Son numéro est… · Donnez le dossier à…',
    partner:'Je dois encore envoyer les dossiers à Ana ?',
    reply:'Non, donne-les à Rose. Ana travaille à la vente maintenant.',
    cards:['Rose','Hugo','Observation'],
    roles:[
      'Vous êtes Rose. Dès lundi, Ana travaille à la vente, au 24. Vous restez au secrétariat et prenez les dossiers. Demandez à Hugo de prévenir l’équipe.',
      'Vous êtes Hugo. Vérifiez quand et où Ana commence. Demandez son numéro et à qui confier les dossiers. Dites comment vous allez informer les collègues.'
    ],
    observation:'Hugo vérifie-t-il la date, le numéro et le lieu où déposer les dossiers ?',
    success:'Hugo, préviens les collègues du changement. — Ana commence quand et où ? — Lundi, à la vente. Son numéro est le 24. — Et les dossiers ? — Laisse-les au secrétariat avec moi. — Je vais écrire à l’équipe.',
    twistFor:'B',
    twist:'Vous avez noté 42. Répétez le numéro pour le vérifier avant d’écrire.',
    outcome:'J’ai écrit 42. C’est bien le numéro d’Ana ?',
    events:[
      'Numéro inversé',
      {label:'Mercredi',twistFor:'A',twist:'Ana est absente mercredi. Indiquez le nom et le numéro de son remplaçant.',outcome:'Mercredi, c’est Paul qui répond au 25.'},
      {label:'Ancienne liste',twistFor:'B',twist:'Une ancienne liste est encore près du téléphone. Proposez de la changer.',outcome:'Je vais mettre la nouvelle liste près du téléphone.'}
    ],
    transfer:['À la bibliothèque, Karim passe de l’accueil à l’espace enfants jeudi. Léa reprend l’accueil. Annoncez ces changements à vos collègues.','Dès jeudi, Karim travaille à l’espace enfants. Léa s’occupe de l’accueil.'],
    field:'Observez la liste des services dans un bâtiment public.',
    fieldQuestion:'Quel renseignement permet de joindre un service sans se déplacer ?',
    guide:{
      first:'Repérer les deux postes et leurs tâches.',
      second:'Annoncer le changement à toute l’équipe.',
      spot:'Suivre le dossier bleu jusqu’au secrétariat.',
      hear:'Noter le jour et le numéro d’Ana.',
      read:'Choisir un numéro en fonction du besoin.',
      teach:'Placer le début du changement sur un calendrier.',
      check:'Distinguer les clients des dossiers papier.',
      props:'Une chemise bleue et un téléphone.',
      support:'Montrer la caisse puis le bureau.',
      game:'Faire vérifier un numéro inversé.',
      challenge:'Diriger un appel le jour de l’absence.',
      result:'Les collègues utilisent les bons contacts.'
    },
    criteria:[
      'Nomme le service.',
      'Précise le jour.',
      'Donne le numéro.',
      'Oriente les dossiers.'
    ],
    follow:'Inversez les rôles et annoncez le changement à la bibliothèque.'
  },
}
