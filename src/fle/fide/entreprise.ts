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
}
