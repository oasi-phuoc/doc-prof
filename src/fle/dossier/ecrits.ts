import type { Course } from '@/grammaire/theory/fle/course'
import { lessonBank } from '../enchante/bank'
import type { Intro } from './debut'

export type Reading = {
  genre: string, text: string, questions: string[][], task: string, model: string,
}

type Text = [genre: string, text: string, questions: [string, string][], task: string, model: string]
const first: Record<Intro, [Text, Text]> = {
  identite: [
    ['Message à l’accueil', 'Bonjour, je m’appelle Nora Ali. J’ai dix-neuf ans. Sur mon badge, il y a un H à la fin de mon prénom. Pouvez-vous corriger mon badge ?',
      [['Quel est le nom de famille ?', 'Ali.'], ['Quel âge a Nora ?', '19 ans.'], ['Quelle lettre faut-il enlever ?', 'Le H.']],
      'Sur ton badge, on lit « Lila Rey ». Tu es Lina Rey. Écris à l’accueil pour faire corriger le prénom.',
      'Bonjour, je m’appelle Lina Rey. Mon prénom s’écrit L, I, N, A. Merci de corriger mon badge.'],
    ['Courriel du centre de langues', 'Deux personnes portent le nom de Martin dans notre groupe. Léa Martin a vingt ans et suit le cours du matin. Léo Martin a trente ans et vient le soir. Les deux cartes sont au bureau 4. Le bureau ferme jeudi à midi. Si vous venez vendredi, prenez une pièce d’identité. Les cartes seront alors à la bibliothèque.',
      [['Qui vient le soir ?', 'Léo Martin.'], ['Quelle différence entends-tu entre les deux prénoms ?', 'La dernière voyelle du prénom.'], ['Où aller jeudi à 10 h ?', 'Au bureau 4.'], ['Où aller vendredi et avec quoi ?', 'À la bibliothèque avec une pièce d’identité.']],
      'Tu es Léa. Explique au centre quelle carte est la tienne, précise quand tu peux venir vendredi et demande les horaires de la bibliothèque.',
      'Bonjour, je suis Léa Martin. J’ai vingt ans et je viens le matin. Je ne peux pas passer jeudi. Vendredi, je peux venir à 14 h avec ma pièce d’identité. La bibliothèque est-elle ouverte ? Merci.'],
  ],
  nationalites: [
    ['Portrait sur le mur de la classe', 'Je viens du Portugal. Je suis portugaise et je parle portugais. À la maison, je parle aussi français. Au cours, je commence à apprendre l’allemand.',
      [['De quel pays vient cette personne ?', 'Du Portugal.'], ['Quelle est sa nationalité ?', 'Portugaise.'], ['Quelle langue apprend-elle ?', 'L’allemand.']],
      'Crée une petite affiche pour un personnage italien. Indique son pays, sa nationalité et deux langues.',
      'Je viens d’Italie. Je suis italien. Je parle italien et français.'],
    ['Programme du café des langues', 'Jeudi, la bibliothèque propose trois tables de conversation. À la table verte, Anna, une Suissesse de Lugano, parle italien. Hugo vient de France et anime la table bleue en allemand. La table rouge est réservée aux débutants en français. Lina est suisse et parle déjà français et italien. Elle voudrait apprendre l’allemand. Elle hésite entre la table verte et la table bleue.',
      [['Quelle est la nationalité d’Anna ?', 'Elle est suisse.'], ['Quelle langue parle Hugo à sa table ?', 'L’allemand.'], ['Quelle table convient à Lina ? Pourquoi ?', 'La bleue, pour apprendre l’allemand.'], ['Où va une personne qui commence le français ?', 'À la table rouge.']],
      'Écris à une amie pour lui proposer une table. Présente deux personnes, leurs pays, leurs langues et la raison de ton choix.',
      'Anna vient de Suisse. Elle parle italien. Hugo est français. Il parle allemand à la table bleue. Je choisis cette table parce que je veux apprendre l’allemand. Tu viens avec moi ?'],
  ],
  metiers: [
    ['Affiche de l’atelier', 'Je suis couturière. Je répare des vêtements. Le matin, je travaille dans mon atelier. Le samedi, je vends mes créations au marché.',
      [['Quel est le métier de la personne ?', 'Couturière.'], ['Que répare-t-elle ?', 'Des vêtements.'], ['Où travaille-t-elle le samedi ?', 'Au marché.']],
      'Pour le journal de classe, présente une personne qui fait du pain. Écris son métier, son lieu de travail et une action.',
      'Sami est boulanger. Il travaille dans une boulangerie. Il prépare le pain.'],
    ['Annonce de la journée des métiers', 'Vendredi, trois ateliers ouvrent leurs portes. À neuf heures, un jardinier montre comment planter des fleurs. À la même heure, une infirmière explique son travail à l’hôpital. Un mécanicien reçoit ensuite le groupe au garage à onze heures. Il montre comment changer une roue. Les visiteurs choisissent un seul atelier le matin avant la visite du garage. Pour le jardin, il faut apporter des gants.',
      [['Quels ateliers commencent en même temps ?', 'Le jardin et les soins.'], ['Qui explique son travail à l’hôpital ?', 'Une infirmière.'], ['Quelle action verras-tu au garage ?', 'Changer une roue.'], ['Que faut-il apporter pour planter les fleurs ?', 'Des gants.']],
      'Propose à ton groupe un programme de deux visites compatibles. Précise les heures, les métiers, les activités et le matériel.',
      'À neuf heures, allons voir le jardinier. Il va nous montrer comment planter des fleurs. Prenez des gants. À onze heures, nous allons au garage. Le mécanicien change une roue devant nous.'],
  ],
  'a1-l02': [
    ['Légende d’une photo de famille', 'Je m’appelle Mila. Voici ma mère Nina et mon père Marc. Entre eux, il y a ma sœur Inès. Mon frère Léo prend la photo.',
      [['Qui est Nina pour Mila ?', 'Sa mère.'], ['Qui est entre les parents ?', 'Inès.'], ['Pourquoi Léo n’est-il pas sur la photo ?', 'Il prend la photo.']],
      'Écris la légende d’une photo de famille imaginaire. Présente deux personnes avec leur prénom et leur lien avec toi.',
      'Voici mon frère Léo. À côté de lui, c’est ma sœur Inès.'],
    ['Invitation de Léo à sa grand-mère', 'Dimanche, nous préparons une surprise pour les trente ans de ma sœur Inès. Mon père Marc vient te chercher à onze heures. À midi, nous mangeons chez ma mère Nina. Ma sœur Mila apporte le gâteau. Inès pense que nous sommes tous au travail. Elle arrive chez maman à une heure. Appelle Marc si tu as un problème et ne dis rien à Inès !',
      [['Qui fête son anniversaire ?', 'Inès.'], ['Quel est le lien entre Mila et Inès ?', 'Elles sont sœurs.'], ['Qui accompagne la grand-mère et à quelle heure ?', 'Marc, à 11 h.'], ['Pourquoi faut-il appeler Marc et non Inès ?', 'Pour garder la surprise.']],
      'Réponds à Léo à la place de sa grand-mère. Confirme ta venue, dis qui vient te chercher, propose une aide à Mila et explique comment garder le secret.',
      'Merci Léo, je viens dimanche. Marc passe me chercher à onze heures. Je peux aider Mila à préparer le gâteau. Je ne vais pas appeler Inès parce que c’est une surprise. À dimanche !'],
  ],
  portrait: [
    ['Message à l’accueil du centre', 'Votre guide s’appelle Alice. Elle a les cheveux bruns. Elle porte des lunettes rondes. Elle vous attend près de la porte.',
      [['Comment s’appelle la guide ?', 'Alice.'], ['Comment sont ses lunettes ?', 'Rondes.'], ['Où faut-il la retrouver ?', 'Près de la porte.']],
      'Un ami ne te connaît pas encore et vient te chercher. Décris tes cheveux et un autre détail de ton visage. Tu peux inventer.',
      'J’ai les cheveux courts. Je porte des lunettes. J’ai aussi une petite barbe.'],
    ['Consignes pour une exposition de portraits', 'Trois dessins attendent une étiquette. Sur le premier, un homme a une barbe et les cheveux courts. Sur le deuxième, un homme a une moustache et des lunettes rondes. Le dernier montre une femme avec un chignon. Le portrait de Nora va près de la fenêtre. Malik ne porte jamais de lunettes et il a une barbe. Le dessin de Paul doit rester à côté de celui de Malik.',
      [['Sur quel dessin voit-on un chignon ?', 'Sur le dernier.'], ['Quel dessin représente Malik ? Donne deux indices.', 'Le premier. Il a une barbe et ne porte pas de lunettes.'], ['Qui porte des lunettes rondes ?', 'Paul.'], ['Quel dessin va près de la fenêtre ?', 'Le dernier, celui de Nora.']],
      'Écris à la personne qui expose tes dessins. Présente deux portraits, donne deux indices pour chacun et précise où placer les dessins.',
      'Le premier portrait montre Ali. Il a une barbe et les cheveux courts. Sur le deuxième, on voit Nina. Elle porte des lunettes et elle a un chignon. Place Ali près de la porte et Nina près de la fenêtre.'],
  ],
  tenue: [
    ['Annonce des objets trouvés', 'Nous avons trouvé une casquette verte dans le bus. Il y a aussi un sac à dos noir. Dans le sac, il y a des gants blancs. Les objets sont à la gare.',
      [['De quelle couleur est la casquette ?', 'Verte.'], ['Que contient le sac ?', 'Des gants blancs.'], ['Où peut-on récupérer les objets ?', 'À la gare.']],
      'Tu as oublié un sac à dos. Écris au bureau des objets trouvés. Précise sa couleur et nomme deux vêtements dans le sac.',
      'Je cherche mon sac à dos bleu. Il contient un pull et une chemise. Est-il chez vous ?'],
    ['Courriel avant la fête du quartier', 'Samedi, les bénévoles portent une chemise blanche et des chaussures noires. Le matin, l’équipe de l’entrée reçoit une casquette verte. À midi, les bénévoles de la cuisine prennent une casquette bleue. Le centre prête les casquettes. Chacun apporte ses chaussures. Si tu n’as pas de chemise blanche, appelle Lina avant jeudi. Rends ta casquette en partant.',
      [['Quelles chaussures faut-il apporter ?', 'Des chaussures noires.'], ['À quelle équipe appartient une personne avec une casquette verte ?', 'À l’équipe de l’entrée.'], ['Que faire sans chemise blanche ?', 'Appeler Lina avant jeudi.'], ['Pourquoi rendre la casquette ?', 'Elle est prêtée par le centre.']],
      'Tu aides à la cuisine et tu n’as pas toute la tenue. Écris à Lina. Indique ton équipe, l’heure, ce que tu as, ce qui te manque et demande une solution.',
      'Bonjour Lina, je travaille à la cuisine samedi. Je commence à midi. J’ai des chaussures noires mais je n’ai pas de chemise blanche. Peux-tu me prêter une chemise ? Je prendrai une casquette bleue sur place.'],
  ],
}

