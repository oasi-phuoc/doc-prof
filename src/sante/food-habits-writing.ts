import type { SanteWritingDraft } from './authored-writing'

export const foodHabitsWritingDrafts: readonly (SanteWritingDraft & { slug: string })[] = [
  {
    "slug": "pain-du-petit-dejeuner",
    "title": "Réserver le pain du petit-déjeuner de groupe",
    "email": {
      "a": "Boulangerie du quartier",
      "objet": "Réservation de pain pour vendredi"
    },
    "prompt": "Votre groupe organise un petit-déjeuner vendredi. Écrivez à la boulangerie. Précisez le nombre de personnes et les deux sortes de pain souhaitées. Demandez le prix et proposez une heure pour passer.",
    "model": "Bonjour,\n\nNous sommes huit pour le petit-déjeuner de vendredi. J’aimerais réserver un pain complet et un pain aux graines, tous les deux en tranches. Pouvez-vous me donner le prix total ? Je peux venir chercher les pains vendredi vers 7 h 45.\n\nMerci, Yuna"
  },
  {
    "slug": "repas-decale-par-la-visite",
    "title": "Décaler le repas pendant une visite",
    "message": {
      "expediteur": "Alma",
      "sms_recu": "Le musée a déplacé notre visite à 12 h 30. Nous devions manger à 12 h 15. Qu’est-ce qu’on change ?"
    },
    "prompt": "Répondez à Alma. Proposez une autre heure et un lieu proche. Dites ce que chacun peut prévoir s’il a faim avant la visite.",
    "model": "Salut Alma, je propose de manger après la visite, vers 14 h. On peut aller aux tables du parc derrière le musée. Si quelqu’un a faim avant, il peut prendre un petit fruit à midi. Je vais envoyer le nouvel horaire au groupe."
  },
  {
    "slug": "recette-coupe-de-fruits",
    "title": "Écrire une recette de coupe de fruits",
    "prompt": "Rédigez une recette courte pour deux personnes avec des fruits et du yaourt. Indiquez les quantités, donnez l’ordre des étapes et proposez un fruit de remplacement.",
    "model": "Pour deux personnes, prenez une pomme, une banane et deux yaourts nature. Lavez la pomme et coupez-la en morceaux. Pelez et coupez la banane. Répartissez les fruits dans deux bols et ajoutez le yaourt. Si vous n’avez pas de pomme, prenez une poire."
  },
  {
    "slug": "demander-un-ticket",
    "title": "Demander un ticket pour les repas du groupe",
    "email": {
      "a": "Comptoir de la cantine",
      "objet": "Un ticket pour les repas de mardi"
    },
    "prompt": "Vous avez payé des repas pour votre groupe. Le ticket est illisible. Écrivez au comptoir. Donnez l’heure, les achats et le montant. Demandez un nouveau ticket pour le secrétariat.",
    "model": "Bonjour,\n\nMardi vers 12 h 15, j’ai payé trois menus à 8 francs. Le ticket de 24 francs est illisible. Pouvez-vous préparer un autre ticket ? Je dois le donner au secrétariat du centre. Je peux le récupérer demain après les cours.\n\nMerci, Issa"
  },
  {
    "slug": "point-deau-du-tournoi",
    "title": "Annoncer où prendre de l’eau au tournoi",
    "prompt": "Rédigez une affiche pour le tournoi. Indiquez où remplir sa gourde, les horaires et une solution pour les personnes sans gourde. Dites où déposer le gobelet utilisé.",
    "model": "De 9 h à 16 h, remplissez votre gourde à la fontaine près du terrain 1. Si vous avez oublié votre gourde, demandez un gobelet au stand de l’accueil. Un bac se trouve à côté de la fontaine. Déposez-y le gobelet quand vous avez fini."
  },
  {
    "slug": "sac-de-repas-incomplet",
    "title": "Signaler un sac de repas incomplet",
    "message": {
      "expediteur": "Équipe de retrait",
      "sms_recu": "Merci pour votre commande. Vérifiez votre sac avant de quitter l’accueil. Vous pouvez nous écrire ici."
    },
    "prompt": "Répondez à l’équipe. Précisez ce que vous avez reçu et ce qui manque. Demandez de préparer l’élément manquant et dites quand vous repasserez.",
    "model": "Bonjour, j’ai reçu deux salades et trois petits pains dans le sac du groupe B. Il manque une salade. Pouvez-vous la mettre de côté ? Je suis encore dans la salle 4 et je peux revenir au comptoir dans dix minutes. Je garderai le ticket avec moi. Merci !"
  },
  {
    "slug": "inviter-a-pique-niquer",
    "title": "Inviter des camarades à un pique-nique",
    "prompt": "Rédigez une invitation pour un pique-nique. Donnez l’heure et le lieu. Dites ce que vous apportez et ce que chacun peut prendre. Prévoyez une solution en cas de pluie.",
    "model": "Vendredi, retrouvons-nous à 12 h 15 près des tables du jardin. J’apporte du pain et une salade de carottes. Vous pouvez prendre un fruit ou autre chose à partager. Prenez aussi votre gourde. S’il pleut, nous mangerons dans la salle commune devant le jardin."
  },
  {
    "slug": "bilan-des-achats",
    "title": "Faire le point sur les achats du foyer",
    "prompt": "Avant les courses, écrivez une note. Dites quels produits restent, expliquez ce qui manque pour six personnes et indiquez ce qu’il faut acheter en premier.",
    "model": "Il reste une boîte de riz et deux bouteilles d’eau. Nous sommes six pour le repas. Il nous manque quatre fruits et de quoi préparer une salade. Prenez d’abord de la salade et des tomates, car nous avons déjà le riz. Achetez les fruits si le budget le permet."
  },
  {
    "slug": "ingredients-de-la-compote",
    "title": "Demander la liste des ingrédients d’un dessert",
    "email": {
      "a": "Équipe de la cuisine du foyer",
      "objet": "Ingrédients de la compote de vendredi"
    },
    "prompt": "Vous voulez savoir ce que contient le dessert de vendredi. Présentez le plat, demandez deux précisions et proposez une solution si vous préférez un dessert simple.",
    "model": "Bonjour,\n\nVendredi, le menu propose une compote avec une garniture. Pouvez-vous me dire quels fruits sont dans la compote et ce qu’il y a sur le dessus ? Je préfère parfois un fruit entier. Est-ce qu’il est possible de demander une pomme au comptoir ?\n\nMerci, Max"
  },
  {
    "slug": "repartir-la-preparation",
    "title": "Répartir les tâches avant le repas",
    "message": {
      "expediteur": "Noa",
      "sms_recu": "Nous avons trente minutes pour préparer le repas à trois. Il faut laver les légumes, couper le pain et mettre la table. Comment on s’organise ?"
    },
    "prompt": "Répondez à Noa. Répartissez les trois tâches, dites ce que vous ferez ensuite et demandez à quelle heure le groupe se retrouve.",
    "model": "Salut Noa, tu peux laver les légumes pendant que Léa prépare la table. Je vais couper le pain et le poser dans le panier. Après, je viens t’aider à mettre les légumes dans le plat. Est-ce que tout le monde peut venir en cuisine à 11 h 30 ?"
  },
  {
    "slug": "avis-sur-le-kiosque",
    "title": "Donner un avis sur le kiosque du matin",
    "prompt": "Le kiosque demande un avis écrit après une semaine d’essai. Décrivez une chose que vous avez appréciée et une difficulté. Proposez un changement pour les personnes qui arrivent juste avant le cours.",
    "model": "J’ai aimé pouvoir choisir un fruit avec mon petit pain. Je suis venu jeudi peu avant le cours et j’ai attendu longtemps pour payer. Je propose une petite file pour les sachets déjà préparés. Les personnes pressées pourront les prendre et laisser le comptoir libre pour les autres."
  }
]
