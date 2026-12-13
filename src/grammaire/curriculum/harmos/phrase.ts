import type { PhraseCategory } from '@/math/types'
import { capital, choice, copy, correct, harmosBank, order, selectLabel, type SchoolYear, type ThemedBankArgs } from './bank'
import { developedAnalysis, simpleAnalysis } from './sentences'
import { questionModels, shortStories } from './texts'
import { developedNominals } from './nominals'

function phraseBank(year: SchoolYear, ...args: ThemedBankArgs) {
  return harmosBank(year, 'phrase', ...args)
}

const vowels = /^[aàâäeéèêëiîïoôöuùûüyœ]/iu
const negativeForms = ['affirmative', 'négative']
const questionTypes = ['déclaratif', 'interrogatif']
const constructions = ['Est-ce que', 'Inversion simple', 'Mot interrogatif', 'Sujet repris par un pronom']
const verbOrder = 'Dans ces phrases, le sujet vient avant le verbe.'
const chronologyExplanation = 'Les phrases suivent l’ordre des actions.'
const typeExplanation = 'Une phrase interrogative pose une question. Une phrase déclarative donne une information.'
const types7 = ['déclaratif', 'interrogatif', 'impératif']
const negativeExplanation = 'Dans cette phrase négative, les mots de négation entourent le verbe.'

function negativeVerb(verb: string) {
  return `${vowels.test(verb) ? 'n’' : 'ne '}${verb} pas`
}

export function estCe(subject: string, verb: string, tail: string) {
  return `Est-ce ${vowels.test(subject) ? 'qu’' : 'que '}${subject} ${verb}${tail ? ' ' + tail : ''} ?`
}

function inversion(verb: string, pronoun: string) {
  const liaison = ['il', 'elle', 'on'].includes(pronoun) && !/[td]$/u.test(verb) ? '-t-' : '-'
  return verb + liaison + pronoun
}

function words(text: string, category: PhraseCategory) {
  return text.split(' ').filter(Boolean).map(word => [word, category] as const)
}

const declarations = questionModels.map(([subject, verb, tail, imperative]) => ({
  subject, verb, tail, imperative,
  affirmative: `${capital(subject)} ${verb} ${tail}.`,
  negative: `${capital(subject)} ${negativeVerb(verb)} ${tail === 'de l’eau' ? 'd’eau' : tail}.`,
  inverted: `${capital(inversion(verb, subject))} ${tail} ?`,
  withFormula: estCe(subject, verb, tail),
}))

const variedNegations = [
  ['Ana vient encore au club.', 'Ana ne vient plus au club.', 'encore', 'ne… plus'],
  ['Les deux amis jouent parfois ensemble.', 'Les deux amis ne jouent jamais ensemble.', 'parfois', 'ne… jamais'],
  ['J’apporte quelque chose à boire.', 'Je n’apporte rien à boire.', 'quelque chose', 'ne… rien'],
  ['Tu vois quelqu’un sous le préau.', 'Tu ne vois personne sous le préau.', 'quelqu’un', 'ne… personne'],
  ['Le magasin ouvre le dimanche.', 'Le magasin n’ouvre pas le dimanche.', '', 'ne… pas'],
  ['Mon oncle prend encore le train.', 'Mon oncle ne prend plus le train.', 'encore', 'ne… plus'],
  ['Nous achetons quelque chose au marché.', 'Nous n’achetons rien au marché.', 'quelque chose', 'ne… rien'],
  ['Les élèves parlent parfois de la sortie.', 'Les élèves ne parlent jamais de la sortie.', 'parfois', 'ne… jamais'],
  ['Vous attendez quelqu’un dans le hall.', 'Vous n’attendez personne dans le hall.', 'quelqu’un', 'ne… personne'],
  ['Il neige encore à la station.', 'Il ne neige plus à la station.', 'encore', 'ne… plus'],
  ['J’ai quelque chose dans la poche.', 'Je n’ai rien dans la poche.', 'quelque chose', 'ne… rien'],
  ['Elles chantent parfois dans le bus.', 'Elles ne chantent jamais dans le bus.', 'parfois', 'ne… jamais'],
  ['Tu entends quelqu’un dans le couloir.', 'Tu n’entends personne dans le couloir.', 'quelqu’un', 'ne… personne'],
  ['L’horloge marche encore.', 'L’horloge ne marche plus.', 'encore', 'ne… plus'],
  ['On trouve quelque chose sous le banc.', 'On ne trouve rien sous le banc.', 'quelque chose', 'ne… rien'],
  ['Je sors parfois sans mon bonnet.', 'Je ne sors jamais sans mon bonnet.', 'parfois', 'ne… jamais'],
  ['Vous connaissez quelqu’un ici.', 'Vous ne connaissez personne ici.', 'quelqu’un', 'ne… personne'],
  ['Elle accompagne sa sœur à pied.', 'Elle n’accompagne pas sa sœur à pied.', '', 'ne… pas'],
  ['Cette équipe s’entraîne encore dehors.', 'Cette équipe ne s’entraîne plus dehors.', 'encore', 'ne… plus'],
  ['Léo commande parfois le menu du jour.', 'Léo ne commande jamais le menu du jour.', 'parfois', 'ne… jamais'],
] as const

