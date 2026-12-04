import type { SanteWritingDraft } from './authored-writing'

export const hygieneWritingDrafts: readonly (SanteWritingDraft & { slug: string })[] = [
  {
    "slug": "serviette-de-remplacement",
    "title": "Demander une serviette de remplacement",
    "email": {
      "a": "Accueil de l’hébergement",
      "objet": "Une serviette propre pour la chambre 12"
    },
    "prompt": "La serviette de votre chambre est tachée. Écrivez à l’accueil. Donnez le numéro de la chambre, expliquez le problème et demandez quand vous pouvez la remplacer.",
    "model": "Bonjour,\n\nJe suis dans la chambre 12. La serviette près du lavabo a une grande tache. Est-ce que je peux la remplacer à l’accueil ? Je suis dans la chambre jusqu’à 8 h 30, puis je reviens vers midi. Merci de me dire quand passer.\n\nSam"
  },
  {
    "slug": "lavabo-ferme",
    "title": "Afficher le chemin vers un lavabo ouvert",
    "prompt": "Le lavabo du rez-de-chaussée est fermé pour des travaux. Rédigez un avis. Indiquez la raison et la durée de la fermeture, le chemin vers l’autre lavabo et l’endroit où trouver du papier.",
    "model": "Le lavabo du rez-de-chaussée est fermé mardi matin pour des travaux. Prenez l’escalier près de l’entrée. Le lavabo de l’étage est à droite, derrière la porte bleue. Vous trouverez du savon près du robinet et du papier sur l’étagère."
  },
  {
    "slug": "seche-cheveux-partage",
    "title": "S’organiser pour utiliser le sèche-cheveux commun",
    "message": {
      "expediteur": "Jo",
      "sms_recu": "Il y a un seul sèche-cheveux pour nos deux chambres et je pars à 8 h. Quand est-ce que tu veux l’utiliser ?"
    },
    "prompt": "Répondez à Jo. Proposez un ordre, donnez l’heure où vous en aurez besoin et indiquez où remettre le sèche-cheveux après usage.",
    "model": "Salut Jo, tu peux l’utiliser en premier à 7 h 20. Je vais me laver les cheveux à 7 h 30 et j’en aurai besoin à 7 h 40. Quand tu as fini, pose le sèche-cheveux sur l’étagère du couloir, à côté de ma porte. Merci !"
  },
  {
    "slug": "echanger-un-flacon",
    "title": "Échanger un produit de toilette fermé",
    "email": {
      "a": "Service clients de la boutique",
      "objet": "Échange d’un flacon fermé"
    },
    "prompt": "Vous avez acheté un produit parfumé par erreur. Le flacon est fermé. Écrivez à la boutique. Donnez la date de l’achat, dites quel produit vous cherchez et demandez ce qu’il faut apporter pour l’échange.",
    "model": "Bonjour,\n\nJ’ai acheté un gel douche mardi dans votre boutique. Je voulais un gel sans parfum, mais j’ai pris le flacon à la lavande. Le flacon est encore fermé. Est-ce que je peux l’échanger samedi ? Dites-moi si je dois apporter le ticket ou autre chose.\n\nMerci, Lina"
  },
  {
    "slug": "affaires-de-pluie",
    "title": "Préparer ses affaires pour une sortie sous la pluie",
    "message": {
      "expediteur": "Éli",
      "sms_recu": "On va rentrer au centre après la sortie sous la pluie. J’ai préparé mes affaires de cours. Qu’est-ce que je prends pour me changer ?"
    },
    "prompt": "Répondez à Éli. Nommez deux affaires sèches à prendre, indiquez où mettre les vêtements mouillés et dites où se changer au retour.",
    "model": "Salut Éli, prends un tee-shirt sec et une paire de chaussettes. Mets-les dans un petit sac fermé. Prends un deuxième sac pour les vêtements mouillés. On pourra se changer dans le vestiaire du rez-de-chaussée avant le cours. Le bureau nous ouvrira la porte au retour."
  },
  {
    "slug": "verifier-le-placard",
    "title": "Transmettre l’état des produits au placard",
    "prompt": "Vous vérifiez les affaires de toilette du foyer. Écrivez une note. Donnez le nombre de flacons pleins et de serviettes propres, signalez le produit qui manque et dites où le demander.",
    "model": "Dans le placard, il reste trois flacons pleins de savon et six serviettes propres. Il n’y a plus de papier pour les mains. Les paquets vides sont près du lavabo. Demandez deux nouveaux paquets au bureau avant la pause de midi. Je vais les ranger ensuite."
  },
  {
    "slug": "un-banc-au-vestiaire",
    "title": "Proposer un banc au vestiaire",
    "email": {
      "a": "Responsable du centre sportif",
      "objet": "Un banc près des casiers"
    },
    "prompt": "Vous souhaitez vous asseoir pour changer de chaussures. Écrivez au centre. Donnez l’endroit où vous vous changez, proposez un emplacement pour le banc et dites à qui il peut servir.",
    "model": "Bonjour,\n\nNous changeons de chaussures devant les casiers du hall. Il n’y a pas de siège près de cette porte. Est-ce qu’on peut ajouter un petit banc contre le mur ? Il peut servir aux personnes qui doivent s’asseoir pour se changer.\n\nMerci, Malo"
  },
  {
    "slug": "routine-avant-le-depart",
    "title": "Expliquer une routine avant un départ tôt",
    "prompt": "Votre classe prépare une sortie avec un départ à 7 h. Rédigez un petit texte pour le groupe. Dites quelles affaires de toilette préparer la veille et dans quel ordre vous les utilisez le matin.",
    "model": "La veille, je prépare ma serviette, mon savon et ma brosse à dents. Je laisse ma trousse ouverte près du lavabo. Le matin, je me lave le visage et je m’habille. Après le petit-déjeuner, je me brosse les dents. Enfin, je ferme la trousse avant de partir."
  },
  {
    "slug": "rendre-le-materiel",
    "title": "Organiser le retour du nécessaire de toilette",
    "message": {
      "expediteur": "Léa",
      "sms_recu": "J’ai utilisé le miroir et le peigne que le foyer nous a prêtés. Le bureau est fermé cet après-midi. Où est-ce que je les rends ?"
    },
    "prompt": "Répondez à Léa. Donnez un lieu de dépôt, dites comment emballer les deux objets et proposez un autre moment pour les remettre en main propre.",
    "model": "Salut Léa, mets le miroir dans sa pochette et place le peigne dans le petit sac. Tu peux déposer les deux objets dans la boîte près du bureau. Si tu préfères les rendre à quelqu’un, le bureau rouvre demain à 9 h. Je peux passer avec toi."
  },
  {
    "slug": "boite-a-savon-perdue",
    "title": "Décrire une boîte à savon perdue",
    "prompt": "Vous avez perdu votre boîte à savon à la piscine. Rédigez une fiche pour les objets trouvés. Décrivez sa couleur et sa forme. Donnez le lieu et l’heure de la perte, puis précisez quand vous pouvez la récupérer.",
    "model": "Je cherche une petite boîte à savon verte. Elle est ronde et son couvercle est blanc. Je l’ai vue mardi vers 17 h sur le banc du vestiaire. Je peux venir mercredi après les cours ou jeudi avant midi. Merci de la garder au bureau."
  },
  {
    "slug": "changer-le-creneau-lessive",
    "title": "Décaler une lessive partagée",
    "message": {
      "expediteur": "Yara",
      "sms_recu": "On a réservé la machine à 16 h, mais la réunion va finir à 16 h 30. Tu peux me proposer une solution ?"
    },
    "prompt": "Répondez à Yara. Expliquez comment changer l’horaire, proposez un moment et répartissez ce que chacun doit préparer.",
    "model": "Salut Yara, je vais effacer notre réservation de 16 h et écrire nos noms à 17 h. Prépare le sac avec les serviettes, et je prends le produit de lavage. On fait une seule machine après la réunion. Si le créneau est déjà pris, je t’envoie un message."
  },
  {
    "slug": "conseiller-une-trousse",
    "title": "Conseiller un camarade qui prépare sa trousse",
    "prompt": "Un camarade part en voyage avec la classe. Rédigez un conseil pour ranger sa trousse de toilette. Dites ce qui va dans la trousse, puis où placer un flacon et une serviette humide. Expliquez pourquoi.",
    "model": "Mets la brosse à dents et le peigne dans la trousse. Ferme bien le flacon de savon et mets-le dans un petit sachet pour garder les autres affaires sèches. Place la serviette humide dans un autre sac. Tu pourras la sortir et la faire sécher en arrivant."
  },
  {
    "slug": "panier-de-secours",
    "title": "Proposer une réserve de matériel au club",
    "email": {
      "a": "Comité du club",
      "objet": "Matériel de toilette au vestiaire"
    },
    "prompt": "Certaines personnes oublient leurs affaires de toilette après le sport. Écrivez au club. Proposez deux objets à mettre en réserve et un lieu de rangement. Demandez qui peut renouveler la réserve.",
    "model": "Bonjour,\n\nPlusieurs élèves ont oublié leur savon après le sport. Je propose de mettre des savons neufs et du papier pour les mains dans un panier au bureau. On peut prendre un objet en cas d’oubli. Qui peut remplir le panier chaque semaine ?\n\nMerci, Alex"
  }
]