const everyday: Record<string, Text> = {
  'a1-l03': ["Invitation", "Samedi, je prépare une soupe chez moi. Le repas commence à midi. Apporte un dessert. Tu peux venir avec un ami.",
    [["Quand mange-t-on ?","Samedi à midi."],["Que faut-il apporter ?","Un dessert."]], "Accepte et dis qui vient avec toi.", "Merci pour l’invitation. Je viens avec Ali. On apporte un gâteau."],
  'a1-l04': ["Annonce de colocation", "Une chambre est libre au deuxième étage. Elle donne sur un jardin. La cuisine est commune. Les visites commencent mardi.",
    [["Où est la chambre ?","Au deuxième étage."],["Quelle pièce partage-t-on ?","La cuisine."]], "Demande une visite et précise tes disponibilités.", "Je cherche une chambre. Je suis libre mardi. Puis-je visiter à 14 h ?"],
  'a1-l05': ["Note sur la porte", "La serrure est cassée. Utilisez la porte du jardin. Le serrurier arrive à onze heures.",
    [["Quelle porte utiliser ?","Celle du jardin."],["Quand vient le serrurier ?","À 11 h."]], "Préviens une voisine de la panne.", "La porte est bloquée. Passe par le jardin. Le serrurier arrive à onze heures."],
  'a1-l06': ["Affiche de la buanderie", "Le linge sèche au sous-sol. Fermez les fenêtres le soir. Le dimanche, les machines sont à l’arrêt.",
    [["Où sèche le linge ?","Au sous-sol."],["Quel jour ne peut-on pas laver ?","Le dimanche."]], "Écris deux règles pour la cour.", "Gardez la cour propre. Rangez les vélos. Fermez le portail."],
  'a1-l07': ["SMS du professeur", "Le cours de jeudi est annulé. On se retrouve vendredi à dix heures. Prenez vos cahiers.",
    [["Quand a lieu le prochain cours ?","Vendredi à 10 h."],["Quel matériel apporter ?","Les cahiers."]], "Transmets le changement à un camarade.", "Jeudi, il n’y a pas cours. Viens vendredi à dix heures. Prends ton cahier."],
  'a1-l08': ["Petit mot de nuit", "Je rentre tard ce soir. Demain, je me lève à huit heures. Ne me réveille pas à six heures !",
    [["Quand rentre la personne ?","Tard ce soir."],["À quelle heure se lève-t-elle ?","À 8 h."]], "Décris ton matin en trois étapes.", "Je me lève à sept heures. Je me lave. Je pars à huit heures."],
  'a1-l09': ["Journal de l’équipe", "Notre nouvelle collègue s’appelle Pia. Elle accueille les clients. Elle est calme et souriante. Son bureau est à droite.",
    [["Que fait Pia ?","Elle accueille les clients."],["Où est son bureau ?","À droite."]], "Présente une autre personne de l’équipe.", "Voilà Ahmed. Il est patient. Il travaille à l’accueil."],
  'a1-l10': ["Étiquette de vente", "Ce manteau coûte trente francs. Il reste deux tailles. Les échanges sont possibles avec le ticket.",
    [["Quel est le prix ?","30 francs."],["Que faut-il pour échanger ?","Le ticket."]], "Demande à changer ton manteau.", "Mon manteau est petit. Je voudrais la taille L. Voici mon ticket."],
  'a1-l11': ["Menu de midi", "Le premier plat contient du poulet. Le deuxième est une salade de riz aux légumes. Le dessert est une pomme.",
    [["Quel plat est sans viande ?","La salade de riz."],["Quel fruit est proposé ?","Une pomme."]], "Passe une commande végétarienne.", "Je voudrais la salade. Je ne mange pas de viande. Je prends une pomme."],
  'a1-l12': ["Liste pour le goûter", "Nous sommes six ce soir. Il reste deux parts de tarte. Achète quatre parts de plus et une bouteille de jus.",
    [["Combien de personnes viennent ?","Six."],["Combien de parts acheter ?","Quatre."]], "Commande le goûter au magasin.", "Je voudrais quatre parts de tarte. Ajoutez une bouteille de jus. Merci beaucoup."],
  'a1-l13': ["Message du cabinet", "Le médecin est absent lundi. La consultation est déplacée à mercredi matin. Apportez votre carte d’assurance.",
    [["Quand venir ?","Mercredi matin."],["Quelle carte apporter ?","La carte d’assurance."]], "Demande un autre rendez-vous et explique pourquoi.", "J’ai mal au genou. Je travaille mercredi. Est-ce possible jeudi ?"],
  'a1-l14': ["Avis de retrait", "Votre commande est prête. La pharmacie ferme à dix-huit heures. Montrez ce message au comptoir.",
    [["Où aller ?","À la pharmacie."],["Que montrer ?","Ce message."]], "Demande à une amie de retirer un paquet.", "Ma commande est prête. Peux-tu passer à la pharmacie ? Elle ferme à dix-huit heures."],
  'a1-l15': ["Plan du trajet", "Prends le bus trois devant la poste. Descends au parc. La mairie est juste derrière le parc.",
    [["Où monte-t-on ?","Devant la poste."],["Où descend-on ?","Au parc."]], "Explique le trajet à un ami.", "Va à la poste. Prends le bus trois. Descends au parc."],
  'a1-l16': ["Billet de train", "Le train part de Sion à neuf heures. Il arrive à Lausanne à dix heures. Le billet est valable seulement ce matin.",
    [["Où arrive le train ?","À Lausanne."],["Quand utiliser le billet ?","Ce matin."]], "Annonce ton arrivée et propose un lieu de rendez-vous.", "Je viens en train. J’arrive à dix heures. Attends-moi au café de la gare."],
  'a1-l17': ["Annonce de départ", "Le vol pour Bruxelles change de porte. Allez à la porte huit. Préparez votre passeport.",
    [["Quelle est la destination ?","Bruxelles."],["Quelle est la nouvelle porte ?","La porte 8."]], "Préviens la personne qui voyage avec toi.", "La porte a changé. Viens à la porte huit. Prends ton passeport."],
  'a1-l18': ["Carte de bienvenue", "Votre chambre est au premier étage. Le petit déjeuner est inclus. Il est servi au jardin de sept à neuf heures.",
    [["À quel étage est la chambre ?","Au premier."],["Où mange-t-on le matin ?","Au jardin."]], "Demande une chambre pour deux nuits.", "Bonjour, je cherche une chambre. Je reste deux nuits. Quel est le prix ?"],
  'a1-l19': ["Bulletin local", "Il neige ce matin. La piste cyclable est fermée. La piscine ouvre à midi.",
    [["Pourquoi la piste est-elle fermée ?","Il neige."],["À quelle heure ouvre la piscine ?","À midi."]], "Propose une autre activité à ton groupe.", "Il neige. On laisse les vélos à la maison. Allons à la piscine à midi."],
  'a1-l20': ["Programme culturel", "Une chanteuse vient au parc dimanche. Le concert commence à seize heures. Les enfants entrent gratuitement.",
    [["Quand a lieu le concert ?","Dimanche à 16 h."],["Qui ne paie pas ?","Les enfants."]], "Invite une famille au concert.", "Venez dimanche au parc. Le concert est à seize heures. Les enfants ne paient pas."],
}

