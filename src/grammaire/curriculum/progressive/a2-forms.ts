import { completionBank, transformationBank, type Completion, type Transformation } from './bank'

const waysOfDoing = [
  ['La réponse est ___.', 'L’élève répond ___ pour que tout le monde comprenne.', 'claire', 'clairement', 'clairment'],
  ['L’eau est ___.', 'Ouvrez ___ le robinet pour éviter les éclaboussures.', 'douce', 'doucement', 'doucment'],
  ['La tortue est ___.', 'La tortue avance ___ près du bassin.', 'lente', 'lentement', 'lentment'],
  ['La livraison est ___.', 'En cas d’alarme, sortez ___ du bâtiment.', 'rapide', 'rapidement', 'rapidment'],
  ['La salle est ___.', 'Quand le bébé dort, les enfants jouent ___.', 'calme', 'calmement', 'calmment'],
  ['La remarque est ___.', 'Maya exprime ___ son désaccord, sans vexer son ami.', 'polie', 'poliment', 'polieusement'],
  ['Le passage du bus est ___.', 'Le bus passe ___ devant la gare.', 'régulier', 'régulièrement', 'régulierment'],
  ['Le message est ___.', 'L’organisateur répond ___, même quand il s’est trompé.', 'sincère', 'sincèrement', 'sincèrment'],
  ['La liste est ___.', 'Nora recopie ___ chaque nom sur la liste.', 'précise', 'précisément', 'précisement'],
  ['Amir est ___ avec les nouveaux élèves.', 'Amir les aide ___ à trouver la salle.', 'gentil', 'gentiment', 'gentillement'],
  ['Ma commande est ___.', 'Après le concert, la salle est ___ vide.', 'complète', 'complètement', 'complètment'],
  ['La démarche est ___.', 'Samir explique ___ chaque étape du formulaire.', 'simple', 'simplement', 'simplément'],
  ['Sa rencontre avec Lina est ___.', 'Samir a rencontré Lina ___ au club de sport.', 'récente', 'récemment', 'récentement'],
  ['Ce retard est ___.', 'Cet autobus arrive ___ en retard le vendredi.', 'fréquent', 'fréquemment', 'fréquentement'],
  ['Ce repos est ___.', 'Avant la randonnée, l’enfant a ___ dormi.', 'suffisant', 'suffisamment', 'suffisantement'],
  ['La technique est ___.', 'L’élève réussit ___ le dernier pli de l’origami.', 'facile', 'facilement', 'facilment'],
  ['Le cycliste est ___.', 'Le cycliste tourne ___ après avoir vérifié la route.', 'prudent', 'prudemment', 'prudentement'],
  ['Le choc est ___.', 'Le camion freine ___ devant la barrière.', 'violent', 'violemment', 'violentement'],
  ['Le technicien est ___.', 'La responsable vérifie ___ que le vélo est bien réglé.', 'attentif', 'attentivement', 'attentifment'],
  ['Leur séjour est ___.', 'Les familles attendent ___ le retour de la navette.', 'long', 'longuement', 'longment'],
  ['Ces oiseaux sont ___.', 'Les animaux passent ___ près de la maison.', 'rares', 'rarement', 'raresment'],
  ['Ce papier est ___.', 'Pour fermer le sachet, pincez ___ le bord.', 'léger', 'légèrement', 'légerment'],
  ['Cette tâche est ___.', 'Le nouveau logiciel classe ___ les photos.', 'automatique', 'automatiquement', 'automatiqument'],
  ['La correction est ___.', 'L’élève écrit ___ toutes les dates.', 'correcte', 'correctement', 'corrèctement'],
  ['Cet accueil est ___.', 'Les bénévoles accueillent ___ les familles au tournoi.', 'chaleureux', 'chaleureusement', 'chaleureuxment'],
] as const

const adverbs = completionBank({
  subtheme: 'adverbes-maniere', topic: 'gram-decrire', slug: 'adjectif-adverbe', level: 'A2', book: 'A2-B1', pages: '82–85', file: 'a2-forms',
  label: 'Choisir un adjectif ou un adverbe en -ment',
  objective: 'Distinguer ce qui décrit une personne ou une chose et ce qui précise comment une action se fait.',
}, 'Lisez la phrase.\nCherchez si le mot décrit une chose ou précise comment on agit.\nExemple\nLe dessin est précis. Lina dessine précisément.',
waysOfDoing.flatMap(([description, action, adjective, adverb, wrong]): Completion[] => [
  [description, adjective, `« ${adjective} » décrit le sujet. Un adjectif s’accorde avec ce qu’il décrit.`, [adverb, wrong]],
  [action, adverb, `« ${adverb} » précise comment l’action se fait. Un adverbe ne s’accorde pas.`, [adjective, wrong]],
]))

