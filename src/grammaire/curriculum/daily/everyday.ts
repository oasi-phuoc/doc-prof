import { illustratedReading, type Document } from './bank'

const skills = [
  ['Les trajets', 'theorie/plan-de-deux-lignes-de-bus', 'lire un plan de bus', 'le réseau de bus', 'où se trouve l’arrêt'],
  ['La cuisine', 'theorie/commencer-a-preparer-le-repas', 'préparer un repas simple', 'un bon livre de recettes', 'combien de temps dure la cuisson'],
  ['Le vélo', 'theorie/laver-le-velo', 'réparer un vélo', 'un atelier de réparation', 'quand l’atelier ouvre'],
  ['Un nouvel emploi', 'theorie/indiquer-qui-travaille-dans-un-atelier', 'utiliser cette machine', 'la responsable de l’atelier', 'comment la machine démarre'],
  ['La médiathèque', 'theorie/comparer-deux-piles-de-livres', 'choisir des livres pour débutants', 'la bibliothécaire', 'quel rayon contient les livres faciles'],
  ['Le marché', 'theorie/peser-les-pommes-au-marche', 'peser les fruits', 'les vendeurs du marché', 'quel jour le marché a lieu'],
  ['Le courrier', 'theorie/entrer-a-la-poste-avec-une-lettre', 'envoyer un colis', 'le bureau de poste du quartier', 'à quelle heure le bureau ferme'],
  ['Les cours', 'theorie/detourees/parler-en-francais', 'lire une consigne en français', 'la formatrice', 'où commence le prochain cours'],
  ['La gare', 'theorie/montrer-son-billet-au-controleur', 'acheter un billet en ligne', 'les lignes de train de la région', 'de quel quai part le train'],
  ['L’invitation', 'theorie/prevoir-de-cuisiner-ensemble', 'préparer le dessert', 'la personne qui organise le repas', 'ce qu’il faut apporter'],
] as const

const know = illustratedReading({
  topic: 'gram-present', subtheme: 're-oir', level: 'A2', title: 'Distinguer savoir et connaître',
  objective: 'Observer le groupe après le verbe et choisir une forme au présent.',
  reference: 'La grammaire au quotidien A2, fiche 27 (p. 122–128). Situations originales.',
}, skills.flatMap(([title, image, skill, noun, fact]): Document[] => {
  const can = `Je sais ${skill}.`
  const subject = `Je connais ${noun}.`
  const info = `Vous savez ${fact} ?`
  return [
    [title, image, `${can}\n${subject}`,
      ['Dans la phrase qui parle d’une capacité, quel verbe est conjugué ?', 'sais', can, '« Savoir » suivi d’un infinitif exprime une capacité.', 'connais', 'sait'],
      ['Recopiez les mots après « je connais ».', noun, subject, 'Ici, « connaître » est suivi d’un groupe avec un nom.'],
      ['Réécrivez la deuxième phrase avec « Nous ».', `Nous connaissons ${noun}.`, subject, 'Avec « nous », on écrit « connaissons ».']],
    [title, image, `${info}\n— Oui, je le sais.`,
      ['Quel verbe permet de demander cette information ?', 'savoir', info, 'La question introduit une information à l’aide de « savoir ».', 'connaître', 'pouvoir'],
      ['Recopiez les mots qui disent quelle information est demandée.', fact, fact, 'Ces mots viennent après « vous savez ».'],
      ['Posez la même question en commençant par « Tu ».', `Tu sais ${fact} ?`, info, 'Avec « tu », on écrit « sais ».']],
  ]
}))

const routines = [
  ['Le réveil', 'theorie/se-lever-seule-le-matin', 'lever', 'à sept heures', 'tôt le samedi'],
  ['Le lavabo', 'theorie/se-laver-le-visage-au-lavabo', 'laver', 'le visage', 'les mains avant le repas'],
  ['Le miroir', 'theorie/kenza-se-prepare-devant-le-miroir', 'préparer', 'avant de partir', 'dans la salle de bain'],
  ['La fin du cours', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'dépêcher', 'pour ranger les cahiers', 'pour prendre le bus'],
  ['Le retour', 'theorie/rester-sur-le-banc', 'reposer', 'sur le banc', 'après la marche'],
  ['La balade', 'theorie/marcher-avec-son-ami', 'promener', 'près de la gare', 'le dimanche'],
  ['Le repas', 'theorie/preparer-le-repas-de-ce-soir', 'présenter', 'avant le repas du soir', 'aux invités'],
  ['Le matin', 'theorie/se-lever-a-deux-le-matin', 'réveiller', 'en même temps', 'avant huit heures'],
  ['Le quartier', 'theorie/parler-a-samir-devant-le-centre', 'retourner', 'devant le centre', 'en entendant une voix'],
  ['La gare', 'theorie/attendre-a-deux-devant-la-gare', 'renseigner', 'sur les horaires', 'sur les trains du soir'],
] as const

