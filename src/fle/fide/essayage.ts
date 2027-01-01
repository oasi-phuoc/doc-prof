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
}