const durations = [
  ['Je fais des crêpes', 'je prépare toutes les crêpes', 'vingt minutes'],
  ['Les bénévoles montent le stand', 'les bénévoles terminent le montage du stand', 'une heure'],
  ['Le réparateur règle le vélo', 'le réparateur termine le réglage du vélo', 'quinze minutes'],
  ['Nina peint une étagère', 'Nina termine la peinture de l’étagère', 'trente minutes'],
  ['Vous rangez les livres', 'vous terminez le rangement des livres', 'dix minutes'],
  ['Les élèves plient leurs affiches', 'les élèves terminent de plier toutes les affiches', 'cinq minutes'],
  ['Notre groupe assemble le puzzle', 'notre groupe finit le puzzle', 'quarante minutes'],
  ['Sami apprend un couplet', 'Sami apprend tout le couplet', 'une demi-heure'],
  ['Lina trie les photos', 'Lina termine de trier les photos', 'un quart d’heure'],
  ['Le cuisinier prépare les légumes', 'le cuisinier termine la préparation des légumes', 'douze minutes'],
  ['Amir recopie le plan', 'Amir termine de recopier le plan', 'huit minutes'],
  ['Nous emballons les cadeaux', 'nous terminons d’emballer tous les cadeaux', 'vingt-cinq minutes'],
  ['Ma sœur coud un sac', 'ma sœur termine la couture du sac', 'deux heures'],
  ['Ma voisine dégage l’entrée', 'ma voisine termine de dégager l’entrée', 'dix-sept minutes'],
  ['L’équipe démonte les tables', 'l’équipe finit de démonter toutes les tables', 'quinze minutes'],
  ['Les enfants recopient les paroles', 'les enfants finissent de recopier la chanson', 'sept minutes'],
  ['Mina trace le parcours', 'Mina termine le tracé du parcours', 'six minutes'],
  ['Nora épluche les pommes', 'Nora finit d’éplucher toutes les pommes', 'neuf minutes'],
  ['Les agents nettoient le préau', 'les agents terminent le nettoyage du préau', 'une demi-heure'],
  ['Je classe les reçus', 'je termine de classer tous les reçus', 'treize minutes'],
] as const

const plans = [
  ['Le billet de train indique un retour le 6 août. Je pars le 1er août. Mon séjour est prévu ___ cinq jours.', 'cinq jours'],
  ['Le contrat commence en janvier et finit fin mars. L’équipe est engagée ___ trois mois.', 'trois mois'],
  ['La clé ouvre le casier jusqu’à samedi. Je le réserve ___ deux jours.', 'deux jours'],
  ['Son départ se fait en mai. Son retour est prévu en novembre. Elle part ___ six mois.', 'six mois'],
  ['Le bureau est disponible à partir de ce matin. Nous le louons ___ une semaine.', 'une semaine'],
  ['Le prêt du vélo se termine ce soir. On me le prête ___ une journée.', 'une journée'],
  ['Les travaux doivent durer du 1er au 15 avril. La rue est fermée ___ deux semaines.', 'deux semaines'],
  ['Les locataires arrivent en janvier et repartent en août. Ils signent un contrat ___ sept mois.', 'sept mois'],
  ['Son stage commence lundi et finit vendredi. Lina signe une convention ___ cinq jours.', 'cinq jours'],
  ['Le départ est prévu pour la rentrée. Le retour est prévu à la rentrée suivante. Sami part étudier ___ un an.', 'un an'],
] as const