const habitual = illustratedReading({
  topic: 'gram-activite', subtheme: 'd2', level: 'A1', title: 'Transformer des phrases sur les habitudes',
  objective: 'Adapter le pronom et le verbe pronominal quand le sujet change.',
  reference: 'La grammaire au quotidien A1, fiche 23 et A2, fiche 5. Scènes originales.',
}, routines.flatMap(([title, image, verb, detail, second]): Document[] => {
  const je = `Je me ${verb === 'lever' ? 'lève' : verb === 'promener' ? 'promène' : verb.slice(0, -1)}`
  const nous = `Nous nous ${verb.slice(0, -2)}ons`
  const vous = `Vous vous ${verb.slice(0, -2)}ez`
  const they = `Ils se ${verb === 'lever' ? 'lèv' : verb === 'promener' ? 'promèn' : verb.slice(0, -2)}ent`
  const singular = `${je} ${detail}.`
  const plural = `${nous} ${second}.`
  return [
    [title, image, singular,
      ['Quel petit pronom va avec « je » dans cette phrase ?', 'me', 'Je me', 'Le verbe est pronominal. Ici, « je » va avec « me ».', 'te', 'se'],
      ['Recopiez les deux mots qui suivent « je ».', je.slice(3), je, 'Gardez le pronom avec le verbe.'],
      ['Réécrivez la phrase en commençant par « Nous ».', `${nous} ${detail}.`, singular, 'Avec « nous », dites « nous » avant le verbe.']],
    [title, image, plural,
      ['Quel pronom vient juste avant le verbe ?', 'nous', nous, 'Le deuxième « nous » fait partie du verbe pronominal.', 'vous', 'se'],
      ['Réécrivez la phrase en commençant par « Vous ».', `${vous} ${second}.`, plural, 'Avec le sujet « vous », le petit pronom est aussi « vous ».'],
      ['Réécrivez la phrase en commençant par « Ils ».', `${they} ${second}.`, plural, 'Avec le sujet « ils », le petit pronom est « se ».']],
  ]
}))

