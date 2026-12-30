import type { Workshop } from './workshop'

// La conversation et ses quatre légendes restent dans missions.json, également lu par la production orale.
export const invitationDiner = {
  start:'Inès invite son voisin Léo à dîner. Elle a noté deux dates différentes. Aidez-le à confirmer sa venue chez Inès.',
  goals:['Je peux inviter un voisin.','Je peux vérifier le jour et l’heure.','Je peux proposer un dessert.','Je peux confirmer par SMS.'],
  priority:'Je veux apprendre à répondre à une invitation.',
  lexicon:[
    ['une invitation','grammaire/fle/parcours/a2-mot-invitation','Message qui propose de venir'],
    ['des pâtes','grammaire/fle/parcours/a2-mot-pates','Plat qu’Inès prépare pour le dîner'],
    ['une tarte','grammaire/fle/lexique/tarte','Dessert rond avec des pommes'],
    ['un téléphone','grammaire/fle/lexique/telephone-portable','Objet pour envoyer un SMS'],
  ],
  document:{
    title:'Le message d’Inès à Léo',
    text:'Salut Léo ! Dans mon agenda, j’ai écrit dimanche midi. C’est une erreur ! Je t’attends chez moi samedi soir vers sept heures. Je fais des pâtes. Tu apportes la tarte aux pommes ? Envoie-moi un SMS ce soir. Merci ! Inès',
    questions:[
      ['Qui invite Léo ?','Inès.'],['Où est le dîner ?','Chez Inès.'],
      ['Quel jour et à quelle heure doit venir Léo ?','Samedi vers sept heures du soir.'],
      ['Comment Léo doit-il répondre ?','Par SMS.'],
    ],
    decision:['Léo passe à la boulangerie. Que peut-il acheter pour le dîner ? Pourquoi ?','Une tarte aux pommes. Inès lui demande d’apporter le dessert.'],
  },
  languageTitle:'J’accepte ou je refuse une invitation',
  language:{
    title:'Répondre avec « ne… pas »',
    rule:'Pour refuser, placez « ne » avant le verbe et « pas » après. Devant une voyelle, « ne » devient « n’ ».',
    practice:[
      ['Je … peux pas venir dimanche. (ne / n’)','Je ne peux pas venir dimanche.'],
      ['Samedi, je ne travaille … (pas / non)','Samedi, je ne travaille pas.'],
      ['Tu … aimes pas les pommes ? (ne / n’)','Tu n’aimes pas les pommes ?'],
      ['Inès … fait pas de dessert. (ne / n’)','Inès ne fait pas de dessert.'],
    ],
    change:['Léo est malade. Mettez cette phrase à la forme négative. « Je viens samedi. »','Je ne viens pas samedi.'],
    speak:['Refusez le dîner du samedi et proposez un autre jour.','Désolé, je ne peux pas samedi. Dimanche, ça te va ?'],
    tip:'Pour rester poli, remerciez la personne avant de refuser.',
  },
  writing:{
    draft:['Je viens dimanche à midi avec une tarte aux pommes.','Je viens samedi vers sept heures du soir avec une tarte aux pommes.'],
    fields:[['Destinataire','Inès'],['Jour','Samedi'],['Heure','Vers 19 h'],['Dessert','Une tarte aux pommes']],
    taskTitle:'Je confirme par SMS',
    task:['Vous êtes Léo. Remerciez Inès pour son invitation. Confirmez le jour, l’heure et le dessert que vous apportez.',
      'Salut Inès, merci pour ton invitation ! Je viens samedi vers 19 h. J’apporte une tarte aux pommes. À samedi !'],
    review:'Votre partenaire sait-il quand vous arrivez et qui apporte le dessert ?',
  },
  dialogue:{
    speakers:['Inès','Léo'], order:[3,1,4,2],
    lines:['Salut, Léo ! Tu viens dîner chez moi samedi ?','Oui, avec plaisir ! À quelle heure ?','Vers sept heures. Tu apportes le dessert ?','D’accord, je fais une tarte aux pommes !'],
    change:['Inès propose huit heures au lieu de sept heures. Modifiez sa deuxième réplique.','Vers huit heures. Tu apportes le dessert ?'],
  },
  roles:[
    'Vous êtes Inès. Invitez Léo chez vous samedi vers 19 h. Vous préparez les pâtes. Demandez-lui un dessert et une confirmation par SMS.',
    'Vous êtes Léo. Vous avez noté dimanche midi. Vérifiez le jour et l’heure. Acceptez l’invitation, proposez une tarte et demandez comment confirmer.',
  ],
  observation:'Notez la phrase qui corrige la date. Qui apporte le dessert ?',
  success:'Je viens samedi vers 19 h avec la tarte. Je te confirme par SMS.',
  criteria:['Invite son voisin.','Corrige la date.','Précise le dessert.','Confirme le rendez-vous par SMS.'],
} satisfies Partial<Workshop> & {languageTitle:string}

export const dinnerListening: Pick<Workshop['listen'], 'questions' | 'sounds'> = {
  questions:[
    ['Qui invite Léo à dîner ?','Inès.'],['Quel plat prépare Inès ?','Des pâtes.'],
    ['Quand Léo vient-il dîner ?','Samedi vers sept heures du soir.'],
    ['Quel dessert apporte Léo ?','Une tarte aux pommes.'],['Comment va-t-il confirmer sa venue ?','Par SMS.'],
  ],
  sounds:[['des pâtes / du riz','des pâtes'],['six heures / sept heures','sept heures'],['une glace / le dessert','le dessert']],
}