const plainNegation = declarations.slice(0, 40).map(({ affirmative, negative }) => [affirmative, negative, '', 'ne… pas'] as const)
const negations5 = [...plainNegation.slice(0, 30), ...variedNegations]
const negations6 = [...plainNegation.slice(0, 20), ...declarations.slice(-10).map(({ affirmative, negative }) =>
  [affirmative, negative, '', 'ne… pas'] as const), ...variedNegations.slice().reverse()]
type NegationPair = readonly [string, string, string, string]

function transformForm([affirmative, negative, replacement, cue]: NegationPair, index: number) {
  return index % 2 === 0
    ? copy(affirmative, `Mettez la phrase à la forme négative avec « ${cue} ».`, negative, negativeExplanation)
    : copy(negative, replacement ? `Mettez la phrase à la forme affirmative. Utilisez « ${replacement} ».`
      : 'Mettez la phrase à la forme affirmative.', affirmative, 'La forme affirmative exprime l’idée sans négation.')
}

function identifyForm([affirmative, negative]: NegationPair, index: number) {
  const isNegative = index % 2 === 1
  return selectLabel(isNegative ? negative : affirmative, 'Forme', negativeForms[Number(isNegative)]!, negativeForms,
    isNegative ? negativeExplanation : 'Cette phrase donne une information sous la forme affirmative.')
}

export const phrase5 = [
  phraseBank('5H', 'phrase', 'creer', 'Créer des phrases',
    'Remettez les mots dans l’ordre.\nCommencez par une majuscule.\nTerminez par un point.',
    'order', simpleAnalysis.map(row => order([
      ...words(row.subject, row.form === 'Pronom personnel' ? 'pronom' : 'nom'),
      ...words(row.verb, 'verbe'), ...words(row.complements.join(' '), 'nom'),
    ], row.core, verbOrder))),
  phraseBank('5H', 'ponctuation', 'ajouter', 'Ajouter les majuscules, les virgules et les points',
    'Lisez le texte.\nRemettez les majuscules et les points.\nAjoutez une virgule après « D’abord » si ce mot apparaît.',
    'correct', shortStories.map((story, index) => {
      const parts = index % 2 === 0 ? story : [`D’abord, ${story[0]}`, story[1], story[2]]
      return correct(parts.join(' ').replace(/[.,]/gu, '').toLowerCase(), parts.join(' '),
        'Une majuscule commence la phrase. Un point la termine.', 2)
    })),
  phraseBank('5H', 'phrase', 'ordre-texte', 'Ordonner les phrases d’un texte',
    'Lisez les trois phrases.\nPlacez-les dans l’ordre des actions.',
    'order', shortStories.map(story => order(story.map(line => [line, 'nom'] as const), story.join(' '), chronologyExplanation, true))),
  phraseBank('5H', 'formes', 'reconnaitre', 'Reconnaître une phrase affirmative ou négative',
    'Lisez la phrase.\nCochez sa forme.',
    'choice', negations5.map(identifyForm)),
  phraseBank('5H', 'formes', 'transformer', 'Transformer une phrase affirmative ou négative',
    'Suivez la consigne.\nRéécrivez la phrase entière.',
    'transform', negations5.map(transformForm)),
]