const trips = [
  ['La gare', 'theorie/attendre-a-deux-devant-la-gare', 'en train', 'à vélo', 'de Lausanne', 'à Sion', 'la gare'],
  ['Le marché', 'theorie/trajet-vers-le-marche', 'à pied', 'en bus', 'du centre', 'au marché', 'le marché'],
  ['Le retour', 'theorie/trajet-du-marche-vers-la-maison', 'en bus', 'à pied', 'du marché', 'à la maison', 'la maison'],
  ['La sortie du cours', 'theorie/au-revoir-en-quittant-le-centre', 'à vélo', 'en voiture', 'du centre de cours', 'à la médiathèque', 'la médiathèque'],
  ['Le quai', 'theorie/montrer-son-billet-au-controleur', 'en train', 'en voiture', 'de Martigny', 'à Bex', 'Bex'],
  ['La visite', 'theorie/montrer-ou-on-habite', 'en voiture', 'à pied', 'de la gare', 'chez une amie', 'le domicile de l’amie'],
  ['Le trajet du matin', 'theorie/le-bus-chaque-matin', 'en bus', 'à vélo', 'du quartier', 'à l’école', 'l’école'],
  ['Le parc', 'theorie/detourees/venir-a-velo', 'à vélo', 'à pied', 'du village', 'au parc', 'le parc'],
  ['Le déplacement', 'theorie/monter-dans-le-bus-du-quartier', 'en bus', 'en train', 'de Genève', 'à Nyon', 'Nyon'],
  ['La poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'à pied', 'en bus', 'du travail', 'à la poste', 'la poste'],
] as const

const transport = illustratedReading({
  topic: 'gram-espace', subtheme: 'e6', level: 'A2', title: 'Décrire un trajet aller et retour',
  objective: 'Distinguer le point de départ, la destination et le moyen de transport.',
  reference: 'La grammaire au quotidien A1, fiches 20 et 24 et A2, fiches 14–18. Trajets originaux.',
}, trips.flatMap(([title, image, outward, inward, from, to, place]): Document[] => {
  const there = `À l’aller, je pars ${from} et je vais ${to} ${outward}.`
  const back = `Pour revenir, je fais le trajet inverse ${inward}.`
  return [
    [title, image, there,
      ['Recopiez les mots qui donnent le lieu de départ.', from, from, 'Le lieu de départ est introduit par « de » ou par une forme contractée.'],
      ['Quelle destination est annoncée ?', place, to, 'Le groupe après « je vais » indique la destination.', 'le lieu de départ'],
      ['Comment la personne se déplace-t-elle ?', outward, outward, 'Gardez la préposition avec le moyen de déplacement.', inward]],
    [title, image, `${there}\n${back}`,
      ['Recopiez le moyen de déplacement utilisé au retour.', inward, back, '« Revenir » indique le déplacement dans l’autre sens.'],
      ['Quel était le moyen de déplacement à l’aller ?', outward, there, 'L’expression « à l’aller » aide à distinguer les deux trajets.', inward],
      ['Recopiez le groupe de mots qui indique la destination à l’aller.', to, to, 'Recopiez aussi la préposition.']],
  ]
}))

const schedules = [
  ['Le trajet en bus', 'theorie/le-bus-chaque-matin', 'prendre le bus', 'tous les matins', 'à huit heures', 'un quart d’heure'],
  ['L’arrivée en classe', 'theorie/dire-son-prenom-au-premier-cours', 'suivre un cours', 'deux fois par semaine', 'à neuf heures', 'deux heures'],
  ['Le marché', 'theorie/peser-les-pommes-au-marche', 'faire le marché', 'chaque samedi', 'à dix heures', 'une demi-heure'],
  ['La lecture', 'theorie/comparer-les-moments-de-lecture', 'lire', 'chaque soir', 'après le repas', 'vingt minutes'],
  ['Le repas', 'theorie/preparer-le-repas-de-ce-soir', 'préparer le repas', 'tous les soirs', 'à dix-huit heures', 'quarante minutes'],
  ['La promenade', 'theorie/marcher-avec-son-ami', 'marcher ensemble', 'le dimanche', 'après le petit déjeuner', 'une heure'],
  ['La radio', 'theorie/ecouter-la-radio-en-cuisinant', 'écouter la radio', 'de temps en temps', 'en début d’après-midi', 'dix minutes'],
  ['Le vélo', 'theorie/laver-le-velo', 'nettoyer le vélo', 'toutes les deux semaines', 'le dimanche matin', 'vingt-cinq minutes'],
  ['L’attente', 'theorie/attendre-sous-labri-de-bus', 'attendre le bus', 'chaque soir', 'à la sortie du travail', 'cinq minutes'],
  ['L’organisation', 'theorie/consulter-son-agenda-avant-de-partir', 'consulter l’agenda', 'chaque matin', 'avant de partir', 'deux minutes'],
] as const

const time = illustratedReading({
  topic: 'gram-temps', subtheme: 'e4', level: 'A1', title: 'Distinguer le moment, la durée et la fréquence',
  objective: 'Lire les trois types d’indications dans une habitude et dans une note ponctuelle.',
  reference: 'La grammaire au quotidien A2, fiches 32 et 48. Agendas originaux.',
}, schedules.flatMap(([title, image, activity, frequency, time, length]): Document[] => {
  const planned = activity[0]!.toUpperCase() + activity.slice(1)
  const usual = `Activité habituelle\n${planned} ${frequency}, ${time}.\nL’activité dure ${length}.`
  const exception = `Note pour aujourd’hui\n${planned} ${time}.\nL’activité va durer ${length}.\nD’habitude, cette activité a lieu ${frequency}.`
  return [
    [title, image, usual,
      ['Quand l’activité commence-t-elle ? Recopiez le moment.', time, time, 'Le moment indique quand l’action commence.'],
      ['Combien de temps dure-t-elle ?', length, length, 'La durée répond à « Combien de temps ? ».', time, frequency],
      ['Recopiez les mots qui indiquent la fréquence.', frequency, frequency, 'La fréquence indique à quel rythme l’activité revient.']],
    [title, image, exception,
      ['Quel groupe de mots montre que la note parle de ce jour seulement ?', 'aujourd’hui', 'pour aujourd’hui', '« Aujourd’hui » indique un jour précis.', frequency],
      ['Quelle indication donne la durée prévue ?', length, length, 'Une durée indique le temps passé à faire l’activité.', time, frequency],
      ['À quel rythme l’activité a-t-elle lieu d’habitude ?', frequency, frequency, 'Cherchez la dernière ligne.']],
  ]
}))

export const everydayDecks = [know, habitual, transport, time]
