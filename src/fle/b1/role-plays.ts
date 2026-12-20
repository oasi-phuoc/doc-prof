import { lessonB1, type programme } from './programme'
import guides from '../dossier/role-guides.json'
import type { Person } from '../dossier/oral-art'

type Game = {
  title: string
  people: [Person, Person]
  rightStarts?: boolean
  image?: string
  secondCue: string
  challenge: string
  dialogue: string[]
}

// Les portraits suivent l’ordre de l’image. Le dialogue suit l’ordre de parole.
const games: Record<keyof typeof programme, Game> = {
  'fle-b1-l01': {
    title: 'La légende de la photo',
    people: [['La rédactrice', 25, 31, 12, 49], ['Son camarade', 75, 30, 90, 48]],
    secondCue: 'Je reconnais notre professeur. Tu te rappelles cette fête ?',
    challenge: 'Rejouez la scène en corrigeant cette fois une erreur de lieu.',
    dialogue: [
      'Je prépare la légende. Tu te souviens de cette photo ?',
      'Oui, je suis au deuxième rang, juste derrière notre professeur.',
      'C’était à Sion, devant l’école, en septembre ?',
      'À Sion, oui, mais en juin. On fêtait la fin des cours.',
      'Qu’est-ce qu’on avait fait juste avant la photo ?',
      'On avait accroché des fanions dans la cour.',
      'Et qui avait gardé la photo ?',
      'Olena. Elle l’a retrouvée jeudi, la veille de l’exposition.',
      'Je vais écrire « Fête de juin dans la cour de l’école, à Sion ». Ça te va ?',
      'Oui, et ajoute le nom de notre professeur sous la photo.',
    ],
  },
  'fle-b1-l02': {
    title: 'S’inscrire aux cours du soir',
    people: [['La candidate', 23, 32, 12, 51], ['Le secrétaire', 76, 32, 88, 52]],
    secondCue: 'Bonjour, quelle formation aimeriez-vous suivre ?',
    challenge: 'Recommencez sans diplôme. Quelle démarche faut-il prévoir ?',
    dialogue: [
      'Bonjour, je travaille en journée. Puis-je suivre cette formation le soir ?',
      'Oui, nous proposons des cours du soir à Fribourg. Quel est votre parcours ?',
      'J’ai étudié la comptabilité et travaillé deux ans dans un bureau.',
      'Avez-vous obtenu un diplôme à la fin de vos études ?',
      'Oui, je l’ai apporté. Dois-je laisser l’original ?',
      'Non, joignez une copie à votre demande.',
      'Jusqu’à quelle date puis-je vous envoyer mon dossier ?',
      'Nous acceptons les demandes jusqu’au 12 août inclus.',
      'Je vous l’enverrai demain. Quand les cours commenceront-ils ?',
      'Le 2 septembre. Je vous envoie les horaires par courriel.',
    ],
  },
  'fle-b1-l03': {
    title: 'Le billet pour Brigue',
    people: [['La voyageuse', 26, 32, 11, 54], ['Son ami', 58, 30, 62, 49]],
    secondCue: 'Ma carte ne passe pas. Comment va-t-on payer nos billets ?',
    challenge: 'Imaginez que la deuxième carte soit refusée. Convenez d’un autre départ.',
    dialogue: [
      'Notre train part à 8 h 10. On essaie cet automate ?',
      'J’ai déjà essayé deux fois. Ma carte est refusée.',
      'On peut peut-être attendre que le guichet ouvre.',
      'Il ouvre à 8 h et il faut au moins quinze minutes pour acheter un billet.',
      'Tu as raison, on manquerait le train. Je peux payer avec ma carte.',
      'Tu pourrais avancer le prix de mon billet aussi ?',
      'Oui, si tu me rembourses ce soir. Ça te convient ?',
      'D’accord. Vérifie bien que tu as choisi deux billets pour Brigue.',
      'C’est bon, le paiement est passé. Tu prends les billets ?',
      'Oui. Allons vérifier le numéro de la voie.',
    ],
  },
  'fle-b1-l04': {
    title: 'Une visite avant le train',
    people: [['Le visiteur', 26, 31, 11, 49], ['Son amie', 74, 31, 90, 52]],
    secondCue: 'Avant de choisir la visite, on vérifie le temps qu’il nous reste ?',
    challenge: 'La visite du château est avancée à 10 h. Refaites votre choix.',
    dialogue: [
      'J’aimerais visiter le château avec un guide. Qu’en penses-tu ?',
      'J’hésite, car nous devons être à la gare à midi.',
      'La visite commence à 11 h. Pourquoi penses-tu qu’on sera en retard ?',
      'Elle dure une heure et demie et il faut encore vingt minutes à pied.',
      'On arriverait à 12 h 50. Quelle autre sortie proposes-tu ?',
      'Le musée ouvre à 9 h. On peut le visiter en une heure.',
      'Le musée me plaît aussi. On pourrait y aller à 10 h ?',
      'Oui, si on repart à 11 h, on sera à la gare à 11 h 20.',
      'Parfait. Je garde la brochure du château pour la prochaine fois.',
      'D’accord, je préviens les autres du changement.',
    ],
  },
  'fle-b1-l05': {
    title: 'Un écran à remplacer',
    people: [['La cliente', 27, 31, 11, 52], ['Le réparateur', 74, 31, 87, 50]],
    secondCue: 'Bonjour, que s’est-il passé avec votre téléphone ?',
    challenge: 'La pièce arrivera dans une semaine. Négociez une solution provisoire.',
    dialogue: [
      'Bonjour, mon téléphone est tombé et l’écran est fissuré.',
      'Il faudrait changer l’écran. Le diagnostic coûte 20 francs.',
      'Et combien coûte la réparation, avec la pose ?',
      'Le prix est de 75 francs, pose comprise.',
      'Est-ce que je devrai donc payer 95 francs en tout ?',
      'Non, les 20 francs du diagnostic seront déduits si vous acceptez le devis.',
      'Cela reste moins cher que le téléphone d’occasion à 110 francs.',
      'Oui. M’autorisez-vous à commander la pièce ?',
      'D’accord pour 75 francs au total. Quand pourrai-je le récupérer ?',
      'Je vérifie le délai de livraison et je vous rappelle cet après-midi.',
    ],
  },
  'fle-b1-l06': {
    title: 'Un emploi à la bibliothèque',
    people: [['Le candidat', 25, 31, 11, 50], ['La recruteuse', 76, 31, 88, 53]],
    secondCue: 'Qu’est-ce qui vous intéresse dans ce poste à la bibliothèque ?',
    challenge: 'Le candidat ne peut travailler qu’un samedi sur deux. Cherchez un accord.',
    dialogue: [
      'Bonjour, je vous contacte pour le poste du samedi à la bibliothèque.',
      'Quelle expérience avez-vous dans l’accueil du public ?',
      'À la mairie, j’aidais les habitants à remplir des formulaires en ligne.',
      'Comment faisiez-vous quand quelqu’un n’arrivait pas à suivre ?',
      'Je lui montrais une étape, puis je le laissais essayer à son rythme.',
      'Ici, il faut aussi aider les lecteurs à réserver des livres.',
      'Je pourrais les guider sur le site. Je suis libre tous les samedis.',
      'Pourriez-vous venir jeudi matin pour un entretien ?',
      'Oui, à 9 h si cela vous convient. Dois-je apporter mon CV ?',
      'Oui, merci. Je vous attends jeudi à 9 h à l’accueil.',
    ],
  },
  'fle-b1-l07': {
    title: 'Une chambre ou un studio ?',
    people: [['La colocataire', 26, 31, 13, 51], ['Le visiteur', 76, 32, 88, 52]],
    rightStarts: true,
    secondCue: 'Tu veux que je te montre les espaces que nous partageons ?',
    challenge: 'Le trajet pour Renens coûte 50 francs de plus par mois. Comparez à nouveau.',
    dialogue: [
      'J’essaie de réduire mes dépenses. Les charges sont comprises dans les 690 francs ?',
      'Non, pour la chambre à Lausanne, il faut ajouter 90 francs.',
      'Ça fait 780 francs par mois. Et la cuisine ?',
      'On la partage. Chacun a une étagère dans le frigo.',
      'À Renens, j’ai trouvé un studio à 760 francs, charges comprises.',
      'Tu aurais ta propre cuisine. Combien de temps te faudrait-il pour aller travailler ?',
      'Vingt-cinq minutes. Et depuis cette chambre ?',
      'Cinq minutes à pied. Tu gagnerais quarante minutes par jour, aller et retour.',
      'J’hésite à payer 20 francs de plus pour être si près du travail.',
      'Compare aussi le coût du trajet avant de te décider.',
    ],
  },
  'fle-b1-l08': {
    title: 'Une salle pour quinze personnes',
    people: [['L’animateur', 25, 32, 10, 52], ['La bénévole', 73, 32, 89, 51]],
    secondCue: 'Je peux réserver une salle lundi. Combien serons-nous ?',
    challenge: 'Votre budget baisse à 25 francs. Trouvez une autre solution pour les quinze bénévoles.',
    dialogue: [
      'Nous serons quinze à la réunion de 14 h. Quelle salle peut nous accueillir ?',
      'La petite est gratuite, mais il n’y a que douze places.',
      'Et la grande ? Nous avons un budget de 40 francs.',
      'Elle coûte 30 francs pour vingt places. Il faut la réserver avant mardi.',
      'Il restera donc 10 francs. Peux-tu faire la réservation lundi ?',
      'Oui. Qui préparera l’ordre du jour ?',
      'Je le préparerai ce soir. Pourrais-tu aussi prendre des notes ?',
      'D’accord, si tu peux envoyer le compte rendu ensuite.',
      'Bien sûr. Dès que tu as la confirmation, envoie-moi le numéro de la salle.',
      'Entendu, je te le transmets lundi matin.',
    ],
  },
  'fle-b1-l09': {
    title: 'Déplacer un rendez-vous',
    people: [['Dany', 23, 31, 9, 59], ['La secrétaire', 79, 31, 91, 51]],
    image: '/lib/images/grammaire/fle/roles/b1-l09.webp',
    secondCue: 'Cabinet médical, bonjour. Que puis-je faire pour vous ?',
    challenge: 'Le rendez-vous du vendredi ne convient plus. Proposez deux autres horaires.',
    dialogue: [
      'Bonjour, c’est Dany. J’appelle au sujet de mon rendez-vous de jeudi.',
      'Bonjour. Avez-vous reçu notre message pour le changement d’heure ?',
      'Oui. Je devais venir à 16 h, mais je travaille encore à 14 h.',
      'Je comprends. Vendredi à 10 h, est-ce possible pour vous ?',
      'Oui, je peux venir. Quels documents dois-je apporter ?',
      'Votre carte d’assurance et la liste de vos médicaments.',
      'Sur la liste, faut-il préciser les doses ?',
      'Oui, si vous les connaissez. Je vous confirme vendredi à 10 h ?',
      'Oui, vendredi à 10 h, avec ma carte et la liste. Merci beaucoup.',
      'C’est noté. Bonne journée, Dany.',
    ],
  },
  'fle-b1-l10': {
    title: 'Une pause sans écran',
    people: [['Sofia', 29, 30, 14, 53], ['Son collègue', 75, 32, 90, 52]],
    secondCue: 'Je veux bien marcher, mais comment faire si on m’appelle ?',
    challenge: 'Un jour de pluie, proposez une autre façon de faire une pause ensemble.',
    dialogue: [
      'Et si on essayait de faire nos pauses sans regarder nos écrans ?',
      'Pourquoi ? Tu préfères laisser ton téléphone au bureau ?',
      'Hier, j’ai marché quinze minutes sans lire mes messages. Ça m’a fait du bien.',
      'J’aimerais essayer, mais j’attends un appel important.',
      'Moi aussi, je dois rester joignable. On pourrait garder la sonnerie.',
      'Et si on coupait seulement les notifications des applications ?',
      'Bonne idée. On laisse les téléphones dans nos sacs pendant la promenade.',
      'D’accord. Pendant combien de temps veux-tu essayer ?',
      'Trois jours, puis on en reparle vendredi. Ça te va ?',
      'Oui. Si on reçoit un appel urgent, on s’arrête pour répondre.',
    ],
  },
  'fle-b1-l11': {
    title: 'Un repas pour tout le groupe',
    people: [['L’organisatrice', 22, 31, 14, 52], ['Son ami', 73, 31, 88, 48]],
    secondCue: 'J’aimerais réserver au Café du Port. As-tu regardé leur menu ?',
    challenge: 'Le budget passe à 24 francs par personne. Justifiez votre nouveau choix.',
    dialogue: [
      'Nous avons 20 francs chacun, boisson comprise. Qu’aimerais-tu manger ?',
      'Je préfère le Café du Port. Leur plat végétarien a l’air bon.',
      'Il conviendrait à tout le monde, même à la personne qui ne mange pas de poisson.',
      'Le plat coûte 19 francs. La boisson est-elle comprise ?',
      'Non, elle coûte 4 francs de plus.',
      'Alors ça fait 23 francs. On dépasse le budget de 3 francs.',
      'À la Terrasse, le plat de légumes et la boisson reviennent à 18 francs.',
      'Est-ce qu’on peut y réserver une table pour tout le groupe ?',
      'Oui, je leur téléphone maintenant si tu es d’accord.',
      'Ça me va. Demande aussi s’il reste une table dehors.',
    ],
  },
  'fle-b1-l12': {
    title: 'La lampe qui s’éteint',
    people: [['L’inventeur', 25, 30, 10, 44], ['La lectrice', 75, 32, 88, 52]],
    secondCue: 'J’aime lire sans bouger. Est-ce que cette lampe me conviendrait ?',
    challenge: 'Imaginez une autre utilisation de la lampe et expliquez le réglage nécessaire.',
    dialogue: [
      'Voulez-vous voir comment fonctionne notre lampe automatique ?',
      'Oui, faut-il appuyer sur un bouton pour l’allumer ?',
      'Non. D’abord, le capteur détecte un mouvement.',
      'Et ensuite, que se passe-t-il ?',
      'La lampe s’allume pendant deux minutes. Sans mouvement, elle s’éteint.',
      'Quand je lis, je reste immobile. Est-ce que je vais me retrouver dans le noir ?',
      'En mode automatique, oui. Mais vous pouvez laisser la lumière allumée.',
      'Pouvez-vous me montrer comment faire ?',
      'Appuyez sur ce bouton pour passer en mode continu.',
      'Je comprends. Je choisirai ce mode pour lire tranquillement.',
    ],
  },
  'fle-b1-l13': {
    title: 'La bibliothèque va-t-elle fermer ?',
    people: [['La lectrice', 24, 31, 10, 53], ['Son voisin', 72, 32, 81, 43]],
    secondCue: 'J’ai consulté le site de la commune ce matin. Comparons nos informations.',
    challenge: 'Formulez ensemble un message qui corrige la rumeur et cite la source.',
    dialogue: [
      'On m’a envoyé un message sur la fermeture de la bibliothèque. Tu l’as vu ?',
      'Oui. Sais-tu de quand date ce message ?',
      'Non, il n’y a pas de date. Il parle d’une fermeture d’un mois.',
      'Sur le site de la commune, l’annonce de ce matin dit autre chose.',
      'Qu’est-ce que la commune a confirmé exactement ?',
      'Seule la salle de lecture sera fermée vendredi.',
      'Alors je pourrai quand même emprunter un livre ?',
      'Oui, le service de prêt restera ouvert.',
      'Je vais prévenir le groupe et joindre le lien vers l’annonce.',
      'Bonne idée. Précise la date pour éviter un nouveau malentendu.',
    ],
  },
  'fle-b1-l14': {
    title: 'La plantation au bord de la rivière',
    people: [['Le coordinateur', 25, 31, 10, 51], ['La bénévole', 70, 32, 68, 55]],
    secondCue: 'J’ai un vélo avec une remorque. De quoi aurez-vous besoin mercredi ?',
    challenge: 'La remorque ne peut transporter que deux outils par trajet. Organisez les livraisons.',
    dialogue: [
      'Samedi, nous avons planté douze arbres près de la rivière.',
      'Bravo ! Avez-vous pu terminer la plantation ?',
      'Non, le sol était trop sec pour les six derniers arbres.',
      'Vous allez devoir attendre la pluie ?',
      'La commune apportera de l’eau mercredi. Il nous manque deux personnes pour les outils.',
      'Je peux prendre les pelles et les gants dans ma remorque.',
      'Merci ! Pourrais-tu aussi transporter les arrosoirs ?',
      'Pas en même temps. Je demanderai à mon voisin de venir avec son vélo.',
      'Préviens-moi dès qu’il aura répondu. On se retrouve au dépôt à 9 h ?',
      'D’accord, je te confirme ce soir qui sera là mercredi.',
    ],
  },
  'fle-b1-l15': {
    title: 'Un jardin et des livraisons',
    people: [['L’habitante', 25, 31, 16, 43], ['Le commerçant', 74, 31, 91, 50]],
    secondCue: 'Comment mes fournisseurs vont-ils livrer le magasin si le jardin occupe toute la place ?',
    challenge: 'Un autre commerce demande une troisième place. Proposez un partage des horaires.',
    dialogue: [
      'J’aimerais vous présenter le projet de jardin partagé avant le vote de vendredi.',
      'Je suis intéressé, mais que deviendront les six places de stationnement ?',
      'La commune propose de les transformer en jardin pour que les voisins se rencontrent.',
      'Le matin, les camions doivent pouvoir décharger les marchandises près des magasins.',
      'De combien de places auriez-vous besoin ?',
      'Deux places suffiraient si elles étaient réservées aux livraisons le matin.',
      'On pourrait donc garder ces deux places et aménager le jardin sur les quatre autres.',
      'Cela me conviendrait. Comment faire respecter les horaires ?',
      'Demandons à la commune de poser un panneau avec les heures de livraison.',
      'D’accord. Présentons cette proposition ensemble vendredi.',
    ],
  },
}

export function rolePlayB1(topic: string, draw = 0) {
  const lesson = lessonB1(topic)
  if (!lesson) return
  const id = topic as keyof typeof games
  const game = games[id]
  const speakers = draw % 2 ? 'BA' : 'AB'
  const actors = game.people.map(([name, x, y, dotX, dotY], position) => {
    const role = game.rightStarts ? 1 - position : position
    return {
      name, x, y, dotX, dotY, letter: speakers[role], task: lesson.roles[role],
      steps: guides[id][role],
      cue: role === 0 ? game.dialogue[0] : game.secondCue,
    }
  })
  return {
    unit: topic, title: game.title, goal: lesson.goal, situation: lesson.document,
    src: game.image ?? '/lib/images/grammaire/fle/parcours/' + topic.slice(4) + '-oral.webp',
    actors, speakers, dialogue: game.dialogue, challenge: game.challenge,
  }
}
