// Les numéros des images suivent la chronologie. Seule la présentation est mélangée.
type Four<T> = [T,T,T,T]
type Pair = [string,string]
type Lesson = {
  start:string, scenes:Four<string>, order:Four<number>, listenImage:number
  goals:Four<string>, objective:string, reading:string, read:Four<Pair>, listen:Four<Pair>
  words:Four<string>, focus:string, forms:[Pair,Pair,Pair], write:string, model:string
  roles:Pair, help:string, twist:string, outcome:string, check:string
  transfer:string, example:string, field:string
  aim:string, material:string, observe:string, listening:string, document:string, game:string
  script:string, criteria:Four<string>, follow:string
}

export const lessons = {
  ecole: {
    start:'Nora voit sa professeure, puis son ami Sam. Comment les saluer ?',
    scenes:['Nora entre en classe.','Elle salue sa professeure.','Elle range son cahier.','Elle retrouve Sam dehors.'],
    order:[4,2,1,3], listenImage:2,
    goals:['Je peux saluer ma professeure.','Je peux dire au revoir.','Je peux saluer un ami.','Je peux choisir entre tu et vous.'],
    objective:'saluer un ami et ma professeure.',
    reading:'Message de Sam à Nora\n\nSalut Nora !\nJe suis devant l’école, près du banc.\nTu viens après le cours ?\nOn va au café ensemble ?\nÀ tout à l’heure !',
    read:[['Qui écrit le message ?','Sam.'],['Où est Sam ?','Devant l’école, près du banc.'],['Quand Nora peut-elle venir ?','Après le cours.'],['Où Sam veut-il aller avec Nora ?','Au café.']],
    listen:[['Qui Nora salue-t-elle en classe ?','Sa professeure, Madame Roy.'],['Quel mot Nora utilise avec Madame Roy ? Tu ou vous ?','Vous.'],['Que dit Nora en quittant la classe ?','Au revoir, Madame.'],['Comment Nora salue Sam ?','Salut Sam !']],
    words:['bonjour','au revoir','salut','à demain'],
    focus:'Avec qui utilisez-vous « tu » ? Et « vous » ?',
    forms:[['Vous arrivez en classe. Saluez Madame Roy.','Bonjour Madame, vous allez bien ?'],['Vous partez. Vous revoyez Madame Roy demain.','Au revoir Madame, à demain !'],['Vous retrouvez Sam. Demandez comment il va.','Salut Sam, tu vas bien ?']],
    write:'Répondez à Sam. Confirmez le lieu et le moment.',
    model:'Salut Sam ! Je te retrouve près du banc après le cours. À tout à l’heure !',
    roles:['Vous êtes Nora. Saluez votre professeure. Après le cours, dites-lui au revoir. Dehors, saluez Sam et proposez une sortie.','En classe, vous êtes Madame Roy. Répondez à Nora. Dehors, jouez Sam. Demandez à Nora où aller.'],
    help:'En classe, essayez « Bonjour Madame… ». Devant l’école, commencez par « Salut Sam… ».',
    twist:'Sam a peu de temps. Proposez un autre jour.',
    outcome:'Tu es libre demain après le cours ?',
    check:'Vérifiez ensemble les salutations et le jour choisi.',
    transfer:'Au travail, saluez la nouvelle directrice. Puis retrouvez votre ami à la pause.',
    example:'Bonjour Madame. Vous allez bien ?',
    field:'Écoutez deux personnes qui se saluent. Notez une formule utile.',
    aim:'S’adresser à une professeure puis à un ami et convenir d’une sortie.',
    material:'Un cahier, deux chaises et deux cartes « Madame Roy » et « Sam ».',
    observe:'Faire repérer le sac, le tableau et le banc. Faire mimer le départ.',
    listening:'Lire avec une pause au changement de lieu. Relever « vous » puis « tu ».',
    document:'Montrer le message. Demander quel indice permet de retrouver le lieu.',
    game:'Changer de carte en sortant de la classe. Au second tour, limiter le temps de Sam.',
    script:'Nora — Bonjour Madame Roy, vous allez bien ?\nMadame Roy — Très bien, merci. Entrez !\n[Fin du cours.]\nNora — Au revoir, Madame.\nMadame Roy — À demain, Nora !\n[Devant l’école.]\nNora — Salut Sam ! Tu vas bien ?\nSam — Oui, merci ! On va au café ?',
    criteria:['Salue la professeure avec « vous ».','Prend congé en fin de cours.','Passe à « tu » avec Sam.','Propose une autre date et attend la réponse.'],
    follow:'Comparer les habitudes de la classe. Préciser qu’ici Nora vouvoie Madame Roy et tutoie Sam. Accepter toute formule adaptée.',
  },
  visiteur: {
    start:'Joseph a une enveloppe. Il cherche l’accueil. Comment l’aider ?',
    scenes:['Joseph cherche l’accueil.','Il parle à Inès.','Inès accompagne Joseph.','Joseph donne son enveloppe.'],
    order:[2,4,3,1], listenImage:2,
    goals:['Je peux saluer un inconnu.','Je peux demander ce qu’il cherche.','Je peux proposer mon aide.','Je peux prendre congé.'],
    objective:'proposer mon aide à un visiteur.',
    reading:'Centre du Parc · Accueil\n\nPour déposer un document, allez au fond du couloir.\nDonnez votre enveloppe à la personne de l’accueil.\n\nDu lundi au vendredi, de 9 h à 12 h.\nLe samedi, le centre est fermé.',
    read:[['Où se trouve l’accueil ?','Au fond du couloir.'],['À qui Joseph donne son enveloppe ?','À la personne de l’accueil.'],['À quelle heure ouvre l’accueil ?','À 9 h.'],['Joseph peut venir samedi ?','Non, le centre est fermé.']],
    listen:[['Qui parle en premier ?','Inès.'],['Que cherche Joseph ?','L’accueil.'],['Que veut faire Joseph ?','Déposer une enveloppe.'],['Quelle aide propose Inès ?','Elle propose de l’accompagner.']],
    words:['bonjour','monsieur','merci','bonne journée'],
    focus:'Joseph et Inès se rencontrent pour la première fois. Utilisez « vous ».',
    forms:[['Saluez Joseph et proposez votre aide.','Bonjour Monsieur, je peux vous aider ?'],['Demandez où il veut aller.','Vous cherchez l’accueil ?'],['Proposez de marcher avec lui.','Je vous accompagne ?']],
    write:'Votre ami arrive au centre. Écrivez-lui où aller et à quelle heure.',
    model:'Salut ! Viens à 10 h lundi. L’accueil est au fond du couloir. À lundi !',
    roles:['Vous êtes Inès. Saluez le visiteur. Demandez ce qu’il cherche. Proposez de l’accompagner.','Vous êtes Joseph. Vous venez déposer une enveloppe. Demandez de l’aide. À l’arrivée, remerciez Inès.'],
    help:'Inès commencez par « Bonjour Monsieur… ». Joseph répond « Bonjour, je cherche… ».',
    twist:'Il est 8 h 50. L’accueil ouvre à 9 h. Proposez une solution au visiteur.',
    outcome:'Vous pouvez attendre ici. On ouvre dans dix minutes.',
    check:'Joseph explique où aller et à quelle heure.',
    transfer:'Une nouvelle élève cherche la salle de français. Saluez-la, proposez votre aide et accompagnez-la.',
    example:'Bonjour, vous cherchez la salle de français ?',
    field:'Repérez un accueil dans votre quartier. Notez les horaires et préparez une question.',
    aim:'Accueillir une personne inconnue et la conduire au bon endroit.',
    material:'Une enveloppe, deux chaises et une table pour le guichet.',
    observe:'Suivre le trajet de l’enveloppe. Repérer la personne qui la reçoit.',
    listening:'Lire les répliques sans les noms. Faire repérer qui propose son aide.',
    document:'Faire pointer le lieu et les heures puis proposer une arrivée le samedi.',
    game:'Éloigner le guichet. Donner une enveloppe au visiteur. Annoncer ensuite une arrivée avant l’ouverture.',
    script:'Inès — Bonjour Monsieur, je m’appelle Inès. Je peux vous aider ?\nJoseph — Bonjour Madame. Je cherche l’accueil.\nInès — Vous avez un rendez-vous ?\nJoseph — Non, je veux déposer cette enveloppe.\nInès — Je vous accompagne ?\nJoseph — Oui, merci beaucoup !\n[À l’accueil.]\nInès — Voilà, c’est ici. Bonne journée !',
    criteria:['Salue le visiteur et le vouvoie.','Vérifie ce que cherche le visiteur.','Propose de l’accompagner.','Explique quand déposer l’enveloppe.'],
    follow:'Faire rejouer la rencontre avec un ami du cours. Relever ensemble ce qui change entre « Je vous accompagne ? » et « Je t’accompagne ? ».',
  },
} satisfies Record<string,Lesson>