const interrogatives = [
  ['___ prend le premier bus ?', 'Qui', 'La voisine de Lino.'],
  ['___ poses-tu ton sac ?', 'Où', 'Sous le banc.'],
  ['___ commence la rencontre ?', 'Quand', 'À neuf heures.'],
  ['___ prépares-tu pour le goûter ?', 'Que', 'Une salade de fruits.'],
  ['___ arrives-tu en retard ?', 'Pourquoi', 'Parce que le bus est en panne.'],
  ['___ écris-tu ton nom sur ce carton ?', 'Comment', 'Avec un feutre noir.'],
  ['___ de cahiers manquent au total ?', 'Combien', 'Trois.'],
  ['___ a planté les graines cette année ?', 'Qui', 'La nouvelle jardinière.'],
  ['___ se trouve le refuge ?', 'Où', 'Au pied du sommet.'],
  ['___ arrives-tu à Lausanne ?', 'Quand', 'Demain matin.'],
  ['___ dessines-tu sur la carte ?', 'Que', 'Le chemin de la gare.'],
  ['___ le spectacle est-il annulé ?', 'Pourquoi', 'Parce que la salle est fermée.'],
  ['___ ouvre-t-on cette boîte ?', 'Comment', 'Avec la clé plate.'],
  ['___ d’enfants vont à la piscine ?', 'Combien', 'Dix.'],
  ['___ garde le chien pendant la sortie ?', 'Qui', 'Lina.'],
  ['___ les élèves déjeunent-ils ?', 'Où', 'Sous les arbres.'],
  ['___ ferme la boulangerie ?', 'Quand', 'À midi et demi.'],
  ['___ lis-tu en ce moment ?', 'Que', 'Un roman sur la mer.'],
  ['___ portez-vous des gants ?', 'Pourquoi', 'Parce qu’il fait froid.'],
  ['___ viens-tu à l’école ?', 'Comment', 'À vélo.'],
  ['___ de places reste-t-il au premier rang ?', 'Combien', 'Quatre.'],
  ['___ a laissé cette écharpe ?', 'Qui', 'Mon petit frère.'],
  ['___ est le cahier de dessin ?', 'Où', 'Dans le tiroir.'],
  ['___ pars-tu au camp ?', 'Quand', 'La semaine prochaine.'],
  ['___ rapportes-tu de la bibliothèque ?', 'Que', 'Deux magazines.'],
  ['___ l’enfant sourit-il ?', 'Pourquoi', 'Parce qu’il a gagné.'],
  ['___ Nadia monte-t-elle le carton ?', 'Comment', 'Avec l’ascenseur.'],
  ['___ de minutes dure le trajet ?', 'Combien', 'Vingt minutes.'],
  ['___ a dessiné cette affiche ?', 'Qui', 'Notre classe.'],
  ['___ peut-on pique-niquer ?', 'Où', 'Au bord de l’eau.'],
  ['___ termine-t-on les inscriptions ?', 'Quand', 'Vendredi à dix-sept heures.'],
  ['___ proposes-tu à tes invités ?', 'Que', 'Du jus de pomme.'],
  ['___ l’équipe répète-t-elle le spectacle ?', 'Pourquoi', 'Pour être prête samedi.'],
  ['___ as-tu réparé la selle ?', 'Comment', 'Avec une clé et deux vis.'],
  ['___ d’étages l’immeuble a-t-il ?', 'Combien', 'Six.'],
  ['___ conduit le car ?', 'Qui', 'La dame au gilet jaune.'],
  ['___ mettez-vous les manteaux ?', 'Où', 'Au vestiaire.'],
  ['___ ton cours de piano a-t-il lieu ?', 'Quand', 'Tous les jeudis.'],
  ['___ rangez-vous dans le panier ?', 'Que', 'Des pommes.'],
  ['___ avez-vous fermé le portail ?', 'Pourquoi', 'Pour protéger les chiens.'],
  ['___ Nour envoie-t-elle son dessin ?', 'Comment', 'Par la poste.'],
  ['___ de sets l’équipe a-t-elle gagnés ?', 'Combien', 'Deux sets.'],
  ['___ apporte la trousse de secours ?', 'Qui', 'Les monitrices.'],
  ['___ as-tu trouvé les lunettes ?', 'Où', 'Sur la terrasse.'],
  ['___ le train est-il arrivé ?', 'Quand', 'Il y a dix minutes.'],
  ['___ veux-tu peindre sur le mur ?', 'Que', 'Un grand soleil.'],
  ['___ le sol est-il mouillé ?', 'Pourquoi', 'Parce que la pluie est entrée.'],
  ['___ le chat est-il monté ici ?', 'Comment', 'Par la branche du pommier.'],
  ['___ de tasses veux-tu pour la fête ?', 'Combien', 'Douze tasses.'],
  ['___ accueille les visiteurs cet après-midi ?', 'Qui', 'Le guide du musée.'],
] as const
const questionWords = ['Qui', 'Où', 'Quand', 'Que', 'Pourquoi', 'Comment', 'Combien']

