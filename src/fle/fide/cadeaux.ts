import type { MissionId } from './catalogue'
import type { Atelier } from './ateliersPersonnalises'

export const cadeaux: Partial<Record<MissionId,Atelier>> = {
  'atelier-cadeaux-1':{
    start:'Linh cherche un cadeau pour son amie Zoé. Elle a vingt francs. Dans une boutique, elle voit un foulard rouge et un livre de photos.',
    goals:[
      'Je peux expliquer ce que je cherche.',
      'Je peux dire combien je peux dépenser.',
      'Je peux comparer deux prix.',
      'Je peux choisir un cadeau.'
    ],
    priority:'Je veux faire plaisir à Zoé avec les vingt francs que j’ai dans mon porte-monnaie.',
    titles:{
      listening:'Je repère les deux prix',
      read:'Je lis les offres de la boutique',
      dialogue:'Je choisis un ruban',
      writing:'Je raconte mon achat'
    },
    lexicon:[
      ['le cadeau','vocabulaire/objets/cadeau','Linh cherche quelque chose pour Zoé.'],
      ['le porte-monnaie','vocabulaire/accessoires/porte-monnaie','Linh y garde ses pièces.'],
      ['le foulard','vocabulaire/vetements/foulard','On le porte autour du cou.'],
      ['le livre','vocabulaire/ecole-bureau/livre','Il contient des photos des Alpes.']
    ],
    listen:{
      scene:3,
      questions:[
        ['Pour qui Linh cherche-t-elle un cadeau ?','Pour une amie.'],
        ['Qu’est-ce que son amie aime ?','Elle aime les montagnes.'],
        ['Combien coûte le foulard ?','Vingt-cinq francs.'],
        ['Quel cadeau coûte moins de vingt francs ?','Le livre de photos coûte quinze francs.'],
        ['Comment Linh paie-t-elle ?','Elle paie en espèces.']
      ],
      sounds:[
        ['ce foulard rouge / ce foulard rose','ce foulard rouge'],
        ['cinquante francs / quinze francs','quinze francs'],
        ['par carte / en espèces','en espèces']
      ]
    },
    document:{
      title:'Les souvenirs du lac · Nos offres du samedi',
      text:'Le livre de photos des Alpes coûte 15 francs. Pour un cadeau, demandez un ruban à la caisse. Le ruban est gratuit. Vous pouvez ajouter une carte du lac pour 3 francs. Une grande boîte en bois coûte 8 francs. Nous fermons à 17 h le samedi.',
      questions:[
        ['Quel paysage voit-on sur la carte ?','Le lac.'],
        ['Où faut-il demander le ruban ?','À la caisse.'],
        ['Quel article coûte huit francs ?','La grande boîte en bois.'],
        ['À quelle heure la boutique ferme-t-elle le samedi ?','À 17 h.']
      ],
      decision:['Vous avez 20 francs pour le livre et un autre article payant. Que choisissez-vous ? Combien payez-vous en tout ?','Je prends le livre et la carte. Je paie 18 francs en tout.']
    },
    languageTitle:'Je compare les prix',
    language:{
      title:'Moins de vingt francs',
      rule:'Pour comparer un prix à une somme, dites « moins de » ou « plus de ». Pour dire votre limite, dites « Je peux mettre vingt francs au maximum ».',
      practice:[
        ['Le livre coûte 15 francs. Il coûte … de 20 francs.','Le livre coûte 15 francs. Il coûte moins de 20 francs.'],
        ['Le foulard coûte 25 francs. Il coûte … de 20 francs.','Le foulard coûte 25 francs. Il coûte plus de 20 francs.'],
        ['La carte coûte 3 francs. Elle coûte … de 5 francs.','La carte coûte 3 francs. Elle coûte moins de 5 francs.'],
        ['La boîte coûte 8 francs. Elle coûte … de 5 francs.','La boîte coûte 8 francs. Elle coûte plus de 5 francs.']
      ],
      change:['Votre limite passe à 30 francs. Je peux mettre vingt francs au maximum.','Je peux mettre trente francs au maximum.'],
      speak:['Vous avez dix francs. Demandez un petit cadeau qui coûte moins cher.','Vous avez un petit cadeau à moins de dix francs ?'],
      tip:'Placez les prix de chaque côté d’un billet de vingt francs.'
    },
    writing:{
      draft:['Le livre coûte moins vingt francs.','Le livre coûte moins de vingt francs.'],
      fields:[
        ['Pour qui ?','Zoé'],
        ['Cadeau','Livre de photos des Alpes'],
        ['Prix','15 francs'],
        ['Ruban','Doré']
      ],
      taskTitle:'Le cadeau de Zoé',
      task:['Votre ami Max vous écrit « Tu as trouvé quelque chose pour Zoé ? » Répondez-lui. Dites ce que vous avez acheté, le prix et pourquoi ce cadeau plaît à Zoé.','Salut Max ! Oui, j’ai acheté un livre de photos des Alpes à 15 francs. Zoé adore les montagnes. J’ai même demandé un ruban doré ! À ce soir, Linh'],
      review:'Max connaît-il le cadeau, son prix et la raison du choix ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Hugo','Linh'],
      order:[4,1,3,2],
      lines:[
        'Vous voulez un ruban autour du livre ?',
        'Oui, s’il vous plaît. Vous avez quelles couleurs ?',
        'Il reste du bleu et du doré.',
        'Alors, je voudrais le ruban doré, merci.'
      ],
      change:['Vous préférez un ruban de la même couleur que la couverture. Que demandez-vous ?','Je voudrais le ruban bleu, s’il vous plaît.']
    },
    forms:[
      ['Indiquez le destinataire.','C’est pour une amie.'],
      ['Précisez la limite.','J’ai vingt francs au maximum.'],
      ['Comparez les prix.','Le foulard est trop cher pour moi.'],
      ['Annoncez votre choix.','Je prends le livre.']
    ],
    help:'C’est pour… · J’ai… francs. · Combien coûte… ? · Je prends…',
    partner:'J’ai aussi ce foulard à vingt-cinq francs. Ça vous va ?',
    reply:'C’est trop cher. Vous avez un cadeau à moins de vingt francs ?',
    cards:['Linh','Hugo','Observation'],
    roles:[
      'Vous êtes Linh. Votre amie aime la montagne. Vous avez vingt francs. Demandez le prix de deux cadeaux et choisissez celui que vous pouvez payer.',
      'Vous êtes Hugo. Demandez ce que l’amie de Linh aime. Proposez le foulard à 25 francs et le livre à 15 francs. Offrez un ruban.'
    ],
    observation:'Linh indique-t-elle sa limite ? Hugo propose-t-il un cadeau que Linh peut payer ?',
    success:'C’est pour qui ? — Une amie qui aime la montagne. J’ai vingt francs. — Le foulard coûte vingt-cinq francs. — Et le livre ? — Quinze francs. — Alors, je prends le livre !',
    twistFor:'A',
    twist:'Vous trouvez dix francs de plus. Vous préférez le foulard. Annoncez votre nouveau choix.',
    outcome:'J’ai encore dix francs ! Je peux prendre le foulard. Je le préfère.',
    events:[
      'Un billet retrouvé',
      {label:'Un ajout',twistFor:'B',twist:'Proposez une carte du lac à trois francs et annoncez le total avec le livre.',outcome:'Vous voulez aussi une carte à trois francs ? Avec le livre, ça fait dix-huit francs.'},
      {label:'Plus de ruban doré',twistFor:'B',twist:'Il ne reste que du ruban bleu. Demandez si cela convient.',outcome:'Je n’ai plus de ruban doré. Le bleu vous va ?'}
    ],
    transfer:['Vous avez douze francs. Le vase coûte vingt francs et la tasse coûte neuf francs. Expliquez votre choix au vendeur.','Le vase est trop cher pour moi. Je prends la tasse à neuf francs.'],
    field:'Repérez deux idées de cadeaux dans une vitrine ou sur une page de catalogue.',
    fieldQuestion:'Quel cadeau pouvez-vous acheter avec vingt francs ?',
    guide:{
      first:'Identifier les deux articles et le prix limite.',
      second:'Demander un prix et annoncer sa décision.',
      spot:'Suivre le livre bleu du comptoir à la sortie.',
      hear:'Associer quinze et vingt-cinq aux bons cadeaux.',
      read:'Séparer ce qui est gratuit de ce qui est payant.',
      teach:'Faire comparer chaque prix à vingt francs.',
      check:'Demander pourquoi le foulard reste au magasin.',
      props:'Un livre, un foulard et des pièces fictives.',
      support:'Montrer les prix pendant le dialogue.',
      game:'Changer la somme disponible au second tour.',
      challenge:'Ajouter un article sans dépasser vingt francs.',
      result:'La cliente choisit un cadeau adapté aux goûts de son amie et à son budget.'
    },
    criteria:[
      'Explique le besoin.',
      'Donne une limite.',
      'Demande les prix.',
      'Choisit un cadeau.'
    ],
    follow:'Changez de rôles et choisissez un souvenir en céramique.'
  },
  'atelier-cadeaux-2':{
    start:'Vendredi, c’est l’anniversaire de Lina. Elle emporte du thé au travail. Nora propose à ses collègues de lui offrir une bouteille qui garde le thé chaud.',
    goals:[
      'Je peux proposer un cadeau commun.',
      'Je peux demander la part de chacun.',
      'Je peux dire combien je donne.',
      'Je peux fixer un moment pour offrir le cadeau.'
    ],
    priority:'Je veux réunir l’argent à temps et laisser à chaque collègue le temps de signer la carte.',
    titles:{
      listening:'Je repère la part de chacun',
      read:'Je lis le mot de Nora',
      dialogue:'Je propose une autre solution',
      writing:'Je préviens un collègue absent'
    },
    lexicon:[
      ['l’anniversaire','vocabulaire/temps-calendrier/anniversaire','Lina fête le sien vendredi.'],
      ['le cadeau','vocabulaire/objets/cadeau','Les collègues le choisissent ensemble.'],
      ['signer','vocabulaire/argent-administration/signature','Luc écrit son nom sur la carte.'],
      ['l’enveloppe','vocabulaire/argent-administration/enveloppe','Nora y met les billets.']
    ],
    listen:{
      scene:2,
      questions:[
        ['Quel jour Lina fête-t-elle son anniversaire ?','Vendredi.'],
        ['À quoi sert la bouteille ?','Elle garde le thé chaud.'],
        ['Combien de personnes participent au cadeau ?','Cinq personnes.'],
        ['Combien donne chacun ?','Dix francs.'],
        ['Quand Nora va-t-elle acheter le cadeau ?','Cet après-midi.']
      ],
      sounds:[
        ['son café chaud / son thé chaud','son thé chaud'],
        ['nous sommes cinq / nous sommes six','nous sommes cinq'],
        ['à la poste / à la pause','à la pause']
      ]
    },
    document:{
      title:'Un mot sur la porte de la salle de pause',
      text:'Jeudi, 8 h. Bonjour à tous ! Pour le cadeau de Lina, apportez votre part avant midi. Je suis au bureau 4. Vous pouvez aussi me donner la somme en pièces. La carte est sur la table de la salle de pause. Vendredi à 10 h, rendez-vous près de la machine à café. Gardez la surprise ! Nora',
      questions:[
        ['Qui a écrit ce mot ?','Nora.'],
        ['Où pouvez-vous apporter l’argent ?','Au bureau 4.'],
        ['Jusqu’à quelle heure pouvez-vous apporter votre part jeudi ?','Avant midi.'],
        ['Où le groupe attend-il Lina vendredi ?','Près de la machine à café.']
      ],
      decision:['Vous avez deux pièces de cinq francs. Pouvez-vous participer ce jeudi à 11 h ? Expliquez votre réponse.','Oui, Nora accepte les pièces. J’ai dix francs et je peux passer avant midi.']
    },
    languageTitle:'Je dis combien chacun donne',
    language:{
      title:'Chacun ou en tout ?',
      rule:'Pour parler de la part d’une personne, dites « dix francs chacun ». Pour parler du total, dites « cinquante francs en tout ».',
      practice:[
        ['Luc donne dix francs. Nora aussi. Ils donnent dix francs …','Ils donnent dix francs chacun.'],
        ['Le groupe réunit cinquante francs. C’est cinquante francs …','C’est cinquante francs en tout.'],
        ['Les cinq collègues donnent un billet par personne. Cela fait cinq billets …','Cela fait cinq billets en tout.'],
        ['Luc et Sami apportent un billet par personne. Ils apportent un billet …','Ils apportent un billet chacun.']
      ],
      change:['Trois amis donnent cinq francs chacun. Dites la somme totale.','Ils donnent quinze francs en tout.'],
      speak:['Vous connaissez le prix du cadeau. Demandez quelle somme vous devez donner.','Combien donne chacun ?'],
      tip:'Montrez un billet pour la part de Luc, puis tous les billets pour le total.'
    },
    writing:{
      draft:['Nous donnons dix francs chaque.','Nous donnons dix francs chacun.'],
      fields:[
        ['Pour qui ?','Lina'],
        ['Cadeau','Une bouteille pour le thé'],
        ['Part de chacun','10 francs'],
        ['Rendez-vous','Vendredi à 10 h']
      ],
      taskTitle:'Un message pour Sami',
      task:['Sami travaille à la maison ce matin. Il participe au cadeau. Écrivez-lui pour lui rappeler le montant, le lieu et l’heure limite pour donner sa part. Invitez-le à signer la carte.','Salut Sami ! Pour le cadeau de Lina, apporte dix francs au bureau 4 avant midi. Passe aussi signer la carte dans la salle de pause. Merci ! Nora'],
      review:'Sami sait-il combien donner, où passer, quand venir et quoi signer ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Luc','Nora'],
      order:[3,1,4,2],
      lines:[
        'Nora, je n’ai pas de billet. Tu acceptes les pièces ?',
        'Oui. Tu as combien sur toi ?',
        'J’ai deux pièces de cinq francs.',
        'Parfait, ça fait juste ta part. Merci, Luc !'
      ],
      change:['Vous avez seulement cinq francs maintenant. Proposez de donner le reste à 11 h.','Je te donne cinq francs maintenant et cinq francs à onze heures. Ça va ?']
    },
    forms:[
      ['Proposez de participer.','Tu veux participer au cadeau de Lina ?'],
      ['Demandez la somme.','Combien donne chacun ?'],
      ['Expliquez le partage.','Nous sommes cinq. On donne dix francs chacun.'],
      ['Fixez un moment.','On lui offre le cadeau vendredi à la pause.']
    ],
    help:'On lui offre… · Tu participes ? · Combien chacun ? · Voici ma part.',
    partner:'Je n’ai qu’un billet de vingt francs. Tu as de la monnaie ?',
    reply:'Oui, donne-moi ton billet. Je te rends dix francs.',
    cards:['Nora','Luc','Observation'],
    roles:[
      'Vous êtes Nora. La bouteille coûte 50 francs. Vous êtes cinq à payer. Proposez le cadeau à Luc, indiquez sa part et montrez-lui la carte.',
      'Vous êtes Luc. Demandez ce que le groupe offre à Lina. Vérifiez votre part, donnez votre billet et demandez quand offrir le cadeau.'
    ],
    observation:'Les deux collègues distinguent-ils le prix total et la part de Luc ? Sont-ils d’accord sur le moment de la remise ?',
    success:'Tu participes au cadeau de Lina ? — Oui, on lui offre quoi ? — Une bouteille à cinquante francs. — Je donne combien ? — Dix francs. — Voilà ! On lui offre quand ? — Vendredi à la pause.',
    twistFor:'A',
    twist:'Luc vous donne vingt francs. Rendez-lui la monnaie et rappelez le montant de sa part.',
    outcome:'Merci. Je te rends dix francs. Ta part est de dix francs.',
    events:[
      'Un billet de vingt',
      {label:'Un collègue à distance',twistFor:'B',twist:'Vous travaillez à la maison. Demandez si vous pouvez envoyer votre part par téléphone.',outcome:'Je suis chez moi. Je peux t’envoyer les dix francs par téléphone ?'},
      {label:'Une autre pause',twistFor:'A',twist:'Lina arrive à midi vendredi. Proposez de lui donner son cadeau à 14 h.',outcome:'Lina arrive à midi. On lui donne la bouteille à quatorze heures ?'}
    ],
    transfer:['Vous êtes deux à offrir un bouquet à 18 francs. Vous donnez la même somme. Proposez le bouquet à votre ami et dites combien chacun doit donner.','On prend ces tulipes à dix-huit francs ? On donne neuf francs chacun.'],
    field:'Cherchez dans un catalogue un cadeau dont le prix est un nombre pair de francs.',
    fieldQuestion:'Vous achetez ce cadeau à deux. Combien coûte-t-il en tout et combien donne chacun ?',
    guide:{
      first:'Reconnaître une collecte pour un anniversaire.',
      second:'Convenir de la part de chacun et du rendez-vous.',
      spot:'Suivre le billet de Luc et la carte à signer.',
      hear:'Distinguer la proposition de vingt francs de la réponse de Nora.',
      read:'Repérer les deux jours et les deux lieux.',
      teach:'Faire passer une enveloppe et compter les billets fictifs.',
      check:'Demander si Luc doit donner cinquante francs.',
      props:'Une enveloppe, une carte et cinq billets fictifs de dix francs.',
      support:'Montrer une part, puis les cinq parts réunies.',
      game:'Donner à Luc un billet de vingt francs au second tour.',
      challenge:'Proposer un autre moyen de payer sa part.',
      result:'Le groupe réunit cinquante francs et organise la remise du cadeau.'
    },
    criteria:[
      'Propose le cadeau.',
      'Demande une part.',
      'Distingue part et total.',
      'Fixe un rendez-vous.'
    ],
    follow:'Échangez les rôles et organisez un achat à deux chez le fleuriste.'
  },
  'atelier-cadeaux-3':{
    start:'Agnès veut faire plaisir à son neveu Jules. Elle regarde les montres dans une vitrine. Son ami Max connaît bien Jules. Elle lui demande conseil.',
    goals:[
      'Je peux demander un avis.',
      'Je peux parler des goûts de quelqu’un.',
      'Je peux proposer une sortie.',
      'Je peux expliquer mon choix.'
    ],
    priority:'Je veux choisir un cadeau qui plaît à Jules et passer un bon moment avec lui.',
    titles:{
      listening:'Je comprends le conseil de Max',
      read:'Je consulte le programme du musée',
      dialogue:'Je demande deux entrées',
      writing:'J’invite Jules'
    },
    lexicon:[
      ['une montre','vocabulaire/accessoires/montre','Jules en a déjà une au poignet.'],
      ['un musée','vocabulaire/ville/musee','On peut y voir des œuvres d’art.'],
      ['un voilier','vocabulaire/transports/voilier','Ce bateau avance avec le vent.'],
      ['un cadeau','vocabulaire/objets/cadeau','Agnès cherche une idée pour Jules.']
    ],
    listen:{
      scene:2,
      questions:[
        ['À qui Agnès demande-t-elle conseil ?','À Max.'],
        ['Pourquoi Max ne conseille-t-il pas la montre ?','Jules a déjà une montre.'],
        ['Que préfère Jules ?','Une sortie au musée. Il aime les expositions.'],
        ['Que voit-on sur les tableaux ?','Des bateaux.'],
        ['Combien d’entrées Agnès veut-elle prendre ?','Deux entrées.']
      ],
      sounds:[
        ['une montre / une robe','une montre'],
        ['une sortie au marché / une sortie au musée','une sortie au musée'],
        ['dimanche après-midi / dimanche matin','dimanche après-midi']
      ]
    },
    document:{
      title:'Musée du lac · Ce dimanche',
      text:'Le musée est ouvert de 13 h à 18 h. Au premier étage, découvrez les bateaux du lac en peinture. À 14 h, une guide présente trois tableaux. Rendez-vous devant le grand voilier bleu. Au jardin, un atelier de dessin commence à 16 h. Réservez votre place à l’accueil pour cet atelier.',
      questions:[
        ['À quelle heure le musée ouvre-t-il ?','À 13 h.'],
        ['Où sont les tableaux de bateaux ?','Au premier étage.'],
        ['Où faut-il attendre la guide ?','Devant le grand voilier bleu.'],
        ['Quelle activité faut-il réserver ?','L’atelier de dessin.']
      ],
      decision:['Jules arrive à 15 h. Il veut faire une activité avec un groupe. Laquelle proposez-vous et où devez-vous passer avant ?','Je propose l’atelier de dessin à 16 h. Il faut passer à l’accueil pour réserver.']
    },
    languageTitle:'Je parle des goûts de Jules',
    language:{
      title:'Aimer ou préférer',
      rule:'Pour dire ce qui plaît, utilisez « aimer ». Pour choisir entre deux idées, utilisez « préférer ». Dites « Il aime les tableaux » ou « Il préfère aller au musée ».',
      practice:[
        ['Jules … les expositions. (aimer)','Jules aime les expositions.'],
        ['Tu … une montre ou une sortie ? (préférer)','Tu préfères une montre ou une sortie ?'],
        ['J’… les tableaux de bateaux. (aimer)','J’aime les tableaux de bateaux.'],
        ['Entre les deux activités, je … la visite. (préférer)','Entre les deux activités, je préfère la visite.']
      ],
      change:['Parlez de Jules. Je préfère les sorties.','Il préfère les sorties.'],
      speak:['Proposez un choix entre une visite et un atelier à votre ami.','Tu préfères la visite ou l’atelier ?'],
      tip:'Montrez les deux idées et gardez en main celle que vous préférez.'
    },
    writing:{
      draft:['Jules aime expositions.','Jules aime les expositions.'],
      fields:[
        ['Invité','Jules'],
        ['Jour','Dimanche'],
        ['Lieu','Musée du lac'],
        ['Activité','Visite des tableaux de bateaux']
      ],
      taskTitle:'Une invitation surprise',
      task:['Vous êtes Agnès. Écrivez à Jules pour lui offrir une sortie dimanche. Expliquez votre choix. Proposez une heure et un lieu de rendez-vous avant la visite avec la guide. Demandez une réponse.','Salut Jules ! Je t’invite au Musée du lac dimanche. Tu aimes les bateaux et il y a une exposition sur le lac. On se retrouve à 13 h 45 à l’entrée ? Dis-moi si tu peux venir. Agnès'],
      review:'Jules sait-il pourquoi vous l’invitez, où et quand vous retrouver et comment répondre ?'
    },
    dialogueFirst:true,
    dialogue:{
      speakers:['Agnès','La réceptionniste'],
      order:[2,4,1,3],
      lines:[
        'Bonjour, je voudrais des entrées pour l’exposition des bateaux.',
        'Bonjour ! Pour quel jour ?',
        'Pour dimanche après-midi.',
        'Très bien. Combien de personnes viennent dimanche ?'
      ],
      change:['Répondez que vous venez avec votre neveu. Demandez deux places.','Je viens avec mon neveu. Deux entrées, s’il vous plaît.']
    },
    forms:[
      ['Demandez conseil.','Une montre, tu trouves que c’est une bonne idée ?'],
      ['Dites ce que Jules aime.','Il aime les expositions.'],
      ['Proposez une sortie.','Tu peux l’inviter au musée.'],
      ['Expliquez votre choix.','Je préfère la sortie pour passer du temps avec lui.']
    ],
    help:'Tu en penses quoi ? · Il aime… · Tu peux lui offrir… · Je préfère…',
    partner:'Il a déjà une montre. Tu connais ses goûts ?',
    reply:'Oui, il aime les bateaux. Je vais l’inviter à l’exposition.',
    cards:['Agnès','Max','Observation'],
    roles:[
      'Vous êtes Agnès. Vous hésitez devant une montre pour Jules. Demandez conseil à Max. Écoutez son idée, choisissez le cadeau et expliquez pourquoi.',
      'Vous êtes Max. Jules a une montre et aime les expositions. Vous avez vu une affiche pour des tableaux de bateaux au musée dimanche. Conseillez Agnès.'
    ],
    observation:'Max explique-t-il les goûts de Jules ? Agnès choisit-elle un cadeau en donnant une raison ?',
    success:'Une montre pour Jules, ça te semble bien ? — Il en a une. Il préfère les sorties. — Où est-ce qu’on peut aller ? — Au musée, voir les tableaux de bateaux. — Alors, je l’invite. On va passer du temps ensemble !',
    twistFor:'B',
    twist:'Jules travaille dimanche. Proposez de choisir un autre jour avec lui avant de prendre les billets.',
    outcome:'Jules travaille dimanche. Demande-lui quand il est libre avant d’acheter les entrées.',
    events:[
      'Dimanche au travail',
      {label:'Une visite à trois',twistFor:'A',twist:'Max aimerait venir aussi. Invitez-le et indiquez le nombre de places à acheter.',outcome:'Viens avec nous, Max ! Je prends trois places.'},
      {label:'Un autre goût',twistFor:'B',twist:'Jules aime aussi dessiner. Proposez la deuxième activité du musée.',outcome:'Il aime dessiner. Tu peux aussi lui proposer l’atelier au jardin.'}
    ],
    transfer:['Votre amie adore écouter de la musique en public. Vous hésitez entre un disque et deux billets de concert. Dites ce que vous choisissez et pourquoi.','Je choisis les deux billets. Elle aime les concerts et on peut y aller ensemble.'],
    field:'Trouvez sur un programme une sortie à offrir à une personne qui aime la peinture.',
    fieldQuestion:'Quelle sortie proposez-vous, à quel endroit et quel jour ?',
    guide:{
      first:'Faire décrire ce que regarde Agnès dans la vitrine.',
      second:'Demander un avis et justifier un cadeau.',
      spot:'Retrouver le voilier sur la brochure, les billets et le tableau.',
      hear:'Écouter pourquoi Max écarte la montre.',
      read:'Comparer les heures des deux activités.',
      teach:'Faire choisir entre un objet et un moment partagé.',
      check:'Vérifier à qui Agnès offre la deuxième entrée.',
      props:'Une montre et une carte de musée ou deux tickets factices.',
      support:'Montrer une image pour chaque idée.',
      game:'Jouer la discussion, puis passer à la billetterie.',
      challenge:'Trouver une solution si Jules travaille dimanche.',
      result:'Agnès demande conseil et choisit une sortie qui plaît à Jules.'
    },
    criteria:[
      'Demande un avis.',
      'Exprime un goût.',
      'Propose une sortie.',
      'Justifie le choix.'
    ],
    follow:'Inversez les rôles et choisissez un cadeau pour une amie qui aime la musique.'
  },
}
