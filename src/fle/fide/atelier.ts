import type { lessons } from './salutations'

type Pair = [string,string]
type Trio<T> = [T,T,T]
type Atelier = {
  cards:Trio<string>, lexicon:[string,string,string,string]
  detail:Pair, sounds:Trio<Pair>, readingTask:Pair
  rule:string, practice:Trio<Pair>, switch:Pair
  draft:Pair, notes:Trio<Pair>
  exchange:Trio<Pair>, order:Trio<number>
  more:Pair, mistake:Pair, alternative:string, twistFor:'A'|'B', challenge:string, success:string
}
export const ateliers = {
  ecole:{
    cards:['Nora','Madame Roy, puis Sam','Observation'],
    lexicon:['bonjour','madame','salut','le matin'],
    detail:['Où Sam propose-t-il d’aller ?','Au café.'],
    sounds:[['bonjour / bonsoir','bonsoir'],['tu vas / vous allez','vous allez'],['à demain / à lundi','à demain']],
    readingTask:['Sam écrit « Tu viens ? ». Que dit Nora pour inviter Madame Roy ?','Vous venez ?'],
    rule:'Avec Madame Roy, Nora dit « Vous allez bien ? ».\nAvec Sam, elle dit « Tu vas bien ? ». Le verbe change aussi.',
    practice:[['Madame Roy, … allez bien ?','Madame Roy, vous allez bien ?'],['Sam, … viens au café ?','Sam, tu viens au café ?'],['Madame Roy, … venez demain ?','Madame Roy, vous venez demain ?']],
    switch:['Nora dit à Sam « Tu as le temps ? ». Elle pose la même question à Madame Roy.','Vous avez le temps ?'],
    draft:['Bonjour Madame Roy, je te retrouve avant le cours à la gare.','Salut Sam, je te retrouve après le cours devant l’école.'],
    notes:[['À qui écrire ?','À Sam.'],['Quand ?','Après le cours.'],['Où ?','Près du banc, devant l’école.']],
    exchange:[['Nora','Salut Sam ! Tu viens au café ?'],['Sam','Oui. On se retrouve où ?'],['Nora','Devant l’école, près du banc.']],
    order:[2,3,1], more:['Proposez à Sam de venir au café.','Tu viens au café avec moi ?'],
    mistake:['Sam dit « À la gare, alors ? ».','Non, devant l’école, près du banc.'],
    alternative:'Exemple · Sam — Pas maintenant. Nora — Alors, à demain !', twistFor:'A',
    challenge:'Remplacer le café par une promenade et fixer un autre lieu.',
    success:'Le partenaire peut répéter où et quand retrouver Nora.',
  },
  visiteur:{
    cards:['Inès','Joseph','Observation'],
    lexicon:['monsieur','bonjour','merci','oui'],
    detail:['Que répond Joseph quand Inès propose son aide ?','Oui, merci beaucoup !'],
    sounds:[['bonjour / bonsoir','bonjour'],['madame / monsieur','monsieur'],['je vous aide / je vous accompagne','je vous aide']],
    readingTask:['Joseph revient vendredi à 11 h. Peut-il déposer un document ? Expliquez.','Oui, l’accueil est ouvert de 9 h à 12 h.'],
    rule:'Inès dit « Vous cherchez l’accueil ? » à un inconnu.\nÀ un ami, elle dit « Tu cherches l’accueil ? ».',
    practice:[['Monsieur, … cherchez le centre ?','Monsieur, vous cherchez le centre ?'],['Léo, mon ami, … cherches la sortie ?','Léo, mon ami, tu cherches la sortie ?'],['Monsieur, … avez une enveloppe ?','Monsieur, vous avez une enveloppe ?']],
    switch:['À votre ami, vous dites « Je t’accompagne ? ». Dites-le à Joseph.','Je vous accompagne ?'],
    draft:['Salut ! Viens samedi à 14 h. L’accueil est près de la porte.','Salut ! Viens lundi à 10 h. L’accueil est au fond du couloir.'],
    notes:[['Un jour ouvert','Lundi.'],['Une heure possible','10 h.'],['Lieu dans le centre','Au fond du couloir.']],
    exchange:[['Inès','Bonjour Monsieur. Je peux vous aider ?'],['Joseph','Oui, merci. Je cherche l’accueil.'],['Inès','C’est au fond du couloir. Venez avec moi.']],
    order:[3,1,2], more:['Vous arrivez au guichet. Prenez congé.','Voilà, c’est ici. Bonne journée !'],
    mistake:['Joseph demande « C’est ouvert le samedi ? ».','Non, venez du lundi au vendredi.'],
    alternative:'Exemple · Joseph — Je cherche la sortie. Inès — C’est à gauche.', twistFor:'A',
    challenge:'Demander comment faire quand on arrive à midi et quart.',
    success:'Le visiteur rejoint le bon guichet pendant les heures d’ouverture.',
  },
  nouvelles:{
    cards:['Lucas','Elena','Observation'],
    lexicon:['salut','bien','merci','oui'],
    detail:['Que dit Lucas à la fin ?','Repose-toi bien !'],
    sounds:[['tu vas / vous allez','tu vas'],['avant / après','après'],['merci / à bientôt','merci']],
    readingTask:['Le premier envoi suffit-il ? Pourquoi ?','Non, Elena ne voit pas bien le bas de la page.'],
    rule:'Lucas demande à son amie « Tu vas mieux ? ».\nÀ sa professeure, il demande « Vous allez mieux ? ».',
    practice:[['Elena, … veux une photo ?','Elena, tu veux une photo ?'],['Madame, … allez mieux ?','Madame, vous allez mieux ?'],['Lucas, … peux envoyer la leçon ?','Lucas, tu peux envoyer la leçon ?']],
    switch:['« Tu veux une photo ? » Posez la question à la professeure.','Vous voulez une photo ?'],
    draft:['Bonjour Madame, je vous envoie une photo de la leçon 2.','Salut Elena, je t’envoie une photo de l’exercice 3 ce soir.'],
    notes:[['Destinataire','Elena.'],['Photo à envoyer','Exercice 3.'],['Moment choisi','Ce soir, par exemple.']],
    exchange:[['Lucas','Salut Elena, tu vas mieux ?'],['Elena','Oui, merci. Tu peux m’envoyer la leçon ?'],['Lucas','Bien sûr, je te l’envoie ce soir.']],
    order:[3,2,1], more:['Souhaitez une bonne journée à Elena.','Bonne journée, Elena !'],
    mistake:['Elena dit « Tu envoies le devoir 2 ? ».','Non, je t’envoie l’exercice 3.'],
    alternative:'Exemple · Elena — Je suis fatiguée. Lucas — Je te rappelle demain.', twistFor:'A',
    challenge:'Faire proposer une autre aide si la photo ne passe pas.',
    success:'Les partenaires précisent le document et le moment de l’envoi.',
  },
  fermeture:{
    cards:['Amina','Une visiteuse','Observation'],
    lexicon:['le matin','bonsoir','le soir','merci'],
    detail:['Que rend la visiteuse ?','Les clés.'],
    sounds:[['bonjour / bonsoir','bonsoir'],['dix heures / dix-huit heures','dix heures'],['à demain / à lundi','à lundi']],
    readingTask:['Vendredi à 17 h, pouvez-vous entrer ? Expliquez.','Non, le centre ferme à 16 h le vendredi.'],
    rule:'À un ami, je dis « Tu reviens ? ».\nÀ deux amis ou deux visiteurs, je dis « Vous revenez ? ».',
    practice:[['À deux visiteurs : … partez ?','Vous partez ?'],['À une amie : … reviens demain ?','Tu reviens demain ?'],['À deux amis : … avez les clés ?','Vous avez les clés ?']],
    switch:['« Tu pars à quelle heure ? » Posez la question à deux personnes.','Vous partez à quelle heure ?'],
    draft:['Bonjour ! Vendredi, le centre ouvre à 10 h et ferme à 18 h. À vendredi !','Bonjour ! Vendredi, le centre ouvre à 9 h et ferme à 16 h. À vendredi !'],
    notes:[['Jour du retour','Vendredi.'],['Ouverture','9 h.'],['Fermeture','16 h.']],
    exchange:[['Amina','Excusez-moi, le centre ferme.'],['Visiteuse','D’accord. On peut revenir demain matin ?'],['Amina','Oui, dès 9 h. Bonne soirée !']],
    order:[2,1,3], more:['Proposez un retour le vendredi.','Vous pouvez revenir vendredi à 10 h.'],
    mistake:['« Demain vendredi, vous fermez à 18 h ? »','Non, vendredi nous fermons à 16 h.'],
    alternative:'Exemple · Visiteuse — Où déposer les clés ? Amina — À l’accueil, merci.', twistFor:'B',
    challenge:'Faire formuler un refus poli en proposant un horaire possible.',
    success:'Les deux visiteurs partent avec une heure de retour possible.',
  },
} satisfies Record<keyof typeof lessons,Atelier>
