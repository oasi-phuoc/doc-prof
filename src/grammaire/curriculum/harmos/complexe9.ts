import { capital, copy, harmosBank, selectLabel, type ThemedBankArgs } from './bank'
import { grammarOptions } from './classes'
import { widerRelatives } from './classes-avancees'
import { subordinateRows } from './developed'
import { declarations, recognizeType, force } from './phrase'
import { shortStories } from './texts'
import { voiceRows } from './verbs'
import { developedAnalysis, simpleAnalysis } from './sentences'

export const phrase9Bank = (...args: ThemedBankArgs) => harmosBank('9H', 'phrase', ...args)

const propositions = ['Juxtaposition', 'Coordination', 'Subordination']

function elideThat(text: string) {
  return /^[aàâäeéèêëiîïoôöuùûüyœ]/iu.test(text) ? 'qu’' + text : 'que ' + text
}
const declaratives = [...developedAnalysis, ...simpleAnalysis].filter(row => row.subject !== row.pronoun).slice(0, 50)
const indirectClauses = declaratives.map((row, index) => {
  const content = `${row.subject} ${row.group}`
  const link = elideThat(content)
  const speaker = ['Léonie', 'Nora', 'Yara', 'Jonas', 'Sohan'][index % 5]!
  return { row, content, link, speaker, sentence: `${speaker} explique ${link}.`,
    question: `${speaker} demande si ${content}.` }
})
const otherClauses = [
  ['J’entends les enfants chanter.', 'les enfants chanter', 'Infinitive'],
  ['La pluie terminée, le match reprend.', 'la pluie terminée', 'Participiale'],
  ['Elle demande quand le bus part.', 'quand le bus part', 'Interrogative indirecte'],
  ['Je vois le chat traverser la cour.', 'le chat traverser la cour', 'Infinitive'],
  ['La porte fermée, nous partons.', 'la porte fermée', 'Participiale'],
  ['Nous ignorons où se trouve la clé.', 'où se trouve la clé', 'Interrogative indirecte'],
  ['Nora regarde les feuilles tomber.', 'les feuilles tomber', 'Infinitive'],
  ['Le travail fini, Lina se repose.', 'le travail fini', 'Participiale'],
  ['J’ignore pourquoi la cloche sonne.', 'pourquoi la cloche sonne', 'Interrogative indirecte'],
  ['Le chien entend les oiseaux chanter.', 'les oiseaux chanter', 'Infinitive'],
  ['Les billets achetés, on va au quai.', 'les billets achetés', 'Participiale'],
  ['Tu demandes qui viendra demain.', 'qui viendra demain', 'Interrogative indirecte'],
  ['Mina aperçoit les cyclistes descendre.', 'les cyclistes descendre', 'Infinitive'],
  ['Le soleil revenu, la classe sort.', 'le soleil revenu', 'Participiale'],
  ['Je ne sais pas si le musée est ouvert.', 'si le musée est ouvert', 'Interrogative indirecte'],
  ['On sent la voiture ralentir.', 'la voiture ralentir', 'Infinitive'],
  ['Le repas servi, les familles s’installent.', 'le repas servi', 'Participiale'],
  ['Le guide demande quel chemin nous prenons.', 'quel chemin nous prenons', 'Interrogative indirecte'],
  ['Vous voyez le soleil se lever.', 'le soleil se lever', 'Infinitive'],
  ['La cloche ayant sonné, les élèves entrent.', 'la cloche ayant sonné', 'Participiale'],
  ['Lina demande combien coûtent les billets.', 'combien coûtent les billets', 'Interrogative indirecte'],
  ['Elle entend son frère rire.', 'son frère rire', 'Infinitive'],
  ['La neige fondue, le sentier rouvre.', 'la neige fondue', 'Participiale'],
  ['Sami demande comment on répare ce vélo.', 'comment on répare ce vélo', 'Interrogative indirecte'],
  ['Tu regardes les lampes s’allumer.', 'les lampes s’allumer', 'Infinitive'],
  ['Les sacs rangés, on ferme la salle.', 'les sacs rangés', 'Participiale'],
  ['On ignore à quelle heure ferme la piscine.', 'à quelle heure ferme la piscine', 'Interrogative indirecte'],
  ['Elles voient l’oiseau quitter son nid.', 'l’oiseau quitter son nid', 'Infinitive'],
  ['Le moteur arrêté, le conducteur sort.', 'le moteur arrêté', 'Participiale'],
  ['Elle veut savoir où trouver du pain.', 'où trouver du pain', 'Interrogative indirecte'],
  ['Je sens le sol trembler.', 'le sol trembler', 'Infinitive'],
  ['Le bus arrivé, les joueurs montent.', 'le bus arrivé', 'Participiale'],
  ['Samir demande qui parle à la radio.', 'qui parle à la radio', 'Interrogative indirecte'],
  ['Il regarde Mina remplir le verre.', 'Mina remplir le verre', 'Infinitive'],
  ['Le vent tombé, le bateau repart.', 'le vent tombé', 'Participiale'],
  ['On demande quand arrive le prochain train.', 'quand arrive le prochain train', 'Interrogative indirecte'],
  ['Elles entendent les skis glisser.', 'les skis glisser', 'Infinitive'],
  ['Les lumières éteintes, le film commence.', 'les lumières éteintes', 'Participiale'],
  ['Léa veut savoir pourquoi le match commence tard.', 'pourquoi le match commence tard', 'Interrogative indirecte'],
  ['Il voit la mécanicienne se pencher.', 'la mécanicienne se pencher', 'Infinitive'],
  ['Le portail refermé, les chiens se calment.', 'le portail refermé', 'Participiale'],
  ['Noé demande si la neige a fondu.', 'si la neige a fondu', 'Interrogative indirecte'],
  ['Les parents regardent les élèves entrer.', 'les élèves entrer', 'Infinitive'],
  ['La route dégagée, la navette reprend son trajet.', 'la route dégagée', 'Participiale'],
  ['J’aimerais savoir quel bus va à Bulle.', 'quel bus va à Bulle', 'Interrogative indirecte'],
  ['Tu entends le chat gratter la porte.', 'le chat gratter la porte', 'Infinitive'],
  ['La place nettoyée, le marché ouvre.', 'la place nettoyée', 'Participiale'],
  ['Nous demandons quelle salle est libre.', 'quelle salle est libre', 'Interrogative indirecte'],
  ['Le public voit le rideau se lever.', 'le rideau se lever', 'Infinitive'],
  ['Le verre rempli, Mina ferme le robinet.', 'le verre rempli', 'Participiale'],
] as const

