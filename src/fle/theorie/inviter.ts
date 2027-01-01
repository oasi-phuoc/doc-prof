import type {Notion} from './model'

export const inviter:Record<string,Notion[]>={
  'a1-l03':[{
    id:'inviter-qui',title:'Qui invite qui ?',
    image:'/lib/images/vocabulaire/ecole-bureau/invitation',alt:'Une carte d’invitation.',
    scene:['Bonjour [Sami] !','Je t’invite [à la fête de classe].','On se voit samedi à 18 h ?','[Lina]'],
    rule:'[Lina] invite [Sami] à la fête de classe. [Sami] est invité [par Lina] [pour la fête de classe].',
    head:['Je lis le message','Je trouve la réponse'],
    rows:[['Qui signe ?','[Lina] invite.'],['Qui reçoit le message ?','[Sami] est invité.'],
      ['Par qui ?','[Par Lina].'],['Pour quelle occasion ?','[Pour la fête de classe].']],
    change:'Je change de point de vue',why:'Après « par », je dis qui invite. Après « pour », je dis pour quelle occasion.',
    pairs:[['Paul invite Nora [à son anniversaire].','Nora est invitée [par Paul].'],
      ['Nora invite Paul [à une fête].','Paul est invité [par Nora] [pour une fête].']],
    remember:'Je retiens ensemble « inviter quelqu’un [à une fête] ». La signature indique qui invite.',
  },{
    id:'inviter-repondre',title:'Accepter ou refuser',
    image:'/lib/images/vocabulaire/temps-calendrier/calendrier',alt:'Le calendrier.',
    scene:['Vous [voulez] venir mardi à 18 h ?','Merci ! Je [ne] peux [pas] venir mardi.','Et jeudi ?','Oui, je [peux] venir jeudi.'],
    rule:'Pour refuser, je place [ne] avant « peux » et [pas] après « peux ». Le mot « venir » reste à la fin.',
    head:['Mon agenda','Ma réponse'],
    rows:[['Je suis libre.','Merci ! Je [peux] venir.'],['Je travaille à cette heure.','Je [ne] peux [pas] venir.'],
      ['Je suis très occupé.','Je [n’]ai [pas] le temps.'],['Je propose un autre jour.','Je suis libre [jeudi].']],
    change:'J’invite et je réponds',why:'À un ami, je dis « tu ». À ma professeure, je dis « vous ».',
    pairs:[['[Tu veux] venir samedi ?','[Vous voulez] venir samedi ?'],
      ['Je [peux] venir à 18 h.','Je [ne] peux [pas] venir à 18 h.']],
    remember:'Pour refuser poliment, je remercie et je propose un autre jour. « Merci ! Je ne peux pas venir mardi. Et jeudi ? »',
  }],
}
