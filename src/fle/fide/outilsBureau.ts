import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const outilsBureau: Partial<Record<MissionId,Atelier>> = {
  'atelier-outilsBureau-1':{
    start:'Ingrid anime un cours pour quinze adultes. Elle a besoin de copies. Samir connaît la nouvelle imprimante.',
    goals:[
      'Je peux demander de l’aide.',
      'Je peux préciser un nombre.',
      'Je peux lire une fiche de copie.',
      'Je peux vérifier une impression.'
    ],
    priority:'Je veux obtenir le bon nombre de dossiers avant le début du cours.',
    titles:{
      listening:'Je distingue cinq et quinze',
      read:'Je choisis le réglage',
      writing:'Je confirme ma demande',
      dialogue:'Je vérifie le nombre avec Samir'
    },
    lexicon:[
      ['le dossier','grammaire/fle/parcours/a2-mot-dossier','Ingrid le montre à Samir.'],
      ['l’imprimante','grammaire/fle/parcours/a2-mot-imprimante','Les pages sortent de cet appareil.'],
      ['la feuille de papier','grammaire/fle/parcours/a2-mot-feuille-de-papier','Elle a deux côtés.'],
      ['la photocopie','grammaire/fle/parcours/a2-mot-photocopie','C’est un deuxième exemplaire de la page.']
    ],
    listen:{
      questions:[
        ['Pour qui Ingrid imprime-t-elle les dossiers ?','Pour ses élèves.'],
        ['Combien de personnes travaillent ensemble ?','Trois.'],
        ['Combien de copies faut-il en tout ?','Cinq.'],
        ['De quelle couleur seront les photos ?','En noir et blanc.'],
        ['Que fait Ingrid avec le premier dossier ?','Elle le vérifie.']
      ],
      sounds:[
        ['cinq / vingt','cinq'],
        ['coupe / groupe','groupe'],
        ['cours / courbe','cours']
      ]
    },
    document:{
      title:'Imprimante du premier étage',
      text:'Le recto verso utilise les deux côtés de la feuille. Pour un essai, imprimez un seul dossier.',
      table:{
        head:['Mode','Impression','Papier'],
        rows:[
          ['A','Noir et blanc','Un seul côté'],
          ['B','Noir et blanc','Recto verso'],
          ['C','Couleur','Recto verso']
        ]
      },
      questions:[
        ['À quel étage est la machine ?','Au premier étage.'],
        ['Quel mode imprime sur un seul côté ?','Le mode A.'],
        ['Quel mode permet de garder la couleur ?','Le mode C.'],
        ['Combien de dossiers imprime-t-on pour un essai ?','Un seul dossier.']
      ],
      decision:['Quel mode choisir pour économiser le papier et imprimer sans couleur ?','Sur la touche B.']
    },
    languageTitle:'Je demande de l’aide',
    language:{
      title:'Pouvoir et le verbe à l’infinitif',
      rule:'Tu peux m’aider ? Vous pouvez imprimer le dossier ? Après peux ou pouvez, le verbe reste à l’infinitif.',
      practice:[
        ['Demandez à Samir de venir.','Tu peux venir ?'],
        ['Demandez à Samir de vérifier le papier.','Tu peux vérifier le papier ?'],
        ['Demandez à deux collègues de regarder la photo.','Vous pouvez regarder la photo ?'],
        ['Demandez poliment une copie à un employé.','Vous pouvez faire une copie ?']
      ],
      change:['Parlez à une inconnue au lieu de votre ami. Tu peux m’aider ?','Vous pouvez m’aider ?'],
      speak:['Demandez aux élèves de prendre un dossier par groupe.','Vous pouvez prendre un dossier par groupe ?'],
      tip:'Après tu, j’utilise peux. Après vous, j’utilise pouvez.'
    },
    writing:{
      draft:['Il me faut quinze copies en couleur.','Il me faut cinq copies en noir et blanc.'],
      fields:[
        ['Cours','Cet après-midi'],
        ['Quantité','5 dossiers'],
        ['Couleur','Noir et blanc'],
        ['Papier','Recto verso']
      ],
      taskTitle:'Une demande au secrétariat',
      task:['Samir doit partir. Écrivez au secrétariat pour demander les copies du cours de cet après-midi. Précisez le nombre et les deux réglages.','Bonjour, pouvez-vous imprimer cinq dossiers en noir et blanc, en recto verso, pour le cours de cet après-midi ? Merci, Ingrid'],
      review:'Le secrétariat connaît-il le nombre et les deux réglages ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Ingrid','Samir'],
      order:[
        3,
        1,
        4,
        2
      ],
      lines:[
        'Samir, tu peux m’aider à imprimer ?',
        'Oui, tu as besoin de quinze dossiers ?',
        'Non, de cinq. Un pour chaque groupe.',
        'Bien sûr, on vérifie le premier ensemble.'
      ],
      change:['La machine est occupée. Demandez à quelle heure elle sera libre.','À quelle heure est-ce que je peux imprimer ?']
    },
    forms:[
      ['Appelez un collègue.','Samir, tu as une minute ?'],
      ['Indiquez la quantité.','Il me faut cinq dossiers.'],
      ['Précisez le papier.','Sur les deux côtés, merci.'],
      ['Vérifiez la première copie.','On peut regarder la première copie ?']
    ],
    help:'Il me faut… · Un par… · Tu peux… ?',
    partner:'Il n’y a plus de papier dans la machine.',
    reply:'On peut prendre un paquet au secrétariat ?',
    cards:['Ingrid','Samir','Observation'],
    roles:['Vous êtes Ingrid. Demandez de l’aide pour imprimer un dossier par groupe. Précisez les réglages.','Vous êtes Samir. Vérifiez le nombre de groupes et la couleur. Proposez un essai.'],
    observation:'Le nombre de copies correspond-il aux groupes ?',
    success:'Tu peux imprimer cinq dossiers ? — Cinq pour quinze élèves ? — Oui, un par groupe, en noir et blanc, recto verso. — On vérifie le premier.',
    twistFor:'A',
    twist:'Trois élèves arrivent en plus. Corrigez la quantité.',
    outcome:'Finalement, il faut six dossiers.',
    events:[
      'Sixième groupe',
      {
        label:'Photo pâle',
        twistFor:'B',
        twist:'La photo est trop claire sur la première copie. Proposez la couleur.',
        outcome:'On essaie le mode C pour garder la couleur ?'
      },
      {
        label:'Salle fermée',
        twistFor:'B',
        twist:'La machine du premier est inaccessible. Proposez celle du rez-de-chaussée.',
        outcome:'On descend imprimer à l’accueil ?'
      }
    ],
    transfer:['Au club de marche, huit personnes partent par deux. Demandez une copie du plan pour chaque paire.','Bonjour, vous pouvez faire quatre copies du plan, s’il vous plaît ?'],
    field:'Repérez les boutons d’une vraie photocopieuse en classe.',
    fieldQuestion:'Comment choisir les deux côtés de la feuille ?',
    guide:{
      first:'Faire préciser le nombre.',
      second:'Vérifier les réglages.',
      spot:'Désigner le dossier vert.',
      hear:'Faire entendre les deux nombres.',
      read:'Suivre la colonne du papier.',
      teach:'Contraster tu peux et vous pouvez.',
      check:'Relire la demande à voix haute.',
      props:'Cinq dossiers et quinze jetons.',
      support:'Former cinq groupes de trois.',
      game:'Simuler le panneau de commande.',
      challenge:'Ajouter un sixième groupe.',
      result:'Un exemplaire arrive dans chaque groupe.'
    },
    criteria:[
      'Demande de l’aide.',
      'Distingue cinq et quinze.',
      'Choisit le mode B.',
      'Confirme le nombre de copies.'
    ],
    follow:'Dessinez le symbole du recto verso sur une feuille pliée.'
  },
  'atelier-outilsBureau-2':{
    start:'Chantal prépare les invitations pour la fête du centre. Elle ouvre le dernier paquet de papier. Cet après-midi, François va chez le fournisseur.',
    goals:[
      'Je peux nommer les fournitures.',
      'Je peux dire ce qui reste.',
      'Je peux demander une quantité.',
      'Je peux fixer un délai de livraison.'
    ],
    priority:'Je veux commander ce qui manque et éviter les achats inutiles.',
    titles:{
      listening:'J’identifie les achats utiles',
      read:'Je vérifie la réserve',
      writing:'Je précise la livraison',
      dialogue:'Je fais le point avec François'
    },
    lexicon:[
      ['le papier','grammaire/fle/parcours/a2-mot-papier','Il reste un paquet ouvert près de la machine.'],
      ['l’enveloppe','grammaire/fle/parcours/a2-mot-enveloppe','On glisse une invitation dedans.'],
      ['le placard','grammaire/fle/parcours/a2-mot-placard','François y cherche les fournitures.'],
      ['le timbre','grammaire/fle/parcours/a2-mot-timbre','On le colle sur les lettres.']
    ],
    listen:{
      questions:[
        ['Qui vérifie le placard ?','François.'],
        ['Qu’est-ce que Chantal vient d’ouvrir ?','Le dernier paquet de papier.'],
        ['Combien de boîtes d’enveloppes reste-t-il ?','Deux.'],
        ['Combien de paquets François note-t-il ?','Trois.'],
        ['Quand faut-il recevoir le papier ?','Vendredi matin.']
      ],
      sounds:[
        ['ticket / paquet','paquet'],
        ['boîte / botte','boîte'],
        ['mardi / midi','midi']
      ]
    },
    document:{
      title:'Réserve de la salle 12',
      text:'Voici le stock de jeudi à 10 h. Pour la fête, comptez seulement les paquets fermés. Il faut garder deux boîtes d’enveloppes et un rouleau de timbres dans le placard.',
      table:{
        head:['Fourniture','Stock disponible','Quantité souhaitée'],
        rows:[
          ['Papier','0 paquet fermé','3 paquets'],
          ['Enveloppes','2 boîtes','2 boîtes'],
          ['Timbres','1 rouleau','1 rouleau']
        ]
      },
      questions:[
        ['Dans quelle salle se trouve la réserve ?','Dans la salle 12.'],
        ['Quel jour le stock a-t-il été vérifié ?','Jeudi.'],
        ['Combien de paquets de papier sont encore fermés ?','Aucun.'],
        ['Quelle fourniture se présente en rouleau ?','Les timbres.']
      ],
      decision:['Quelle ligne faut-il copier sur la commande ?','Papier, trois paquets.']
    },
    languageTitle:'J’indique ce qui manque',
    language:{
      title:'Encore ou ne… plus',
      rule:'Il reste encore des enveloppes. Il ne reste plus de papier dans la réserve.',
      practice:[
        ['Il reste deux boîtes. Ajoutez encore.','Il reste encore deux boîtes.'],
        ['Le bac est vide. Parlez du papier.','Il ne reste plus de papier.'],
        ['Il y a un dernier rouleau. Utilisez encore.','Il reste encore un rouleau.'],
        ['Toutes les invitations sont parties. Utilisez ne… plus.','Il ne reste plus d’invitations.']
      ],
      change:['Deux boîtes arrivent. Changez cette phrase. Il ne reste plus d’enveloppes.','Il reste encore deux boîtes d’enveloppes.'],
      speak:['Demandez si le placard contient des timbres.','Il reste encore des timbres ?'],
      tip:'Devant enveloppes, de devient d’.'
    },
    writing:{
      draft:['Livrez trois boîtes d’enveloppes vendredi à midi.','Livrez trois paquets de papier vendredi matin.'],
      fields:[
        ['Article','Papier blanc'],
        ['Quantité','Trois paquets'],
        ['Livraison','Vendredi avant midi'],
        ['Lieu','Salle 12']
      ],
      taskTitle:'Une livraison avant midi',
      task:['François est chez le fournisseur. Envoyez-lui un message pour confirmer l’achat et donner le lieu et le délai de livraison.','Salut François, prends trois paquets de papier blanc. Peux-tu les déposer vendredi matin en salle 12 ? On imprime à midi. Merci, Chantal'],
      review:'François sait-il ce qu’il doit déposer et à quel endroit ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Chantal','François'],
      order:[
        2,
        4,
        1,
        3
      ],
      lines:[
        'François, il reste des paquets fermés ?',
        'Non, il n’y en a plus. Je prends du papier ?',
        'Oui, trois paquets de blanc, s’il te plaît.',
        'Très bien. Et je laisse les enveloppes.'
      ],
      change:['Vous trouvez un paquet fermé derrière les classeurs. Rectifiez le nombre à acheter.','J’ai trouvé un paquet. Prends seulement deux paquets, merci.']
    },
    forms:[
      ['Faites ouvrir le placard.','Tu peux regarder dans le placard ?'],
      ['Signalez le manque.','Il ne reste plus de papier.'],
      ['Indiquez la quantité.','Trois paquets, s’il te plaît.'],
      ['Donnez un délai.','Avant midi vendredi.']
    ],
    help:'Il reste… · Il nous faut… · Pour vendredi…',
    partner:'Le livreur propose vendredi à 14 h.',
    reply:'C’est trop tard. Je peux venir chercher le papier le matin ?',
    cards:['Chantal','François','Observation'],
    roles:['Vous êtes Chantal. Vérifiez les réserves avec François et annoncez l’heure de l’impression.','Vous êtes François. Proposez d’acheter du papier et des enveloppes. Confirmez uniquement le nécessaire.'],
    observation:'La commande couvre-t-elle le manque sans achats inutiles ?',
    success:'Du papier et des enveloppes ? — Seulement trois paquets de papier. — Vendredi matin ? — Oui, pour imprimer à midi.',
    twistFor:'B',
    twist:'Le papier blanc manque. Proposez du papier jaune.',
    outcome:'Il reste du papier jaune. Ça va pour les invitations ?',
    events:[
      'Autre couleur',
      {
        label:'Porte fermée',
        twistFor:'A',
        twist:'La salle 12 est fermée le vendredi. Indiquez un autre lieu.',
        outcome:'Dépose les paquets à l’accueil, s’il te plaît.'
      },
      {
        label:'Petit stock',
        twistFor:'B',
        twist:'Le fournisseur n’a que deux paquets. Demandez si cela suffit.',
        outcome:'Il n’y a que deux paquets. C’est assez pour midi ?'
      }
    ],
    transfer:['Au café, il ne reste qu’une serviette. Demandez à la responsable deux paquets pour le service de midi.','Il ne reste presque plus de serviettes. Vous pouvez apporter deux paquets avant midi ?'],
    field:'Regardez les rangements d’une salle de cours.',
    fieldQuestion:'Quel article faut-il remplacer en premier ?',
    guide:{
      first:'Distinguer paquet et boîte.',
      second:'Passer une commande utile.',
      spot:'Repérer l’étagère vide.',
      hear:'Noter les nombres entendus.',
      read:'Comparer les deux colonnes.',
      teach:'Mimer le placard vide puis rempli.',
      check:'Faire reformuler le délai.',
      props:'Un paquet et deux boîtes.',
      support:'Cacher la colonne du stock.',
      game:'Jouer la commande au téléphone.',
      challenge:'Ajouter un paquet retrouvé.',
      result:'Trois paquets arrivent à temps.'
    },
    criteria:[
      'Nomme le papier.',
      'Compte les paquets.',
      'Écarte les enveloppes.',
      'Précise le délai.'
    ],
    follow:'Préparez un inventaire de trois fournitures pour la prochaine séance.'
  },
  'atelier-outilsBureau-3':{
    start:'Lin doit envoyer son contrat aujourd’hui. Elle a signé le document de deux pages et veut garder une copie sur l’ordinateur. Hugo connaît l’appareil du bureau.',
    goals:[
      'Je peux identifier la page signée.',
      'Je peux suivre les étapes dans l’ordre.',
      'Je peux vérifier le destinataire.',
      'Je peux annoncer une pièce jointe.'
    ],
    priority:'Je veux envoyer un dossier complet à la bonne personne.',
    titles:{
      listening:'Je distingue papier et fichier',
      read:'Je lis le mémo du scanner',
      writing:'J’envoie le contrat',
      dialogue:'Je demande une démonstration'
    },
    lexicon:[
      ['le contrat','tcf/qcm-audit/grammaire-entretien-signer-contrat','Lin doit l’envoyer à la direction.'],
      ['la signature','grammaire/fle/parcours/a2-mot-signature','Lin écrit son nom en bas de la page.'],
      ['l’ordinateur','grammaire/fle/parcours/a2-mot-ordinateur','Lin y ouvre son fichier.'],
      ['le courriel','grammaire/fle/lexique/courriel','Il accompagne le fichier.']
    ],
    listen:{
      questions:[
        ['Que veut faire Lin avec son contrat ?','Le scanner.'],
        ['De quel côté Lin place-t-elle le texte ?','Contre la vitre.'],
        ['Quelle est la couleur du bouton ?','Verte.'],
        ['À qui Lin envoie-t-elle le fichier ?','À la direction.'],
        ['Où reste le contrat en papier ?','À la réception.']
      ],
      sounds:[
        ['bas / bras','bas'],
        ['vite / vitre','vitre'],
        ['vert / fer','vert']
      ]
    },
    document:{
      title:'Mémo près du scanner',
      text:'Pour le contrat, faites un seul fichier. Vérifiez les deux pages avant le départ du courriel. En cas de page blanche, retournez la feuille et recommencez.',
      table:{
        head:['Étape','Action','À vérifier'],
        rows:[
          ['1','Poser la page','Texte vers la vitre'],
          ['2','Scanner les pages','Les deux dans le même fichier'],
          ['3','Ouvrir le fichier','Signature visible']
        ]
      },
      questions:[
        ['Combien de fichiers faut-il préparer ?','Un seul.'],
        ['Quelle étape vient juste avant la vérification de la signature ?','Scanner les pages.'],
        ['À quelle étape pose-t-on le papier ?','À l’étape 1.'],
        ['Que faut-il voir en bas du contrat ?','La signature.']
      ],
      decision:['La première page est blanche. Pouvez-vous envoyer le fichier ?','Non, il faut retourner la feuille et la scanner de nouveau.']
    },
    languageTitle:'Je guide un collègue',
    language:{
      title:'Donner une consigne simple',
      rule:'Tu poses la feuille. Pour donner la consigne, je dis « Pose la feuille ». Avec vous, je dis « Posez la feuille ».',
      practice:[
        ['Conseillez à Lin de poser la page.','Pose la page.'],
        ['Dites à Lin de vérifier le contrat.','Vérifie le contrat.'],
        ['Dites à deux stagiaires de scanner le document.','Scannez le document.'],
        ['Demandez à plusieurs personnes de retourner la feuille.','Retournez la feuille.']
      ],
      change:['Utilisez vous. Regarde la signature.','Regardez la signature.'],
      speak:['Demandez à un ami de fermer le scanner.','Ferme le scanner.'],
      tip:'La consigne commence directement par le verbe.'
    },
    writing:{
      draft:['Voici les deux fichiers pour la réception.','Voici un fichier de deux pages pour la direction.'],
      fields:[
        ['Destinataire','La direction'],
        ['Objet','Contrat signé'],
        ['Pièce jointe','Un fichier de deux pages'],
        ['Demande','Une confirmation']
      ],
      taskTitle:'Un courriel avec un fichier',
      task:['Vous êtes Lin. Envoyez le contrat signé à la direction. Indiquez le nombre de pages et demandez une confirmation de réception.','Bonjour, voici mon contrat signé en pièce jointe. Le fichier contient deux pages. Pouvez-vous me confirmer la réception ? Merci et bonne journée, Lin'],
      review:'Le lecteur sait-il quel fichier il reçoit et ce que vous attendez ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Lin','Hugo'],
      order:[
        4,
        2,
        3,
        1
      ],
      lines:[
        'Hugo, je pose le contrat de ce côté ?',
        'Oui, puis appuie sur le bouton vert.',
        'Et après, je peux envoyer le fichier ?',
        'Ouvre-le d’abord pour vérifier les deux pages.'
      ],
      change:['La signature est coupée. Demandez à Hugo de vous aider à recommencer.','Hugo, la signature est coupée. Tu peux m’aider ?']
    },
    forms:[
      ['Montrez votre document.','J’ai un contrat à scanner.'],
      ['Vérifiez le sens.','Le texte contre la vitre ?'],
      ['Demandez la suite.','Qu’est-ce que je fais après ?'],
      ['Vérifiez le destinataire.','J’envoie le fichier à la direction ?']
    ],
    help:'D’abord… · Ensuite… · Pour finir…',
    partner:'La seconde page manque à l’écran.',
    reply:'Je vais la scanner et l’ajouter au fichier.',
    cards:['Lin','Hugo','Observation'],
    roles:['Vous êtes Lin. Vous avez deux pages. Demandez comment faire un seul fichier et à qui l’envoyer.','Vous êtes Hugo. Expliquez les gestes dans l’ordre. Précisez où garder le papier.'],
    observation:'Les deux supports arrivent-ils au bon endroit ?',
    success:'Je fais deux fichiers ? — Non, scanne les deux pages ensemble. — Et le papier ? — À la réception. Envoie le fichier à la direction.',
    twistFor:'A',
    twist:'L’écran montre une page vide. Demandez quoi faire.',
    outcome:'La page est blanche. Je retourne la feuille ?',
    events:[
      'Page blanche',
      {
        label:'Oubli',
        twistFor:'B',
        twist:'Le contrat n’est pas signé. Arrêtez l’envoi.',
        outcome:'Attends, il manque ta signature. Signe le contrat avant de le scanner.'
      },
      {
        label:'Vitre sale',
        twistFor:'B',
        twist:'Une tache masque le contrat. Proposez de nettoyer la vitre.',
        outcome:'On nettoie la vitre et on recommence ?'
      }
    ],
    transfer:['À la bibliothèque, vous voulez envoyer le dessin de votre enfant à ses grands-parents. Demandez comment le scanner.','Bonjour, vous pouvez me montrer comment scanner ce dessin et l’envoyer par courriel ?'],
    field:'Observez les pictogrammes près d’un scanner.',
    fieldQuestion:'Quel symbole montre le sens de la feuille ?',
    guide:{
      first:'Suivre les étapes.',
      second:'Distinguer les destinations.',
      spot:'Montrer la signature.',
      hear:'Écouter direction et réception.',
      read:'Ordonner les trois gestes.',
      teach:'Mimer les consignes.',
      check:'Compter les pièces jointes.',
      props:'Deux feuilles de brouillon.',
      support:'Retourner la page blanche.',
      game:'Guider un partenaire sans toucher.',
      challenge:'Oublier une signature.',
      result:'Un fichier contient deux pages lisibles.'
    },
    criteria:[
      'Place le document.',
      'Suit les consignes.',
      'Choisit le destinataire.',
      'Vérifie les deux pages.'
    ],
    follow:'Signalez par écrit une pièce jointe oubliée.'
  },
  'atelier-outilsBureau-4':{
    start:'Max commence un stage au bureau d’études. Il trouve un écran et un clavier à sa place. Pour ouvrir un dossier, il veut utiliser une souris. Édith lui présente le matériel.',
    goals:[
      'Je peux nommer les appareils.',
      'Je peux signaler une absence.',
      'Je peux demander où brancher un appareil.',
      'Je peux confirmer que tout fonctionne.'
    ],
    priority:'Je veux vérifier mon poste de travail et demander l’outil manquant.',
    titles:{
      listening:'Je repère l’objet manquant',
      read:'Je lis la liste du poste',
      writing:'Je préviens le service informatique',
      dialogue:'Je teste mon poste avec Édith'
    },
    lexicon:[
      ['l’écran','grammaire/fle/parcours/a2-mot-ecran','Max y voit les dossiers.'],
      ['le clavier','grammaire/fle/parcours/a2-mot-clavier','Il sert à taper un mot.'],
      ['la souris d’ordinateur','grammaire/fle/parcours/a2-mot-souris-dordinateur','Max la déplace pour cliquer sur un dossier.'],
      ['le bureau','grammaire/fle/parcours/a2-mot-bureau','Max y pose son matériel.']
    ],
    listen:{
      questions:[
        ['Pourquoi Max arrive-t-il au bureau ?','Pour un stage.'],
        ['Quel appareil est déjà branché ?','Le clavier.'],
        ['Quel objet Édith donne-t-elle à Max ?','Une souris.'],
        ['Où est la petite prise ?','Sur le côté.'],
        ['Que fait Max pour tester la souris ?','Il ouvre un dossier.']
      ],
      sounds:[
        ['cage / stage','stage'],
        ['prise / brise','prise'],
        ['cahier / clavier','clavier']
      ]
    },
    document:{
      title:'Fiche de contrôle du poste 8',
      text:'Lundi matin, avant le début du stage, regardez la liste. Si un appareil manque, demandez-le à Édith au bureau 3. Après le test, notez votre nom sur la fiche.',
      table:{
        head:['Matériel','Au poste 8','Test à faire'],
        rows:[
          ['Écran','Oui','Voir une image'],
          ['Clavier','Oui','Écrire son nom'],
          ['Souris','Non','Ouvrir un dossier']
        ]
      },
      questions:[
        ['Quel est le numéro du poste de Max ?','Le numéro 8.'],
        ['Que doit-on écrire avec le clavier ?','Son nom.'],
        ['Où trouve-t-on Édith ?','Au bureau 3.'],
        ['Quand signe-t-on la fiche ?','Après le test.']
      ],
      decision:['Max voit une image et écrit son nom. Que reste-t-il à faire avec la souris ?','Ouvrir un dossier.']
    },
    languageTitle:'Je vérifie le matériel',
    language:{
      title:'Il y a et il manque',
      rule:'Sur le bureau, il y a un clavier. Il manque une souris. Je peux demander une souris à Édith.',
      practice:[
        ['L’écran est présent. Faites une phrase avec il y a.','Il y a un écran.'],
        ['La souris est absente. Que dites-vous ?','Il manque une souris.'],
        ['Le clavier est sur la table. Utilisez il y a.','Il y a un clavier sur la table.'],
        ['Les deux câbles sont absents. Utilisez il manque.','Il manque deux câbles.']
      ],
      change:['Édith vous donne la souris. Changez la phrase « Il manque une souris ».','Maintenant, il y a une souris.'],
      speak:['Demandez si la salle possède un écran.','Il y a un écran dans la salle ?'],
      tip:'Après il manque, je dis le nom de l’objet absent.'
    },
    writing:{
      draft:['Au poste 8, il manque un clavier.','Au poste 8, il manque une souris.'],
      fields:[
        ['Poste','8'],
        ['Objet reçu','Une souris'],
        ['Essai','Ouvrir un dossier'],
        ['Résultat','Le dossier est ouvert']
      ],
      taskTitle:'Un essai réussi',
      task:['Vous êtes Max. Remerciez Édith pour la souris. Donnez le numéro du poste et expliquez comment vous avez testé le matériel.','Bonjour Édith, merci pour la souris du poste 8. Je peux ouvrir un dossier. Tout fonctionne bien. Bonne journée, Max'],
      review:'Édith sait-elle si elle doit revenir ?'
    },
    readFirst:true,
    dialogue:{
      speakers:['Édith','Max'],
      order:[
        2,
        3,
        4,
        1
      ],
      lines:[
        'Bonjour Édith, il manque une souris au poste 8.',
        'Tiens, en voici une. Tu vois la prise ?',
        'Oui, elle est sur le côté. Je peux essayer ?',
        'Bien sûr, ouvre un dossier pour vérifier.'
      ],
      change:['Le dossier reste fermé. Demandez à Édith de regarder la prise.','Le dossier ne s’ouvre pas. Vous pouvez vérifier la prise ?']
    },
    forms:[
      ['Signalez le numéro.','Je suis au poste 8.'],
      ['Dites ce qui est là.','J’ai un clavier et un écran.'],
      ['Demandez l’objet manquant.','Je peux avoir une souris ?'],
      ['Donnez le résultat.','Ça marche, merci !']
    ],
    help:'Il manque… · Je branche ici ? · Ça fonctionne.',
    partner:'La prise sur le côté est occupée.',
    reply:'Il y a une autre prise derrière l’ordinateur ?',
    cards:['Édith','Max','Observation'],
    roles:['Vous êtes Édith. Demandez si tout est prêt. Apportez une souris et proposez un essai.','Vous êtes Max. Indiquez ce qui est déjà là. Demandez la souris puis dites si elle fonctionne.'],
    observation:'Max signale-t-il clairement le problème et le résultat ?',
    success:'Tout est prêt ? — Il manque une souris. — Tiens, ouvre un dossier pour essayer. — Ça marche, merci !',
    twistFor:'B',
    twist:'On vous installe au poste 9. Précisez le nouveau numéro.',
    outcome:'Je suis au poste 9 maintenant.',
    events:[
      'Autre poste',
      {
        label:'Appareil sans fil',
        twistFor:'A',
        twist:'La nouvelle souris fonctionne sans câble. Montrez le petit bouton.',
        outcome:'Pas besoin de câble. Appuie sur ce bouton.'
      },
      {
        label:'Deux stagiaires',
        twistFor:'B',
        twist:'Votre collègue n’a pas non plus de souris. Corrigez la quantité.',
        outcome:'Il nous faut deux souris, s’il vous plaît.'
      }
    ],
    transfer:['À l’atelier de couture, vous avez la machine et le fil. Demandez des ciseaux à votre collègue.','J’ai du fil et une machine. Tu peux me prêter des ciseaux ?'],
    field:'Allez devant un poste informatique disponible.',
    fieldQuestion:'Quels objets peut-on utiliser sans câble ?',
    guide:{
      first:'Nommer le matériel.',
      second:'Vérifier que le problème est réglé.',
      spot:'Repérer la place libre sur la table.',
      hear:'Différencier clavier et souris.',
      read:'Faire le test de chaque ligne.',
      teach:'Retirer puis remettre une carte.',
      check:'Chercher le numéro du poste.',
      props:'Un clavier et une souris.',
      support:'Montrer une prise.',
      game:'Cacher un des trois appareils.',
      challenge:'Passer à une souris sans fil.',
      result:'Le nouveau poste fonctionne.'
    },
    criteria:[
      'Nomme les objets.',
      'Signale le manque.',
      'Demande une souris.',
      'Confirme le résultat.'
    ],
    follow:'Ajoutez à la fiche un test pour le casque audio.'
  },
  'atelier-outilsBureau-5':{
    start:'Nora doit montrer une photo du train de montagne à son équipe. Son ordinateur est allumé. Le grand écran reste noir et la fiche du câble ne rentre pas dans la petite prise.',
    goals:[
      'Je peux nommer deux appareils.',
      'Je peux décrire un problème.',
      'Je peux lire une liste de prêt.',
      'Je peux vérifier une image.'
    ],
    priority:'Je veux trouver la bonne pièce et tester l’image avant la réunion.',
    titles:{
      listening:'Je reconnais la pièce à demander',
      read:'Je choisis le bon tiroir',
      writing:'Je réserve un accessoire',
      dialogue:'Je teste le branchement'
    },
    lexicon:[
      ['l’ordinateur portable','grammaire/fle/lexique/ordinateur-portable','La photo du train est visible sur cet appareil.'],
      ['l’écran','grammaire/fle/parcours/a2-mot-ecran','Au début, il reste noir devant le groupe.'],
      ['le câble','grammaire/fle/parcours/a2-mot-cable','Il relie les deux appareils avec un adaptateur.'],
      ['la réunion','grammaire/fle/parcours/a2-mot-reunion','Nora va présenter la photo à son équipe.']
    ],
    listen:{
      questions:[
        ['Combien de temps reste-t-il avant la réunion ?','Dix minutes.'],
        ['Que voit Nora sur son portable ?','Une photo.'],
        ['Quel appareil reste noir ?','Le grand écran.'],
        ['Pourquoi le chargeur est-il inutile ?','La batterie est pleine.'],
        ['Que donne Laurent à Nora ?','Un adaptateur HDMI.']
      ],
      sounds:[
        ['écran / écrin','écran'],
        ['moto / photo','photo'],
        ['pièce / caisse','pièce']
      ]
    },
    document:{
      title:'Matériel à emprunter',
      text:'À l’accueil, indiquez la lettre du tiroir et votre salle. Rapportez le matériel après la réunion. Le câble du grand écran est déjà dans la salle.',
      table:{
        head:['Tiroir','Matériel','Utilisation'],
        rows:[
          ['A','Chargeur','Charger la batterie'],
          ['B','Adaptateur HDMI','Relier le câble au portable'],
          ['C','Télécommande','Allumer le grand écran à distance']
        ]
      },
      questions:[
        ['Où demande-t-on le matériel ?','À l’accueil.'],
        ['Qu’est-ce qui se trouve déjà dans la salle ?','Le câble.'],
        ['Quel tiroir contient le chargeur ?','Le tiroir A.'],
        ['Quand faut-il rapporter le matériel ?','Après la réunion.']
      ],
      decision:['L’écran est allumé. Le câble ne rentre pas dans le portable. Quel tiroir choisissez-vous ?','Le tiroir B pour l’adaptateur HDMI.']
    },
    languageTitle:'Je nomme ce qu’il me faut',
    language:{
      title:'Il faut et il me faut',
      rule:'Pour la réunion, il faut un écran. Pour brancher mon câble, il me faut un adaptateur.',
      practice:[
        ['Vous cherchez une prise. Commencez par Il me faut.','Il me faut une prise.'],
        ['La salle a besoin de deux écrans. Utilisez il faut.','Il faut deux écrans.'],
        ['Vous demandez un câble. Utilisez il me faut.','Il me faut un câble.'],
        ['Le groupe a besoin de dix chaises. Utilisez il faut.','Il faut dix chaises.']
      ],
      change:['Une prise ne suffit pas. Demandez-en deux.','Il me faut deux prises.'],
      speak:['Demandez à Nora quel appareil est nécessaire.','Quel appareil te faut-il ?'],
      tip:'Dans il me faut, me indique la personne qui a besoin de l’objet.'
    },
    writing:{
      draft:['Un chargeur pour la salle 4, demain.','Un adaptateur HDMI pour la salle 4, aujourd’hui.'],
      fields:[
        ['Demandeuse','Nora'],
        ['Matériel','Adaptateur HDMI'],
        ['Salle','4'],
        ['Retour','À 11 h']
      ],
      taskTitle:'Une réservation de dernière minute',
      task:['Vous êtes Nora. Demandez à l’accueil de garder la pièce nécessaire pour la salle 4. Précisez le problème et l’heure de retour.','Bonjour, le câble ne rentre pas dans mon portable. Pouvez-vous me réserver un adaptateur HDMI pour la salle 4 ? Je le rapporte à 11 h. Merci, Nora'],
      review:'La personne à l’accueil peut-elle choisir le bon tiroir ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Nora','Laurent'],
      order:[
        4,
        1,
        3,
        2
      ],
      lines:[
        'Laurent, l’écran reste noir. Tu peux venir ?',
        'Oui. Tu vois la photo sur le portable ?',
        'Oui, mais je ne peux pas brancher le câble.',
        'Tiens, essaie avec cet adaptateur.'
      ],
      change:['L’image apparaît. Prévenez votre collègue.','Ça marche, on voit la photo sur le grand écran !']
    },
    forms:[
      ['Attirez l’attention.','Tu as une minute ?'],
      ['Montrez le problème.','Cette fiche est trop grande.'],
      ['Précisez votre besoin.','Il me faut un adaptateur HDMI.'],
      ['Vérifiez le résultat.','Vous voyez bien la photo ?']
    ],
    help:'Je vois… · Il me faut… · Et maintenant ?',
    partner:'L’adaptateur est déjà prêté à un autre groupe.',
    reply:'On peut utiliser la salle voisine ?',
    cards:['Nora','Laurent','Observation'],
    roles:['Vous êtes Nora. Montrez le problème à Laurent avant la réunion. Demandez une solution et testez-la.','Vous êtes Laurent. Vérifiez la batterie puis la taille de la fiche. Proposez l’adaptateur.'],
    observation:'Les deux personnes vérifient-elles que le groupe voit la photo ?',
    success:'Le câble ne rentre pas. — Essaie cet adaptateur. — Vous voyez le train ? — Oui, l’image est très nette.',
    twistFor:'B',
    twist:'Le tiroir est vide. Proposez le matériel de la salle 2.',
    outcome:'Je vais chercher un adaptateur en salle 2.',
    events:[
      'Autre salle',
      {
        label:'Dernière minute',
        twistFor:'A',
        twist:'Les participants arrivent. Demandez à Laurent de faire le branchement.',
        outcome:'Tu peux brancher le câble pendant que je les accueille ?'
      },
      {
        label:'Écran éteint',
        twistFor:'B',
        twist:'La fiche entre dans la prise mais l’écran est éteint. Demandez une télécommande.',
        outcome:'On peut avoir la télécommande pour allumer l’écran ?'
      }
    ],
    transfer:['Vous voulez faire écouter une chanson à votre groupe depuis un téléphone. Demandez à un collègue de brancher une enceinte.','Tu peux m’aider à relier le téléphone à cette enceinte ? Le groupe n’entend rien.'],
    field:'Regardez le matériel utilisé pour projeter une photo en classe.',
    fieldQuestion:'Quel câble relie le portable au grand écran ?',
    guide:{
      first:'Nommer la panne.',
      second:'Vérifier le résultat collectif.',
      spot:'Comparer les deux écrans.',
      hear:'Faire distinguer les accessoires.',
      read:'Suivre le besoin dans le tableau.',
      teach:'Mimer la demande au guichet.',
      check:'Contrôler la lettre du tiroir.',
      props:'Un câble et une prise.',
      support:'Faire pointer la fiche trop large.',
      game:'Attribuer trois tiroirs à trois élèves.',
      challenge:'Changer la salle de réunion.',
      result:'Le train apparaît à l’écran.'
    },
    criteria:[
      'Nomme les appareils.',
      'Décrit la panne.',
      'Choisit le tiroir.',
      'Vérifie le résultat.'
    ],
    follow:'Dessinez les deux appareils reliés et nommez la pièce entre eux.'
  },
}