const time = completionBank({
  subtheme: 'e3', topic: 'gram-temps', slug: 'temps-necessaire-duree', level: 'A2', book: 'A2-B1', pages: '80–81', file: 'a2-forms',
  label: 'Distinguer en, pendant et pour avec une durée',
  objective: 'Indiquer le temps nécessaire, la durée d’une action ou la durée prévue d’un engagement.',
}, 'Repérez ce que la durée indique.\nExemple\nJe fais le trajet en dix minutes. Je marche pendant dix minutes. Je pars pour dix jours.',
[
  ...durations.flatMap(([action, finished, length]): Completion[] => [
    [`Je parle du temps passé à faire cette action.\n${action} ___ ${length}.`, 'pendant',
      '« Pendant » indique combien de temps l’action dure.', ['en', 'depuis']],
    [`Je parle du temps nécessaire pour arriver au résultat.\n${finished[0]!.toUpperCase()}${finished.slice(1)} ___ ${length}.`, 'en',
      '« En » indique le temps nécessaire pour finir la tâche.', ['pendant', 'depuis']],
  ]),
  ...plans.map(([prompt, length]): Completion => [
    prompt, 'pour', `« Pour ${length} » annonce une durée prévue.`, ['en', 'depuis'],
  ]),
])

const pairs = [
  ['Lina', 'Amir', 'appelle {autre}', 's’appellent', 'nous appelons'],
  ['Nora', 'Zoé', 'salue {autre} à l’entrée', 'se saluent à l’entrée', 'nous saluons à l’entrée'],
  ['Théo', 'Jules', 'aide {autre} à porter les tables', 's’aident à porter les tables', 'nous aidons à porter les tables'],
  ['Mina', 'Emma', 'téléphone à {autre} le mercredi', 'se téléphonent le mercredi', 'nous téléphonons le mercredi'],
  ['Luc', 'Léon', 'écrit à {autre} le dimanche', 's’écrivent le dimanche', 'nous écrivons le dimanche'],
  ['Zoé', 'Nina', 'attend {autre} après la leçon', 's’attendent après la leçon', 'nous attendons après la leçon'],
  ['Sami', 'Léa', 'écoute {autre} pendant le débat', 's’écoutent pendant le débat', 'nous écoutons pendant le débat'],
  ['Maya', 'Élias', 'remercie {autre} pour la préparation', 'se remercient pour la préparation', 'nous remercions pour la préparation'],
  ['Manon', 'Mina', 'invite {autre} à une fête', 's’invitent à une fête', 'nous invitons à une fête'],
  ['Malik', 'Sami', 'conseille {autre} avant la course', 'se conseillent avant la course', 'nous conseillons avant la course'],
  ['Nina', 'Amir', 'retrouve {autre} devant la médiathèque', 'se retrouvent devant la médiathèque', 'nous retrouvons devant la médiathèque'],
  ['Jules', 'Emma', 'parle à {autre} après les cours', 'se parlent après les cours', 'nous parlons après les cours'],
  ['Léa', 'Nora', 'répond à {autre} par message', 'se répondent par message', 'nous répondons par message'],
  ['Théo', 'Mina', 'encourage {autre} pendant le match', 's’encouragent pendant le match', 'nous encourageons pendant le match'],
  ['Élias', 'Zoé', 'voit {autre} à la cantine', 'se voient à la cantine', 'nous voyons à la cantine'],
  ['Lina', 'Nina', 'félicite {autre} après la présentation', 'se félicitent après la présentation', 'nous félicitons après la présentation'],
  ['Sami', 'Maya', 'montre ses photos à {autre}', 'se montrent leurs photos', 'nous montrons nos photos'],
  ['Nora', 'Jade', 'envoie un dessin à {autre}', 's’envoient des dessins', 'nous envoyons des dessins'],
  ['Amir', 'Léon', 'prête un livre à {autre}', 'se prêtent des livres', 'nous prêtons des livres'],
  ['Emma', 'Léa', 'raconte une histoire à {autre}', 'se racontent des histoires', 'nous racontons des histoires'],
  ['Jules', 'Nina', 'pose une question à {autre}', 'se posent des questions', 'nous posons des questions'],
  ['Mina', 'Nora', 'demande des nouvelles à {autre}', 'se demandent des nouvelles', 'nous demandons des nouvelles'],
  ['Manon', 'Sami', 'donne rendez-vous à {autre} à midi', 'se donnent rendez-vous à midi', 'nous donnons rendez-vous à midi'],
  ['Luc', 'Zoé', 'offre un cadeau à {autre}', 's’offrent des cadeaux', 'nous offrons des cadeaux'],
  ['Maya', 'Léon', 'confie son secret à {autre}', 'se confient leurs secrets', 'nous confions nos secrets'],
] as const

