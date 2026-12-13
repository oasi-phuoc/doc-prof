import { capital, copy, selectLabel } from './bank'
import { grammarOptions } from './classes'
import { phrase9Bank, reportedClauses } from './complexe9'
import { developedNominals } from './nominals'
import { shortStories } from './texts'

const speech = [
  ['Aya', 'Léo', 'au préau', 'Viens ici demain après le cours.'],
  ['Yara', 'Nadir', 'à la gare', 'Je t’attends ici.'],
  ['Mina', 'Zoé', 'à la bibliothèque', 'Prends ce livre aujourd’hui.'],
  ['Jonas', 'Sofia', 'sur le terrain', 'Nous jouons ici demain.'],
  ['Samir', 'Noé', 'à la buvette', 'Je t’apporte du pain maintenant.'],
  ['Maya', 'Éva', 'au musée', 'Tu peux revenir ici samedi.'],
  ['Léa', 'Ilyas', 'dans la cour', 'Reste près de moi ce matin.'],
  ['Rania', 'Lina', 'au refuge', 'On se retrouve ici ce soir.'],
  ['Liam', 'Salma', 'à la piscine', 'Je te prête mon bonnet aujourd’hui.'],
  ['Nina', 'Eden', 'dans le bus', 'Assieds-toi près de moi.'],
  ['Rita', 'Malo', 'à l’arrêt', 'Attends-moi ici.'],
  ['Sami', 'Nora', 'au marché', 'Je prends les pommes maintenant.'],
  ['Lucie', 'Yanis', 'sur le quai', 'Le train revient ici ce soir.'],
  ['Nino', 'Jade', 'dans le hall', 'Pose le carton ici.'],
  ['Elliot', 'Anouk', 'à la mairie', 'Je te donne la fiche maintenant.'],
  ['Ilyes', 'Farah', 'au jardin', 'Je plante ces graines aujourd’hui.'],
  ['Inès', 'Ali', 'à la cantine', 'Je te garde cette place.'],
  ['Sandro', 'Alia', 'à la fête', 'Rejoins-nous ici ce soir.'],
  ['Maude', 'Ismaël', 'au cinéma', 'Le film commence maintenant.'],
  ['Anne', 'Noam', 'au vestiaire', 'Prends ton sac ici.'],
  ['Milo', 'Julia', 'devant l’école', 'Je t’attends dehors demain.'],
  ['Noam', 'Leila', 'près du lac', 'Nous allons nager cet après-midi.'],
  ['Nora', 'Marc', 'à l’atelier', 'Voilà la règle que tu cherches.'],
  ['Lila', 'Tim', 'sur la place', 'Ce manège ferme bientôt.'],
  ['Amin', 'Anna', 'au magasin', 'Je reviens ici dans dix minutes.'],
] as const
const context = speech.flatMap(([sender, receiver, place, quote]) => [
  { sender, receiver, place, quote, moment: 'pendant la rencontre' },
  { sender: receiver, receiver: sender, place, quote: ['Je suis déjà arrivé.', 'Alors on se retrouve ici.'][Number(sender.length % 2)]!,
    moment: 'un peu plus tard' },
])