export function writing(lesson: Course, unit: string, advanced: boolean): Reading {
  const pair = first[unit as keyof typeof first]
  const selected = pair?.[advanced ? 1 : 0] ?? (!advanced && everyday[unit])
  if (selected) {
    const [genre, text, questions, task, model] = selected
    return { genre, text, questions, task, model }
  }
  if (lesson.level === 'A2' && advanced) return {
    genre: 'Dossier de correspondance', text: [lesson.situation, lesson.document, lesson.audio].join('\n'),
    questions: [[lesson.reading, lesson.ceAnswer], [lesson.listening, lesson.coAnswer]],
    task: lesson.writing + '. ' + lesson.situation + ' ' + lesson.document +
      ' Explique la difficulté, justifie ta demande et propose une autre solution.', model: lesson.model,
  }
  // Les documents de départ ont été rédigés individuellement pour chaque leçon.
  const bank = lessonBank('fle-' + lesson.id)!
  const document = bank.reading(bank.firstSituation)
  const scene = bank.situation(bank.firstSituation)
  const extra = unit === 'a1-l07' ? 'Pour retirer votre carte, présentez une pièce d’identité.'
    : unit === 'a1-l13' ? 'En cas de retard, prévenez le secrétariat par téléphone.' : ''
  return {
    genre: document.genre, text: [document.text, extra].filter(Boolean).join(' '),
    questions: document.questions.slice(0, 5),
    task: lesson.level === 'A1' ? scene.writing : lesson.writing + '. ' + lesson.situation + ' ' + lesson.document,
    model: lesson.level === 'A1' ? scene.writtenModel : lesson.model,
  }
}
