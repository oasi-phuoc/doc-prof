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
}