export const complex9 = [
  phrase9Bank('complexe', 'simple-complexe', 'Distinguer une phrase simple et une phrase complexe',
    'Repérez si la phrase contient une ou plusieurs propositions.\nCochez la bonne réponse.',
    'choice', voiceRows.map((row, index) => selectLabel(index % 2 === 0 ? row.passive : subordinateRows[index]!.sentence,
      'Type de construction', index % 2 === 0 ? 'Phrase simple' : 'Phrase complexe', ['Phrase simple', 'Phrase complexe'],
      index % 2 === 0 ? 'Il y a un seul verbe conjugué, même si la forme du verbe a deux mots.'
        : 'Il y a ici deux propositions, avec deux verbes conjugués.'))),
  phrase9Bank('complexe', 'liens', 'Distinguer juxtaposition, coordination et subordination',
    'Repérez les deux propositions.\nCochez le lien qui les relie.', 'choice', shortStories.map(([first, second], index) => {
      const mode = index % 3
      const sentence = mode === 2 ? subordinateRows[index]!.sentence
        : first.slice(0, -1) + (mode === 0 ? ', ' : ' et ') + second[0]!.toLowerCase() + second.slice(1)
      return selectLabel(sentence, 'Lien entre les propositions', propositions[mode]!, propositions,
        ['La virgule sépare les propositions.', '« Et » relie les propositions.', 'Un mot de liaison introduit une proposition qui dépend de l’autre.'][mode]!)
    })),
  phrase9Bank('complexe', 'subordination', 'Distinguer la principale et la subordonnée',
    'Regardez la proposition indiquée.\nCochez « principale » ou « subordonnée ».', 'choice',
    subordinateRows.map((row, index) => selectLabel(row.sentence, `Nature de « ${index % 2 === 0 ? row.main.slice(0, -1) : row.clause} »`,
      index % 2 === 0 ? 'Principale' : 'Subordonnée', ['Principale', 'Subordonnée'],
      'Une subordonnée dépend d’une autre proposition.'))),
  phrase9Bank('complexe', 'relative-creer', 'Créer une proposition subordonnée relative',
    'Reliez les deux phrases.\nUtilisez le pronom relatif indiqué.', 'transform',
    widerRelatives.map(row => copy(`${row.first}\n${row.second}`, `Utilisez « ${row.pronoun} ».`,
      row.sentence, 'La relative précise un nom de la première phrase.', 2))),
  phrase9Bank('complexe', 'relative-reperer', 'Identifier une proposition subordonnée relative',
    'Recopiez la relative.\nIndiquez le pronom qui l’introduit.', 'transform',
    widerRelatives.map(row => copy(row.sentence, '', `${row.relative} · ${row.pronoun}`, 'La relative précise un antécédent.'))),
  phrase9Bank('complexe', 'conjonctive', 'Indiquer la fonction d’une subordonnée conjonctive',
    'Regardez la subordonnée indiquée.\nChoisissez sa fonction.', 'choice',
    subordinateRows.map((row, index) => {
      const object = index % 3 === 0
      const words = object ? indirectClauses[index]!.link : row.clause
      const target = object ? 'Complément de verbe direct' : `Complément de ${row.value}`
      return selectLabel(object ? indirectClauses[index]!.sentence : row.sentence, `Fonction de « ${words} »`, target,
        grammarOptions(['Complément de verbe direct', 'Complément de temps', 'Complément de cause', 'Complément de but',
          'Complément de condition', 'Complément d’opposition'], target, index, 4),
        object ? 'La subordonnée complète le verbe « expliquer ».'
          : `La subordonnée apporte une précision de ${row.value}.`)
    })),
  phrase9Bank('complexe', 'que', 'Avec que, distinguer la relative et la conjonctive',
    'Regardez le rôle de « que » ou « qu’ ».\nCochez le type de subordonnée.', 'choice',
    widerRelatives.map((_, index) => {
      const relatives = widerRelatives.filter(row => row.pronoun === 'que' || row.pronoun === 'qu’')
      const relative = index % 2 === 0
      const model = relatives[Math.floor(index / 2) % relatives.length]!
      const phrase = relative ? index < relatives.length * 2 ? model.sentence : `Le guide montre ${model.noun} ${model.relative}.`
        : indirectClauses[index]!.sentence
      return selectLabel(phrase, 'Subordonnée avec « que »', relative ? 'Relative' : 'Conjonctive', ['Relative', 'Conjonctive'],
        relative ? '« Que » reprend un nom de la phrase.' : '« Que » introduit le complément du verbe.')
    })),
  phrase9Bank('complexe', 'autres-subordonnees', 'Distinguer les subordonnées infinitives, participiales et interrogatives indirectes',
    'Regardez la subordonnée indiquée.\nCochez sa forme.', 'choice',
    otherClauses.map(([phrase, part, label]) => selectLabel(phrase, `Forme de « ${part} »`, label,
      ['Infinitive', 'Participiale', 'Interrogative indirecte'],
      label === 'Infinitive' ? 'La subordonnée a son propre sujet et un verbe à l’infinitif.'
        : label === 'Participiale' ? 'La subordonnée a son propre sujet et un verbe au participe.'
          : 'La subordonnée rapporte une question sans poser la question directement.'))),
]

