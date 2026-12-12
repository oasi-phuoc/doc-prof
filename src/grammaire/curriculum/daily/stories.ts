import { illustratedReading, type Document } from './bank'

const memories = [
  ['Sous l’abri', 'theorie/attendre-sous-labri-de-bus', 'j’attendais le bus', 'le bus est arrivé', 'Nous attendions tous les soirs au même arrêt.', 'Hier, le bus a changé d’itinéraire.'],
  ['Au marché', 'theorie/peser-les-pommes-au-marche', 'je pesais les fruits', 'une cliente a demandé un sac', 'Nous achetions souvent des pommes le samedi.', 'Samedi, nous avons acheté des poires.'],
  ['Au centre', 'theorie/dire-son-prenom-au-premier-cours', 'la formatrice parlait', 'la porte s’est ouverte', 'Nous entrions toujours par la cour.', 'Lundi, nous sommes entrés par le hall.'],
  ['Dans la cuisine', 'theorie/ecouter-la-radio-en-cuisinant', 'j’écoutais la radio', 'la lumière s’est éteinte', 'Nous écoutions les infos en préparant le repas.', 'Hier, nous avons écouté de la musique.'],
  ['Le vélo', 'theorie/laver-le-velo', 'je lavais le vélo', 'une averse a commencé', 'Avant, nous lavions les vélos le dimanche.', 'Dimanche, nous avons réparé une roue.'],
  ['À la gare', 'theorie/attendre-a-deux-devant-la-gare', 'on cherchait le quai', 'Mina a lu le panneau', 'En hiver, nous prenions le train de neuf heures.', 'Ce matin-là, nous avons pris celui de huit heures.'],
  ['À table', 'theorie/verser-de-la-soupe-dans-un-bol', 'je versais la soupe', 'la sonnette a retenti', 'Chez ma grand-mère, nous mangions souvent de la soupe.', 'Ce dimanche-là, elle a fait une salade.'],
  ['Sur le trajet', 'theorie/marcher-avec-son-ami', 'nous marchions le long du lac', 'un ami nous a appelés', 'Avant, nous allions au lac chaque semaine.', 'Samedi, nous sommes allés à la montagne.'],
  ['Au cours', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'nous rangions les cahiers', 'la formatrice a donné la date du prochain cours', 'D’habitude, nous notions les dates dans un cahier.', 'Aujourd’hui, nous les avons notées sur le téléphone.'],
  ['À la poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'j’attendais au guichet', 'l’employé a appelé mon numéro', 'L’an dernier, j’envoyais une lettre chaque mois.', 'Hier, j’ai envoyé un colis.'],
] as const

const stories = illustratedReading({
  topic: 'gram-passe', subtheme: 'imparfait-ou-pc', level: 'A2', title: 'Repérer le décor et l’événement dans un récit',
  objective: 'Distinguer le passé composé et l’imparfait dans une action soudaine ou une habitude.',
  reference: 'La grammaire au quotidien A1, fiches 41–44 et A2, fiches 44–51. Récits originaux.',
}, memories.flatMap(([title, image, background, event, habit, change]): Document[] => {
  const text = `Hier, ${background} quand ${event}.`
  return [
    [title, image, text,
      ['Recopiez la partie qui décrit l’action déjà en cours.', background, background, 'L’imparfait montre ce qui était en train de se passer.'],
      ['Recopiez la partie qui indique le nouvel événement.', event, event, 'Le passé composé présente l’événement qui arrive.'],
      ['À quel temps est le verbe après « quand » ?', 'Passé composé', event, 'L’événement est raconté comme un fait terminé.', 'Imparfait', 'Présent']],
    [title, image, `${habit}\n${change}`,
      ['Quelle phrase décrit une habitude ?', habit, habit, 'L’imparfait et les repères de fréquence décrivent une habitude.', change],
      ['Recopiez la phrase qui raconte l’événement précis.', change, change, 'Cette phrase présente un fait ponctuel.'],
      ['Quel temps est utilisé dans la phrase sur l’habitude ?', 'Imparfait', habit, 'L’imparfait montre ce qui se répétait.', 'Passé composé', 'Futur simple']],
  ]
}))

const errands = [
  ['Les pommes et le marché', 'theorie/peser-les-pommes-au-marche', 'au marché', 'acheter', 'des pommes', 'deux'],
  ['Les prêts de livres', 'theorie/comparer-deux-piles-de-livres', 'à la bibliothèque', 'emprunter', 'des livres', 'trois'],
  ['L’envoi de paquets', 'theorie/entrer-a-la-poste-avec-une-lettre', 'à la poste', 'envoyer', 'des colis', 'quatre'],
  ['Les boissons', 'theorie/detourees/remplir-une-gourde', 'au gymnase', 'apporter', 'des gourdes', 'deux'],
  ['Le repas de quartier', 'theorie/verser-de-la-soupe-dans-un-bol', 'à la cuisine', 'préparer', 'des bols de soupe', 'six'],
  ['Le goûter', 'theorie/couper-une-tranche-de-pain', 'à la boulangerie', 'prendre', 'des baguettes', 'trois'],
  ['Les fournitures', 'theorie/rendre-des-cahiers', 'au centre de cours', 'déposer', 'des cahiers', 'cinq'],
  ['Les boissons chaudes', 'theorie/prendre-la-tasse-bleue', 'au café', 'commander', 'des cafés', 'deux'],
  ['Les objets trouvés', 'theorie/montrer-son-sac-aux-objets-trouves', 'à l’accueil', 'rapporter', 'des sacs', 'deux'],
  ['La gare', 'theorie/montrer-son-billet-au-controleur', 'à la gare', 'acheter', 'des billets', 'trois'],
] as const

const pronouns = illustratedReading({
  topic: 'gram-pronoms', subtheme: 'i7', level: 'A2', title: 'Remplacer un lieu ou une quantité avec y et en',
  objective: 'Repérer le lieu ou la quantité et garder le nombre avec le pronom en.',
  reference: 'La grammaire au quotidien A1, fiches 22 et 40 et A2, fiche 36 (p. 172–177). Dialogues originaux.',
}, errands.flatMap(([title, image, place, action, things, number]): Document[] => {
  const where = `— Tu vas ${place} ?\n— Oui, j’y vais.`
  const amount = `— Tu veux ${action} ${things} ?\n— Oui, je veux en ${action} ${number}.`
  return [
    [title, image, where,
      ['Quels mots indiquent le lieu dans la question ?', place, place, 'Le lieu répond à « Où ? ».'],
      ['Quel petit pronom reprend ce lieu ?', 'y', 'j’y vais', 'Le pronom « y » remplace le groupe de lieu.', 'en', 'les'],
      ['Réécrivez la réponse. Remplacez « y » par le lieu.', `Oui, je vais ${place}.`, where, 'Avec le lieu écrit, le pronom « y » disparaît.']],
    [title, image, amount,
      ['Quel groupe est repris par « en » ?', things, things, 'Le pronom « en » reprend ce que la personne veut.', place],
      ['Recopiez le mot qui indique combien la personne en veut.', number, number, 'Le nombre reste dans la réponse avec « en ».'],
      ['Complétez « Oui, je veux … ». Écrivez la suite avec « en » et le nombre.', `en ${action} ${number}`, amount,
        'Avec « veux », placez « en » devant l’infinitif.']],
  ]
}))

// Each pair names simultaneous actions by the same person.
const simultaneous = [
  ['En cuisine', 'theorie/ecouter-la-radio-en-cuisinant', 'je prépare le repas', 'j’écoute la radio', 'en préparant le repas', 'en écoutant la radio'],
  ['À pied', 'theorie/marcher-avec-son-ami', 'je marche jusqu’à la gare', 'je discute avec mon ami', 'en marchant jusqu’à la gare', 'en discutant avec mon ami'],
  ['Au marché', 'theorie/peser-les-pommes-au-marche', 'je pèse les pommes', 'je parle à la cliente', 'en pesant les pommes', 'en parlant à la cliente'],
  ['Dans le bus', 'theorie/monter-dans-le-bus', 'je monte dans le bus', 'je tiens mon sac', 'en montant dans le bus', 'en tenant mon sac'],
  ['Près du vélo', 'theorie/laver-le-velo', 'je lave mon vélo', 'je chante', 'en lavant mon vélo', 'en chantant'],
  ['À table', 'theorie/manger-une-tranche-de-pain', 'je mange une tartine', 'je lis les nouvelles', 'en mangeant une tartine', 'en lisant les nouvelles'],
  ['Au téléphone', 'theorie/detourees/appeler-paul', 'je parle à Paul', 'je regarde l’agenda', 'en parlant à Paul', 'en regardant l’agenda'],
  ['Après le cours', 'theorie/ranger-ses-cahiers-en-fin-de-cours', 'je range mes cahiers', 'je réponds à une amie', 'en rangeant mes cahiers', 'en répondant à une amie'],
  ['À l’arrêt', 'theorie/attendre-sous-labri-de-bus', 'j’attends sous l’abri', 'je regarde la route', 'en attendant sous l’abri', 'en regardant la route'],
  ['Sous la pluie', 'theorie/ouvrir-un-parapluie-sous-la-pluie', 'j’ouvre mon parapluie', 'je sors du bâtiment', 'en ouvrant mon parapluie', 'en sortant du bâtiment'],
] as const

const gerund = illustratedReading({
  topic: 'gram-action', subtheme: 'j3', level: 'A2', title: 'Relier deux gestes qui se passent ensemble',
  objective: 'Passer de deux propositions à une phrase avec un gérondif.',
  reference: 'La grammaire au quotidien A2, fiche 43 (p. 204–208). Actions originales.',
}, simultaneous.flatMap(([title, image, first, second, firstGerund, secondGerund]): Document[] => {
  const upper = (word: string) => word[0]!.toUpperCase() + word.slice(1)
  const together = `${upper(first)} et, en même temps, ${second}.`
  const rewritten = `${upper(first)} ${secondGerund}.`
  return [
    [title, image, together,
      ['Les deux gestes se passent quand ?', 'En même temps', 'en même temps', 'Les deux actions sont simultanées.', 'L’un après l’autre'],
      ['Qui fait les deux actions ?', 'La même personne', together, 'Le sujet « je » désigne la même personne.', 'Deux personnes différentes'],
      ['Gardez la première action. Transformez la seconde avec « en ».', rewritten, together, 'Le gérondif permet de relier deux gestes du même sujet.']],
    [title, image, rewritten,
      ['Recopiez les mots du gérondif. Commencez à « en ».', secondGerund, secondGerund, 'Le groupe du gérondif commence par « en ».'],
      ['Recopiez l’action qui n’est pas au gérondif.', upper(first), upper(first), 'C’est l’action dont le verbe est conjugué.'],
      ['Commencez par la deuxième action. Passez la première au gérondif.', `${upper(second)} ${firstGerund}.`, rewritten,
        'La phrase met maintenant l’autre action au premier plan.']],
  ]
}))

const plans = [
  ['Le trajet', 'theorie/si-pluie-alors-bus', 'il pleut', 'nous prendrons le bus', 'le ciel se dégage', 'nous irons à pied'],
  ['Le repas', 'theorie/prevoir-de-cuisiner-ensemble', 'tu viens ce soir', 'je préparerai le repas', 'tu arrives tard', 'je garderai une part'],
  ['La gare', 'theorie/attendre-a-deux-devant-la-gare', 'le train est en retard', 'nous attendrons dans le hall', 'le train est supprimé', 'nous prendrons le car'],
  ['Le marché', 'theorie/arriver-au-marche', 'il reste des pommes', 'je ferai une tarte', 'le stand est fermé', 'je passerai demain'],
  ['Dans la salle', 'theorie/indiquer-la-grande-salle', 'la salle est libre', 'nous commencerons sur place', 'la salle est occupée', 'nous chercherons une autre salle'],
  ['La sortie à vélo', 'theorie/partir-a-velo-malgre-la-pluie', 'le sol est sec', 'nous sortirons à vélo', 'la piste est fermée', 'nous marcherons au bord du lac'],
  ['Le rendez-vous', 'theorie/consulter-son-agenda-avant-de-partir', 'Mina est libre mardi', 'nous fixerons le rendez-vous', 'Mina travaille mardi', 'nous l’appellerons mercredi'],
  ['La poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'le guichet est ouvert', 'je déposerai le colis', 'le guichet ferme tôt', 'je reviendrai demain'],
  ['La pause', 'theorie/rester-sur-le-banc', 'nous arrivons en avance', 'nous ferons une pause', 'nous avons du retard', 'nous entrerons tout de suite'],
  ['Les objets trouvés', 'theorie/montrer-son-sac-aux-objets-trouves', 'le sac est à l’accueil', 'je passerai le chercher', 'le bureau principal a le sac', 'je téléphonerai au bureau principal'],
] as const

const future = illustratedReading({
  topic: 'gram-avenir', subtheme: 'hypothese-futur', level: 'A2', title: 'Lire les deux plans possibles avec si',
  objective: 'Séparer une condition au présent et la suite au futur simple.',
  reference: 'La grammaire au quotidien A2, fiches 53–56 (p. 256–273). Plans originaux.',
}, plans.flatMap(([title, image, ifA, thenA, ifB, thenB]): Document[] => {
  const condition = ifA.startsWith('il ') ? 'S’' + ifA : 'Si ' + ifA
  const first = `${condition}, ${thenA}.`
  const second = `Si ${ifB}, ${thenB}.`
  const upper = (word: string) => word[0]!.toUpperCase() + word.slice(1)
  return [
    [title, image, `${first}\n${second}`,
      ['Recopiez la condition de la première phrase, jusqu’à la virgule.', condition, first, '« Si » et « s’il » introduisent une condition.'],
      [`On imagine que ${ifB}. Quelle décision va avec ?`, thenB, second, 'Lisez ce qui suit la deuxième condition.', thenA],
      ['À quel temps sont les verbes qui annoncent la décision ?', 'Futur simple', thenA, 'La décision porte sur un moment à venir.', 'Présent', 'Passé composé']],
    [title, image, `Voici un autre plan.\n${second}`,
      ['Recopiez les mots qui annoncent la décision.', thenB, second, 'La décision est indiquée après la virgule.'],
      ['Quel mot introduit la condition ?', 'Si', second, 'Le mot « si » introduit ce qui doit se passer avant la décision.', 'Quand', 'Parce que'],
      ['Réécrivez la phrase en commençant par la décision. Placez la condition à la fin.', `${upper(thenB)} si ${ifB}.`, second,
        'La condition peut se placer après la décision.']],
  ]
}))

export const storyDecks = [stories, pronouns, gerund, future]