const allQuestionForms = declarations.map((row, index) => {
  if (index % 4 === 0) return [row.withFormula, constructions[0]!] as const
  if (index % 4 === 1) return [row.inverted, constructions[1]!] as const
  if (index % 4 === 2) return [interrogatives[index]![0].replace('___', interrogatives[index]![1]), constructions[2]!] as const
  const nested = developedAnalysis.filter(candidate => candidate.subject !== candidate.pronoun)[index % 25]!
  return [`${capital(nested.subject)} ${inversion(nested.verb, nested.pronoun)} ${nested.complements.join(' ') || nested.adjunct} ?`, constructions[3]!] as const
})

export const phrase6 = [
  phraseBank('6H', 'types', 'reconnaitre-1', 'Reconnaître le type déclaratif ou interrogatif · série 1',
    'Lisez la phrase.\nCochez son type.',
    'choice', declarations.map((row, index) => selectLabel(index % 2 === 0 ? row.affirmative : row.withFormula,
      'Type', questionTypes[index % 2]!, questionTypes, typeExplanation))),
  phraseBank('6H', 'types', 'reconnaitre-2', 'Reconnaître le type déclaratif ou interrogatif · série 2',
    'Repérez si la phrase donne une information ou pose une question.\nCochez son type.',
    'choice', declarations.map((row, index) => selectLabel(index % 2 === 0 ? row.inverted : row.negative,
      'Type', questionTypes[index % 2 === 0 ? 1 : 0]!, questionTypes, typeExplanation))),
  phraseBank('6H', 'interrogation', 'constructions', 'Repérer les constructions d’une question',
    'Lisez la question.\nCochez sa construction.\nExemple\nVenez-vous ? → Inversion simple',
    'choice', allQuestionForms.map(([question, form]) =>
      selectLabel(question, 'Construction', form, constructions, `La question utilise cette construction : ${form.toLowerCase()}.`))),
  phraseBank('6H', 'interrogation', 'manipuler', 'Changer la construction d’une question',
    'Réécrivez la question.\nUtilisez la construction demandée.',
    'transform', declarations.map((row, index) => index % 2 === 0
      ? copy(row.inverted, 'Commencez par « Est-ce que ».', row.withFormula, 'Après « est-ce que », le sujet vient avant le verbe.')
      : copy(row.withFormula, 'Placez le pronom sujet après le verbe.', row.inverted, 'Reliez le verbe et le pronom avec un trait d’union.'))),
  phraseBank('6H', 'interrogation', 'mots', 'Utiliser les mots interrogatifs',
    'Lisez la réponse.\nChoisissez le mot qui convient au début de la question.',
    'choice', interrogatives.map(([question, word, answer], index) => choice(`Réponse : ${answer}\n${question}`, word,
      [word, ...questionWords.filter(value => value !== word).filter((_, orderIndex) => orderIndex % 3 === index % 3).slice(0, 2)],
      `« ${word} » permet de demander cette information.`))),
  phraseBank('6H', 'interrogation', 'creer', 'Créer des phrases interrogatives',
    'Remettez les mots dans l’ordre.\nTerminez par un point d’interrogation.',
    'order', allQuestionForms.map(([question]) =>
      order(words(question.replace(/ \?$/u, ''), 'nom'), question, 'Le point d’interrogation termine la question.'))),
  phraseBank('6H', 'interrogation', 'transformer', 'Transformer une phrase déclarative ou interrogative',
    'Changez le type de la phrase.\nSuivez la consigne sous la phrase.',
    'transform', declarations.map((row, index) => index % 3 === 0
      ? copy(row.affirmative, 'Posez une question avec « Est-ce que ».', row.withFormula, typeExplanation)
      : index % 3 === 1 ? copy(row.affirmative, 'Posez une question avec l’inversion du sujet et du verbe.', row.inverted, typeExplanation)
        : copy(row.inverted, 'Écrivez la phrase déclarative.', row.affirmative, typeExplanation))),
  phraseBank('6H', 'formes', 'reconnaitre', 'Reconnaître les formes positive et négative',
    'Lisez la phrase.\nCochez sa forme.',
    'choice', negations6.map(identifyForm)),
  phraseBank('6H', 'formes', 'transformer', 'Transformer une phrase positive ou négative',
    'Réécrivez la phrase.\nRespectez la forme indiquée.',
    'transform', negations6.map(transformForm)),
  phraseBank('6H', 'types', 'type-forme', 'Indiquer le type et la forme de la phrase',
    'Repérez le type et la forme.\nChoisissez entre déclaratif et interrogatif.\nChoisissez entre affirmative et négative.',
    'transform', declarations.map((row, index) => {
      const text = [row.affirmative, row.withFormula, row.negative,
        estCe(row.subject, negativeVerb(row.verb), row.tail === 'de l’eau' ? 'd’eau' : row.tail)][index % 4]!
      return copy(text, '', `${text.endsWith('?') ? 'Interrogatif' : 'Déclaratif'} · ${negativeForms[Number(index % 4 >= 2)]!}`,
        'Le type indique le rôle de la phrase. La forme indique si elle contient une négation.')
    })),
]

