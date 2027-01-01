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
}
