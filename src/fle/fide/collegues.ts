import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const collegues: Partial<Record<MissionId,Atelier>> = {
  'atelier-a1-l09-1':{
    start:'Nora accueille un nouveau collègue ce matin. Elle ne le connaît pas. Marc lui explique comment le reconnaître.',
    goals:[
      'Je peux demander où attendre.',
      'Je peux décrire un collègue.',
      'Je peux vérifier un horaire.',
      'Je peux guider une personne.'
    ],
    priority:'Je veux reconnaître le nouveau collègue et le conduire à son bureau.',
    titles:{
      listening:'Je repère le lieu et l’heure',
      read:'Je suis le programme du matin',
      dialogue:'Je fais les présentations',
      writing:'Je préviens le nouveau collègue'
    },
    lexicon:[
      ['le badge','grammaire/fle/parcours/a2-mot-badge','On le porte autour du cou pour entrer.'],
      ['la montre','grammaire/fle/lexique/montre','Nora la regarde pour vérifier l’heure.'],
      ['le bureau','grammaire/fle/parcours/a2-mot-bureau','C’est le meuble où on travaille.'],
      ['l’ordinateur','grammaire/fle/parcours/a2-mot-ordinateur','On écrit un courriel avec cet appareil.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Qui demande conseil à Marc ?','Nora.'],
        ['Où doit-elle attendre le collègue ?','À la réception, à côté de la porte.'],
        ['À quelle heure arrive-t-il ?','À neuf heures.'],
        ['De quelle couleur est sa chemise ?','Jaune.'],
        ['Que va lui montrer Nora ?','Son bureau.']
      ],
      sounds:[
        ['porte / poste','porte'],
        ['deux heures / neuf heures','neuf heures'],
        ['jaune / jeune','jaune']
      ]
    },
    document:{
      title:'Premier jour de Sami · Lundi',
      text:'Pour entrer dans les bureaux, portez votre badge. En cas de retard, appelez Nora à la réception.',
      table:{
        head:['Heure','Lieu','Activité'],
        rows:[
          ['9 h','Réception','Prendre le badge'],
          ['9 h 15','Bureau 4','Allumer l’ordinateur'],
          ['10 h','Cafétéria','Rencontrer l’équipe']
        ]
      },
      questions:[
        ['Quel jour Sami commence-t-il ?','Lundi.'],
        ['Que doit-il porter pour entrer ?','Son badge.'],
        ['Quel est le numéro de son bureau ?','Le numéro 4.'],
        ['Qui doit-il appeler en cas de retard ?','Nora.']
      ],
      decision:['Sami veut saluer toute l’équipe. Où et à quelle heure doit-il aller ?','À la cafétéria à 10 h.']
    },
    languageTitle:'Je décris les collègues',
    language:{
      title:'L’accord de l’adjectif',
      rule:'Il est grand. Elle est grande. Ils sont grands. Elles sont grandes. L’adjectif s’accorde avec la personne ou le groupe.',
      practice:[
        ['Sami est … (brun).','Sami est brun.'],
        ['Nora est … (grand).','Nora est grande.'],
        ['Marc et Sami sont … (prêt).','Marc et Sami sont prêts.'],
        ['Anna et Nora sont … (nouveau).','Anna et Nora sont nouvelles.']
      ],
      change:['Remplacez Marc par Nora. Marc est content de vous voir.','Nora est contente de vous voir.'],
      speak:['Demandez à Marc si la nouvelle collègue est prête.','Marc, la nouvelle collègue est prête ?'],
      tip:'Avec elles, l’adjectif est au féminin pluriel.'
    },
    writing:{
      draft:['Lundi à 9 h, prenez votre badge au bureau 4. La pause avec l’équipe est à 11 h.','Lundi à 9 h, prenez votre badge à la réception. La pause avec l’équipe est à 10 h.'],
      fields:[
        ['Nouveau collègue','Sami'],
        ['Jour','Lundi'],
        ['Heure d’arrivée','9 h'],
        ['Lieu d’accueil','Réception']
      ],
      taskTitle:'Un message de bienvenue',
      task:['Vous êtes Nora. Écrivez à Sami. Donnez le jour, l’heure et le lieu du rendez-vous. Expliquez comment entrer.','Bonjour Sami, bienvenue ! Lundi, je vous attends à 9 h à la réception. Je vous donne un badge pour entrer. À bientôt, Nora'],
      review:'Sami sait-il quand venir et comment entrer ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Nora','Sami'],
      order:[3,2,4,1],
      lines:[
        'Bonjour, je suis Nora. Vous êtes Sami ?',
        'Oui, bonjour ! Où puis-je prendre mon badge ?',
        'Le voici. Venez, je vous montre le bureau 4.',
        'Merci, je vous suis.'
      ],
      change:['Sami cherche la cafétéria. Posez sa question.','Excusez-moi, où est la cafétéria ?']
    },
    forms:[
      ['Saluez et présentez-vous.','Bonjour, je m’appelle Nora.'],
      ['Vérifiez le prénom.','Vous êtes bien Sami ?'],
      ['Donnez le badge.','Voici votre badge.'],
      ['Invitez la personne à vous suivre.','Venez, je vous montre votre bureau.']
    ],
    help:'Bienvenue ! · Vous êtes… ? · Voici… · Suivez-moi.',
    partner:'Je vais directement à la cafétéria à neuf heures ?',
    reply:'Non, d’abord à la réception. L’équipe vous attend à dix heures.',
    cards:['Nora','Marc','Observation'],
    roles:[
      'Vous êtes Nora. Vous ne connaissez pas Sami. Demandez où l’attendre et comment le reconnaître. Vérifiez l’heure.',
      'Vous êtes Marc. Sami est grand, en chemise jaune. Il arrive à 9 h à la réception. Donnez son badge à Nora. Indiquez le bureau 4.'
    ],
    observation:'Nora sait-elle reconnaître Sami et le guider après l’accueil ?',
    success:'Où est-ce que j’attends Sami ? — À la réception à neuf heures. Il est grand, en chemise jaune. — À neuf heures, d’accord. Et après ? — Voici son badge. Montre-lui le bureau 4.',
    twistFor:'B',
    twist:'Sami annonce un retard de quinze minutes. Donnez la nouvelle heure.',
    outcome:'Finalement, il arrive à neuf heures et quart.',
    events:[
      'Train en retard',
      {label:'Autre entrée',twistFor:'B',twist:'La porte principale est fermée. Proposez l’entrée du jardin.',outcome:'Attends Sami à la porte du jardin.'},
      {label:'Deux arrivées',twistFor:'A',twist:'Deux hommes portent une chemise jaune. Trouvez comment vérifier leur identité.',outcome:'Je leur demande leur prénom.'}
    ],
    transfer:['Au gymnase, une nouvelle joueuse arrive pour le premier cours. Saluez-la, vérifiez son prénom et conduisez-la au vestiaire.','Bonjour, bienvenue au club ! Vous êtes Anna ? Venez, je vous montre le vestiaire.'],
    field:'Trouvez le lieu d’accueil de votre école.',
    fieldQuestion:'Où pouvez-vous attendre une nouvelle personne ?',
    guide:{
      first:'Faire préciser où et quand attendre.',
      second:'Préparer un accueil à deux.',
      spot:'Suivre le badge d’une main à l’autre.',
      hear:'Distinguer le lieu proposé du lieu retenu.',
      read:'Repérer la ligne de neuf heures.',
      teach:'Comparer grand, grande et grandes.',
      check:'Faire retrouver le rendez-vous à un pair.',
      props:'Un badge et trois noms de lieux.',
      support:'Pointer la porte et la montre.',
      game:'Jouer Nora et Marc, puis accueillir Sami.',
      challenge:'Annoncer une nouvelle heure.',
      result:'La personne rejoint le bon bureau.'
    },
    criteria:[
      'Demande le lieu du rendez-vous.',
      'Distingue le nouveau collègue.',
      'Confirme l’heure.',
      'Indique le bon bureau.'
    ],
    follow:'Dessinez le chemin entre la porte et le bureau d’accueil.'
  },
  'atelier-a1-l09-2':{
    start:'Un stagiaire arrive ce matin. Joëlle cherche une personne libre pour lui faire visiter le service.',
    goals:[
      'Je peux demander qui est libre.',
      'Je peux proposer un collègue.',
      'Je peux justifier mon choix.',
      'Je peux transmettre une consigne.'
    ],
    priority:'Je veux trouver un guide pour le stagiaire et organiser leur rencontre.',
    titles:{
      listening:'Je reconnais la collègue choisie',
      read:'Je consulte les disponibilités',
      dialogue:'Je demande un service',
      writing:'Je confirme la visite'
    },
    lexicon:[
      ['le classeur','grammaire/fle/parcours/a2-mot-classeur','Il sert à ranger les documents du stage.'],
      ['la photocopie','grammaire/fle/parcours/a2-mot-photocopie','C’est un deuxième exemplaire du document.'],
      ['le couloir','grammaire/fle/parcours/a2-mot-couloir','On le suit pour aller d’un bureau à l’autre.'],
      ['l’escalier','grammaire/fle/parcours/a2-mot-escalier','On le prend pour monter à l’étage.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Qui cherche un guide pour le stagiaire ?','Joëlle.'],
        ['Pourquoi David propose-t-il Maria ?','Elle connaît tout le service.'],
        ['Quand André arrive-t-il ?','Demain.'],
        ['Où se trouve la collègue au pull jaune ?','Près de la fenêtre.'],
        ['Que va lui donner Joëlle ?','Le classeur du stagiaire.']
      ],
      sounds:[
        ['libre / livre','libre'],
        ['du rouge / du jaune','du jaune'],
        ['le classeur / le facteur','le classeur']
      ]
    },
    document:{
      title:'Visites du service · Mardi',
      text:'Une visite dure une heure. Retrouvez les stagiaires à l’entrée. Après la visite, laissez les classeurs au bureau de Joëlle.',
      table:{
        head:['Guide','Heures libres','Activité'],
        rows:[
          ['Maria','10 h à 11 h','Visite des bureaux'],
          ['David','13 h à 14 h','Visite du dépôt'],
          ['André','Absent','Retour mercredi']
        ]
      },
      questions:[
        ['Combien de temps dure une visite ?','Une heure.'],
        ['Où les guides retrouvent-ils les stagiaires ?','À l’entrée.'],
        ['Quel jour André revient-il ?','Mercredi.'],
        ['Où faut-il laisser le classeur à la fin ?','Au bureau de Joëlle.']
      ],
      decision:['Une stagiaire doit découvrir le dépôt. Avec qui et à quelle heure ?','Avec David à 13 h.']
    },
    languageTitle:'Je parle des personnes disponibles',
    language:{
      title:'Pouvoir et le verbe à l’infinitif',
      rule:'Je peux aider. Tu peux venir. Maria peut guider le stagiaire. Après peux ou peut, le deuxième verbe reste à l’infinitif.',
      practice:[
        ['Je … faire la visite. (pouvoir)','Je peux faire la visite.'],
        ['Tu … appeler David ? (pouvoir)','Tu peux appeler David ?'],
        ['Maria … venir à dix heures. (pouvoir)','Maria peut venir à dix heures.'],
        ['David peut … le dépôt. (montre / montrer)','David peut montrer le dépôt.']
      ],
      change:['Remplacez je par André. Je peux venir demain.','André peut venir demain.'],
      speak:['Demandez à Maria si elle peut aider. Utilisez tu.','Maria, tu peux aider ?'],
      tip:'Je peux et tu peux se terminent par x. Avec il ou elle, on écrit peut.'
    },
    writing:{
      draft:['Mardi, André fait visiter les bureaux à 10 h. Le rendez-vous est au dépôt.','Mardi, Maria fait visiter les bureaux à 10 h. Le rendez-vous est à l’entrée.'],
      fields:[
        ['Guide du matin','Maria'],
        ['Début de la visite','10 h'],
        ['Fin de la visite','11 h'],
        ['Point de rencontre','Entrée']
      ],
      taskTitle:'Un mot pour le stagiaire',
      task:['Vous êtes Joëlle. Écrivez au stagiaire. Précisez qui fait la visite, le lieu et l’heure du rendez-vous. Décrivez le vêtement du guide.','Bonjour, mardi à 10 h, Maria vous attend à l’entrée pour visiter les bureaux. Elle porte un pull jaune. Bonne visite ! Joëlle'],
      review:'Le stagiaire peut-il trouver et reconnaître son guide ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Joëlle','Maria'],
      order:[2,4,1,3],
      lines:[
        'Maria, tu peux accompagner le stagiaire ce matin ?',
        'Oui, à quelle heure arrive-t-il ?',
        'À dix heures. Tu peux le retrouver à l’entrée ?',
        'D’accord, je vais l’attendre là-bas.'
      ],
      change:['Maria a une réunion à 10 h. Proposez une autre heure.','À dix heures, j’ai une réunion. Je peux venir à onze heures ?']
    },
    forms:[
      ['Vérifiez une disponibilité.','Qui est libre ce matin ?'],
      ['Proposez une personne.','Maria peut faire la visite.'],
      ['Expliquez votre choix.','Elle connaît tout le service.'],
      ['Donnez une consigne.','Retrouve le stagiaire à l’entrée.']
    ],
    help:'Qui peut… ? · Je propose… · Elle connaît… · Tu peux… ?',
    partner:'Je donne le classeur à André ce matin ?',
    reply:'Non, André est absent. Donne-le à Maria.',
    cards:['Joëlle','David','Observation'],
    roles:[
      'Vous êtes Joëlle. Trouvez un guide pour le stagiaire. Proposez André. Demandez pourquoi votre collègue préfère une autre personne.',
      'Vous êtes David. André revient demain. Maria est libre et connaît les bureaux. Proposez-la et dites où elle se trouve.'
    ],
    observation:'Joëlle sait-elle qui choisir, pour quelle raison et où trouver cette personne ?',
    success:'Qui peut faire la visite ? André ? — Non, il revient demain. Je propose Maria. — Pourquoi elle ? — Elle connaît les bureaux. — Où est-elle ? — Près de la fenêtre.',
    twistFor:'A',
    twist:'Le stagiaire veut voir le dépôt après le repas. Demandez à David de le guider.',
    outcome:'David, tu peux lui montrer le dépôt à treize heures ?',
    events:[
      'Visite du dépôt',
      {label:'Réunion',twistFor:'B',twist:'Maria est en réunion jusqu’à onze heures. Proposez de décaler la visite.',outcome:'Maria peut venir à onze heures. On change l’heure ?'},
      {label:'Deux stagiaires',twistFor:'A',twist:'Une deuxième stagiaire arrive. Demandez une visite pour deux.',outcome:'Maria peut accompagner les deux stagiaires ?'}
    ],
    transfer:['À la boulangerie, un apprenti commence. Demandez à une collègue de lui montrer le magasin. Expliquez votre choix.','Léa, tu peux faire visiter le magasin au nouvel apprenti ? Tu connais bien les produits.'],
    field:'Repérez deux lieux à faire visiter dans votre école.',
    fieldQuestion:'Qui peut les montrer à une nouvelle personne ?',
    guide:{
      first:'Identifier la personne disponible.',
      second:'Organiser et annoncer une visite.',
      spot:'Suivre le classeur turquoise.',
      hear:'Faire distinguer Maria et André.',
      read:'Comparer les deux créneaux libres.',
      teach:'Associer je, tu et elle à pouvoir.',
      check:'Faire annoncer le lieu et le guide.',
      props:'Un classeur et le tableau des visites.',
      support:'Montrer le pull et la fenêtre.',
      game:'Faire proposer un guide, puis le contacter.',
      challenge:'Déplacer le rendez-vous.',
      result:'Le stagiaire retrouve son guide.'
    },
    criteria:[
      'Demande qui peut aider.',
      'Propose une personne libre.',
      'Donne une raison.',
      'Confirme la rencontre.'
    ],
    follow:'Préparez un plan de visite de deux salles pour une nouvelle personne.'
  },
  'atelier-a1-l09-3':{
    start:'Le client vient voir le projet de parc. Line doit lui présenter deux collègues. Elle vérifie avec Hugo le rôle de chacun.',
    goals:[
      'Je peux accueillir un client.',
      'Je peux présenter une collègue.',
      'Je peux décrire une fonction.',
      'Je peux orienter une question.'
    ],
    priority:'Je veux que le client sache à qui poser ses questions sur le parc.',
    titles:{
      listening:'Je repère qui fait quoi',
      read:'Je trouve le bon contact',
      dialogue:'Je présente mes collègues',
      writing:'Je prépare le message de suivi'
    },
    lexicon:[
      ['le dossier','grammaire/fle/parcours/a2-mot-dossier','Line y range les documents du projet.'],
      ['le dessin','grammaire/fle/parcours/a2-mot-dessin','Il montre au client la forme d’un arbre.'],
      ['le parc','grammaire/fle/parcours/a2-mot-parc','On peut s’y promener ou s’asseoir sur un banc.'],
      ['la porte','grammaire/fle/parcours/a2-mot-porte','Le client frappe avant d’entrer.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Qui Line va-t-elle présenter en premier ?','La responsable, Claire.'],
        ['Comment reconnaît-on Claire ?','Elle porte une veste verte.'],
        ['De quoi Hugo va-t-il parler ?','Des arbres.'],
        ['Qui a préparé les dessins ?','Le stagiaire.'],
        ['Comment Hugo sait-il que le client est là ?','On frappe à la porte.']
      ],
      sounds:[
        ['la veste verte / la veste grise','la veste verte'],
        ['les voisins / les dessins','les dessins'],
        ['le dossier rouge / le dossier bleu','le dossier rouge']
      ]
    },
    document:{
      title:'Le parc du Lac · Vos contacts',
      text:'Pour visiter le terrain, appelez Line le matin. Le bureau est fermé le mercredi. Laissez votre numéro en cas d’absence.',
      table:{
        head:['Personne','Sujet','Poste'],
        rows:[
          ['Claire','Projet et budget','12'],
          ['Hugo','Arbres et fleurs','14'],
          ['Line','Visites du terrain','15']
        ]
      },
      questions:[
        ['Quel jour le bureau est-il fermé ?','Le mercredi.'],
        ['Qui organise les visites ?','Line.'],
        ['Quand faut-il appeler pour une visite ?','Le matin.'],
        ['Que faut-il laisser si personne ne répond ?','Son numéro de téléphone.']
      ],
      decision:['Le client veut savoir combien coûte le parc. Qui appeler et à quel poste ?','Claire, au poste 12.']
    },
    languageTitle:'Je présente une personne et sa qualité',
    language:{
      title:'L’adjectif au masculin et au féminin',
      rule:'Hugo est attentif. Line est attentive. Avec une collègue, actif devient active et sérieux devient sérieuse.',
      practice:[
        ['Claire est … (sérieux).','Claire est sérieuse.'],
        ['Hugo est … (attentive).','Hugo est attentif.'],
        ['Line est … (actif).','Line est active.'],
        ['Le stagiaire est … (sérieuse).','Le stagiaire est sérieux.']
      ],
      change:['Parlez de Claire. Hugo est précis et attentif.','Claire est précise et attentive.'],
      speak:['Présentez Hugo au client. Utilisez sérieux.','Voici Hugo. Il est très sérieux.'],
      tip:'Vérifiez de quelle personne vous parlez avant de choisir la fin du mot.'
    },
    writing:{
      draft:['Pour le budget, appelez Hugo au poste 14. Pour une visite, appelez Line le soir.','Pour le budget, appelez Claire au poste 12. Pour une visite, appelez Line le matin.'],
      fields:[
        ['Nom du parc','Le parc du Lac'],
        ['Responsable','Claire'],
        ['Contact pour les arbres','Hugo'],
        ['Poste pour les visites','15']
      ],
      taskTitle:'Après la réunion',
      task:['Vous êtes Line. Le client veut choisir des fleurs et visiter le terrain. Écrivez-lui un courriel. Donnez les deux contacts, leurs postes et le moment pour réserver la visite.','Bonjour Monsieur, pour les fleurs, appelez Hugo au poste 14. Pour la visite, appelez-moi le matin au poste 15. Bonne journée, Line'],
      review:'Votre client sait-il qui appeler pour chaque demande ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Line','Client'],
      order:[4,1,3,2],
      lines:[
        'Bienvenue ! Voici Claire, la responsable du projet.',
        'Bonjour Claire ! Et qui choisit les arbres ?',
        'C’est Hugo. Il va vous montrer les dessins.',
        'Merci, Hugo. Je peux voir celui du grand arbre ?'
      ],
      change:['Le client demande le prix du projet. Orientez-le vers la bonne personne.','Claire peut vous répondre. Elle connaît le budget.']
    },
    forms:[
      ['Souhaitez la bienvenue.','Bonjour Monsieur, bienvenue !'],
      ['Donnez un prénom.','Je vous présente Claire.'],
      ['Expliquez son rôle.','Elle dirige le projet du parc.'],
      ['Passez la parole.','Hugo, tu peux montrer les dessins ?']
    ],
    help:'Voici… · Je vous présente… · Elle dirige… · Il prépare…',
    partner:'C’est le stagiaire qui dirige le projet ?',
    reply:'Non, c’est Claire. Le stagiaire prépare les dessins.',
    cards:['Line','Hugo','Observation'],
    roles:[
      'Vous êtes Line. Demandez à Hugo qui présenter en premier et pourquoi. Vérifiez qui parle des arbres. Puis accueillez le client.',
      'Vous êtes Hugo. Claire dirige le projet. Vous expliquez le choix des arbres. Les dessins du stagiaire sont dans le dossier rouge. Aidez Line.'
    ],
    observation:'Le client comprend-il qui dirige le projet et qui explique les dessins ?',
    success:'Hugo, qui est-ce que je présente en premier ? — Claire. Elle dirige le projet. — Et les arbres ? — Je les présente. — Bonjour Monsieur, voici Claire, notre responsable, et Hugo, notre spécialiste des arbres.',
    twistFor:'B',
    twist:'Claire a cinq minutes de retard. Proposez de commencer par les arbres.',
    outcome:'Présente-moi en premier. Je vais parler des arbres en attendant Claire.',
    events:[
      'Petit retard',
      {label:'Dossier fermé',twistFor:'A',twist:'Le client ne voit pas les dessins. Ouvrez le dossier et expliquez ce qu’il contient.',outcome:'Voici les dessins des arbres. Le stagiaire les a préparés.'},
      {label:'Question sur les fleurs',twistFor:'B',twist:'Le client veut aussi des fleurs. Dites que vous pouvez le conseiller.',outcome:'Je m’occupe aussi des fleurs. Je peux vous aider.'}
    ],
    transfer:['Dans un magasin de vélos, un client cherche quelqu’un pour réparer sa roue. Présentez votre collègue et expliquez son rôle.','Bonjour Monsieur. Je vous présente Max. Il est mécanicien. Il peut réparer votre roue.'],
    field:'Repérez dans votre école une personne à présenter à un visiteur.',
    fieldQuestion:'Quel service peut-elle rendre au visiteur ?',
    guide:{
      first:'Associer les noms aux fonctions.',
      second:'Présenter une équipe à un client.',
      spot:'Suivre le dossier rouge fermé puis ouvert.',
      hear:'Repérer le rôle du stagiaire.',
      read:'Suivre les lignes du tableau de contacts.',
      teach:'Faire entendre attentif et attentive.',
      check:'Faire reformuler les contacts par le client.',
      props:'Une chemise et des dessins d’arbres.',
      support:'Montrer la branche et la veste verte.',
      game:'Le troisième élève joue le client.',
      challenge:'Modifier l’ordre des présentations.',
      result:'Le client sait qui contacter.'
    },
    criteria:[
      'Accueille le client avec vous.',
      'Présente la responsable.',
      'Explique le rôle du collègue.',
      'Oriente une demande précise.'
    ],
    follow:'Préparez deux phrases pour présenter votre école à un visiteur.'
  },
  'atelier-a1-l09-4':{
    start:'À la gare, Anne travaille pour la dernière fois vendredi. Élisa et Karim veulent lui offrir une carte de la part de toute l’équipe.',
    goals:[
      'Je peux reconnaître une occasion.',
      'Je peux choisir un souhait.',
      'Je peux remercier une collègue.',
      'Je peux signer au nom du groupe.'
    ],
    priority:'Je veux écrire un mot qui fait plaisir à Anne pour son départ.',
    titles:{
      listening:'Je comprends la surprise',
      read:'Je repère où signer la carte',
      dialogue:'Je prépare le cadeau',
      writing:'J’écris un mot à Anne'
    },
    lexicon:[
      ['le train','grammaire/fle/parcours/a2-mot-train','Anne le prend pour venir à la gare.'],
      ['le stylo','grammaire/fle/parcours/a2-mot-stylo','Élisa s’en sert pour signer.'],
      ['l’enveloppe','grammaire/fle/parcours/a2-mot-enveloppe','On glisse la carte à l’intérieur.'],
      ['le bouquet','grammaire/fle/parcours/a2-mot-bouquet','Karim offre ces fleurs à Anne.']
    ],
    listen:{
      scene:1,
      questions:[
        ['Pourquoi l’équipe prépare-t-elle une carte ?','Anne part à la retraite.'],
        ['Quel est son dernier jour de travail ?','Vendredi.'],
        ['Quand fête-t-elle son anniversaire ?','En juin.'],
        ['Pour quoi faut-il remercier Anne ?','Pour son aide.'],
        ['À quelle heure Karim apporte-t-il les fleurs ?','À quatre heures.']
      ],
      sounds:[
        ['son poste / la poste','son poste'],
        ['en juillet / en juin','en juin'],
        ['un bouquet / un paquet','un bouquet']
      ]
    },
    document:{
      title:'Entre collègues · Discrétion !',
      text:'Vendredi, signez la carte jaune au guichet 2 avant midi. Ensuite, Élisa ferme l’enveloppe. La surprise a lieu à 16 h en salle de pause. Anne ne sait rien !',
      questions:[
        ['Quelle est la couleur de la carte ?','Jaune.'],
        ['À quel guichet peut-on la signer ?','Au guichet 2.'],
        ['Qui ferme l’enveloppe ?','Élisa.'],
        ['Où l’équipe se retrouve-t-elle ?','En salle de pause.']
      ],
      decision:['Vous arrivez à 14 h. Pouvez-vous encore signer la carte ? Pourquoi ?','Non. Il faut signer avant midi.']
    },
    languageTitle:'Je choisis le bon souhait',
    language:{
      title:'Bon ou bonne devant un nom',
      rule:'On dit un voyage et une retraite. On écrit donc Bon voyage ! et Bonne retraite ! Le mot qui suit donne la forme de l’adjectif.',
      practice:[
        ['… retraite, Anne ! (bon / bonne)','Bonne retraite, Anne !'],
        ['… voyage en train ! (bon / bonne)','Bon voyage en train !'],
        ['… journée à toute l’équipe ! (bon / bonne)','Bonne journée à toute l’équipe !'],
        ['… anniversaire, Karim ! (bon / bonne)','Bon anniversaire, Karim !']
      ],
      change:['Remplacez voyage par route. Bon voyage !','Bonne route !'],
      speak:['Saluez Anne avant la pause. Utilisez bon ou bonne avec pause.','Bonne pause, Anne !'],
      tip:'Pensez à l’article. Un anniversaire commence par une voyelle et reste masculin.'
    },
    writing:{
      draft:['Chère Anne, bon anniversaire ! Merci pour ton aide. Élisa et Karim','Chère Anne, bonne retraite ! Merci pour ton aide. Toute l’équipe'],
      fields:[
        ['Destinataire','Anne'],
        ['Occasion','Retraite'],
        ['Motif du merci','Son aide'],
        ['Signature','Toute l’équipe']
      ],
      taskTitle:'Une carte pour le départ',
      task:['Rédigez la carte pour Anne. Souhaitez-lui une bonne retraite. Remerciez-la pour son aide et signez pour tous les collègues.','Chère Anne, merci pour ton aide à la gare. Nous te souhaitons une bonne retraite et de beaux voyages ! Toute l’équipe'],
      review:'La carte parle-t-elle du départ et de ce qu’Anne a fait pour vous ?'
    },
    dialogueFirst:false,
    dialogue:{
      speakers:['Élisa','Karim'],
      order:[2,3,1,4],
      lines:[
        'Karim, tu as signé la carte pour Anne ?',
        'Pas encore. Elle est où ?',
        'Au guichet 2, à côté du stylo bleu.',
        'Merci, je vais à ce guichet tout de suite.'
      ],
      change:['Karim a déjà signé. Donnez sa réponse.','Oui, j’ai signé ce matin.']
    },
    forms:[
      ['Demandez quoi écrire.','Que peut-on souhaiter à Anne ?'],
      ['Proposez un souhait.','Écris « Bonne retraite ! »'],
      ['Ajoutez un merci.','Anne, merci pour ton aide.'],
      ['Vérifiez la signature.','Je signe pour toute l’équipe ?']
    ],
    help:'Chère Anne… · Bonne… · Merci pour… · Tes collègues',
    partner:'Je demande à Anne de signer la carte ?',
    reply:'Non, c’est une surprise pour elle ! Demande aux autres collègues.',
    cards:['Élisa','Karim','Observation'],
    roles:[
      'Vous êtes Élisa. Vous hésitez entre deux souhaits. Demandez à Karim ce qu’il faut écrire. Vérifiez comment signer et qui apporte les fleurs.',
      'Vous êtes Karim. Anne prend sa retraite vendredi. Elle aide beaucoup ses collègues. Proposez un mot de toute l’équipe et apportez le bouquet à 16 h.'
    ],
    observation:'Élisa a-t-elle choisi un souhait adapté et un merci au nom du groupe ?',
    success:'C’est son anniversaire ? — Non, elle part à la retraite vendredi. — Alors, bonne retraite et merci pour ton aide ! Je signe pour l’équipe ? — Oui. — Et les fleurs ? — Je les apporte à seize heures.',
    twistFor:'A',
    twist:'Un collègue absent souhaite participer. Proposez d’ajouter son prénom.',
    outcome:'Je peux aussi écrire son prénom sur la carte ?',
    events:[
      'Collègue absent',
      {label:'Fleurs en retard',twistFor:'B',twist:'Le bouquet arrive à 16 h 15. Proposez de donner la carte avant les fleurs.',outcome:'Donnons la carte à seize heures et les fleurs un peu plus tard.'},
      {label:'Souvenir',twistFor:'A',twist:'Anne vous a aidée le premier jour. Ajoutez ce souvenir à votre mot.',outcome:'Merci pour ton aide le jour de mon arrivée !'}
    ],
    transfer:['Votre professeur quitte l’école. Remettez-lui une plante au nom de la classe. Dites merci et formulez un souhait.','Monsieur, voici une plante de toute la classe. Merci pour vos cours. Bonne continuation !'],
    field:'Repérez une formule de départ sur une carte ou dans un message.',
    fieldQuestion:'À quelle occasion pouvez-vous écrire cette formule ?',
    guide:{
      first:'Associer un souhait à une occasion.',
      second:'Écrire un mot pour le groupe.',
      spot:'Suivre la carte puis les fleurs.',
      hear:'Distinguer vendredi et le mois de juin.',
      read:'Repérer la limite de midi.',
      teach:'Rapprocher un voyage et une retraite.',
      check:'Lire le mot comme si on était Anne.',
      props:'Une carte et une enveloppe.',
      support:'Mimer signer puis fermer.',
      game:'Choisir ensemble le message à signer.',
      challenge:'Inclure une personne absente.',
      result:'Le souhait correspond au départ.'
    },
    criteria:[
      'Identifie la retraite.',
      'Choisit la formule adaptée.',
      'Explique son merci.',
      'Signe pour l’équipe.'
    ],
    follow:'Changez le mot de départ en carte d’anniversaire.'
  },
}