const exclamations = [
  'Quelle belle vue sur la vallée !', 'Comme ce lac est calme !', 'Quel beau déguisement !',
  'Quelle bonne surprise !', 'Comme cette soupe sent bon !', 'Quel match difficile !',
  'Comme tu cours vite !', 'Quelle histoire étonnante !', 'Comme ces châtaignes sont bonnes !',
  'Quel froid ce matin !',
]

function punctuation7(index: number) {
  const row = declarations[index]!
  if (index < 10) {
    const full = [row.withFormula, row.affirmative, exclamations[index]!][index % 3]!
    const punctuation = full.at(-1)!
    return correct(full.slice(0, -1).trimEnd(), full,
      punctuation === '?' ? 'Le point d’interrogation termine une question.'
        : punctuation === '!' ? 'Le point d’exclamation exprime ici une émotion.' : 'Le point termine une information.')
  }
  if (index < 30) {
    const sentence = developedAnalysis[index]!.moved
    const revised = sentence.includes(',') ? sentence : developedAnalysis[index]!.sentence
    return correct(revised.replace(',', ''), revised, 'Une virgule sépare ici le complément placé au début.')
  }
  const first = row.withFormula
  const second = `Oui, ${row.subject === 'tu' ? 'je' : row.subject === 'vous' ? 'nous' : 'nous'} ${row.subject === 'tu' ? 'suis prêt' : 'sommes prêts'}.`
  return correct(`${first.replace(/ \?$/u, '')}\n${second.replace(/[,\.]/gu, '')}`,
    `— ${first}\n— ${second}`, 'Mettez un tiret quand une autre personne parle. Ajoutez les signes de fin.', 2)
}

