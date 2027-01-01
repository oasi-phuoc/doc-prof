import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const troisRepas: Partial<Record<MissionId,Atelier>> = {
  'atelier-troisRepas-1':{
    start:'Louisa ouvre sa boîte au bureau. Elle a oublié son repas. À la cantine, Hugo sert deux plats. Louisa ne mange pas de viande.',
    goals:[
      'Je peux demander le menu.',
      'Je peux dire ce que je ne mange pas.',
      'Je peux choisir un dessert.',
      'Je peux modifier une commande.'
    ],
    priority:'Je veux commander un plat sans viande.',
    titles:{
      listening:'Je reconnais la commande',
      read:'Je compare les menus',
      writing:'Je commande pour une collègue',
      dialogue:'Je passe au comptoir'
    },
    lexicon:[
      ['le plateau','vocabulaire/cuisine/plateau','Louisa le prend pour porter son assiette.'],
      ['le poulet','grammaire/fle/parcours/a2-mot-poulet','C’est la viande du premier plat.'],
      ['le riz','grammaire/fle/parcours/a2-mot-riz','Hugo le sert avec des légumes.'],
      ['la pomme','grammaire/fle/parcours/a2-mot-pomme','Elle se trouve dans le panier de fruits.']
    ],
    listen:{
      questions:[
        ['Combien de menus reste-t-il ?','Deux.'],
        ['Quel légume vert propose Hugo ?','Du brocoli.'],
        ['Quel plat veut Louisa ?','Le menu végétarien.'],
        ['Louisa prend-elle de la soupe ?','Non.'],
        ['Où trouve-t-elle les pommes ?','Près de la caisse.']
      ],
      sounds:[
        ['riz / rue','riz'],
        ['pomme / gomme','pomme'],
        ['plat / pas','plat']
      ]
    },
    document:{
      title:'Cantine du centre',
      text:'Aujourd’hui, service de 11 h 30 à 13 h. Un verre d’eau et un fruit sont compris dans le prix. La soupe coûte 2 francs de plus.',
      table:{
        head:['Menu','Dans l’assiette','Prix'],
        rows:[
          ['A','Poulet et pommes de terre','12 francs'],
          ['B','Riz et légumes','10 francs'],
          ['C','Poisson et salade','13 francs']
        ]
      },
      questions:[
        ['À quelle heure ferme la cantine ?','À 13 h.'],
        ['Quel menu contient du poisson ?','Le menu C.'],
        ['Que peut-on boire sans payer plus ?','Un verre d’eau.'],
        ['Quel est le prix du menu B ?','10 francs.']
      ],
      decision:['Louisa a 11 francs. Peut-elle prendre le menu B et la soupe ? Expliquez.','Non. Il faut 12 francs.']
    },
    languageTitle:'Je précise mon choix',
    language:{
      title:'Avec ou sans ?',
      rule:'Avec du riz, sans viande. Pour commander, je peux dire « Je voudrais… ».',
      practice:[
        ['Commandez une soupe.','Je voudrais une soupe.'],
        ['Demandez du riz en plus.','Avec du riz, s’il vous plaît.'],
        ['Refusez le poulet.','Sans poulet, merci.'],
        ['Choisissez un fruit.','Je voudrais une pomme.']
      ],
      change:['Le panier est vide. Demandez un autre dessert.','Vous avez un autre dessert ?'],
      speak:['Vous voulez de l’eau. Demandez si elle est comprise.','L’eau est comprise dans le prix ?'],
      tip:'Montrez le plat et indiquez ce qu’il faut retirer.'
    },
    writing:{
      draft:['Je prends le poulet sans légumes.','Je prends les légumes sans poulet.'],
      fields:[
        ['Pour','Léa'],
        ['Menu','B'],
        ['Boisson','Eau'],
        ['Dessert','Une pomme']
      ],
      taskTitle:'Un repas à emporter',
      task:['Votre collègue Léa reste au bureau. Écrivez à Hugo pour commander son repas. Précisez le plat, la boisson et le dessert.','Bonjour Hugo, pour Léa, je voudrais le menu B avec de l’eau et une pomme. Merci ! Louisa'],
      review:'Hugo sait-il à qui remettre le repas ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Louisa','Hugo'],
      order:[
        3,
        1,
        4,
        2
      ],
      lines:[
        'Bonjour, quel est le plat du jour ?',
        'Il y a du riz et des légumes.',
        'Je peux avoir ce plat sans viande ?',
        'Oui, bien sûr. Voilà votre assiette.'
      ],
      change:['Vous n’aimez pas le riz. Demandez une salade.','Je peux avoir de la salade à la place du riz ?']
    },
    forms:[
      ['Demandez le choix.','Quels sont les menus ?'],
      ['Vérifiez un ingrédient.','Il y a de la viande ?'],
      ['Précisez le plat.','Le riz aux légumes, s’il vous plaît.'],
      ['Remerciez.','Merci, bonne journée !']
    ],
    help:'Je voudrais… · Avec… · Sans…',
    partner:'Hugo vous propose de la soupe.',
    reply:'Non merci, je prends seulement le plat.',
    cards:['Louisa','Hugo','Observation'],
    roles:['Vous êtes Louisa. Choisissez un plat sans viande et demandez où prendre un fruit.','Vous êtes Hugo. Proposez deux plats. Signalez le panier de fruits près de la caisse.'],
    observation:'Louisa a-t-elle vérifié le plat et trouvé le dessert ?',
    success:'Vous avez un plat sans viande ? — Oui, du riz aux légumes. — Et les fruits ? — Près de la caisse.',
    twistFor:'B',
    twist:'Le riz est fini. Proposez des pommes de terre.',
    outcome:'Je peux vous donner des pommes de terre à la place.',
    events:[
      'Plus de riz',
      {
        label:'Deux plateaux',
        twistFor:'A',
        twist:'Une collègue demande le même plat. Commandez pour deux.',
        outcome:'Deux menus végétariens, s’il vous plaît.'
      },
      {
        label:'Prix de la soupe',
        twistFor:'B',
        twist:'Louisa demande une soupe. Indiquez le supplément.',
        outcome:'La soupe coûte deux francs de plus.'
      }
    ],
    transfer:['Au bistrot, vous hésitez entre une soupe de lentilles et un sandwich au jambon. Commandez sans viande.','Je voudrais la soupe de lentilles, sans sandwich, merci.'],
    field:'Comparez deux menus fictifs de cantine.',
    fieldQuestion:'Lequel choisissez-vous avec 11 francs ?',
    guide:{
      first:'Choisir le repas de Louisa.',
      second:'Commander pour quelqu’un.',
      spot:'Suivre le plateau bleu.',
      hear:'Écouter ce que Louisa refuse.',
      read:'Comparer prix et suppléments.',
      teach:'Distinguer avec et sans.',
      check:'Vérifier la commande de Léa.',
      props:'Un plateau et deux menus.',
      support:'Montrer le plat choisi.',
      game:'Installer un comptoir.',
      challenge:'Annoncer un plat épuisé.',
      result:'Louisa obtient le bon menu.'
    },
    criteria:[
      'Demande le menu.',
      'Précise sans viande.',
      'Choisit le dessert.',
      'Adapte sa commande.'
    ],
    follow:'Préparez un menu avec deux plats au choix.'
  },
  'atelier-troisRepas-2':{
    start:'Bilal arrive chez Monique. Son cours se termine à 18 h. Il veut manger avec la famille et proposer son aide.',
    goals:[
      'Je peux demander une heure.',
      'Je peux repérer un changement.',
      'Je peux proposer mon aide.',
      'Je peux annoncer mon retour.'
    ],
    priority:'Je veux connaître les horaires de la maison.',
    titles:{
      listening:'Je note les heures',
      read:'Je lis le planning de la cuisine',
      writing:'Je laisse un mot à Monique',
      dialogue:'Je propose mon aide'
    },
    lexicon:[
      ['le petit déjeuner','vocabulaire/aliments/petit-dejeuner','C’est le premier repas de Bilal.'],
      ['le pain','grammaire/fle/parcours/a2-mot-pain','Il est dans un panier.'],
      ['le verre','grammaire/fle/parcours/a2-mot-verre','Bilal en met un par personne.'],
      ['la table','grammaire/fle/parcours/a2-mot-table','On y mange ensemble.']
    ],
    listen:{
      questions:[
        ['À quelle heure finit le cours de Bilal ?','À 18 h.'],
        ['Quand la famille mange-t-elle le soir en général ?','À 19 h.'],
        ['Dès quelle heure peut-on déjeuner le matin ?','Dès 7 h.'],
        ['Que demande Monique à Bilal pour ce soir ?','De mettre les verres sur la table.'],
        ['Quel jour mange-t-on à 20 h ?','Le vendredi.']
      ],
      sounds:[
        ['soir / sort','soir'],
        ['pain / bain','pain'],
        ['tard / tour','tard']
      ]
    },
    document:{
      title:'Cette semaine chez Monique',
      text:'Le pain est dans le panier. Le matin, chacun prépare son repas. Le soir, on partage le travail. Après le repas, on range les chaises ensemble.',
      table:{
        head:['Jour','Repas du soir','Qui met la table ?'],
        rows:[
          ['Jeudi','19 h','Bilal'],
          ['Vendredi','20 h','Monique'],
          ['Samedi','18 h 30','Ana']
        ]
      },
      questions:[
        ['Qui prépare le petit déjeuner de Bilal ?','Bilal.'],
        ['Qui met la table jeudi ?','Bilal.'],
        ['Quel soir mange-t-on le plus tôt ?','Samedi.'],
        ['Que fait toute la famille après le repas ?','Elle range les chaises.']
      ],
      decision:['Vendredi, Bilal arrive à 19 h 30. Peut-il manger avec tout le monde ?','Oui. Le repas commence à 20 h.']
    },
    languageTitle:'Je parle des horaires',
    language:{
      title:'Dès ou à ?',
      rule:'Dès 7 h, la cuisine est ouverte. À 8 h, je pars en cours.',
      practice:[
        ['Le repas commence à 19 h. Posez la question.','À quelle heure mange-t-on ?'],
        ['La cuisine ouvre à 7 h. Dites à partir de quelle heure on peut manger.','Dès 7 h.'],
        ['Annoncez le départ de 8 h.','Je pars à 8 h.'],
        ['Précisez le changement du vendredi.','Le vendredi, on mange à 20 h.']
      ],
      change:['Le repas avance de 20 h à 19 h. Prévenez Ana.','Ce soir, on mange à 19 h.'],
      speak:['Vous aimeriez aider. Proposez de mettre la table.','Je peux mettre la table ?'],
      tip:'Dites le jour avant de donner une heure différente.'
    },
    writing:{
      draft:['Jeudi, je rentre à 19 h après le repas.','Jeudi, je rentre à 18 h 30 avant le repas.'],
      fields:[
        ['Jour','Jeudi'],
        ['Retour','18 h 30'],
        ['Repas','19 h'],
        ['Service','Mettre la table']
      ],
      taskTitle:'Un mot sur le frigo',
      task:['Vous êtes Bilal. Laissez un mot à Monique. Précisez votre heure de retour jeudi et dites ce que vous allez faire avant le repas.','Bonjour Monique, jeudi je rentre à 18 h 30. Je vais mettre la table avant le repas de 19 h. Bilal'],
      review:'Avez-vous distingué votre retour et le début du repas ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Bilal','Monique'],
      order:[
        2,
        4,
        1,
        3
      ],
      lines:[
        'Monique, à quelle heure mangez-vous le soir ?',
        'À sept heures, sauf le vendredi.',
        'Et le vendredi, on mange à quelle heure ?',
        'À huit heures du soir.'
      ],
      change:['Vous partez à 7 h. Demandez à manger plus tôt.','Je peux prendre le petit déjeuner à 6 h 30 ?']
    },
    forms:[
      ['Demandez l’heure du repas.','On mange à quelle heure ?'],
      ['Parlez du cours.','Je finis à 18 h.'],
      ['Offrez votre aide.','Je peux aider ?'],
      ['Acceptez une tâche.','D’accord, je mets les verres.']
    ],
    help:'À quelle heure… ? · Dès… · Je peux… ?',
    partner:'Monique vous dit que le repas est à 19 h.',
    reply:'Parfait, je serai là à 18 h 30.',
    cards:['Bilal','Monique','Observation'],
    roles:['Vous êtes Bilal. Vérifiez les horaires du matin et du vendredi soir. Proposez un service.','Vous êtes Monique. Indiquez les deux horaires. Demandez de préparer les verres.'],
    observation:'Bilal sait-il quand venir et quoi préparer ?',
    success:'Le matin, dès quelle heure ? — Dès 7 h. — Et vendredi soir ? — À 20 h. Tu mets les verres ? — Oui !',
    twistFor:'A',
    twist:'Vendredi, votre cours finit à 20 h. Annoncez votre retard.',
    outcome:'Vendredi, je rentre vers 20 h 30. Mangez sans moi.',
    events:[
      'Cours du soir',
      {
        label:'Invité',
        twistFor:'B',
        twist:'Ana vient aussi. Il faut un verre de plus.',
        outcome:'Ajoute un verre pour Ana, s’il te plaît.'
      },
      {
        label:'Jour de sortie',
        twistFor:'B',
        twist:'Samedi, vous quittez la maison à 7 h. Proposez une autre heure pour le matin.',
        outcome:'Samedi, on déjeune ensemble à 6 h 30 ?'
      }
    ],
    transfer:['Dans une auberge, vous partez en randonnée à 8 h. Demandez quand le petit déjeuner commence.','Bonjour, je pars à 8 h. À partir de quelle heure servez-vous le petit déjeuner ?'],
    field:'Lisez les horaires de deux auberges.',
    fieldQuestion:'Où peut-on manger avant 7 h 30 ?',
    guide:{
      first:'Repérer le repas commun.',
      second:'Prévoir une petite tâche.',
      spot:'Observer la montre de Bilal.',
      hear:'Isoler le mot vendredi.',
      read:'Suivre la ligne de chaque jour.',
      teach:'Opposer dès et à.',
      check:'Comparer les heures du jeudi.',
      props:'Une montre et trois verres.',
      support:'Faire montrer les heures.',
      game:'Distribuer les services du soir.',
      challenge:'Modifier un horaire.',
      result:'Bilal participe au repas.'
    },
    criteria:[
      'Demande les heures.',
      'Repère le vendredi.',
      'Propose une aide.',
      'Annonce son retour.'
    ],
    follow:'Notez les horaires du repas pour un nouvel invité.'
  },
  'atelier-troisRepas-3':{
    start:'Au local de quartier, Ada et Louis préparent les trois repas de samedi. Il reste peu de légumes. Ils ouvrent le frigo et regardent dans le placard.',
    goals:[
      'Je peux dire ce qui reste.',
      'Je peux compléter un plat.',
      'Je peux répartir les tâches.',
      'Je peux noter un menu.'
    ],
    priority:'Je veux proposer des repas avec ce que nous avons.',
    titles:{
      listening:'Je retrouve les choix du duo',
      read:'Je fais le point sur les réserves',
      writing:'Je transmets le menu du jour',
      dialogue:'Je répartis le travail'
    },
    lexicon:[
      ['la carotte','grammaire/fle/parcours/a2-mot-carotte','Ada va couper ce légume orange.'],
      ['le lait','grammaire/fle/parcours/a2-mot-lait','On le verse sur les céréales.'],
      ['la soupe','grammaire/fle/parcours/a2-mot-soupe','C’est le plat chaud du soir.'],
      ['la tartine','vocabulaire/aliments/tartine','On met du fromage sur cette tranche de pain.']
    ],
    listen:{
      questions:[
        ['Que propose Louis avec le riz ?','Des légumes et des lentilles.'],
        ['Qui prépare les lentilles ?','Louis.'],
        ['Qui coupe les carottes ?','Ada.'],
        ['Quel fruit ont-ils déjà ?','Des pommes.'],
        ['Que mettent-ils sur la tartine ?','Du fromage.']
      ],
      sounds:[
        ['riz / lit','riz'],
        ['pain / pont','pain'],
        ['soupe / sous','soupe']
      ]
    },
    document:{
      title:'Les réserves du local',
      text:'Samedi, nous sommes quatre. Utilisez les produits ouverts en premier. Avant de partir, notez ce qui manque pour dimanche sur la feuille près de la porte.',
      table:{
        head:['Où ?','Aliment','Quantité'],
        rows:[
          ['Dans le frigo','Lait','1 litre ouvert'],
          ['Dans le panier','Pommes','3'],
          ['Dans le placard','Lentilles','1 paquet fermé']
        ]
      },
      questions:[
        ['Combien de personnes viennent samedi ?','Quatre.'],
        ['Qu’est-ce qui est déjà ouvert ?','Le litre de lait.'],
        ['Où sont les lentilles ?','Dans le placard.'],
        ['Où faut-il noter les achats ?','Sur la feuille près de la porte.']
      ],
      decision:['Chaque personne veut une pomme entière. Que manque-t-il ?','Une pomme. Il y en a trois pour quatre personnes.']
    },
    languageTitle:'Je complète le menu',
    language:{
      title:'Du riz, de la soupe, des pommes',
      rule:'Je propose du lait, de la soupe et des légumes. Pour compter, je dis une pomme ou deux pommes.',
      practice:[
        ['Proposez du riz pour midi.','On fait du riz à midi ?'],
        ['Ajoutez des carottes.','On ajoute des carottes.'],
        ['Proposez une soupe pour le soir.','On mange de la soupe ce soir ?'],
        ['Comptez les fruits du panier.','Il y a trois pommes.']
      ],
      change:['Le lait est fini. Proposez un yaourt.','On prend un yaourt à la place ?'],
      speak:['Demandez à Louis de préparer une boisson.','Louis, tu peux faire du café ?'],
      tip:'Montrez le produit avant de donner la quantité.'
    },
    writing:{
      draft:['À midi, Louis coupe les carottes et Ada prépare les lentilles.','À midi, Ada coupe les carottes et Louis prépare les lentilles.'],
      fields:[
        ['Matin','Lait, céréales, pommes'],
        ['Midi','Riz, lentilles, carottes'],
        ['Soir','Soupe, tartines'],
        ['Achat','Une pomme']
      ],
      taskTitle:'Une note pour les bénévoles',
      task:['Les bénévoles arrivent demain. Écrivez le menu des trois repas. Demandez aussi d’apporter le fruit qui manque.','Bonjour, demain matin, lait, céréales et pommes. À midi, riz aux lentilles et carottes. Le soir, soupe et tartines. Apportez une pomme, merci ! Ada'],
      review:'Peut-on retrouver les trois repas et l’achat ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Ada','Louis'],
      order:[
        4,
        2,
        3,
        1
      ],
      lines:[
        'Louis, il reste du riz. On fait quoi avec ?',
        'On ajoute des lentilles et des carottes ?',
        'Oui, je coupe les carottes. Tu fais les lentilles ?',
        'D’accord, je prends la casserole.'
      ],
      change:['Louis ne trouve plus de carottes. Proposez un autre légume.','On peut prendre des tomates.']
    },
    forms:[
      ['Annoncez les réserves.','Il reste du riz.'],
      ['Demandez une idée.','On ajoute quoi ?'],
      ['Répartissez une tâche.','Tu laves les pommes ?'],
      ['Acceptez la proposition.','Bonne idée, on fait ça !']
    ],
    help:'Il reste… · On ajoute… ? · Je prépare…',
    partner:'Louis a déjà lavé les légumes.',
    reply:'Merci, je vais les couper.',
    cards:['Ada','Louis','Observation'],
    roles:['Vous êtes Ada. Vous avez du riz et des carottes. Demandez une idée pour compléter le repas et proposez votre aide.','Vous êtes Louis. Indiquez ce que contient le placard. Mettez-vous d’accord sur les tâches.'],
    observation:'Le duo a-t-il décidé du plat et du travail de chacun ?',
    success:'On prépare quoi ? — Du riz aux lentilles. — Je fais le riz. — Alors je prépare les lentilles.',
    twistFor:'B',
    twist:'Il manque une pomme. Vous avez des poires. Faites une proposition.',
    outcome:'On peut couper les pommes et les poires pour faire une salade de fruits.',
    events:[
      'Un autre fruit',
      {
        label:'Un invité',
        twistFor:'A',
        twist:'Une personne de plus arrive. Demandez une portion supplémentaire.',
        outcome:'On est cinq. Tu peux faire un peu plus de riz ?'
      },
      {
        label:'Pas de cuisson',
        twistFor:'B',
        twist:'La plaque est en panne ce soir. Proposez un repas froid.',
        outcome:'On peut préparer des tartines et une salade.'
      }
    ],
    transfer:['Pour une sortie, proposez un pique-nique avec le contenu de la boîte et une boisson.','Je propose un sandwich, des carottes, une pomme et de l’eau.'],
    field:'Observez le contenu d’un panier fictif.',
    fieldQuestion:'Quel repas peut-on préparer sans faire de courses ?',
    guide:{
      first:'Associer aliments et repas.',
      second:'Décider qui cuisine quoi.',
      spot:'Suivre les carottes du frigo au plat.',
      hear:'Repérer qui coupe et qui cuit.',
      read:'Compter les fruits pour quatre.',
      teach:'Travailler du, de la et des.',
      check:'Retrouver le fruit manquant.',
      props:'Un panier et quatre assiettes.',
      support:'Trier par moment de la journée.',
      game:'Préparer un menu à deux.',
      challenge:'Retirer un ingrédient.',
      result:'Les deux tâches sont attribuées.'
    },
    criteria:[
      'Nomme les réserves.',
      'Complète le plat.',
      'Répartit les tâches.',
      'Adapte le menu.'
    ],
    follow:'Proposez un repas froid pour quatre au local.'
  },
  'atelier-troisRepas-4':{
    start:'À la gare, Nadia apprend que son train a du retard. Dans la cuisine, Olivier et Inès passent à table. Il faut les prévenir et prévoir le repas de Nadia.',
    goals:[
      'Je peux annoncer un retard.',
      'Je peux dire qui sera là.',
      'Je peux demander une assiette.',
      'Je peux confirmer un horaire.'
    ],
    priority:'Je veux signaler mon retard et demander une portion.',
    titles:{
      listening:'Je comprends le coup de téléphone',
      read:'Je vérifie les retours',
      writing:'Je corrige un message au groupe',
      dialogue:'Je préviens mes colocataires'
    },
    lexicon:[
      ['le train','grammaire/fle/parcours/a2-mot-train','Il a du retard ce soir.'],
      ['l’assiette','grammaire/fle/parcours/a2-mot-assiette','Olivier en garde une pour Nadia.'],
      ['les pâtes','grammaire/fle/parcours/a2-mot-pates','On les mange avec des légumes.'],
      ['le repas','vocabulaire/aliments/repas','Les colocataires le partagent le soir.']
    ],
    listen:{
      questions:[
        ['Pourquoi Nadia rentre-t-elle tard ?','Son train est en retard.'],
        ['À quelle heure rentre-t-elle ?','À 22 h.'],
        ['Qui rentre chez elle ?','L’amie de Nadia.'],
        ['Où Olivier doit-il garder le repas ?','Dans le frigo.'],
        ['Quel jour Nadia veut-elle qu’on l’attende ?','Demain.']
      ],
      sounds:[
        ['train / bain','train'],
        ['tard / gare','tard'],
        ['demain / chemin','demain']
      ]
    },
    document:{
      title:'Sur le frigo de la colocation',
      text:'Mercredi, le repas est à 19 h. Notez votre retour avant 18 h. Pour les personnes en retard, mettez les assiettes au frais. Ne laissez rien sur la table.',
      table:{
        head:['Prénom','Retour','Repas'],
        rows:[
          ['Olivier','17 h','À la maison'],
          ['Inès','18 h 30','À la maison'],
          ['Nadia','22 h','À garder']
        ]
      },
      questions:[
        ['Quel jour concerne cette note ?','Mercredi.'],
        ['Quand faut-il écrire son heure de retour ?','Avant 18 h.'],
        ['Qui arrive à 18 h 30 ?','Inès.'],
        ['Où faut-il mettre les assiettes en attente ?','Au frais.']
      ],
      decision:['Combien d’assiettes faut-il mettre à table à 19 h ? Pour qui ?','Deux, pour Olivier et Inès.']
    },
    languageTitle:'Je précise ma demande',
    language:{
      title:'Attendez-moi ou mangez sans moi',
      rule:'Pour un petit retard, je peux dire « Attendez-moi ». Pour un long retard, je dis « Mangez sans moi ».',
      practice:[
        ['Annoncez la cause du retard.','Mon train est en retard.'],
        ['Donnez une heure de retour.','Je rentre à 22 h.'],
        ['Demandez une portion.','Gardez-moi une assiette.'],
        ['Demandez où est le plat.','Où sont les pâtes ?']
      ],
      change:['Vous arrivez dans deux minutes. Demandez au groupe de patienter.','Attendez-moi, j’arrive !'],
      speak:['Votre amie ne reste pas. Dites combien de parts il faut.','Une seule part, merci.'],
      tip:'Précisez ce soir ou demain pour éviter une erreur de jour.'
    },
    writing:{
      draft:['Ce soir, attendez-nous, nous rentrons à 19 h.','Ce soir, mangez sans moi. Je rentre seule à 22 h.'],
      fields:[
        ['Destinataires','Inès et Olivier'],
        ['Motif','Retard du train'],
        ['Retour','22 h'],
        ['Demande','Une assiette au frais']
      ],
      taskTitle:'Un message depuis le quai',
      task:['Écrivez au groupe de la colocation. Indiquez le problème, votre heure de retour et ce que vos colocataires doivent faire pour votre repas.','Salut ! Mon train est en retard. Je rentre à 22 h. Mangez sans moi et gardez-moi une assiette au frigo. Merci ! Nadia'],
      review:'Vos colocataires savent-ils s’ils doivent vous attendre ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Nadia','Olivier'],
      order:[
        2,
        3,
        4,
        1
      ],
      lines:[
        'Allô, Olivier ? Je suis encore à la gare.',
        'On t’attend pour manger ?',
        'Non, garde-moi une assiette, s’il te plaît.',
        'D’accord, tu la trouveras au frigo.'
      ],
      change:['Votre train arrive enfin. Dites à quelle heure vous serez à la maison.','Je suis dans le train. Je rentre vers 22 h.']
    },
    forms:[
      ['Prévenez le groupe.','Je vais être en retard.'],
      ['Évitez une attente.','Commencez sans moi.'],
      ['Vérifiez le menu.','Vous mangez quoi ce soir ?'],
      ['Confirmez pour demain.','Demain, je mange avec vous.']
    ],
    help:'Je rentre à… · Sans moi… · Gardez-moi…',
    partner:'Olivier veut savoir si votre amie mange aussi.',
    reply:'Non, elle rentre chez elle.',
    cards:['Nadia','Olivier','Observation'],
    roles:['Vous êtes Nadia. Téléphonez depuis la gare. Précisez quand vous arrivez et combien de repas garder.','Vous êtes Olivier. Vérifiez si vous devez attendre. Proposez les pâtes et précisez où les trouver.'],
    observation:'La personne qui cuisine sait-elle quoi faire avant de raccrocher ?',
    success:'Je rentre à 22 h. — Je garde deux parts ? — Une seule, merci. — D’accord, regarde dans le frigo.',
    twistFor:'A',
    twist:'Un bus vous ramène plus tôt. Annoncez une nouvelle heure.',
    outcome:'Bonne nouvelle, je serai là à 20 h.',
    events:[
      'Bus de remplacement',
      {
        label:'Frigo plein',
        twistFor:'B',
        twist:'Le grand frigo est plein. Indiquez le petit frigo du bas.',
        outcome:'Ton assiette est dans le petit frigo en bas.'
      },
      {
        label:'Changement de plan',
        twistFor:'A',
        twist:'Vous avez mangé à la gare. Annulez votre demande.',
        outcome:'J’ai déjà mangé. Ne gardez rien pour moi.'
      }
    ],
    transfer:['Vous travaillez au dépôt. Un livreur doit passer à 14 h, mais vous arrivez à 15 h. Appelez-le et proposez une autre heure.','Bonjour, je suis en retard. Pouvez-vous passer au dépôt à 15 h 30 ?'],
    field:'Comparez deux horaires de train et un repas prévu à 19 h.',
    fieldQuestion:'Avec quel train faut-il prévenir le groupe ?',
    guide:{
      first:'Comprendre le retard.',
      second:'Prévenir sans faire attendre.',
      spot:'Suivre le téléphone et l’assiette.',
      hear:'Séparer ce soir et demain.',
      read:'Compter les places à 19 h.',
      teach:'Contraster les deux demandes.',
      check:'Vérifier le nombre de portions.',
      props:'Deux téléphones et une assiette.',
      support:'Montrer le quai puis le frigo.',
      game:'Téléphoner dos à dos.',
      challenge:'Annoncer un deuxième changement.',
      result:'Le repas est gardé au bon endroit.'
    },
    criteria:[
      'Explique le retard.',
      'Annonce une heure.',
      'Précise le nombre.',
      'Confirme le lieu.'
    ],
    follow:'Écrivez une réponse courte à Nadia de la part d’Inès.'
  },
  'atelier-troisRepas-5':{
    start:'Vendredi soir, Ibrahima arrive au foyer. Demain, il prend le petit déjeuner seul. Dimanche, deux amis le rejoignent. Elsa note les réservations à l’accueil.',
    goals:[
      'Je peux demander une place.',
      'Je peux préciser le jour.',
      'Je peux vérifier ce qui est compris.',
      'Je peux modifier une réservation.'
    ],
    priority:'Je veux réserver le bon nombre de places pour chaque matin.',
    titles:{
      listening:'Je distingue les deux réservations',
      read:'Je lis le tableau des places',
      writing:'Je confirme le dimanche',
      dialogue:'Je réserve à l’accueil'
    },
    lexicon:[
      ['le café','grammaire/fle/parcours/a2-mot-cafe','Ibrahima demande si cette boisson est comprise.'],
      ['le pain','grammaire/fle/parcours/a2-mot-pain','On le coupe en tranches.'],
      ['la confiture','vocabulaire/aliments/confiture','Ibrahima en met sur sa tartine.'],
      ['la table','grammaire/fle/parcours/a2-mot-table','Elsa en propose une pour trois.']
    ],
    listen:{
      questions:[
        ['Quel repas veut réserver Ibrahima ?','Le petit déjeuner.'],
        ['Combien de personnes viennent le premier matin ?','Une seule.'],
        ['Où se trouve la place du premier matin ?','Près de la fenêtre.'],
        ['Qu’est-ce qui est servi avec le café ?','Du pain et de la confiture.'],
        ['À quelle heure Elsa propose-t-elle une table le dimanche ?','À 8 h.']
      ],
      sounds:[
        ['place / glace','place'],
        ['trois / droit','trois'],
        ['pain / pinte','pain']
      ]
    },
    document:{
      title:'Foyer du lac · Petit déjeuner',
      text:'Réservez à l’accueil la veille avant 21 h. Le repas coûte 6 francs par personne. Le jus de fruits est en supplément.',
      table:{
        head:['Jour','Heure','Places libres'],
        rows:[
          ['Samedi','7 h','1'],
          ['Dimanche','7 h','2'],
          ['Dimanche','8 h','4']
        ]
      },
      questions:[
        ['Où faut-il réserver ?','À l’accueil.'],
        ['Jusqu’à quelle heure peut-on réserver la veille ?','Avant 21 h.'],
        ['Quelle boisson coûte plus cher ?','Le jus de fruits.'],
        ['Combien reste-t-il de places dimanche à 7 h ?','Deux.']
      ],
      decision:['Quand peut-on venir à trois dimanche ?','À 8 h. Quatre places sont libres.']
    },
    languageTitle:'Je précise le nombre',
    language:{
      title:'Seul ou avec des amis ?',
      rule:'Je viens seul. Nous sommes trois. Pour réserver, je dis le jour, l’heure et le nombre de personnes.',
      practice:[
        ['Demandez une place pour vous.','Une place pour moi, s’il vous plaît.'],
        ['Vous venez avec deux amis. Comptez tout le groupe.','Nous sommes trois.'],
        ['Vérifiez la boisson.','Le café est compris ?'],
        ['Précisez le jour et l’heure du premier repas.','Samedi à 7 h.']
      ],
      change:['Un ami ne vient plus. Rectifiez le nombre pour dimanche.','Dimanche, nous serons deux.'],
      speak:['L’horaire proposé est trop tôt. Demandez une autre heure.','Vous avez une table plus tard ?'],
      tip:'Comptez aussi la personne qui réserve.'
    },
    writing:{
      draft:['Dimanche, deux personnes à 7 h.','Dimanche, trois personnes à 8 h.'],
      fields:[
        ['Nom','Ibrahima'],
        ['Jour','Dimanche'],
        ['Heure','8 h'],
        ['Groupe','Trois personnes']
      ],
      taskTitle:'Une confirmation pour Elsa',
      task:['Le foyer demande une confirmation écrite. Confirmez le petit déjeuner du dimanche et demandez le prix du jus de fruits. Signez votre message.','Bonjour Elsa, je confirme une table pour trois personnes dimanche à 8 h pour le petit déjeuner. Combien coûte le jus de fruits ? Merci, Ibrahima'],
      review:'Avez-vous compté Ibrahima et ses deux amis ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Ibrahima','Elsa'],
      order:[
        4,
        1,
        3,
        2
      ],
      lines:[
        'Bonsoir, je voudrais réserver pour dimanche.',
        'Pour combien de personnes ?',
        'Pour trois, à huit heures si possible.',
        'Très bien, je note une table pour trois à huit heures.'
      ],
      change:['Un ami arrive plus tard. Demandez si le groupe peut venir à 9 h.','Est-ce possible de venir tous ensemble à 9 h ?']
    },
    forms:[
      ['Vérifiez les places.','Il reste de la place ?'],
      ['Indiquez le groupe.','Pour trois personnes.'],
      ['Précisez le jour.','Ce dimanche, s’il vous plaît.'],
      ['Confirmez l’heure.','À 8 h, c’est parfait.']
    ],
    help:'Pour… personnes · Samedi à… · C’est compris ?',
    partner:'Elsa propose deux places à 7 h.',
    reply:'Nous sommes trois. Et à 8 h ?',
    cards:['Ibrahima','Elsa','Observation'],
    roles:['Vous êtes Ibrahima. Réservez pour vous demain puis pour votre groupe dimanche. Vérifiez si le café est compris.','Vous êtes Elsa. Demandez le nombre de personnes pour chaque jour. Proposez deux horaires et confirmez la boisson.'],
    observation:'Elsa peut-elle noter deux réservations sans confondre les groupes ?',
    success:'Demain pour une personne. — À 7 h ? — Oui. Et dimanche pour trois. — À 8 h, avec café compris.',
    twistFor:'B',
    twist:'La table près de la fenêtre est prise. Proposez la terrasse.',
    outcome:'Il reste une place en terrasse. Ça vous va ?',
    events:[
      'Plus de place',
      {
        label:'Un ami de plus',
        twistFor:'A',
        twist:'Un autre ami se joint à vous dimanche. Demandez une quatrième place.',
        outcome:'Pouvez-vous ajouter une place pour dimanche ? Nous serons quatre.'
      },
      {
        label:'Départ matinal',
        twistFor:'A',
        twist:'Samedi, votre train part à 7 h. Demandez un petit déjeuner à emporter.',
        outcome:'Je pars avant le service. Je peux emporter mon petit déjeuner ?'
      }
    ],
    transfer:['Au café, vous voulez prendre un repas à deux dehors. Demandez au serveur une table en terrasse et donnez une heure.','Bonjour, je voudrais une table en terrasse pour deux personnes à midi. C’est possible ?'],
    field:'Comparez deux créneaux du tableau de réservation.',
    fieldQuestion:'Quand peut-on installer un groupe de quatre ?',
    guide:{
      first:'Repérer les deux matins.',
      second:'Réserver au nom du groupe.',
      spot:'Suivre Ibrahima vers la fenêtre.',
      hear:'Compter les amis et le client.',
      read:'Comparer les places libres.',
      teach:'Dire seul ou à plusieurs.',
      check:'Vérifier la réservation écrite.',
      props:'Un registre et quatre jetons.',
      support:'Déplacer un jeton par client.',
      game:'Installer un accueil de foyer.',
      challenge:'Ajouter un quatrième client.',
      result:'Les deux horaires sont confirmés.'
    },
    criteria:[
      'Précise le repas.',
      'Compte le groupe.',
      'Choisit un horaire.',
      'Vérifie la boisson.'
    ],
    follow:'Préparez la liste des places restantes après les deux réservations.'
  },
}
