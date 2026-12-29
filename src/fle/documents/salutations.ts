import type { Assignment } from './index'

// Les quatre premières situations restent à leur place dans greetingWriting.
// Une réponse plus développée garde le même destinataire et le même événement.
type Prompt = [title:string,source:string,text:string,instruction:string,model:string,plus:string,longModel:string]
const scenes:Prompt[]=[
  ['La salle est vide','ecole-1','Vous arrivez pour votre premier cours. La salle est vide.','Écrivez au professeur. Saluez-le, donnez votre prénom et demandez le numéro de la salle.',
   'Bonjour Monsieur, je suis Dina. Dans quelle salle est le cours ? Merci !','Précisez où vous attendez et demandez aussi l’heure du cours.',
   'Bonjour Monsieur, je m’appelle Dina. Je suis devant la salle 3. Dans quelle salle est le cours et à quelle heure commence-t-il ? Merci, à bientôt !'],
  ['La lettre de mon voisin','visiteur-4','Vous avez déposé la lettre de votre voisin à l’accueil. Il attend de vos nouvelles.','Laissez un mot à votre voisin. Saluez-le, dites où est la lettre et souhaitez-lui une bonne journée.',
   'Bonjour Monsieur Simon, votre lettre est à l’accueil. Bonne journée ! Ana','Dites aussi à qui vous l’avez donnée et vers quelle heure.',
   'Bonjour Monsieur Simon, j’ai donné votre lettre au réceptionniste à 10 h. Elle est à l’accueil. Bonne journée ! Ana'],
  ['Une place vide','nouvelles-1','Votre amie Mila ne vient pas au cours ce matin. Sa place est vide.','Envoyez-lui un message. Saluez-la, demandez comment elle va et proposez votre aide.',
   'Coucou Mila, ça va ? Tu veux une photo du cours ? À bientôt !','Dites ce que vous faites en classe et quand vous pouvez l’appeler.',
   'Salut Mila ! Comment vas-tu ? On travaille les nombres. Je peux t’appeler à midi et t’envoyer les exercices. À plus !'],
  ['La dernière soirée','fermeture-4','Ce soir, vous fermez le centre. Vous partez en vacances. Vos collègues sont déjà partis.','Écrivez dans le groupe des collègues. Dites que le centre est fermé et prenez congé pour les vacances.',
   'Bonsoir à tous ! Le centre est fermé. Bonnes vacances et à bientôt !','Remerciez vos collègues pour leur aide et indiquez votre jour de retour.',
   'Bonsoir tout le monde ! Le centre est fermé. Merci pour votre aide ce soir. Bonnes vacances ! Je reviens lundi.'],
  ['Deux amis se rencontrent','amis-1','Après le cours, vous présentez votre amie Sara à votre ami Marc. Ils aiment tous les deux la musique.','Écrivez à Sara et Marc ensemble. Saluez-les et proposez une sortie en rapport avec leur goût commun.',
   'Salut Sara et Marc ! On va au concert samedi ? À bientôt !','Précisez le lieu du rendez-vous et demandez une réponse.',
   'Coucou Sara et Marc ! Il y a un concert samedi. On se retrouve devant la gare à 19 h ? Dites-moi si vous venez. À plus !'],
  ['Un retour en classe','nouvelles-4','Vous allez mieux après une semaine à la maison. Le professeur vous a envoyé le travail.','Écrivez à votre professeur. Saluez-le poliment, remerciez-le et annoncez votre retour.',
   'Bonjour Monsieur, merci pour les exercices. Je reviens demain. Bonne journée ! Leo','Donnez de vos nouvelles et posez une question sur le travail à rendre.',
   'Bonjour Monsieur, je vais mieux, merci pour le travail. Je reviens demain. Je dois vous donner mes exercices en classe ? Bonne soirée, Leo'],
]
const mail:Prompt[]=[
  ['Accueil du lundi','École du Parc','Bonjour, nous cherchons une personne pour accueillir les nouveaux élèves lundi à 8 h. Êtes-vous disponible ?','Répondez à l’école. Acceptez et demandez où attendre les élèves. Terminez poliment.',
   'Bonjour, je suis libre lundi à 8 h. Où dois-je attendre les élèves ? Merci, Lina','Proposez une phrase de bienvenue à dire aux élèves.',
   'Bonjour, je peux venir lundi à 8 h. Où dois-je attendre les élèves ? Je peux leur dire « Bonjour et bienvenue dans notre école ! » Cordialement, Lina'],
  ['Invitation au départ de M. Rey','Service du personnel','Bonjour, Monsieur Rey quitte notre équipe. Nous lui disons au revoir vendredi à 17 h. Pouvez-vous venir ?','Vous travaillez vendredi soir. Déclinez l’invitation et faites passer un petit mot à M. Rey.',
   'Bonjour, je travaille vendredi soir. Je ne peux pas venir. Bonne continuation à Monsieur Rey ! Paul','Proposez de passer un autre jour pour le saluer.',
   'Bonjour, merci pour l’invitation. Je travaille vendredi soir. Je souhaite une bonne continuation à Monsieur Rey. Puis-je passer le saluer jeudi ? Cordialement, Paul'],
  ['Une nouvelle voisine','Conciergerie des Pins','Bonjour, Madame Ho arrive demain dans votre immeuble. Nous préparons une carte pour elle. Avez-vous un petit mot à ajouter ?','Répondez à la concierge. Donnez-lui une phrase de bienvenue avec votre nom et votre étage.',
   'Bonjour Madame, voici mon mot. « Bienvenue Madame Ho ! Je suis Léo, votre voisin du deuxième. » Merci !','Ajoutez une proposition d’aide à la voisine.',
   'Bonjour Madame, merci pour la carte. « Bienvenue Madame Ho ! Je suis Léo, du deuxième étage. Je peux vous aider avec vos cartons. » Bonne journée !'],
  ['Votre premier rendez-vous','Cabinet de Mme Rochat','Bonjour, vous avez un premier rendez-vous ce matin. Mme Rochat a du retard. Pouvez-vous venir à 11 h au lieu de 10 h ?','11 h est trop tard. Saluez la secrétaire, refusez et proposez une autre date.',
   'Bonjour Madame, je ne peux pas venir à 11 h. Est-ce possible demain ? Merci, Eve','Expliquez pourquoi et demandez une confirmation.',
   'Bonjour Madame, à 11 h je suis au travail. Je peux venir demain à 10 h. Pouvez-vous me confirmer ce rendez-vous ? Merci et bonne journée, Eve'],
  ['Le message du soir','Résidence du Lac','Bonjour, des visiteurs arrivent ce soir après la fermeture de la réception. Quel message peut-on laisser à la porte ?','Envoyez à la réception un mot pour les visiteurs. Saluez-les le soir et demandez-leur de sonner.',
   'Bonjour, je propose « Bonsoir et bienvenue ! Sonnez, s’il vous plaît. » Bonne journée, Ali','Précisez la porte et dites qui va ouvrir.',
   'Bonjour, voici mon idée. « Bonsoir et bienvenue ! Sonnez à la porte de gauche, s’il vous plaît. Le gardien va vous ouvrir. » Cordialement, Ali'],
  ['Des nouvelles de votre stage','Mme Blanc, formatrice','Bonjour, votre stage a commencé hier. Comment allez-vous ? Comment se passe le travail ?','Donnez de vos nouvelles à votre formatrice. Décrivez votre première journée et remerciez-la.',
   'Bonjour Madame Blanc, je vais bien. Hier, j’ai rencontré mon équipe. Merci pour votre message ! Noé','Racontez comment une personne vous a accueilli.',
   'Bonjour Madame Blanc, je vais très bien. Hier, le chef m’a dit « Bienvenue ! » Il m’a présenté à l’équipe. Merci de prendre de mes nouvelles. À bientôt, Noé'],
  ['En arrivant à la bibliothèque','Bibliothèque de la Gare','Bonjour, vous avez laissé un sac bleu chez nous. Quand pouvez-vous passer le chercher ? Nous fermons à 18 h.','Remerciez la bibliothèque et annoncez votre heure de passage. Prenez congé.',
   'Bonjour, merci pour votre message. Je passe à 17 h. À tout à l’heure ! Kim','Décrivez un objet du sac pour montrer qu’il est à vous.',
   'Bonjour, merci d’avoir gardé mon sac. Il y a un cahier jaune avec mon nom dedans. Je passe à 17 h. À tout à l’heure, Kim'],
  ['La carte du groupe','Atelier de français','Bonjour, notre professeur est malade. Nous lui écrivons tous un petit mot. Que voulez-vous lui dire ?','Répondez à l’atelier. Dictez dans votre courriel un mot pour saluer votre professeur et lui souhaiter un bon rétablissement.',
   'Bonjour, voici mon mot. « Bonjour Monsieur, bon rétablissement ! À bientôt, Sara. » Merci !','Demandez au groupe de signer aussi en votre nom.',
   'Bonjour, pouvez-vous signer pour moi ? Voici mon mot. « Bonjour Monsieur, comment allez-vous ? Bon rétablissement et à très bientôt ! Sara. » Merci beaucoup.'],
  ['Un nouveau membre','Club de marche','Bonjour, vous participez à votre première sortie samedi. Pouvez-vous vous présenter au groupe en quelques mots ?','Répondez à tous. Saluez le groupe, présentez-vous et dites au revoir en rappelant le jour de la sortie.',
   'Bonjour à tous, je m’appelle Loïc. Je suis nouveau au club. À samedi !','Dites où vous habitez et demandez si quelqu’un veut faire le trajet avec vous.',
   'Bonjour à tous, je suis Loïc et je viens de Bulle. Qui veut prendre le bus avec moi pour ma première sortie ? À samedi !'],
  ['Un prénom à corriger','Accueil du centre','Bonjour Marion, bienvenue au cours de français ! À demain matin. Le secrétariat','Votre prénom est Marine. Répondez poliment au secrétariat. Corrigez le prénom et confirmez votre venue.',
   'Bonjour, merci pour votre accueil. Mon prénom est Marine. Je viens demain matin. À demain !','Épelez le prénom et demandez de corriger votre badge.',
   'Bonjour, merci pour votre message. Je m’appelle Marine, M-A-R-I-N-E. Pouvez-vous corriger mon badge ? Je viens demain matin. Bonne journée, Marine'],
]
const chat:Prompt[]=[
  ['Rendez-vous sous la pluie','Léo','Coucou ! Il pleut. On va quand même au parc ?','Saluez Léo. Proposez une activité à l’intérieur et un lieu de rendez-vous.','Salut ! On va au cinéma ? On se retrouve devant la gare.','Donnez une heure et demandez son avis.','Salut Léo ! On va au cinéma ? Rendez-vous devant la gare à 14 h, ça te va ?'],
  ['Le dernier bus','Ana','Tu es parti sans dire au revoir. Tout va bien ?','Rassurez Ana. Excusez-vous et expliquez que vous avez pris le dernier bus.','Oui, ça va ! Désolé, c’était le dernier bus. Bonne nuit !','Ajoutez un merci pour la soirée.','Coucou ! Tout va bien. Désolé, je devais prendre le dernier bus. Merci pour la super soirée ! Bonne nuit.'],
  ['Une place à table','Max','Salut ! On mange ensemble à midi ?','Acceptez et dites ce que vous apportez. Terminez par une formule adaptée.','Salut Max ! Oui, j’apporte du pain. À tout à l’heure !','Demandez à Max de garder une place.','Coucou Max, avec plaisir ! Tu me gardes une place ? J’apporte du pain. À tout à l’heure !'],
  ['Nouveau numéro','Lina','Salut, c’est Lina. C’est bien ton numéro ?','Confirmez votre numéro. Donnez votre prénom et demandez des nouvelles.','Salut Lina ! Oui, c’est moi, Eva. Comment vas-tu ?','Demandez aussi ce qu’elle fait ce soir.','Coucou Lina, oui, c’est Eva ! Comment ça va ? Tu fais quoi ce soir ?'],
  ['Une amie à l’hôpital','Sam','Coucou, je rentre de l’hôpital demain !','Dites que vous êtes content et proposez une visite.','Super ! Je suis contente pour toi. Je passe demain ?','Demandez quoi apporter et prenez congé.','Coucou, quelle bonne nouvelle ! Je peux passer demain ? Tu veux quelque chose ? À bientôt !'],
  ['Un retard','Zoé','Salut ! Je suis devant l’école. Tu arrives ?','Saluez Zoé, excusez-vous et dites dans combien de minutes vous arrivez.','Coucou, pardon ! J’arrive dans cinq minutes.','Indiquez où vous êtes et proposez un endroit pour attendre.','Salut ! Désolé, je suis encore dans le bus. J’arrive dans dix minutes. Attends-moi au café !'],
  ['Départ pour Sion','Nico','Je monte dans le train. À la semaine prochaine !','Souhaitez un bon voyage à Nico et demandez un message à son arrivée.','Bon voyage Nico ! Tu m’écris en arrivant ?','Dites quand vous vous reverrez.','Bon voyage ! Envoie-moi un petit mot de Sion. On se voit lundi au cours. À bientôt !'],
  ['Il est déjà tard','Sofia','Tu peux m’appeler maintenant ? Je suis encore debout.','Vous allez dormir. Refusez gentiment et souhaitez une bonne nuit.','Désolé, je vais dormir. Bonne nuit Sofia !','Proposez un autre moment pour téléphoner.','Coucou ! Je suis trop fatigué. Je t’appelle demain matin à 9 h ? Bonne nuit !'],
  ['Entre voisins','Jo','Salut ! Tu connais la nouvelle voisine ? Je lui dis quoi ?','Donnez à Jo un exemple de phrase pour saluer la voisine et se présenter.','Dis-lui « Bonjour Madame, je suis Jo, votre voisin. »','Ajoutez une phrase pour lui proposer de l’aide.','Salut Jo ! Dis-lui « Bonjour et bienvenue ! Je suis Jo, votre voisin. Vous avez besoin d’aide ? »'],
  ['Une fête surprise','Malik','Salut ! C’est l’anniversaire de Lou. Tu viens à la fête ce soir ?','Vous êtes absent ce soir. Refusez et envoyez vos vœux à Lou par Malik.','Salut Malik ! Je ne peux pas ce soir. Dis bon anniversaire à Lou pour moi !','Expliquez votre absence et proposez de voir Lou un autre jour.','Coucou Malik, je travaille ce soir. Dis bon anniversaire à Lou ! On lui offre un gâteau samedi ?'],
]
function tasks(genre:Assignment['genre'],rows:Prompt[]):Assignment[] {
  return rows.map(([title,contact,text,task,model,more,longModel])=>({
    genre,...(genre==='situation'?{image:['/lib/images/fle/fide/'+contact+'.webp',text] as [string,string]}:{from:contact}),
    row:[title,text,text,task,model,task+' '+more,longModel],
  }))
}
export const greetings=[...tasks('situation',scenes),...tasks('mail',mail),...tasks('sms',chat)]