const intents = [
  ['Le portail ouvre à huit heures.', 'Informer'], ['J’ai peur de traverser ce pont.', 'Exprimer un sentiment'],
  ['Prends ton sac maintenant.', 'Donner une consigne'], ['Ne roulez pas dans la cour.', 'Interdire'],
  ['À quelle heure part le tram ?', 'Demander une information'], ['Pardon pour le retard.', 'S’excuser'],
  ['Bravo pour ta victoire !', 'Féliciter'], ['Tu devrais prendre de l’eau.', 'Conseiller'],
  ['Choisissez le train : il évite les bouchons.', 'Convaincre'], ['Un matin, le chat suivit le facteur.', 'Raconter'],
  ['La dernière porte ferme à midi.', 'Informer'], ['Je suis ravie de revoir ma sœur.', 'Exprimer un sentiment'],
  ['Rangez les crayons dans la boîte.', 'Donner une consigne'], ['Défense de nourrir les oiseaux.', 'Interdire'],
  ['Quel bus va au musée ?', 'Demander une information'], ['Excuse-moi, j’ai cassé ta règle.', 'S’excuser'],
  ['Tu as très bien expliqué la règle !', 'Féliciter'], ['À ta place, je prendrais un casque.', 'Conseiller'],
  ['Gardons les arbres : leur ombre protège la cour.', 'Convaincre'], ['Le train démarra avant la fin de l’averse.', 'Raconter'],
  ['Le cours aura lieu en salle trois.', 'Informer'], ['Je suis triste de voir partir mon ami.', 'Exprimer un sentiment'],
  ['Ouvre le cahier à la page dix.', 'Donner une consigne'], ['Il est interdit d’entrer dans le chantier.', 'Interdire'],
  ['Combien coûte un billet ?', 'Demander une information'], ['Je suis désolée de t’avoir interrompu.', 'S’excuser'],
  ['Bravo, tu as trouvé la solution !', 'Féliciter'], ['Le sentier glisse. Tu ferais bien de ralentir.', 'Conseiller'],
  ['Trions le papier : il peut être réutilisé.', 'Convaincre'], ['Les enfants partirent à la recherche du chien.', 'Raconter'],
  ['La librairie se trouve derrière la poste.', 'Informer'], ['J’ai hâte de commencer le spectacle.', 'Exprimer un sentiment'],
  ['Présentez vos billets à l’entrée.', 'Donner une consigne'], ['Ne touchez pas aux fils électriques.', 'Interdire'],
  ['Où devons-nous poser les vélos ?', 'Demander une information'], ['Je te demande pardon pour mes mots.', 'S’excuser'],
  ['Toutes mes félicitations pour ton dessin !', 'Féliciter'], ['Si tu veux mieux voir, place-toi devant.', 'Conseiller'],
  ['Choisis ce livre : les explications sont claires.', 'Convaincre'], ['Maya ramassa la clé, puis elle ouvrit le placard.', 'Raconter'],
  ['Le match est prévu samedi.', 'Informer'], ['Je suis inquiet pour la sortie.', 'Exprimer un sentiment'],
  ['Attendez le signal avant de lancer le ballon.', 'Donner une consigne'], ['L’accès aux chiens est interdit.', 'Interdire'],
  ['Pourquoi la salle est-elle fermée ?', 'Demander une information'], ['Veuillez m’excuser pour cette erreur.', 'S’excuser'],
  ['Bravo pour ton premier concert !', 'Féliciter'], ['Je te conseille de noter l’adresse.', 'Conseiller'],
  ['Venez à pied : la rue sera sans voiture.', 'Convaincre'], ['Le renard se cacha sous le tas de bois.', 'Raconter'],
] as const
const registers = [
  ['J’ai la dalle.', 'J’ai faim.', 'J’éprouve le besoin de me restaurer.'],
  ['On file ?', 'On part ?', 'Souhaites-tu que nous prenions congé ?'],
  ['T’as pigé ?', 'Tu as compris ?', 'Avez-vous saisi le sens de mon propos ?'],
  ['C’est un gros bazar.', 'C’est en désordre.', 'Un grand désordre règne dans cette pièce.'],
  ['Il fait un froid de canard.', 'Il fait très froid.', 'Le froid est particulièrement vif.'],
  ['Il bosse au garage.', 'Il travaille au garage.', 'Il exerce son activité dans cet atelier.'],
  ['Je suis crevé.', 'Je suis très fatigué.', 'Je ressens une grande lassitude.'],
  ['Tu peux me filer un coup de main ?', 'Peux-tu m’aider ?', 'Pourriez-vous me prêter assistance ?'],
  ['Ce film est trop cool !', 'Ce film me plaît beaucoup.', 'Ce film m’a vivement enchanté.'],
  ['Elles roupillent.', 'Elles dorment.', 'Elles sont plongées dans le sommeil.'],
  ['C’est pas mes affaires.', 'Cela ne me concerne pas.', 'Cela ne relève pas de ma responsabilité.'],
  ['Laisse tomber.', 'Arrête d’essayer.', 'Renonce donc à cette entreprise.'],
  ['Il y a du boucan.', 'Il y a du bruit.', 'Un grand vacarme emplit le couloir.'],
  ['J’ai pas un rond.', 'Je n’ai pas d’argent.', 'Je ne dispose d’aucune somme.'],
  ['Elle m’a posé un lapin.', 'Elle n’est pas venue au rendez-vous.', 'Elle a manqué à notre rendez-vous.'],
  ['Ce type est sympa.', 'Cet homme est gentil.', 'Ce monsieur se montre fort aimable.'],
  ['Grouille-toi !', 'Dépêche-toi.', 'Je te prie de hâter le pas.'],
] as const
const registerNames = ['Familier', 'Courant', 'Soutenu']
const timeShift = [
  ['Nora a dit', 'Je viendrai demain.', 'qu’elle viendrait le lendemain.'],
  ['Léo a annoncé', 'Je pars maintenant.', 'qu’il partait à ce moment-là.'],
  ['Mila a expliqué', 'J’ai perdu mon billet.', 'qu’elle avait perdu son billet.'],
  ['Samir a dit', 'J’attends ici.', 'qu’il attendait à cet endroit.'],
  ['Aïcha a promis', 'Je rendrai ce livre demain.', 'qu’elle rendrait ce livre le lendemain.'],
  ['Hugo a dit', 'Je cherche mon sac.', 'qu’il cherchait son sac.'],
  ['Lina a confirmé', 'J’ai prêté ma règle à Noé.', 'qu’elle avait prêté sa règle à Noé.'],
  ['Malo a répondu', 'Je ne connais pas ce chemin.', 'qu’il ne connaissait pas ce chemin.'],
  ['Nina a promis', 'Je rangerai mes livres.', 'qu’elle rangerait ses livres.'],
  ['Liam a annoncé', 'J’ai trouvé la clé.', 'qu’il avait trouvé la clé.'],
  ['Rita a expliqué', 'J’aide ma sœur.', 'qu’elle aidait sa sœur.'],
  ['Eden a dit', 'Je prends le car aujourd’hui.', 'qu’il prenait le car ce jour-là.'],
  ['Joana a dit', 'Je suis arrivée hier.', 'qu’elle était arrivée la veille.'],
  ['Sami a confirmé', 'J’ai réparé la lampe.', 'qu’il avait réparé la lampe.'],
  ['Maya a annoncé', 'Je lirai le message.', 'qu’elle lirait le message.'],
  ['Nadir a dit', 'Je visite le musée aujourd’hui.', 'qu’il visitait le musée ce jour-là.'],
  ['Inès a dit', 'Je suis restée au refuge.', 'qu’elle était restée au refuge.'],
  ['Noé a répondu', 'Je suis en avance.', 'qu’il était en avance.'],
  ['Éva a dit', 'Je reviendrai ici.', 'qu’elle reviendrait à cet endroit.'],
  ['Ilyas a promis', 'J’achèterai les billets demain.', 'qu’il achèterait les billets le lendemain.'],
] as const
const discourseNames = ['Narratif', 'Descriptif', 'Explicatif', 'Argumentatif']
const fictionalNotices = developedNominals.map((row, index) => {
  const mode = index % 4
  const story = shortStories[index]!
  const desc = `${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${row.adjective}. On les voit dans l’atelier.`
  const explain = `Pour obtenir ${row.base}, on prépare d’abord le matériel. La première étape permet de travailler sans se presser.`
  const argument = `Gardons ${row.base} pour le projet. Ce choix permet de réutiliser le matériel de l’atelier.`
  const text = [story.join(' '), row.plural ? desc : desc.replace('On les voit', 'On peut voir cet objet'), explain, argument][mode]!
  return selectLabel(text, 'Type de discours', discourseNames[mode]!, discourseNames,
    ['Le texte raconte des actions dans un ordre.', 'Le texte décrit un objet.', 'Le texte aide à comprendre une étape.',
      'Le texte défend un choix et donne une raison.'][mode]!)
})

