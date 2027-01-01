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
}