const reciprocal = transformationBank({
  subtheme: 'd2', topic: 'gram-activite', slug: 'pronominaux-reciproques', level: 'A2', book: 'A2-B1', pages: '122–123', file: 'a2-forms',
  label: 'Dire que deux personnes font une action l’une pour l’autre',
  objective: 'Exprimer la réciprocité avec se, s’ et nous.',
}, 'Les deux personnes font la même action l’une pour l’autre.\nRéunissez les deux phrases.\nExemple\nNora aide Léo. Léo aide Nora. → Nora et Léo s’aident.',
pairs.flatMap(([first, second, action, thirdPerson, firstPerson]): Transformation[] => [
  [`${first} ${action.replace('{autre}', second)}.\n${second} ${action.replace('{autre}', first)}.`,
    `Commencez par « ${first} et ${second} ».`, `${first} et ${second} ${thirdPerson}.`,
    'Les deux personnes font l’action l’une pour l’autre. Employez « se » ou « s’ ».'],
  [`Vous êtes ${first}.\n${first} ${action.replace('{autre}', second)}.\n${second} ${action.replace('{autre}', first)}.`,
    'Parlez des deux personnes. Commencez par « Nous ».', `Nous ${firstPerson}.`,
    'Le premier « nous » est le sujet. Le second « nous » indique ici « l’un à l’autre ».'],
]))

const alternatives = [
  ['Mina', 'prend', 'le bus', 'le tram'], ['Les élèves', 'ouvrent', 'la porte', 'la fenêtre'],
  ['Sami', 'écoute', 'la radio', 'le podcast'], ['Nora', 'apporte', 'le gâteau', 'la boisson'],
  ['On', 'utilise', 'le bureau', 'la salle'], ['Les enfants', 'regardent', 'le film', 'le dessin animé'],
  ['Lina', 'porte', 'le manteau', 'l’écharpe'], ['Jade', 'achète', 'le pain', 'la salade'],
  ['Le gardien', 'surveille', 'l’entrée', 'le parking'], ['Amir', 'visite', 'la tour', 'le musée'],
  ['Vous', 'signez', 'la fiche', 'le formulaire'], ['Zoé', 'lit', 'le journal', 'la brochure'],
  ['Le club', 'propose', 'le cours du mardi', 'le cours du jeudi'], ['Nous', 'réservons', 'la salle A', 'la salle B'],
  ['Léa', 'commande', 'la soupe', 'la tarte'], ['Les voyageurs', 'prennent', 'le train de huit heures', 'le train de neuf heures'],
  ['Emma', 'range', 'les tasses', 'les verres'], ['L’équipe', 'prépare', 'les badges', 'les affiches'],
  ['Jules', 'envoie', 'la facture', 'le devis'], ['La classe', 'observe', 'les feuilles', 'les graines'],
  ['Maya', 'dessine', 'le cheval', 'le chat'], ['Théo', 'ouvre', 'le colis', 'le courrier'],
  ['Mina', 'goûte', 'le fromage', 'la confiture'], ['Les cyclistes', 'suivent', 'le chemin vert', 'le chemin bleu'],
  ['Nous', 'copions', 'les mots', 'les chiffres'],
] as const

const restriction = transformationBank({
  subtheme: 'a9', topic: 'gram-present', slug: 'ni-ni-ne-que', level: 'A2', book: 'A2-B1', pages: '154–155', file: 'a2-forms',
  label: 'Dire aucun des deux avec ni… ni ou seulement avec ne… que',
  objective: 'Distinguer une négation portant sur deux éléments et une restriction.',
}, 'Suivez la consigne sous la phrase.\n« Ni… ni » écarte les deux éléments.\n« Ne… que » signifie « seulement ».',
alternatives.flatMap(([subject, verb, first, second]): Transformation[] => {
  const ne = /^[aeiouéèêà]/iu.test(verb) ? 'n’' : 'ne '
  return [
    [`${subject} ${verb} ${first} et ${second}.`, 'Écartez les deux choix. Employez « ne… ni… ni ».', `${subject} ${ne}${verb} ni ${first} ni ${second}.`,
      'Placez « ni » devant chacun des deux éléments. Gardez les articles définis.'],
    [`${subject} ${verb} seulement ${second}.`, 'Remplacez « seulement » par « ne… que ».', `${subject} ${ne}${verb} que ${second}.`,
      `Placez « que » devant le seul élément retenu, « ${second} ».`],
  ]
}))

export const progressiveA2Forms = [adverbs, time, reciprocal, restriction]