export const phraseAndVoice9 = [
  phrase9Bank('types', 'reconnaitre', 'Reconnaître les quatre types de phrases',
    'Lisez la phrase.\nIndiquez son type.', 'choice', declarations.map((_, i) => recognizeType(49 - i))),
  phrase9Bank('types', 'transformer', 'Transformer les types de phrases',
    'Réécrivez la phrase.\nUtilisez le type demandé.', 'transform',
    declarations.map((row, index) => {
      if (index % 4 === 0) return copy(row.affirmative, 'Posez une question avec une inversion.', row.inverted,
        'Reliez le verbe et le pronom sujet par un trait d’union.')
      if (index % 4 === 1) return copy(row.affirmative, 'Donnez la consigne à l’impératif.', `${capital(row.imperative)} ${row.tail}.`,
        'À l’impératif, n’écrivez pas le pronom sujet.')
      if (index % 4 === 2) return copy(force[index]!.exclaimed, 'Écrivez une phrase déclarative.', force[index]!.neutral, 'La phrase déclarative donne une information.')
      return copy(force[index]!.neutral, 'Écrivez une phrase exclamative.', force[index]!.exclaimed, 'La phrase exclamative exprime une réaction.')
    })),
  phrase9Bank('formes', 'positive-negative', 'Distinguer les formes positive et négative',
    'Cherchez les mots de négation.\nCochez la forme.', 'choice',
    declarations.map((row, index) => selectLabel(index % 2 === 0 ? row.negative : row.inverted, 'Forme',
      index % 2 === 0 ? 'Négative' : 'Positive', ['Négative', 'Positive'], 'Une négation est marquée par des mots comme « ne… pas ».'))),
  phrase9Bank('formes', 'active-passive', 'Distinguer les formes active et passive',
    'Lisez la phrase.\nIndiquez sa voix.', 'choice',
    voiceRows.map((row, index) => selectLabel(index % 2 === 0 ? row.passive : row.sentence, 'Voix',
      index % 2 === 0 ? 'Passive' : 'Active', ['Active', 'Passive'], 'Au passif, le sujet subit l’action.'))),
  phrase9Bank('formes', 'revisions', 'Reconnaître plusieurs formes de la même phrase',
    'Indiquez les formes de la phrase.\nPrécisez la négation, la mise en relief et la voix.', 'transform', voiceRows.map((row, index) => {
      if (index % 4 === 0) return copy(row.passive, '', 'affirmative · neutre · passive', 'Le sujet subit l’action.')
      if (index % 4 === 1) return copy(declarations[index]!.negative, '', 'négative · neutre · active', '« Ne… pas » marque la négation.')
      if (index % 4 === 2) return copy(row.passive.replace(/ (sont|est) /u, (_, verb: string) => verb === 'est' ? ' n’est pas ' : ' ne sont pas '),
        '', 'négative · neutre · passive', 'Le sujet subit l’action. « Ne… pas » marque la négation.')
      return copy(force[index]!.emphasis, '', 'affirmative · emphatique · active', 'La formule « c’est… qui » met le sujet en valeur.')
    })),
  phrase9Bank('voix', 'passif', 'Transformer une phrase active à la voix passive',
    'Commencez par ce qui subit l’action.\nGardez le temps et le sens de la phrase.', 'transform',
    voiceRows.map(row => copy(row.sentence, '', row.passive,
      'Avec « être », accordez le participe passé avec le nouveau sujet.', 2))),
]

export const reportedClauses = indirectClauses
