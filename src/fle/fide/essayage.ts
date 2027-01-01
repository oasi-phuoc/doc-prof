import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const essayage: Partial<Record<MissionId,Atelier>> = {
  'atelier-a1-l10-2':{
    start:'Lina cherche une robe verte. Elle hésite entre deux tailles et demande au vendeur si elle peut essayer les deux robes.',
    goals:[
      'Je peux demander une cabine.',
      'Je peux indiquer deux tailles.',
      'Je peux corriger une erreur.',
      'Je peux dire quelle robe me va.'
    ],
    priority:'Je veux comparer deux tailles du même modèle avant de payer.',
    titles:{
      listening:'Je vérifie les tailles',
      read:'Je lis les règles de la cabine',
      dialogue:'Je rends une robe au vendeur',
      writing:'Je donne mon avis après l’essayage'
    },
    lexicon:[
      ['la robe','vocabulaire/vetements/robe','C’est le vêtement que Lina veut essayer.'],
      ['le cintre','vocabulaire/vetements/cintre','On y suspend les vêtements.'],
      ['la cabine','vocabulaire/vetements/cabine-d-essayage','On y essaie des vêtements.'],
      ['le miroir','vocabulaire/vetements/miroir-cabine','On se regarde dedans.']
    ],
    listen:{
      scene:2,
      questions:[
        ['Combien de robes Lina veut-elle prendre en cabine ?','Deux robes.'],
        ['De quelle couleur sont-elles ?','Elles sont vertes.'],
        ['Quelles tailles Lina demande-t-elle ?','Le 38 et le 40.'],
        ['Où est la cabine libre ?','Derrière le rideau rouge.'],
        ['À qui rendre la robe qui ne convient pas ?','Au vendeur, sur son cintre.']
      ],
      sounds:[
        ['deux robes / deux vestes','deux robes'],
        ['la taille en dessous / la taille au-dessus','la taille au-dessus'],
        ['le rideau bleu / le rideau rouge','le rideau rouge']
      ]
    },
    document:{
      title:'Cabines d’essayage · Mode du Lac',
      text:'Vous pouvez essayer trois articles à la fois. Demandez un numéro à l’entrée des cabines. Gardez vos affaires avec vous. Pour une autre taille, appelez le vendeur. En sortant, rendez votre numéro et les articles que vous ne gardez pas. Passez à la caisse avec vos achats.',
      questions:[
        ['Combien d’articles peut-on essayer à la fois ?','Trois au maximum.'],
        ['Que faut-il demander à l’entrée ?','Un numéro.'],
        ['Qui peut apporter une autre taille ?','Le vendeur.'],
        ['Où faut-il payer ?','À la caisse.']
      ],
      decision:['Vous avez les deux robes, un pull et une jupe. Pouvez-vous tout essayer en même temps ? Que proposez-vous ?','Non, cela fait quatre articles. J’essaie les deux robes puis le pull et la jupe.']
    },
    languageTitle:'Je demande une autre taille',
    language:{
      title:'Au-dessus ou en dessous ?',
      rule:'Le 38 est trop petit ? Pour avoir plus grand, demandez la taille au-dessus. Le 40 est trop grand ? Demandez la taille en dessous.',
      practice:[
        ['Ce pull est trop petit. Je voudrais la taille … (au-dessus / en dessous)','Ce pull est trop petit. Je voudrais la taille au-dessus.'],
        ['La robe est trop grande. Je prends la taille … (au-dessus / en dessous)','La robe est trop grande. Je prends la taille en dessous.'],
        ['Après le 38, je veux le 36. Je demande la taille …','Après le 38, je veux le 36. Je demande la taille en dessous.'],
        ['Je passe du 40 au 42. Je prends la taille …','Je passe du 40 au 42. Je prends la taille au-dessus.']
      ],
      change:['Demandez plus grand sans dire le numéro. Je voudrais le 40 à la place du 38.','Je voudrais la taille au-dessus.'],
      speak:['La veste est trop large. Demandez une autre taille.','Vous avez la taille en dessous, s’il vous plaît ?'],
      tip:'Montrez la suite 36, 38, 40, 42. Avancez ou reculez d’une taille.'
    },
    writing:{
      draft:['Le 38 est trop petit. Je prends la taille en dessous, le 40.','Le 38 est trop petit. Je prends la taille au-dessus, le 40.'],
      fields:[
        ['Vêtement','Robe'],
        ['Couleur','Verte'],
        ['Taille trop petite','38'],
        ['Taille choisie','40']
      ],
      taskTitle:'Une réponse à Zoé',
      task:['Zoé vous écrit « Alors, tu as trouvé une robe ? » Vous êtes Lina. Répondez par message. Donnez la couleur et les deux tailles essayées. Expliquez votre choix.','Salut Zoé ! Oui, j’ai essayé la robe verte en 38 et en 40. Le 38 est trop petit. Je prends le 40, il me va bien !'],
      review:'Zoé sait-elle pourquoi vous gardez cette taille ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Paul','Lina'],
      order:[2,4,1,3],
      lines:[
        'Alors, les deux robes vous vont ?',
        'Non, le 38 est trop petit. Je vous le rends.',
        'Merci. Et vous gardez le 40 ?',
        'Oui, je le prends. Où est la caisse ?'
      ],
      change:['Cette fois, le 40 est trop large. Dites au vendeur ce que vous gardez.','Le 40 est trop large. Je garde le 38.']
    },
    forms:[
      ['Demandez la permission.','Je peux essayer ces deux robes ?'],
      ['Précisez les tailles.','Le 38 et le 40, s’il vous plaît.'],
      ['Corrigez le vendeur.','Non, je ne veux pas le 36.'],
      ['Donnez votre choix.','Je prends le 40.']
    ],
    help:'Je peux essayer… ? · En quelle taille ? · Non, je voudrais… · Je garde…',
    partner:'Vous avez dit le 36 et le 38 ?',
    reply:'Non, le 38 et le 40, s’il vous plaît.',
    cards:['Lina','Paul','Observation'],
    roles:[
      'Vous êtes Lina. Demandez à essayer une robe verte en 38 et en 40. Corrigez le vendeur si nécessaire. Après l’essayage, dites quelle taille vous gardez et pourquoi.',
      'Vous êtes Paul, le vendeur. Vous avez entendu 36 et 38. Vérifiez les tailles et montrez la cabine au rideau rouge. Reprenez la robe qui ne convient pas.'
    ],
    observation:'Lina précise-t-elle les deux tailles ? Paul vérifie-t-il les numéros avant de proposer la cabine ?',
    success:'Je peux essayer cette robe en 38 et en 40 ? — Le 36 et le 38 ? — Non, le 38 et le 40. — La cabine est libre. — Merci. Je garde le 40. Le 38 est trop petit.',
    twistFor:'A',
    twist:'Le 40 est encore trop petit. Demandez la taille au-dessus.',
    outcome:'Le 40 est encore trop petit. Je peux essayer le 42 ?',
    events:[
      'Encore trop petit',
      {label:'Cabine occupée',twistFor:'B',twist:'La cabine au rideau rouge est prise. Montrez une autre cabine à gauche.',outcome:'Cette cabine est occupée. Celle de gauche est libre.'},
      {label:'Autre couleur',twistFor:'B',twist:'Vous avez le 40 seulement en bleu. Demandez à Lina si elle veut l’essayer.',outcome:'Je n’ai le 40 qu’en bleu. Vous voulez l’essayer ?'}
    ],
    transfer:['Dans un magasin de chaussures, le 41 est trop petit. Demandez à essayer deux pointures plus grandes et précisez les numéros.','Bonjour, le 41 est trop petit. Je peux essayer ces baskets en 42 et en 43 ?'],
    field:'Regardez les étiquettes de deux vêtements du même modèle en magasin.',
    fieldQuestion:'Quels numéros indiquent les tailles disponibles ?',
    guide:{
      first:'Repérer le modèle et les deux tailles.',
      second:'Rectifier la demande puis justifier un choix.',
      spot:'Suivre les deux cintres jusqu’à la cabine.',
      hear:'Distinguer la demande de l’erreur du vendeur.',
      read:'Compter les vêtements autorisés.',
      teach:'Ordonner quatre tailles sur la table.',
      check:'Repérer une raison dans le message.',
      props:'Deux cintres et quatre étiquettes de taille.',
      support:'Montrer les chiffres en les prononçant.',
      game:'Faire répéter la demande avant l’essayage.',
      challenge:'Proposer une autre couleur ou une autre taille.',
      result:'Le vendeur comprend les deux tailles demandées.'
    },
    criteria:[
      'Demande à essayer.',
      'Indique les tailles.',
      'Rectifie le numéro.',
      'Explique le choix.'
    ],
    follow:'Changez de rôles pour essayer des baskets.'
  },
  'atelier-a1-l10-3':{
    start:'Idriss essaie un pantalon. La taille lui va, mais le bas traîne par terre. Il demande une retouche à Nora.',
    goals:[
      'Je peux montrer un problème.',
      'Je peux demander une retouche.',
      'Je peux vérifier une mesure.',
      'Je peux fixer le retrait du vêtement.'
    ],
    priority:'Je veux un pantalon à la bonne longueur pour samedi.',
    titles:{
      listening:'Je vérifie la mesure',
      read:'Je prépare le retrait',
      dialogue:'Je récupère mon pantalon',
      writing:'Je préviens la couturière'
    },
    lexicon:[
      ['le pantalon','vocabulaire/vetements/pantalon','On le raccourcit en bas des jambes.'],
      ['les chaussures','vocabulaire/vetements/chaussures','Idriss les garde pour prendre la mesure.'],
      ['le mètre ruban','vocabulaire/outils/metre-ruban','Il sert à mesurer une longueur.'],
      ['les ciseaux','vocabulaire/ecole-bureau/ciseaux','On coupe le tissu avec.']
    ],
    listen:{
      scene:2,
      questions:[
        ['Quelle partie du pantalon touche le sol ?','Le bas du pantalon.'],
        ['Combien de centimètres Idriss veut-il enlever ?','Trois centimètres.'],
        ['Quelle autre mesure Nora propose-t-elle ?','Cinq centimètres.'],
        ['Que doit garder Idriss pendant la mesure ?','Ses chaussures.'],
        ['Quand aimerait-il revenir ?','Samedi.']
      ],
      sounds:[
        ['la taille / la maille','la taille'],
        ['trop court / trop lourd','trop court'],
        ['vendredi / samedi','samedi']
      ]
    },
    document:{
      title:'Atelier de Nora · Bon de retrait',
      text:'Client Idriss — Pantalon bleu. Ourlet des deux jambes, moins trois centimètres. Prix total 18 francs. Le pantalon sera prêt samedi à 10 h. Le samedi, l’atelier ferme à midi. Présentez ce bon à la caisse et payez sur place. Une cabine est à votre disposition pour le dernier essayage.',
      questions:[
        ['De quelle couleur est le pantalon ?','Il est bleu.'],
        ['À partir de quelle heure est-il prêt samedi ?','À partir de 10 h.'],
        ['Que faut-il montrer à la caisse ?','Le bon de retrait.'],
        ['Combien faut-il payer en tout ?','18 francs.']
      ],
      decision:['Vous arrivez samedi à 13 h. Pouvez-vous récupérer le pantalon ? À quelle heure pouvez-vous venir le matin ?','Non, l’atelier ferme à midi. Je peux passer à 11 h.']
    },
    languageTitle:'Je précise la longueur',
    language:{
      title:'Trop long ou trop court ?',
      rule:'Le pantalon touche le sol. Il est trop long. Pour indiquer la mesure, dites « Pouvez-vous le raccourcir de trois centimètres ? »',
      practice:[
        ['Le pantalon cache mes chaussures. Il est trop … (long / court)','Le pantalon cache mes chaussures. Il est trop long.'],
        ['Je vois mes chaussettes. Ce pantalon est trop … (long / court)','Je vois mes chaussettes. Ce pantalon est trop court.'],
        ['Cette jupe touche le sol. Elle est trop …','Cette jupe touche le sol. Elle est trop longue.'],
        ['Pouvez-vous raccourcir la jupe … deux centimètres ?','Pouvez-vous raccourcir la jupe de deux centimètres ?']
      ],
      change:['Demandez la même retouche pour une robe. Pouvez-vous raccourcir le pantalon de trois centimètres ?','Pouvez-vous raccourcir la robe de trois centimètres ?'],
      speak:['La couturière propose cinq centimètres. Demandez deux centimètres.','Non, deux centimètres seulement, s’il vous plaît.'],
      tip:'Montrez trois centimètres sur une règle, puis cinq. Comparez les deux mesures.'
    },
    writing:{
      draft:['Mon pantalon est trop court. Il traîne par terre.','Mon pantalon est trop long. Il traîne par terre.'],
      fields:[
        ['Nom du client','Idriss'],
        ['Vêtement','Pantalon bleu'],
        ['Retouche','Moins 3 cm'],
        ['Retrait prévu','Samedi matin']
      ],
      taskTitle:'Un changement de jour',
      task:['Vous êtes Idriss. Vous travaillez samedi. Écrivez à Nora pour rappeler quel vêtement vous avez laissé, expliquer le problème et demander si vous pouvez passer lundi à 9 h.','Bonjour Nora, j’ai laissé mon pantalon bleu chez vous. Je travaille samedi. Est-ce que je peux venir le chercher lundi à 9 h ? Merci, Idriss.'],
      review:'Avez-vous expliqué pourquoi vous changez de jour et proposé une heure ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Idriss','Nora'],
      order:[3,1,4,2],
      lines:[
        'Bonjour, je viens chercher mon pantalon. Voici mon bon.',
        'Le voilà. Vous voulez l’essayer ?',
        'Oui, je voudrais vérifier la longueur.',
        'Très bien. La cabine est à votre droite.'
      ],
      change:['Le pantalon vous va. Demandez à payer directement.','La longueur est parfaite. Je peux payer maintenant ?']
    },
    forms:[
      ['Montrez le problème.','Regardez, le bas touche le sol.'],
      ['Demandez une retouche.','Pouvez-vous faire un ourlet ?'],
      ['Précisez la mesure.','Trois centimètres, s’il vous plaît.'],
      ['Proposez un jour.','Je peux passer samedi ?']
    ],
    help:'Il est trop… · De combien ? · De… centimètres. · Je peux revenir… ?',
    partner:'Je raccourcis de cinq centimètres ?',
    reply:'Non, de trois centimètres, s’il vous plaît.',
    cards:['Nora','Idriss','Observation'],
    roles:[
      'Vous êtes Nora, la couturière. Demandez ce qui ne va pas. Vous avez compris cinq centimètres. Vérifiez la mesure avec le client. Le pantalon sera prêt samedi à 10 h.',
      'Vous êtes Idriss. Montrez le problème et demandez un ourlet de trois centimètres. Vérifiez la mesure et demandez à quelle heure revenir samedi.'
    ],
    observation:'La mesure est-elle bien la même pour les deux personnes à la fin ? Idriss sait-il quand revenir ?',
    success:'Que faut-il changer ? — Le pantalon est trop long. Un ourlet de trois centimètres, s’il vous plaît. — Cinq ? — Non, trois. Je peux revenir samedi ? — Oui, dès 10 h.',
    twistFor:'A',
    twist:'Vous avez un retard. Proposez un retrait lundi à 11 h.',
    outcome:'Désolée, le pantalon sera prêt lundi à 11 h. Vous pouvez passer ?',
    events:[
      'Retouche en retard',
      {label:'Sans le bon',twistFor:'B',twist:'Vous ne trouvez plus votre bon. Donnez votre prénom et décrivez le pantalon.',outcome:'J’ai perdu mon bon. Je m’appelle Idriss. C’est un pantalon bleu.'},
      {label:'Nouvel essayage',twistFor:'B',twist:'Vous changez de chaussures. Demandez à vérifier la longueur une deuxième fois.',outcome:'Je peux essayer le pantalon avec mes autres chaussures ?'}
    ],
    transfer:['Les manches de votre veste bleue couvrent vos mains. Montrez le problème et demandez au couturier de les raccourcir de deux centimètres.','Regardez, les manches sont trop longues. Pouvez-vous les raccourcir de deux centimètres ?'],
    field:'Repérez un atelier de retouches et lisez ses horaires.',
    fieldQuestion:'Quel jour et à quelle heure pouvez-vous déposer un vêtement ?',
    guide:{
      first:'Identifier le problème de longueur.',
      second:'Vérifier la mesure et le jour du retrait.',
      spot:'Observer les plis du pantalon au sol.',
      hear:'Repérer la mesure proposée puis refusée.',
      read:'Trouver les heures possibles pour le retrait.',
      teach:'Plier un tissu à trois puis cinq centimètres.',
      check:'Vérifier le changement de rendez-vous.',
      props:'Du tissu, un mètre ruban et un bon de retrait.',
      support:'Faire montrer la mesure sur le ruban.',
      game:'Simuler un malentendu sur le nombre.',
      challenge:'Proposer une autre heure de passage.',
      result:'Le client repart avec la bonne mesure et une heure de retrait.'
    },
    criteria:[
      'Montre le problème.',
      'Demande un ourlet.',
      'Rectifie la mesure.',
      'Vérifie le retrait.'
    ],
    follow:'Inversez les rôles pour la retouche d’une veste.'
  },
  'atelier-a1-l10-4':{
    start:'Maya cherche une veste pour son premier jour de travail. Elle aime une veste verte, mais elle hésite devant le miroir.',
    goals:[
      'Je peux demander un avis.',
      'Je peux nommer une partie du corps.',
      'Je peux décrire un problème de coupe.',
      'Je peux choisir un autre modèle.'
    ],
    priority:'Je veux pouvoir bouger les bras sans découvrir mes poignets.',
    titles:{
      listening:'Je comprends le conseil du vendeur',
      read:'Je compare deux vestes',
      dialogue:'Je donne mon avis',
      writing:'Je raconte mon choix à une amie'
    },
    lexicon:[
      ['la veste','vocabulaire/vetements/veste','Maya en essaie deux.'],
      ['le miroir','vocabulaire/vetements/miroir-cabine','Maya se regarde dedans.'],
      ['le poignet','vocabulaire/corps/poignet','C’est là que Maya porte sa montre.'],
      ['le cintre','vocabulaire/vetements/cintre','Il sert à suspendre la veste.']
    ],
    listen:{
      scene:3,
      questions:[
        ['Que demande Maya au vendeur au début ?','Elle lui demande son avis.'],
        ['Où la veste verte va-t-elle bien ?','Aux épaules.'],
        ['Quel geste le vendeur conseille-t-il ?','Il conseille de tendre les bras.'],
        ['Pourquoi Maya veut-elle changer de veste ?','Les manches sont trop courtes.'],
        ['Combien coûte la veste bleue ?','Soixante francs.']
      ],
      sounds:[
        ['trop fines / trop courtes','trop courtes'],
        ['tendez les bras / levez les bras','tendez les bras'],
        ['une autre couleur / un autre modèle','un autre modèle']
      ]
    },
    document:{
      title:'Boutique du Parc · Vestes pour le travail',
      text:'Le modèle Iris, en vert, a des manches courtes qui laissent les poignets libres. Le modèle Lac, en bleu, a des manches longues et deux poches à l’intérieur. Les deux vestes coûtent 60 francs chacune. Pour les tailles 36 et 38, servez-vous dans le rayon. Pour les autres tailles, demandez au vendeur.',
      questions:[
        ['Comment s’appelle la veste verte ?','Le modèle Iris.'],
        ['De quelle couleur est le modèle Lac ?','Il est bleu.'],
        ['Où sont les poches du modèle Lac ?','À l’intérieur de la veste.'],
        ['Quelles tailles trouve-t-on en rayon ?','Les tailles 36 et 38.']
      ],
      decision:['Vous cherchez une veste à manches longues en taille 40. Que demandez-vous ?','Je voudrais essayer le modèle Lac en taille 40, s’il vous plaît.']
    },
    languageTitle:'Je dis ce qui me va',
    language:{
      title:'Ça me va ?',
      rule:'Pour un vêtement, dites « Cette veste me va ». Pour les manches, dites « Les manches me vont ». Ajoutez « trop » pour expliquer le problème.',
      practice:[
        ['Cette veste me … bien. (va / vont)','Cette veste me va bien.'],
        ['Les manches ne me … pas. (va / vont)','Les manches ne me vont pas.'],
        ['On voit mes poignets. Les manches sont trop … (courtes / longues)','On voit mes poignets. Les manches sont trop courtes.'],
        ['Ce manteau me cache les mains. Les manches sont trop …','Ce manteau me cache les mains. Les manches sont trop longues.']
      ],
      change:['Remplacez « la veste » par « les deux vestes ». La veste me va bien.','Les deux vestes me vont bien.'],
      speak:['Le vendeur pense que la veste est trop large. Expliquez que seul le problème des manches vous gêne.','La veste me va, mais les manches sont trop courtes.'],
      tip:'Montrez la veste entière, puis les deux manches. Faites entendre « va » puis « vont ».'
    },
    writing:{
      draft:['La veste verte me vont bien aux épaules.','La veste verte me va bien aux épaules.'],
      fields:[
        ['Premier essai','Veste verte'],
        ['Problème','Manches trop courtes'],
        ['Modèle retenu','Lac, en bleu'],
        ['Prix','60 francs']
      ],
      taskTitle:'Un message pour Anna',
      task:['Anna vous a conseillé la veste verte. Écrivez-lui pour la remercier, décrire le problème et lui dire quelle veste vous choisissez. Indiquez aussi le prix.','Merci pour ton conseil, Anna ! La verte est jolie, mais les manches sont trop courtes. Je prends la bleue. Elle coûte 60 francs. À bientôt !'],
      review:'Anna comprend-elle pourquoi vous avez changé de modèle ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Luc','Maya'],
      order:[2,4,3,1],
      lines:[
        'Et cette fois, comment sont les manches ?',
        'Elles me vont bien. Vous avez ce modèle en vert ?',
        'Non, il existe seulement en bleu.',
        'Alors, je prends la bleue. Merci pour votre aide.'
      ],
      change:['Vous préférez attendre un modèle vert. Remerciez le vendeur sans acheter.','Je préfère attendre une veste verte. Merci pour votre aide.']
    },
    forms:[
      ['Demandez un avis.','Qu’est-ce que vous en pensez ?'],
      ['Précisez le problème.','Les manches sont trop courtes.'],
      ['Proposez un geste.','Tendez les bras.'],
      ['Demandez une autre coupe.','Vous avez un autre modèle ?']
    ],
    help:'Votre avis ? · Regardez… · Les manches sont… · Est-ce que vous avez… ?',
    partner:'Elle est trop large aux épaules ?',
    reply:'Non, elle me va aux épaules. Ce sont les manches qui sont trop courtes.',
    cards:['Maya','Luc','Observation'],
    roles:[
      'Vous êtes Maya. Demandez un avis. Expliquez ce que vous voyez quand vous tendez les bras. Essayez une autre veste et demandez son prix.',
      'Vous êtes Luc, le vendeur. Demandez si la veste est trop large. Invitez Maya à tendre les bras devant le miroir. Proposez la veste bleue à 60 francs.'
    ],
    observation:'Maya explique-t-elle ce qui ne va pas ? Luc propose-t-il une solution adaptée ?',
    success:'Cette veste me va ? — Tendez les bras. — Regardez mes poignets ! Les manches sont trop courtes. — Essayez la bleue. — Elle me va bien. Quel est son prix ? — Soixante francs.',
    twistFor:'B',
    twist:'Vous proposez un troisième modèle à manches longues. Il est gris et coûte 50 francs.',
    outcome:'J’ai aussi une veste grise à manches longues pour 50 francs. Vous voulez l’essayer ?',
    events:[
      'Une autre couleur',
      {label:'Petit budget',twistFor:'A',twist:'Vous pouvez dépenser 45 francs. Demandez une veste moins chère.',outcome:'Je peux mettre 45 francs. Vous avez une veste moins chère ?'},
      {label:'Un autre miroir',twistFor:'B',twist:'Maya veut voir le dos de la veste. Indiquez le grand miroir près des cabines.',outcome:'Pour voir le dos, utilisez le grand miroir près des cabines.'}
    ],
    transfer:['Le manteau que vous essayez est trop large. Expliquez le problème à la vendeuse et demandez à essayer un manteau plus petit.','Ce manteau est trop large. Est-ce que je peux essayer la taille en dessous ?'],
    field:'Observez les vestes dans une vitrine ou dans un catalogue.',
    fieldQuestion:'Sur quel modèle les manches couvrent-elles les poignets ?',
    guide:{
      first:'Localiser les épaules et les poignets.',
      second:'Demander un avis et justifier le choix.',
      spot:'Comparer les manches dans les deux essayages.',
      hear:'Écarter la première hypothèse du vendeur.',
      read:'Relier chaque nom de modèle à sa couleur.',
      teach:'Mimer le geste devant le miroir.',
      check:'Repérer la raison du changement de veste.',
      props:'Une veste et deux étiquettes de prix.',
      support:'Faire montrer « trop court » sur la manche.',
      game:'Demander un avis sur deux vêtements.',
      challenge:'Refuser une proposition en donnant une raison.',
      result:'La cliente explique ce qui ne va pas et choisit une veste.'
    },
    criteria:[
      'Demande un avis.',
      'Montre les poignets.',
      'Décrit la longueur.',
      'Indique son choix.'
    ],
    follow:'Changez de rôles pour choisir un manteau.'
  },
  'atelier-a1-l10-5':{
    start:'Claire cherche un sweat orange. Il reste une place vide sur l’étagère. Elle demande de l’aide à Yann, le vendeur.',
    goals:[
      'Je peux indiquer ma taille.',
      'Je peux faire réserver un vêtement.',
      'Je peux donner mon nom.',
      'Je peux convenir d’un jour de retrait.'
    ],
    priority:'Je veux être sûre de trouver le sweat à ma taille quand je reviendrai.',
    titles:{
      listening:'Je repère le jour de la livraison',
      read:'Je vérifie ma réservation',
      dialogue:'Je viens chercher ma commande',
      writing:'Je demande un jour de plus'
    },
    lexicon:[
      ['le sweat','vocabulaire/vetements/sweat','Claire le cherche en orange.'],
      ['le vendeur','vocabulaire/metiers/vendeur','Yann note la demande de Claire.'],
      ['le magasin','vocabulaire/ville/magasin','Claire y retourne après le travail.'],
      ['jeudi','vocabulaire/temps-calendrier/jeudi','C’est le jour de la livraison.']
    ],
    listen:{
      scene:2,
      questions:[
        ['Quelle couleur cherche Claire ?','Elle cherche un sweat orange.'],
        ['Pourquoi ne veut-elle pas essayer la taille L ?','C’est trop grand.'],
        ['Quelle taille faut-il réserver ?','La taille M.'],
        ['Quand la bonne taille arrive-t-elle ?','Jeudi.'],
        ['À quelle heure le magasin ferme-t-il ce jour-là ?','À sept heures du soir.']
      ],
      sounds:[
        ['en rayon / en coton','en rayon'],
        ['vendredi / jeudi','jeudi'],
        ['après le travail / avant le travail','après le travail']
      ]
    },
    document:{
      title:'Boutique du Lac · Avis de retrait',
      text:'Bonjour Madame Perrin, votre sweat orange en taille M est arrivé ce jeudi matin. Venez le chercher à la caisse du premier étage. Nous le gardons jusqu’à vendredi à 18 h. Présentez ce message sur votre téléphone. Si vous souhaitez venir plus tard, répondez à ce message avant vendredi midi. Merci, Yann.',
      questions:[
        ['À qui s’adresse ce message ?','À Madame Perrin.'],
        ['À quel étage se trouve la caisse ?','Au premier étage.'],
        ['Jusqu’à quand le magasin garde-t-il le sweat ?','Jusqu’à vendredi à 18 h.'],
        ['Que faut-il montrer à la caisse ?','Le message sur le téléphone.']
      ],
      decision:['Vous ne pouvez venir que samedi. Que faites-vous et à quel moment ?','Je réponds avant vendredi midi pour demander au magasin de garder le sweat jusqu’à samedi.']
    },
    languageTitle:'Je demande de mettre un article de côté',
    language:{
      title:'Vous pouvez me le garder ?',
      rule:'Pour parler du sweat, dites « le ». Pour la veste, dites « la ». Pour les chaussures, dites « les ». Placez ce petit mot juste avant « garder ».',
      practice:[
        ['Ce sweat, vous pouvez me … garder ?','Ce sweat, vous pouvez me le garder ?'],
        ['Cette veste, vous pouvez me … garder ?','Cette veste, vous pouvez me la garder ?'],
        ['Ces chaussures, vous pouvez me … garder ?','Ces chaussures, vous pouvez me les garder ?'],
        ['Cette taille, vous pouvez me … réserver ?','Cette taille, vous pouvez me la réserver ?']
      ],
      change:['Demandez de garder les deux pulls. Ce pull, vous pouvez me le garder ?','Ces deux pulls, vous pouvez me les garder ?'],
      speak:['Vous aimez une veste. Demandez au vendeur de la garder jusqu’à jeudi.','Cette veste, vous pouvez me la garder jusqu’à jeudi ?'],
      tip:'Montrez le vêtement avant de dire le petit mot qui le remplace.'
    },
    writing:{
      draft:['Ma commande est au nom Claire Perrin.','Ma commande est au nom de Claire Perrin.'],
      fields:[
        ['Nom de la cliente','Claire Perrin'],
        ['Vêtement','Sweat orange'],
        ['Taille','M'],
        ['Nouvelle date','Samedi matin']
      ],
      taskTitle:'Un empêchement au travail',
      task:['Vous travaillez tard jeudi et vendredi. Répondez à Yann. Rappelez votre réservation, expliquez le problème et demandez à venir samedi matin. Signez votre message.','Bonjour Yann, merci pour votre message. J’ai réservé le sweat orange en taille M. Je travaille tard jeudi et vendredi. Pouvez-vous me le garder jusqu’à samedi matin ? Merci beaucoup. Claire Perrin'],
      review:'Yann sait-il quel article garder, pour qui et jusqu’à quand ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Claire','Yann'],
      order:[3,1,4,2],
      lines:[
        'Bonjour, je viens chercher un sweat réservé jeudi.',
        'Bonjour. À quel nom, s’il vous plaît ?',
        'Perrin. Voici votre message sur mon téléphone.',
        'Merci, Madame Perrin. Voici votre sweat. Vous souhaitez l’essayer ?'
      ],
      change:['Vous avez oublié votre téléphone. Proposez de montrer une pièce d’identité.','Je n’ai pas mon téléphone. Je peux vous montrer ma carte d’identité ?']
    },
    forms:[
      ['Demandez une taille.','Vous avez ce sweat en M ?'],
      ['Demandez une réservation.','Vous pouvez me le mettre de côté ?'],
      ['Donnez un nom.','Au nom de Claire Perrin.'],
      ['Précisez le moment.','Je passerai jeudi soir.']
    ],
    help:'Vous avez… ? · Vous pouvez me le garder ? · Au nom de… · Je passerai…',
    partner:'J’ai encore la taille L. Elle vous convient ?',
    reply:'Non, c’est trop grand. Je voudrais réserver la taille M.',
    cards:['Claire','Yann','Observation'],
    roles:[
      'Vous êtes Claire. Vous voulez le sweat orange en M. Refusez la taille L. Demandez une réservation, donnez votre nom et dites quand vous viendrez.',
      'Vous êtes Yann. Il reste du L. Le M arrive jeudi. Proposez de le garder et demandez le nom de la cliente. Le magasin ferme à 19 h.'
    ],
    observation:'Yann a-t-il noté la bonne taille et le nom de Claire ? Ont-ils fixé le jour du retrait ?',
    success:'Vous avez ce sweat en M ? — Non, seulement en L. — C’est trop grand. Vous pouvez réserver le M ? — Oui, il arrive jeudi. À quel nom ? — Claire Perrin. Je viendrai jeudi soir.',
    twistFor:'B',
    twist:'Le camion a du retard. Proposez à Claire de passer vendredi à partir de midi.',
    outcome:'Le sweat arrive plus tard. Vous pouvez passer vendredi à partir de midi ?',
    events:[
      'Un retard de livraison',
      {label:'Une autre couleur',twistFor:'A',twist:'Vous partez demain. Demandez si le même sweat existe en bleu, dans votre taille.',outcome:'Je pars demain. Vous avez le même sweat en bleu, en taille M ?'},
      {label:'Un autre magasin',twistFor:'B',twist:'Le magasin de la gare a la bonne taille. Proposez de téléphoner.',outcome:'Il reste un M au magasin de la gare. Je peux les appeler pour vous.'}
    ],
    transfer:['Il manque votre pointure au rayon des chaussures de marche. Vous faites du 39. Demandez une réservation au nom de Lina Rey pour samedi.','Vous pouvez me réserver ces chaussures en 39 pour samedi, au nom de Lina Rey ?'],
    field:'Regardez les étiquettes de deux vêtements en magasin ou dans un catalogue.',
    fieldQuestion:'La taille est-elle indiquée par une lettre ou par un nombre ?',
    guide:{
      first:'Lire les tailles sur deux étiquettes.',
      second:'Prendre une réservation et fixer un retrait.',
      spot:'Repérer la place vide au rayon des sweats.',
      hear:'Distinguer la taille proposée de la taille demandée.',
      read:'Séparer la date de retrait du délai de réponse.',
      teach:'Mimer la mise de côté avec un vêtement.',
      check:'Faire reformuler le jour et la taille.',
      props:'Un sweat, deux étiquettes M et L, un agenda.',
      support:'Pointer le jour sur le calendrier.',
      game:'Jouer une réservation puis un retrait.',
      challenge:'Négocier un autre jour de retrait.',
      result:'Le vendeur et la cliente confirment le même article et le même jour.'
    },
    criteria:[
      'Nomme le vêtement.',
      'Précise la taille.',
      'Donne son nom.',
      'Fixe un jour.'
    ],
    follow:'Inversez les rôles pour réserver une paire de chaussures.'
  },
}
