import { illustratedReading, type Document } from './bank'

type Scene = Document[1]

const exchanges = [
  ['Au premier cours', 'theorie/dire-son-prenom-au-premier-cours', 'la formatrice', 'répéter la question', 'ton camarade', 'me montrer la page'],
  ['À l’accueil', 'theorie/vous-demander-a-l-accueil', 'l’employée', 'm’indiquer la salle', 'ton amie', 'm’attendre ici'],
  ['Sur le palier', 'theorie/presenter-son-voisin-sur-le-palier', 'votre nouveau voisin', 'me dire votre nom', 'ton frère', 'sonner à la porte'],
  ['Au marché', 'theorie/demander-un-citron-au-marche', 'la vendeuse', 'peser les pommes', 'ton amie', 'prendre un panier'],
  ['Dans le bus', 'theorie/montrer-son-billet-au-controleur', 'le contrôleur', 'vérifier mon billet', 'ton cousin', 'me laisser passer'],
  ['Au téléphone', 'theorie/detourees/appeler-paul', 'la secrétaire', 'noter mon numéro', 'ton ami', 'me rappeler demain'],
  ['À la poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'l’employé', 'me donner un timbre', 'ta sœur', 'poster cette lettre'],
  ['Devant le centre', 'theorie/salut-devant-le-centre', 'le responsable du centre', 'ouvrir la salle', 'ton amie', 'venir un peu plus tôt'],
  ['Aux objets trouvés', 'theorie/montrer-sa-cle-aux-objets-trouves', 'l’agent d’accueil', 'vérifier si la clé est ici', 'ton amie', 'chercher dans ton sac'],
  ['Dans la salle', 'theorie/demander-a-un-ami-de-fermer-la-porte', 'votre nouvelle collègue', 'fermer la fenêtre', 'ton ami', 'fermer la porte'],
] as const

const address = illustratedReading({
  topic: 'gram-entrer-contact', subtheme: 'b1', level: 'A1',
  title: 'Choisir tu ou vous dans un échange',
  objective: 'Adapter les pronoms, les verbes et les formules de politesse à la personne.',
  reference: 'La grammaire au quotidien A1, fiches 7–9 et 35. Dialogues originaux.',
}, exchanges.flatMap(([title, image, contact, request, friend, favor]): Document[] => {
  const formal = `Vous parlez à ${contact}.\n— Bonjour, vous pouvez ${request}, s’il vous plaît ?`
  const informal = `Tu parles à ${friend}.\n— Salut ! Tu peux ${favor}, s’il te plaît ?`
  return [
    [title, image, formal,
      ['Quel pronom lisez-vous dans la demande ?', 'vous', 'vous pouvez', 'La demande utilise le vouvoiement.', 'tu', 'il'],
      ['Complétez « Vous … ».', 'pouvez', 'vous pouvez', 'Avec vous, on écrit « pouvez ».', 'peux', 'peut'],
      ['Écrivez les trois mots de politesse à la fin de la demande.', 's’il vous plaît', 's’il vous plaît', 'Dans une demande avec vous, dites « s’il vous plaît ».']],
    [title, image, informal,
      ['Quel mot ouvre cet échange familier ?', 'Salut', 'Salut !', '« Salut » convient à cet échange familier.', 'Au revoir', 'Merci'],
      ['Dans « Tu peux », changez « tu » en « vous ». Écrivez les deux mots.', 'Vous pouvez', 'Tu peux', 'Le verbe change avec le pronom.'],
      ['Quelle formule va avec « tu » ?', 's’il te plaît', 's’il te plaît', 'Le mot « te » correspond à « tu ».', 's’il vous plaît', 'je vous remercie']],
  ]
}))

type Profile = readonly [title: string, image: Scene, subject: string, pronoun: string, verb: string, detail: string]

const profiles: readonly Profile[] = [
  ['Le premier cours', 'theorie/dire-son-prenom-au-premier-cours', 'Farah', 'Elle', 'entre', 'en classe'],
  ['L’atelier de peinture', 'theorie/indiquer-qui-travaille-dans-un-atelier', 'Ilyes', 'Il', 'travaille', 'dans un atelier'],
  ['Le voisinage', 'theorie/presenter-son-voisin-sur-le-palier', 'Mon voisin et moi', 'Nous', 'parlons', 'sur le palier'],
  ['Le départ', 'theorie/attendre-a-deux-devant-la-gare', 'Ma sœur et toi', 'Vous', 'attendez', 'devant la gare'],
  ['Les courses', 'theorie/arriver-au-marche', 'Les deux vendeuses', 'Elles', 'préparent', 'le stand'],
  ['La pause', 'theorie/consulter-son-agenda-avant-de-partir', 'Aïcha', 'Elle', 'regarde', 'son agenda'],
  ['Le réveil', 'theorie/kenza-se-prepare-devant-le-miroir', 'Kenza', 'Elle', 'se prépare', 'devant le miroir'],
  ['Le trajet', 'theorie/monter-dans-le-bus-du-quartier', 'Les trois collègues', 'Ils', 'montent', 'dans le bus'],
  ['Au comptoir', 'theorie/montrer-un-sac-au-comptoir', 'Le voyageur', 'Il', 'montre', 'son sac'],
  ['Le déménagement', 'theorie/montrer-ou-on-habite', 'Ma tante et ma cousine', 'Elles', 'montrent', 'leur immeuble'],
]

const subjects = illustratedReading({
  topic: 'gram-se-presenter', subtheme: 'a2', level: 'A1', title: 'Retrouver qui parle et qui agit',
  objective: 'Remplacer un sujet par le bon pronom et garder le verbe qui va avec.',
  reference: 'La grammaire au quotidien A1, fiches 1, 3 et 10. Scènes originales.',
}, profiles.flatMap(([title, image, subject, pronoun, verb, detail]): Document[] => {
  const subjectPhrase = `${subject} ${verb} ${detail}.`
  const sentence = `${pronoun} ${verb} ${detail}.`
  const plural = ['Nous', 'Vous', 'Ils', 'Elles'].includes(pronoun)
  const options = ['Il', 'Elle', 'Nous', 'Vous', 'Ils', 'Elles', 'Je', 'Tu'].filter(word => word !== pronoun)
  return [
    [title, image, subjectPhrase,
      [`Quel pronom peut remplacer « ${subject} » ?`, pronoun, subject, 'Ce pronom garde la même personne et le même nombre.', options[0]!, options[1]!],
      ['Recopiez le verbe avec son petit pronom s’il en a un.', verb, verb, 'Le verbe garde la même forme quand on remplace le sujet.'],
      ['Réécrivez la phrase. Commencez par le pronom que vous avez choisi.', sentence, subjectPhrase, 'Le reste de la phrase garde le même sens.']],
    [title, image, `De qui parle-t-on ? « ${subject} ».\n${sentence}`,
      ['Quel est le pronom sujet dans la phrase ?', pronoun, sentence, 'Le sujet dit qui fait l’action.'],
      ['Le pronom sujet désigne combien de personnes ici ?', plural ? 'Plusieurs personnes' : 'Une personne', subject,
        plural ? 'Dans cette situation, le pronom reprend un groupe.' : 'Dans cette situation, le pronom reprend une personne.',
        plural ? 'Une personne' : 'Plusieurs personnes'],
      ['Recopiez le groupe de mots après le verbe.', detail, detail, 'Ce groupe complète la phrase.']],
  ]
}))

const choices = [
  ['Au vestiaire', 'theorie/montrer-un-sac-au-comptoir', 'sac', 'sacs', 'masculin', 'vert', 'verts', 'noir', 'noirs'],
  ['Aux objets trouvés', 'theorie/montrer-sa-cle-aux-objets-trouves', 'clé', 'clés', 'féminin', 'rouge', 'rouges', 'bleue', 'bleues'],
  ['Dans la cuisine', 'theorie/prendre-la-tasse-bleue', 'tasse', 'tasses', 'féminin', 'bleue', 'bleues', 'blanche', 'blanches'],
  ['Pour le voyage', 'theorie/montrer-une-valise-au-comptoir', 'valise', 'valises', 'féminin', 'grise', 'grises', 'noire', 'noires'],
  ['À la bibliothèque', 'theorie/comparer-deux-piles-de-livres', 'livre', 'livres', 'masculin', 'court', 'courts', 'long', 'longs'],
  ['Chez le marchand', 'theorie/prendre-quelques-pommes', 'pomme', 'pommes', 'féminin', 'verte', 'vertes', 'rouge', 'rouges'],
  ['Au comptoir des billets', 'theorie/montrer-son-billet-au-controleur', 'billet', 'billets', 'masculin', 'jaune', 'jaunes', 'blanc', 'blancs'],
  ['Pour faire un gâteau', 'theorie/demander-un-citron-au-marche', 'citron', 'citrons', 'masculin', 'vert', 'verts', 'jaune', 'jaunes'],
  ['Pour ranger', 'theorie/placer-la-cle-dans-la-boite', 'boîte', 'boîtes', 'féminin', 'petite', 'petites', 'grande', 'grandes'],
  ['Dans le centre de cours', 'theorie/indiquer-la-grande-salle', 'salle', 'salles', 'féminin', 'claire', 'claires', 'sombre', 'sombres'],
] as const

const which = illustratedReading({
  topic: 'gram-questions', subtheme: 'c3', level: 'A2', title: 'Poser une question avec lequel',
  objective: 'Choisir quel ou lequel selon la présence du nom, puis faire l’accord.',
  reference: 'La grammaire au quotidien A2, fiches 23–24 (p. 104–112). Scènes originales.',
}, choices.flatMap(([title, image, noun, pluralNoun, gender, color, pluralColor, other, pluralOther]): Document[] =>
  [false, true].map((plural): Document => {
    const feminine = gender === 'féminin'
    const name = plural ? pluralNoun : noun
    const interrogative = plural ? feminine ? 'Quelles' : 'Quels' : feminine ? 'Quelle' : 'Quel'
    const pronoun = plural ? feminine ? 'Lesquelles' : 'Lesquels' : feminine ? 'Laquelle' : 'Lequel'
    const article = plural ? 'les' : feminine ? 'la' : 'le'
    const object = `${name} ${plural ? pluralColor : color}`
    const text = `Vous pouvez prendre ${article} ${object} ou ${article} ${name} ${plural ? pluralOther : other}.\n— Je prends ${article} ${object}.`
    return [title, image, text,
      [`Gardez le nom. Écrivez le premier mot de « … ${name} prenez-vous ? »`, interrogative, name, 'Devant le nom, « quel » s’accorde avec lui.'],
      ['Évitez de répéter le nom. Complétez « … prenez-vous ? »', pronoun, name, 'Le pronom reprend le genre et le nombre du nom.', ...['Lequel', 'Laquelle', 'Lesquels', 'Lesquelles'].filter(p => p !== pronoun)],
      ['Recopiez le groupe de mots qui indique le choix.', `${article} ${object}`, `${article} ${object}`, 'La réponse complète commence par « Je prends ».']]
  }),
))

const requests = [
  ['Le centre de cours', 'theorie/vous-demander-a-l-accueil', 'trouver la bonne salle', 'm’indiquer la salle', 'le plan du bâtiment', 'Il est près de l’entrée.'],
  ['La bibliothèque', 'theorie/comparer-deux-piles-de-livres', 'rapporter un livre plus tard', 'prolonger le prêt', 'une semaine de plus', 'Le retour est prévu vendredi prochain.'],
  ['La gare', 'theorie/attendre-seule-devant-la-gare', 'prendre le bon train', 'vérifier le quai', 'un billet pour Sion', 'Le train part du quai 4.'],
  ['Le marché', 'theorie/peser-les-pommes-au-marche', 'préparer une tarte', 'peser les pommes', 'un kilo de pommes', 'Voici votre sac.'],
  ['La poste', 'theorie/entrer-a-la-poste-avec-une-lettre', 'envoyer une lettre', 'me donner un timbre', 'un timbre pour la Suisse', 'Vous pouvez déposer la lettre ici.'],
  ['Les objets trouvés', 'theorie/montrer-son-sac-aux-objets-trouves', 'retrouver un sac', 'vérifier dans l’armoire', 'un renseignement', 'Vous pouvez remplir un formulaire.'],
  ['La salle de réunion', 'theorie/observer-une-salle-de-cours-claire', 'réserver une salle', 'regarder le planning', 'une salle pour mardi', 'La salle est libre à 14 heures.'],
  ['L’atelier vélo', 'theorie/laver-le-velo', 'faire réparer un vélo', 'regarder le frein', 'un rendez-vous', 'Vous pouvez revenir jeudi.'],
  ['À table', 'theorie/detourees/demander-un-verre-deau', 'boire de l’eau', 'm’apporter un verre', 'un verre d’eau', 'Je vous l’apporte tout de suite.'],
  ['Dans le car', 'theorie/monter-dans-le-bus', 'savoir où descendre', 'm’annoncer le prochain arrêt', 'le nom de l’arrêt', 'Le prochain arrêt est « École ».'],
] as const

const requesting = illustratedReading({
  topic: 'gram-demander', subtheme: 'f2', level: 'A2', title: 'Formuler une demande au guichet',
  objective: 'Employer « pourriez-vous » pour demander une action et « je voudrais » pour une chose.',
  reference: 'La grammaire au quotidien A1, fiche 35 et A2, fiche 22. Dialogues originaux.',
}, requests.flatMap(([title, image, need, action, thing, reply]): Document[] => {
  const actionRequest = `— Pourriez-vous ${action}, s’il vous plaît ?`
  const thingRequest = `— Je voudrais ${thing}, s’il vous plaît.`
  return [
    [title, image, `Vous voulez ${need}.\n${actionRequest}\n— ${reply}`,
      ['Quels mots posent la demande avec le verbe « pouvoir » ?', 'Pourriez-vous', actionRequest, '« Pourriez-vous » introduit une demande polie.', 'Je voudrais', 'Vous devez'],
      ['Recopiez le groupe de mots qui dit ce que la personne doit faire.', action, action, 'Le verbe après « pourriez-vous » est à l’infinitif.'],
      ['Remplacez « Pourriez-vous » par « Vous pouvez ». Écrivez le début de la question avec l’action.', `Vous pouvez ${action} ?`, actionRequest,
        'La question reste possible. Elle utilise le présent.']],
    [title, image, `Vous voulez ${need}.\n${thingRequest}`,
      ['Quels mots introduisent la demande ?', 'Je voudrais', thingRequest, 'Le conditionnel « je voudrais » rend la demande polie.', 'Je dois', 'Je peux'],
      ['Que demande la personne ?', thing, thing, 'Le nom après « Je voudrais » indique ce que la personne demande.'],
      ['Écrivez la demande avec « Est-ce que je peux avoir ».', `Est-ce que je peux avoir ${thing} ?`, thingRequest, 'Le groupe nominal suit « avoir ».']],
  ]
}))

export const communicationDecks = [address, subjects, which, requesting]