export const phrase7 = [
  phraseBank('7H', 'ponctuation', 'signes', 'Ponctuer des phrases et un dialogue',
    'Ajoutez les signes de ponctuation qui manquent.\nDans un dialogue, marquez chaque prise de parole.',
    'correct', declarations.map((_, index) => punctuation7(index))),
  phraseBank('7H', 'phrase', 'creer', 'Créer des phrases avec des groupes de mots',
    'Mettez les groupes de mots dans l’ordre.\nRéécrivez la phrase avec sa ponctuation.',
    'order', developedAnalysis.map((row, index) => {
      const groups = index % 3 === 0 ? [`${capital(row.adjunct)},`, row.subject, row.group + '.']
        : [capital(row.subject), row.group, row.adjunct + '.']
      return order(groups.map(group => [group, 'nom'] as const), row.sentence,
        'Placez le sujet devant le groupe verbal. Placez le complément au début ou à la fin.', true)
    })),
  phraseBank('7H', 'types', 'reconnaitre', 'Reconnaître le type déclaratif, interrogatif ou impératif',
    'Lisez la phrase.\nCochez son type.',
    'choice', declarations.map((row, index) => selectLabel(
      [row.negative, row.inverted, `${capital(row.imperative)} ${row.tail}.`][index % 3]!,
      'Type', types7[index % 3]!, types7,
      index % 3 === 2 ? 'Cette phrase donne une consigne. Le sujet n’est pas écrit.' : typeExplanation))),
  phraseBank('7H', 'imperatif', 'verbes', 'Écrire les verbes à l’impératif',
    'Écrivez le verbe à l’impératif.\nGardez la même personne.\nExemple\nTu regardes → Regarde !',
    'transform', declarations.map(row => copy(`${capital(row.subject)} ${row.verb}`, '', capital(row.imperative) + ' !',
      'À l’impératif, on ne met pas le pronom sujet devant le verbe.'))),
  phraseBank('7H', 'imperatif', 'transformer', 'Transformer une phrase déclarative ou impérative',
    'Changez le type de la phrase.\nSuivez la consigne.',
    'transform', declarations.map((row, index) => {
      const imperative = `${capital(row.imperative)} ${row.tail}.`
      return index % 2 === 0 ? copy(row.affirmative, 'Écrivez la phrase à l’impératif.', imperative,
        'Gardez le même sens. Écrivez le verbe à l’impératif sans sujet.')
        : copy(imperative, `Écrivez une phrase déclarative. Commencez par « ${capital(row.subject)} ».`, row.affirmative,
          'Remettez le sujet devant le verbe.')
    })),
  phraseBank('7H', 'interrogation', 'information', 'Poser une question sur une information',
    'Lisez l’information donnée.\nÉcrivez la question qui permet de l’obtenir.',
    'transform', interrogatives.map(([question, word, answer]) => {
      const remainder = question.replace(/^___ /u, '').replace(/ \?$/u, '')
      return copy(`Information recherchée : ${answer}\nMots de la phrase : ${remainder}.`,
        `Commencez la question par « ${word} ».`, question.replace('___', word),
        'Le mot interrogatif indique le type d’information que la question demande.')
    })),
]

const typeNames = [...types7, 'exclamatif']
const force = developedNominals.map(row => ({
  neutral: `${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${row.adjective}.`,
  exclaimed: `${['Quel', 'Quelle', 'Quels', 'Quelles'][row.agreement]} ${row.noun} ${row.adjective} !`,
  question: estCe(row.base, row.plural ? 'sont' : 'est', row.adjective),
  emphasis: `${row.plural ? 'Ce sont' : 'C’est'} ${row.base} qui ${row.plural ? 'sont' : 'est'} ${row.adjective}.`,
}))

function recognizeType(index: number) {
  const row = declarations[index]!
  const kind = index % typeNames.length
  const sentence = [row.affirmative, row.inverted, `${capital(row.imperative)} ${row.tail}.`, force[index]!.exclaimed][kind]!
  return selectLabel(sentence, 'Type de phrase', typeNames[kind]!, typeNames,
    ['La phrase donne une information.', 'La phrase pose une question.', 'La phrase donne une consigne.',
      'La phrase exprime une réaction forte.'][kind]!)
}

