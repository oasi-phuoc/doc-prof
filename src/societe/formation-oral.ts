import { societeA2Oral, type SocieteA2Scene } from './a2-oral'

const scenes: readonly SocieteA2Scene[] = [
  {
    id: 'stage-atelier', titre: 'Préparer sa première matinée à l’atelier', image: 'societe/po/a2/formation-stage-atelier.webp',
    description: 'Un stagiaire parle avec une formatrice près de l’établi. Elle lui montre des gants et des lunettes de protection.',
    lieu: 'dans un atelier de formation', candidat: 'un stagiaire qui arrive pour la première fois', interlocuteur: 'la formatrice',
    tache: 'vérifier la tenue nécessaire et demander ce que vous pourrez observer avant de commencer',
    dialogue: [
      ['Bonjour, avez-vous apporté des chaussures fermées ?', 'Oui. Faut-il apporter aussi mes propres gants pour la prochaine fois ?'],
      ['Nous prêtons les gants et les lunettes pour la visite.', 'Merci. Est-ce que je peux commencer par observer un apprenti afin de comprendre ce que je dois faire ?'],
    ],
  },
  {
    id: 'amenagement-examen', titre: 'Demander des consignes écrites avant un examen', image: 'societe/po/a2/formation-amenagement-examen.webp',
    description: 'Au bureau d’accueil, un homme présente une feuille à une candidate, qui pose une question en regardant le document.',
    lieu: 'à l’accueil des évaluations', candidat: 'une candidate qui souhaite des consignes écrites', interlocuteur: 'l’employé de l’accueil',
    tache: 'expliquer pourquoi vous avez besoin des consignes sur papier et vérifier quand vous pourrez les lire',
    dialogue: [
      ['Voici la feuille préparée pour votre groupe. Vous avez une question ?', 'Oui. J’entends mal les annonces dans la salle. Est-ce que toutes les indications sont écrites ici ?'],
      ['Oui, vous pourrez les lire avant le début.', 'Merci. Puis-je poser une question à l’examinatrice s’il y a quelque chose que je ne comprends pas ?'],
    ],
  },
  {
    id: 'reorientation', titre: 'Reprendre une formation après le travail', image: 'societe/po/a2/formation-reorientation.webp',
    description: 'Une personne et un conseiller sont assis à un bureau. Ils regardent deux horaires et comparent les créneaux.',
    lieu: 'au service d’orientation', candidat: 'une personne qui travaille la journée', interlocuteur: 'le conseiller',
    tache: 'expliquer votre projet et comparer deux horaires en tenant compte de votre emploi',
    dialogue: [
      ['Vous cherchez quel type de formation ?', 'J’aimerais me former à la gestion de stock. Je travaille jusqu’à 17 h les jours de semaine.'],
      ['Vous pouvez suivre un cycle le jeudi à 18 h 30 ou le samedi matin.', 'Je préfère le jeudi. Est-ce qu’on peut rattraper une séance si je dois rester plus tard au travail ?'],
    ],
  },
  {
    id: 'projet-groupe', titre: 'Répartir le temps de parole du groupe', image: 'societe/po/a2/formation-projet-groupe.webp',
    description: 'Trois adultes discutent autour d’une table. Devant eux, des feuilles et un cahier permettent de préparer leur présentation.',
    lieu: 'en classe, pendant la préparation d’un exposé', candidat: 'une personne du groupe', interlocuteur: 'une autre personne du groupe',
    tache: 'choisir votre partie, convenir d’une durée et proposer une répétition',
    dialogue: [
      ['Il reste l’introduction et la conclusion. Tu prends laquelle ?', 'Je préfère l’introduction. Je peux annoncer les deux idées du groupe en une minute.'],
      ['D’accord. Je m’occupe de la conclusion.', 'Mardi à la pause, est-ce qu’on peut répéter et vérifier qu’on ne dépasse pas cinq minutes ?'],
    ],
  },
  {
    id: 'rdv-famille', titre: 'Aborder une difficulté de lecture avec l’enseignant', image: 'societe/po/a2/formation-rdv-famille.webp',
    description: 'Un enseignant présente un cahier à une mère et à son enfant. Ils parlent autour d’une table dans la classe.',
    lieu: 'à l’école après les cours', candidat: 'un parent venu avec son enfant', interlocuteur: 'l’enseignant',
    tache: 'décrire un obstacle à la maison, demander une idée d’exercice et proposer un prochain échange',
    dialogue: [
      ['Comment se passe la lecture à la maison ?', 'Il lit volontiers, mais il ne sait pas toujours raconter le passage. Quel exercice simple peut-on essayer ?'],
      ['Après chaque petite page, demandez-lui de dire qui parle et ce qui se passe.', 'Nous allons essayer. Pourrions-nous refaire le point dans deux semaines ?'],
    ],
  },
  {
    id: 'entretien-stage', titre: 'Se présenter pour obtenir un stage de découverte', image: 'tcf/co/scenes/grammaire/a2-185-entretien-professionnel.webp',
    description: 'Deux personnes sont assises de part et d’autre d’une table lors d’un entretien.',
    lieu: 'dans le bureau d’une entreprise formatrice', candidat: 'une personne qui cherche un stage de découverte', interlocuteur: 'la responsable du recrutement',
    tache: 'expliquer votre motivation, donner vos disponibilités et demander comment la candidature sera traitée',
    dialogue: [
      ['Pourquoi voulez-vous faire ce stage ?', 'J’aimerais découvrir le métier avant de choisir une formation. Je suis disponible deux jours la semaine prochaine.'],
      ['Nous répondons aux demandes vendredi.', 'Merci. Est-ce que vous souhaitez une courte lettre de motivation ou seulement mon CV ?'],
    ],
  },
  {
    id: 'partie-pratique', titre: 'Comprendre la partie pratique d’un parcours', image: 'grammaire/communication/k2-09-une-femme-montre-une-brochure-de-formation.webp',
    description: 'Une personne montre une brochure à un petit groupe autour d’une table.',
    lieu: 'à une rencontre sur les métiers', candidat: 'une personne qui découvre une formation', interlocuteur: 'la conseillère',
    tache: 'demander où se passent les exercices pratiques et comment découvrir un atelier avant votre choix',
    dialogue: [
      ['Voici les différentes parties de la formation.', 'Je vois une journée de pratique. Se passe-t-elle en entreprise ou dans les ateliers du centre ?'],
      ['Les premières activités se déroulent au centre.', 'Merci. Peut-on venir voir un atelier avant de choisir cette formation ?'],
    ],
  },
  {
    id: 'retour-expose', titre: 'Demander un retour après une répétition', image: 'tcf/co/scenes/delf-actif/scenario-aide-expose.png',
    description: 'Une personne en fauteuil est à une table avec un dossier. Une autre personne se penche pour l’aider.',
    lieu: 'dans une salle de cours', candidat: 'une personne qui prépare un exposé avec son dossier', interlocuteur: 'une enseignante',
    tache: 'demander ce qui mérite d’être clarifié dans votre introduction et expliquer le changement que vous ferez',
    dialogue: [
      ['Tu as préparé ton introduction ?', 'Oui, mais je ne sais pas si elle est claire. Pourriez-vous me dire ce qui manque ?'],
      ['Commence par expliquer pourquoi tu as choisi le sujet.', 'D’accord. Je vais ajouter une phrase sur ce choix et je pourrai vous relire le début demain.'],
    ],
  },
  {
    id: 'trouver-salle-cours', titre: 'Trouver la nouvelle salle de cours', image: 'tcf/co/scenes/ecole/chercher-une-salle.webp',
    description: 'Deux personnes discutent dans un couloir. L’une indique un numéro de salle sur le mur.',
    lieu: 'dans le couloir d’un centre de cours', candidat: 'un élève qui découvre le bâtiment', interlocuteur: 'une personne qui connaît le couloir',
    tache: 'vérifier le numéro et l’étage de la nouvelle salle et demander comment reconnaître votre groupe',
    dialogue: [
      ['Vous cherchez une salle ?', 'Oui, notre salle a changé. Le message dit 33. C’est bien à cet étage ?'],
      ['Oui, la salle 33 est au bout du couloir.', 'Merci. Est-ce que le nom du groupe est aussi affiché sur la porte ?'],
    ],
  },
  {
    id: 'corriger-dossier', titre: 'Faire corriger son nom dans un dossier', image: 'grammaire/communication/i4-01-une-femme-remet-un-dossier-au-secretariat.webp',
    description: 'Une personne remet des documents à un employé devant le comptoir du secrétariat.',
    lieu: 'devant le comptoir du secrétariat', candidat: 'une élève dont le nom est mal écrit', interlocuteur: 'la personne qui reçoit les dossiers',
    tache: 'montrer l’erreur et demander une confirmation avant de faire imprimer l’attestation',
    dialogue: [
      ['Bonjour, que voulez-vous changer dans votre dossier ?', 'Il manque une lettre à la fin de mon nom. Sur la pièce d’identité, vous voyez l’orthographe correcte.'],
      ['D’accord, je corrige votre fiche.', 'Merci. Pourriez-vous me montrer le nouveau nom avant de préparer l’attestation ?'],
    ],
  },
  {
    id: 'ordre-devoir', titre: 'Faire préciser les étapes d’un devoir', image: 'tcf/co/scenes/ecole/28-ecole-demander-explication-devoir.webp',
    description: 'Une élève lève la main puis échange avec une enseignante près d’un manuel ouvert. D’autres personnes travaillent en classe.',
    lieu: 'dans la classe', candidat: 'une élève qui hésite sur l’ordre des étapes', interlocuteur: 'l’enseignante',
    tache: 'dire ce que vous avez compris, faire préciser ce qui reste à faire et vérifier quand rendre le devoir',
    dialogue: [
      ['Où en es-tu dans le travail ?', 'J’ai lu le texte. Est-ce que je réponds aux trois questions avant d’écrire le résumé ?'],
      ['Oui, les questions t’aident à préparer le résumé.', 'D’accord. Est-ce qu’on rend les réponses et le résumé jeudi, ou seulement le résumé ?'],
    ],
  },
  {
    id: 'revision-enseignante', titre: 'Choisir une façon de réviser avec son enseignante', image: 'tcf/co/scenes/reprises/dialogue-b1-revisions-deux-interlocuteurs.png',
    description: 'Une enseignante et un élève discutent devant le tableau. Un livre est ouvert sur le bureau.',
    lieu: 'dans la classe après le cours', candidat: 'un élève qui révise pour l’évaluation', interlocuteur: 'votre enseignante',
    tache: 'expliquer quel point vous devez revoir et demander comment vérifier vos réponses en travaillant seul',
    dialogue: [
      ['Quel point veux-tu revoir avant l’évaluation ?', 'Je confonds encore « depuis » et « pendant ». Quel exercice puis-je refaire à la maison ?'],
      ['Relis les exemples, puis essaie le deuxième exercice du cahier.', 'D’accord. Où est-ce que je trouverai les réponses pour vérifier mon travail ?'],
    ],
  },
  {
    id: 'accueil-eleve', titre: 'Accueillir une nouvelle élève dans son groupe', image: 'tcf/co/scenes/reprises/dialogue-anissa-presentee-par-enseignante.png',
    description: 'Une enseignante présente une personne au groupe. Une autre élève reste assise à côté.',
    lieu: 'au début d’un cours', candidat: 'une personne du groupe qui accueille la nouvelle élève', interlocuteur: 'la nouvelle élève',
    tache: 'vous présenter, proposer une place et expliquer où retrouver le travail fait en classe',
    dialogue: [
      ['Bonjour, je viens d’arriver. Je peux m’asseoir ici ?', 'Oui, bienvenue. Je m’appelle Jade. Cette place est libre et nous travaillons souvent par deux.'],
      ['Merci. Où puis-je voir ce que vous avez fait hier ?', 'Je peux te montrer mon cahier à la pause. Le résumé est aussi dans la rubrique Travaux.'],
    ],
  },
  {
    id: 'premieres-taches', titre: 'Expliquer les premières tâches à une recrue', image: 'tcf/co/scenes/travail/formation.webp',
    description: 'Un adulte debout accueille une personne qui arrive près d’une table où travaille un groupe.',
    lieu: 'pendant une prise de poste accompagnée', candidat: 'une personne chargée d’accueillir un nouveau stagiaire', interlocuteur: 'le nouveau stagiaire',
    tache: 'indiquer par quoi commencer et expliquer quand et à qui demander de l’aide',
    dialogue: [
      ['Bonjour. Est-ce que je dois commencer tout de suite ?', 'D’abord, installez-vous à cette table et lisez la fiche. Ensuite, vous préparerez un exemple avec moi.'],
      ['Et si je ne comprends pas un point de la fiche ?', 'Notez votre question, puis montrez-la-moi quand je passe devant la table.'],
    ],
  },
  {
    id: 'prix-sortie', titre: 'Vérifier les conditions d’une sortie de classe', image: 'tcf/co/scenes/ecole/51-ecole-combien-coute-la-sortie-au-musee.webp',
    description: 'Une élève parle avec une enseignante qui lui montre un document sur le bureau.',
    lieu: 'après le cours', candidat: 'une élève qui prépare la sortie au musée', interlocuteur: 'l’enseignante',
    tache: 'demander ce qui est compris dans le prix et vérifier ce que vous devez apporter',
    dialogue: [
      ['Tu as une question sur la sortie ?', 'Oui. Est-ce que le prix annoncé couvre l’entrée du musée et l’atelier de dessin ?'],
      ['Oui, les deux sont compris. On part à pied.', 'Merci. Est-ce que je dois apporter un carnet ou est-ce que le musée fournit le papier ?'],
    ],
  },
  {
    id: 'livre-source', titre: 'Choisir un document pour préparer un exposé', image: 'grammaire/communication/f3-07-deux-femmes-consultent-un-catalogue-a-la-bibliotheque.webp',
    description: 'Deux personnes comparent des documents près des livres de la bibliothèque.',
    lieu: 'à la bibliothèque du centre', candidat: 'une élève qui cherche une source pour son exposé', interlocuteur: 'une personne de la bibliothèque',
    tache: 'expliquer votre sujet, demander un document au bon niveau et vérifier si vous pouvez en citer un passage',
    dialogue: [
      ['Sur quel sujet travaillez-vous ?', 'Je prépare un exposé sur les Alpes. Je cherche un petit document avec un dessin et des mots simples.'],
      ['Ces deux livres en parlent. Le plus court commence ici.', 'Merci. Puis-je lire un court passage à la classe si j’indique le titre et la page ?'],
    ],
  },
  {
    id: 'recap-atelier', titre: 'Demander un récapitulatif après une démonstration', image: 'grammaire/communication/f10-06-un-adulte-ecoute-une-formatrice-dans-une-salle-de-cours.webp',
    description: 'Une formatrice parle devant des adultes assis avec leurs supports de cours.',
    lieu: 'dans un cours pour adultes', candidat: 'un participant qui n’a pas noté une étape', interlocuteur: 'la formatrice',
    tache: 'nommer l’étape manquante et vérifier comment retrouver la démonstration avant le prochain cours',
    dialogue: [
      ['Est-ce que la démonstration était claire pour vous ?', 'J’ai noté comment ouvrir le tableau, mais je n’ai pas noté où ranger les résultats. Pourriez-vous répéter cette étape ?'],
      ['On les enregistre dans le dossier du groupe. Je laisserai une courte fiche.', 'Merci, je la relirai avant la prochaine séance et je pourrai refaire l’exercice.'],
    ],
  },
  {
    id: 'manuels-groupes', titre: 'Aider à distribuer les manuels de deux groupes', image: 'tcf/co/scenes/ecole/professeure-avec-des-livres.webp',
    description: 'Une enseignante arrive dans le couloir avec plusieurs livres. Des élèves l’attendent près de la porte.',
    lieu: 'dans le couloir avant le cours', candidat: 'un élève qui propose son aide', interlocuteur: 'l’enseignante',
    tache: 'proposer de porter des livres et vérifier à quel groupe remettre chaque pile',
    dialogue: [
      ['Bonjour ! J’ai les livres pour les deux groupes.', 'Je peux vous aider à en porter. Les livres du dessus sont pour notre groupe ?'],
      ['Oui. Les autres vont dans la salle d’à côté.', 'Entendu. Je pose les nôtres au fond de la classe et j’apporte l’autre pile à la salle voisine.'],
    ],
  },
]

export function formationOral(theme: string) {
  return societeA2Oral('formation', theme, scenes)
}