export const discourse9 = [
  phrase9Bank('enonciation', 'reperes', 'Repérer l’émetteur et le destinataire',
    'Lisez la situation.\nRepérez les personnes, le lieu ou le moment.', 'transform',
    context.map((row, index) => {
      const [directive, answer, explanation] = ([
        ['Qui est l’émetteur ?', row.sender, 'L’émetteur parle.'],
        ['Qui est le destinataire ?', row.receiver, 'Le destinataire reçoit le message.'],
        ['Où sont les deux personnes ?', row.place, 'Le lieu précise où le message est prononcé.'],
        ['Dans « ici », de quel lieu parle la personne ?', row.place, 'Pour comprendre « ici », regardez le lieu de la situation.'],
      ] as const)[index % 4]!
      return copy(`${capital(row.place)} : ${row.sender} s’adresse à ${row.receiver}, ${row.moment}.\n« ${row.quote} »`,
        directive.startsWith('Dans') && !row.quote.includes('ici') ? 'Où sont les deux personnes ?' : directive, answer, explanation)
    })),
  phrase9Bank('enonciation', 'intentions', 'Identifier l’intention de l’émetteur',
    'Lisez le message.\nCochez l’intention principale de la personne qui parle.', 'choice',
    intents.map(([sentence, answer], index) => selectLabel(sentence, 'Intention', answer,
      grammarOptions([...new Set(intents.map(([, role]) => role))], answer, index, 4),
      `Le message sert ici à ${answer.toLowerCase()}.`))),
  phrase9Bank('enonciation', 'registres', 'Reconnaître les registres de langue',
    'Cochez le registre de la phrase.', 'choice',
    registers.flatMap(group => group.map((sentence, index) => selectLabel(sentence, 'Registre', registerNames[index]!, registerNames,
      'Le choix des mots et la construction de la phrase donnent des indices sur le registre.'))).slice(0, 50)),
  phrase9Bank('enonciation', 'communication', 'Distinguer une communication directe, différée ou rapportée',
    'Lisez la situation.\nChoisissez le type de communication.', 'choice', context.map((row, index) => {
      const types = ['Directe', 'Différée', 'Rapportée']
      const mode = index % 3
      const text = [`En face de ${row.receiver}, ${row.sender} dit : « ${row.quote} »`,
        `${row.sender} laisse un message. ${row.receiver} le lira plus tard.\n« ${row.quote} »`,
        `${row.receiver} rapporte ces paroles de ${row.sender} : « ${row.quote} »`][mode]!
      return selectLabel(text, 'Communication', types[mode]!, types, ['Les personnes échangent au même moment.',
        'Le message est reçu après son envoi.', 'Une personne rapporte les paroles d’une autre.'][mode]!)
    })),
  phrase9Bank('enonciation', 'ancre-coupe', 'Distinguer un énoncé ancré et un énoncé coupé de la situation',
    'Cherchez les indices de personne, de lieu et de temps.\nCochez la réponse.', 'choice', shortStories.map((story, index) => {
      const anchored = index % 2 === 0
      return selectLabel(anchored ? `« ${context[index]!.quote} » dit ${context[index]!.sender} à ${context[index]!.receiver}.`
        : 'Le jour de la sortie. ' + story.join(' '), 'Énoncé', anchored ? 'Ancré' : 'Coupé', ['Ancré', 'Coupé'],
        anchored ? 'Pour comprendre certains mots, il faut connaître la situation où la personne parle.'
          : 'Le passage donne son propre contexte. Il ne dépend pas du moment où on le lit.')
    })),
  phrase9Bank('enonciation', 'modalisation', 'Distinguer une probabilité et une appréciation',
    'Regardez les mots indiqués.\nChoisissez le type de modalisation.', 'choice', reportedClauses.map((row, index) => {
      const words = index % 2 === 0 ? ['Peut-être', 'Sans doute', 'Il paraît'][index % 3]!
        : ['Heureusement', 'Malheureusement', 'Quel dommage'][index % 3]!
      const prefix = words === 'Il paraît' ? 'Il paraît que ' : words === 'Quel dommage' ? 'Quel dommage : ' : words + ', '
      return selectLabel(`${prefix}${row.content}.`, `Modalisation avec « ${words.toLowerCase()} »`,
        index % 2 === 0 ? 'Probabilité' : 'Appréciation', ['Probabilité', 'Appréciation'],
        index % 2 === 0 ? 'Le mot présente l’information comme possible ou probable.' : 'Le mot indique le jugement de la personne qui parle.')
    })),
  phrase9Bank('discours', 'types', 'Reconnaître les types de discours',
    'Lisez le court extrait.\nChoisissez le type de discours.', 'choice', fictionalNotices),
  phrase9Bank('discours', 'direct-indirect', 'Transformer le discours direct en discours indirect',
    'Rapportez les paroles sans guillemets.\nAdaptez les pronoms et les temps si besoin.', 'transform', [
      ...timeShift.map(([intro, words, report]) => copy(`${intro} : « ${words} »`, '', `${intro} ${report}`,
        'Au discours indirect, adaptez les mots à la personne et au moment du récit.', 2)),
      ...reportedClauses.slice(0, 30).map((row, index) => index % 2 === 0
        ? copy(`${row.speaker} explique : « ${capital(row.content)}. »`, '', row.sentence, 'Employez « que » ou « qu’ » après le verbe.', 2)
        : copy(`${row.speaker} demande : « Est-ce que ${row.content} ? »`, '', row.question,
          'Employez « si » pour rapporter une question qui attend oui ou non.', 2)),
    ]),
]
