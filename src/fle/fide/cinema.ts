import type { Workshop } from './workshop'

// Le dialogue complet et les légendes des quatre scènes sont partagés avec la production orale.
export const cinema = {
  start:'Sam a deux places de cinéma. Au café, son amie Nora travaille encore. Aidez-les à trouver un autre moment pour voir le film.',
  goals:['Je peux inviter un ami.','Je peux refuser poliment.','Je peux proposer un autre jour.','Je peux confirmer un rendez-vous.'],
  priority:'Je veux apprendre à dire non et à proposer une autre date.',
  lexicon:[
    ['le cinéma','grammaire/fle/lexique/cinema','Lieu où on regarde un film'],
    ['une serveuse','grammaire/fle/parcours/a2-mot-serveuse','Personne qui apporte les boissons'],
    ['un agenda','grammaire/fle/lexique/agenda','Petit livre pour noter les rendez-vous'],
    ['une montre','grammaire/fle/lexique/montre','Objet au poignet pour lire l’heure'],
  ],
  document:{
    title:'Le message de Sam à Nora',
    text:'Salut Nora ! Pour demain, samedi, j’ai vérifié les horaires. La comédie commence à 19 h 30. On se retrouve à 19 h devant le cinéma du Lac. Je garde les deux billets. Après le film, on mange une pizza ? Dis-moi si tu viens aussi au restaurant. Sam',
    questions:[
      ['Quel jour les amis vont-ils au cinéma ?','Samedi.'],
      ['Où ont-ils rendez-vous ?','Devant le cinéma du Lac.'],
      ['À quelle heure commence le film ?','À 19 h 30.'],
      ['Que propose Sam après le film ?','De manger une pizza.'],
    ],
    decision:['Nora arrive à 19 h 25. Est-elle à l’heure pour le rendez-vous ? Et pour le film ?','Elle est en retard pour le rendez-vous de 19 h. Le film commence dans cinq minutes.'],
  },
  languageTitle:'Je refuse et je propose un autre jour',
  language:{
    title:'Je peux ou je ne peux pas ?',
    rule:'Pour refuser, dites « Merci, mais je ne peux pas ». Pour proposer un autre jour, dites « Je peux venir samedi ». Le deuxième verbe reste à l’infinitif.',
    practice:[
      ['Je travaille ce soir. Je … pas sortir. (peux / ne peux)','Je ne peux pas sortir.'],
      ['Demain, je suis libre. Je peux … (venir / viens)','Je peux venir.'],
      ['Tu … sortir samedi ? (peux / peut)','Tu peux sortir samedi ?'],
      ['Nora finit tard. Elle ne … pas venir. (peux / peut)','Elle ne peut pas venir.'],
    ],
    change:['Refusez cette invitation. « Tu peux venir ce soir ? »','Merci, mais je ne peux pas venir ce soir.'],
    speak:['Proposez une sortie le lendemain.','On peut aller au cinéma demain ?'],
    tip:'Remerciez votre ami, donnez une raison et proposez une autre date.',
  },
  writing:{
    draft:['Samedi à 19 h 30 devant le café.','Samedi à 19 h devant le cinéma du Lac.'],
    fields:[['Destinataire','Sam'],['Jour','Samedi'],['Rendez-vous','19 h'],['Lieu','Devant le cinéma du Lac']],
    taskTitle:'Je réponds à Sam',
    task:['Vous êtes Nora. Confirmez à Sam le jour, l’heure et le lieu du rendez-vous. Vous rentrez après le film. Refusez la pizza et proposez un autre jour.',
      'Salut Sam ! À samedi à 19 h devant le cinéma du Lac. Merci pour la pizza, mais je dois rentrer après le film. Dimanche midi, ça te va ?'],
    review:'Sam sait-il où vous attendre et quand vous pouvez aller au restaurant ?',
  },
  dialogue:{
    speakers:['Sam','Nora'], order:[2,4,1,3],
    lines:['Tu viens au cinéma ce soir ?','Merci, mais je travaille. Et demain ?','Oui, demain à sept heures devant le cinéma ?','Parfait, je note sept heures dans mon agenda !'],
    change:['Sam propose six heures. Adaptez les deux dernières répliques.','Demain à six heures ? — Parfait, je note six heures !'],
  },
  forms:[
    ['Sam propose une sortie.','Tu viens au cinéma ce soir ?'],
    ['Nora refuse et donne une raison.','Merci, mais je ne peux pas. Je travaille.'],
    ['Nora propose une autre date.','Et demain, tu es libre ?'],
    ['Sam accepte et précise le lieu.','Oui, on se retrouve devant le cinéma.'],
  ],
  help:'Tu viens… ?　·　Merci, mais…　·　Et demain ?　·　D’accord !',
  partner:'Sam demande « On se retrouve à l’heure du film ? »',
  reply:'Non, à sept heures. Le film commence à sept heures et demie.',
  cards:['Sam','Nora','Observation'],
  roles:[
    'Vous êtes Sam. Vous avez deux billets de cinéma. Invitez Nora pour ce soir. Si elle refuse, écoutez sa proposition et fixez le rendez-vous.',
    'Vous êtes Nora. Ce soir, vous travaillez au café jusqu’à 22 h. Remerciez Sam, refusez et proposez samedi. Vérifiez le lieu et l’heure.',
  ],
  observation:'Relevez les mots du refus et notez le nouveau rendez-vous.',
  success:'Merci, mais je travaille ce soir. On peut y aller demain à sept heures ?',
  twistFor:'A',
  twist:'Sam a noté 19 h 30 pour le rendez-vous. C’est l’heure du film ! Demandez à Nora de vérifier l’heure du rendez-vous.',
  outcome:'On se voit à 19 h 30 ? — Non, à 19 h devant le cinéma.',
  reuse:[
    'Une femme présente son amie. L’hôte montre une chaise à la table du jardin.',
    'Vous êtes invité au dîner. Demandez si une amie peut venir. Votre partenaire a une seule place libre. Jouez la réponse.',
    'Je peux venir avec une amie ? — Oui, il reste une place à table.',
  ],
  field:'Invitez une personne de la classe à faire une promenade. Cherchez un moment où vous êtes libres tous les deux.',
  fieldQuestion:'Tu peux venir te promener dimanche matin ?',
  guide:{
    first:'Repérer le refus de Nora et distinguer le rendez-vous du début du film.',
    second:'Refuser poliment une invitation et convenir ensemble d’une autre date.',
    spot:'Montrer les billets puis le plateau. Qui est encore au travail ?',
    hear:'Faire relever la raison du refus puis le nouveau rendez-vous.',
    read:'Faire associer 19 h et 19 h 30 aux deux événements.',
    teach:'Faire transformer « je peux » en « je ne peux pas » puis changer de sujet.',
    check:'Chaque duo donne le jour, l’heure et le lieu du rendez-vous.',
    props:'Deux billets fictifs et une page d’agenda par duo.',
    support:'Mimer le refus puis montrer le samedi dans un agenda.',
    game:'Au deuxième tour, Sam confond les deux heures. Laisser Nora vérifier.',
    challenge:'Faire proposer une autre activité après le film.',
    result:'Vérifier que les deux partenaires notent le même rendez-vous.',
  },
  criteria:['Invite une personne.','Refuse avec une raison.','Propose un autre jour.','Confirme le lieu et l’heure.'],
} satisfies Partial<Workshop> & {languageTitle:string}

export const cinemaListening: Pick<Workshop['listen'], 'questions' | 'sounds'> = {
  questions:[
    ['Combien de places Sam a-t-il ?','Deux places.'],
    ['Pourquoi Nora refuse-t-elle ce soir ?','Elle travaille au café jusqu’à dix heures.'],
    ['Quel jour vont-ils sortir ?','Samedi.'],
    ['À quelle heure et où se retrouvent-ils ?','À sept heures du soir devant le cinéma.'],
    ['Quel film vont-ils voir ?','Une comédie.'],
  ],
  sounds:[['au café / au bureau','au café'],['dimanche / samedi','samedi'],['une comédie / une série','une comédie']],
}