export const phrase8 = [
  phraseBank('8H', 'ponctuation', 'dialogue', 'Ponctuer un dialogue',
    'Réécrivez le dialogue.\nAjoutez les tirets et les signes de ponctuation.', 'correct',
    declarations.map(row => {
      const question = row.inverted
      const answer = row.subject === 'tu' ? 'Oui, je suis d’accord.' : 'Oui, bien sûr.'
      const dialogue = `— ${question}\n— ${answer}`
      return correct(`${question.replace(/ \?$/u, '')}\n${answer.replace(/[,.]/gu, '')}`, dialogue,
        'Le tiret marque un changement de personne. Le point d’interrogation termine la question.', 2)
    })),
  phraseBank('8H', 'types', 'reconnaitre', 'Reconnaître les quatre types de phrases',
    'Lisez la phrase.\nCochez son type.', 'choice', declarations.map((_, i) => recognizeType(i))),
  phraseBank('8H', 'types', 'exclamer', 'Transformer une phrase déclarative ou exclamative',
    'Suivez la consigne.\nGardez le nom et l’adjectif.', 'transform', force.map((row, index) => index % 2 === 0
      ? copy(row.neutral, 'Écrivez une phrase exclamative. Commencez par « Quel », « Quelle », « Quels » ou « Quelles ».', row.exclaimed,
        'Le déterminant exclamatif s’accorde avec le nom.')
      : copy(row.exclaimed, 'Écrivez une phrase déclarative.', row.neutral, 'Une phrase déclarative présente ici la même information.'))),
  phraseBank('8H', 'types', 'transformer-4', 'Transformer les quatre types de phrases',
    'Réécrivez la phrase avec le type demandé.', 'transform', declarations.map((row, index) => {
      if (index % 4 === 0) return copy(row.negative, 'Posez une question avec « Est-ce que ».',
        estCe(row.subject, negativeVerb(row.verb), row.tail === 'de l’eau' ? 'd’eau' : row.tail), typeExplanation)
      if (index % 4 === 1) return copy(row.inverted, 'Écrivez la phrase déclarative.', row.affirmative, typeExplanation)
      if (index % 4 === 2) return copy(row.affirmative, 'Écrivez la phrase impérative.', `${capital(row.imperative)} ${row.tail}.`,
        'À l’impératif, le pronom sujet n’est pas écrit.')
      const example = force[index]!
      return copy(example.neutral, 'Écrivez une phrase exclamative.', example.exclaimed, 'La phrase exclamative exprime une réaction.')
    })),
  phraseBank('8H', 'formes', 'reconnaitre', 'Reconnaître la forme positive ou négative',
    'Lisez la phrase.\nCochez sa forme.', 'choice', negations6.slice().reverse().map(identifyForm)),
  phraseBank('8H', 'formes', 'transformer', 'Transformer les phrases positives et négatives',
    'Réécrivez la phrase à la forme demandée.', 'transform', negations6.slice().reverse().map(transformForm)),
  phraseBank('8H', 'formes', 'neutre-emphatique', 'Reconnaître la forme neutre ou emphatique',
    'Indiquez si la phrase met un groupe de mots en valeur.', 'choice', force.map((row, index) => selectLabel(
      index % 2 === 0 ? row.neutral : row.emphasis, 'Forme', index % 2 === 0 ? 'Neutre' : 'Emphatique', ['Neutre', 'Emphatique'],
      index % 2 === 0 ? 'La phrase présente l’information sans mettre un mot en relief.' : '« C’est » ou « Ce sont » met ici le sujet en relief.'))),
  phraseBank('8H', 'types', 'type-forme', 'Préciser le type et la forme d’une phrase',
    'Écrivez le type de la phrase.\nPrécisez si sa forme est positive ou négative.', 'transform',
    declarations.map((row, index) => {
      const type = typeNames[index % typeNames.length]!
      const sentence = [row.negative, row.inverted, `${capital(row.imperative)} ${row.tail}.`, force[index]!.exclaimed][index % 4]!
      return copy(sentence, '', `${type} · ${index % 4 === 0 ? 'négative' : 'positive'}`,
        'Le type indique ce que fait la phrase. La forme indique ici la présence d’une négation.')
    })),
]

export { declarations, force, recognizeType, transformForm, identifyForm, negations6, typeNames }
