import { capital, choice, copy, selectLabel } from './bank'
import { classBank, grammarOptions, initialPreposition, prepGroups } from './classes'
import { developedAnalysis } from './sentences'

export const regularAdverbs = [
  ['rapide', 'rapidement', 'à grande vitesse', 'Le patineur avance'],
  ['calme', 'calmement', 'avec calme', 'La monitrice explique la règle'],
  ['lent', 'lentement', 'sans se presser', 'La tortue traverse le chemin'],
  ['doux', 'doucement', 'avec douceur', 'L’enfant caresse le chat'],
  ['attentif', 'attentivement', 'avec attention', 'Samir lit la notice'],
  ['soigneux', 'soigneusement', 'avec soin', 'Mila emballe le vase'],
  ['simple', 'simplement', 'de façon simple', 'Nora explique son dessin'],
  ['discret', 'discrètement', 'sans se faire remarquer', 'La voisine quitte la salle'],
  ['long', 'longuement', 'pendant longtemps', 'Nous regardons le paysage'],
  ['sérieux', 'sérieusement', 'avec sérieux', 'Aya prépare son exposé'],
  ['précis', 'précisément', 'avec précision', 'Le menuisier mesure la planche'],
  ['poli', 'poliment', 'avec politesse', 'Enzo demande son chemin'],
  ['joyeux', 'joyeusement', 'avec joie', 'Les joueuses fêtent la victoire'],
  ['silencieux', 'silencieusement', 'sans bruit', 'Le chat traverse le salon'],
  ['facile', 'facilement', 'sans difficulté', 'Lina ouvre le bocal'],
  ['difficile', 'difficilement', 'avec difficulté', 'Le vélo monte la pente'],
  ['correct', 'correctement', 'de façon correcte', 'Yanis écrit son adresse'],
  ['heureux', 'heureusement', 'par chance', 'Le train attend encore'],
  ['net', 'nettement', 'de façon nette', 'Le panneau se détache sur le mur'],
  ['fort', 'fortement', 'avec force', 'Le vent souffle entre les maisons'],
  ['léger', 'légèrement', 'un peu', 'Léa tourne la tête'],
  ['naturel', 'naturellement', 'de façon naturelle', 'Les deux amis parlent'],
  ['sec', 'sèchement', 'd’un ton sec', 'Le monsieur répond'],
  ['soudain', 'soudainement', 'tout à coup', 'La lampe s’éteint'],
  ['vrai', 'vraiment', 'pour de vrai', 'Ce sentier est étroit'],
  ['absolu', 'absolument', 'tout à fait', 'La présidente veut terminer'],
  ['brutal', 'brutalement', 'de façon brusque', 'Le car s’arrête'],
  ['total', 'totalement', 'en entier', 'L’eau recouvre la prairie'],
  ['chaud', 'chaudement', 'avec des habits chauds', 'Les enfants s’habillent'],
  ['froid', 'froidement', 'sans chaleur', 'Il salue son voisin'],
  ['clair', 'clairement', 'de façon claire', 'Le guide montre le trajet'],
  ['violent', 'violemment', 'avec violence', 'L’orage secoue les branches'],
  ['ferme', 'fermement', 'avec fermeté', 'La cheffe refuse ce choix'],
  ['curieux', 'curieusement', 'avec curiosité', 'Le garçon observe la petite boîte'],
  ['patient', 'patiemment', 'avec patience', 'Les visiteurs attendent'],
  ['pénible', 'péniblement', 'avec peine', 'Nous remontons la rue'],
  ['paisible', 'paisiblement', 'en paix', 'Le chien dort au soleil'],
  ['rare', 'rarement', 'peu souvent', 'Le bus s’arrête ici'],
  ['régulier', 'régulièrement', 'à intervalles réguliers', 'Nous nettoyons les pinceaux'],
  ['fréquent', 'fréquemment', 'souvent', 'Ce groupe visite le musée'],
  ['large', 'largement', 'de beaucoup', 'Les élèves dépassent leur objectif'],
  ['tranquille', 'tranquillement', 'sans agitation', 'Les deux cousines marchent'],
  ['prudent', 'prudemment', 'avec prudence', 'Malo descend les marches'],
  ['final', 'finalement', 'à la fin', 'Le club choisit un autre terrain'],
  ['vif', 'vivement', 'avec énergie', 'La joueuse réagit'],
  ['étrange', 'étrangement', 'de façon étrange', 'Le réveil sonne'],
  ['géométrique', 'géométriquement', 'de façon géométrique', 'On organise ces carrés'],
  ['exact', 'exactement', 'sans écart', 'Nina reproduit le modèle'],
  ['complet', 'complètement', 'tout à fait', 'La neige couvre les champs'],
  ['généreux', 'généreusement', 'avec générosité', 'La vendeuse remplit les sachets'],
] as const
const intensiveAdverbs = [
  ['brillant', 'brillamment', ['La pianiste joue son morceau', 'L’équipe défend son titre', 'Mina présente son projet']],
  ['courant', 'couramment', ['Léna parle italien', 'Mon oncle lit le portugais', 'Notre guide s’exprime en français']],
  ['constant', 'constamment', ['L’appareil vibre', 'La rivière change de niveau', 'Le petit chien remue la queue']],
  ['suffisant', 'suffisamment', ['Le four chauffe', 'Lina se repose', 'Le jury reçoit de réponses']],
  ['abondant', 'abondamment', ['Il pleut', 'Nous arrosons les plantes', 'Ce lilas fleurit']],
  ['méchant', 'méchamment', ['Le personnage répond', 'Le renard parle au corbeau', 'Le voisin chasse le chat']],
  ['élégant', 'élégamment', ['Les danseuses tournent', 'Ana porte son foulard', 'Le comédien salue le public']],
  ['bruyant', 'bruyamment', ['Lorenzo ferme la porte', 'Le public applaudit', 'Le ballon éclate']],
  ['prudent', 'prudemment', ['Le cycliste prend le virage', 'La classe longe la route', 'Nora approche le hérisson']],
  ['patient', 'patiemment', ['Le chien attend sa gamelle', 'Je répare la chaîne', 'La couturière enfile l’aiguille']],
  ['évident', 'évidemment', ['Il reconnaît sa propre photo', 'Nous prenons nos billets', 'Elle garde la clé de chez elle']],
  ['différent', 'différemment', ['Cette élève dessine le plan', 'Mon frère prépare la soupe', 'Le guide présente le village']],
  ['récent', 'récemment', ['Le musée a rouvert', 'La commune a planté ces arbres', 'J’ai changé de cartable']],
  ['fréquent', 'fréquemment', ['L’oiseau revient à la mangeoire', 'La bibliothécaire prête ce roman', 'Le technicien vérifie le filtre']],
  ['violent', 'violemment', ['La grêle frappe le toit', 'Le vent claque la porte', 'La vague heurte la digue']],
  ['apparent', 'apparemment', ['Le train a du retard', 'Lise a oublié le cahier', 'La boutique ouvre plus tard']],
  ['intelligent', 'intelligemment', ['Mila organise son exposé', 'L’équipe partage les tâches', 'Omar règle le problème']],
] as const
const morphRule = 'L’adverbe est invariable. Cherchez sa forme en -ment.'
const specialMorphRule = 'Ici, la fin -ant donne -amment ou la fin -ent donne -emment.'

const semantic = [
  ['hier', 'temps'], ['aujourd’hui', 'temps'], ['demain', 'temps'], ['maintenant', 'temps'],
  ['bientôt', 'temps'], ['ensuite', 'temps'], ['souvent', 'temps'], ['toujours', 'temps'],
  ['parfois', 'temps'], ['tard', 'temps'], ['tôt', 'temps'], ['finalement', 'temps'],
  ['ici', 'lieu'], ['là-bas', 'lieu'], ['ailleurs', 'lieu'], ['loin', 'lieu'],
  ['partout', 'lieu'], ['dehors', 'lieu'], ['dedans', 'lieu'], ['autour', 'lieu'],
  ['vraiment', 'intensité'], ['très', 'intensité'], ['assez', 'intensité'], ['trop', 'intensité'],
  ['peu', 'intensité'], ['beaucoup', 'intensité'], ['si', 'intensité'], ['fort', 'intensité'],
  ['bien', 'manière'], ['mal', 'manière'], ['vite', 'manière'], ['ensemble', 'manière'],
  ['lentement', 'manière'], ['bruyamment', 'manière'], ['prudemment', 'manière'], ['poliment', 'manière'],
  ['patiemment', 'manière'], ['soigneusement', 'manière'], ['calmement', 'manière'], ['doucement', 'manière'],
  ['heureusement', 'jugement'], ['malheureusement', 'jugement'], ['évidemment', 'jugement'], ['apparemment', 'jugement'],
  ['certainement', 'jugement'], ['probablement', 'jugement'], ['peut-être', 'jugement'], ['sans doute', 'jugement'],
  ['volontiers', 'manière'], ['aussitôt', 'temps'],
] as const

const shifts = [
  ['avant', 'le début du cours', 'Le cours commence à neuf heures.'],
  ['après', 'la séance', 'La dernière séance finit à dix heures.'],
  ['devant', 'l’entrée', 'Nous sommes près de la salle.'],
  ['derrière', 'le garage', 'Le garage donne sur une petite cour.'],
  ['autour', 'du cercle', 'Un cercle est tracé au sol.'],
  ['depuis', 'la fermeture', 'Le centre a fermé le mois dernier.'],
  ['contre', 'ce projet', 'La classe vote sur un projet.'],
  ['près', 'du portail', 'Le portail est au bout de la rue.'],
  ['loin', 'du centre', 'Le centre ferme à dix-sept heures.'],
  ['en face', 'du parking', 'Le parking se trouve de l’autre côté.'],
] as const
const locationActivities = [
  'Elle marche', 'Lina parle', 'Les enfants jouent', 'Nadir attend', 'Le gardien reste',
  'Le bus stationne', 'Les participantes discutent', 'Noé lit', 'Les ouvrières se retrouvent', 'Aïcha se repose',
] as const
const timedActivities = ['Le jardinier arrive', 'Elle téléphone', 'Nous prenons le bus', 'Samir répond', 'La classe s’installe']

const prepOrAdverb = developedAnalysis.map((_, index) => {
  const [word, tail, context] = shifts[index % shifts.length]!
  const modifier = index % 20 < 10
  const complex = ['autour', 'près', 'loin', 'en face'].includes(word)
  const basic = timedActivities[Math.floor(index / 10)]!
  const subject = ['Lina', 'Mina', 'Noé', 'Sami', 'Maya'][Math.floor(index / 10)]!
  const action = word === 'contre' ? `${subject} vote` : word === 'depuis' ? `${subject} n’est pas revenu${['Noé', 'Sami'].includes(subject) ? '' : 'e'}`
    : word === 'autour' ? `${subject} s’installe` : ['avant', 'après'].includes(word) ? basic : locationActivities[Math.floor(index / 5)]!
  const independently = word === 'près' ? 'tout près' : word
  const sentence = `${context}\n${action} ${modifier ? independently : word + ' ' + tail}.`
  return { sentence, word: !modifier && complex ? word + ' de' : word, className: modifier ? 'Adverbe' : 'Préposition' }
})

export const adverbInPhrase = developedAnalysis.map((row, index) => {
  const [word, meaning] = semantic[index]!
  const adj = index % 4 === 0 ? 'calme' : index % 4 === 1 ? 'grand' : index % 4 === 2 ? 'froid' : 'sombre'
  const sentence = meaning === 'intensité' ? `Ce lieu est ${word} ${adj}. ${row.core}`
    : meaning === 'manière' ? `${row.core}\nLe groupe avance ${word}.`
      : meaning === 'lieu' ? `Le groupe se retrouve ${word}.\n${row.core}`
        : `${capital(word)}, ${row.subject} ${row.group}.`
  return { word, meaning, sentence }
})

function identifyAdverb(row: (typeof adverbInPhrase)[number], index: number) {
  return selectLabel(row.sentence, `Valeur de « ${row.word} »`, row.meaning,
    grammarOptions(['lieu', 'temps', 'manière', 'intensité', 'jugement'], row.meaning, index, 4),
    `Cet adverbe exprime une indication de ${row.meaning}.`)
}

const contrasts = prepOrAdverb.map(row => selectLabel(row.sentence, `Classe de « ${row.word} »`, row.className,
  ['Adverbe', 'Préposition'], row.className === 'Adverbe' ? 'Le mot peut s’employer ici tout seul.' : 'Ce mot introduit un groupe.'))

const formingExamples = regularAdverbs.map(([adjective, adverb, _, phrase]) =>
  copy(phrase + '.', `Ajoutez l’adverbe de « ${adjective} » après le groupe verbal.`,
    `${phrase} ${adverb}.`, morphRule))

const specialExamples = intensiveAdverbs.flatMap(([adjective, adverb, contexts]) => contexts.map(context => {
  if (context === 'Le jury reçoit de réponses') {
    return copy('Le jury reçoit des réponses.', `Utilisez l’adverbe de « ${adjective} » pour préciser la quantité.`,
      'Le jury reçoit suffisamment de réponses.', specialMorphRule)
  }
  return copy(context + '.', `Ajoutez l’adverbe de « ${adjective} » à la fin.`, `${context} ${adverb}.`, specialMorphRule)
})).slice(0, 50)

export const adverbs8 = [
  classBank('8H', 'adverbe', 'ment', 'Former les adverbes en -ment',
    'Lisez l’adjectif.\nRéécrivez la phrase avec l’adverbe correspondant.', 'transform', formingExamples),
  classBank('8H', 'adverbe', 'completer', 'Compléter avec un adverbe',
    'Lisez l’indice.\nCochez l’adverbe du même sens.', 'choice', regularAdverbs.map(([, adverb, hint, phrase], index) =>
      choice(`Indice : ${hint}.\n${phrase} ___ .`, adverb, grammarOptions(regularAdverbs.map(row => row[1]), adverb, index), morphRule))),
  classBank('8H', 'adverbe', 'remplacer', 'Remplacer un groupe de mots par un adverbe',
    'Réécrivez la phrase.\nRemplacez le groupe indiqué par un adverbe.', 'transform',
    regularAdverbs.map(([, adverb, hint, phrase]) => copy(`${phrase} ${hint}.`, `Remplacez « ${hint} ».`,
      `${phrase} ${adverb}.`, 'L’adverbe et le groupe donnent ici une précision proche.'))),
  classBank('8H', 'adverbe', 'valeur', 'Préciser la valeur de l’adverbe',
    'Indiquez ce qu’exprime l’adverbe indiqué.', 'choice', adverbInPhrase.map(identifyAdverb)),
  classBank('8H', 'adverbe', 'ou-preposition', 'Distinguer un adverbe et une préposition',
    'Lisez la phrase.\nCochez la classe du mot indiqué.', 'choice', contrasts),
  classBank('8H', 'adverbe', 'reperer', 'Repérer l’adverbe et préciser sa valeur',
    'Recopiez un adverbe.\nIndiquez ce qu’il exprime.', 'transform',
    adverbInPhrase.map(row => copy(row.sentence, '', `${row.word} · ${row.meaning}`, 'Le corrigé propose l’adverbe attendu.'))),
]

export const adverbs9 = [
  classBank('9H', 'adverbe', 'ment', 'Former un adverbe de manière en -ment',
    'Transformez l’adjectif en adverbe.\nAjoutez-le à la phrase.', 'transform', formingExamples),
  classBank('9H', 'adverbe', 'amment-emment', 'Former un adverbe en -amment ou -emment',
    'Écrivez l’adverbe construit avec l’adjectif donné.', 'transform', specialExamples),
  classBank('9H', 'adverbe', 'ment-revisions', 'Réviser les adverbes de manière en -ment',
    'Écrivez la phrase avec l’adverbe.', 'transform', formingExamples.map((row, index) => index % 2 === 0 ? row : specialExamples[index]!)),
  classBank('9H', 'adverbe', 'tous', 'Repérer les adverbes dans les phrases',
    'Recopiez l’adverbe.\nPrécisez son sens.', 'transform', adverbInPhrase.map(row =>
      copy(row.sentence, '', `${row.word} · ${row.meaning}`, 'L’adverbe peut préciser un mot ou une phrase.'))),
  classBank('9H', 'adverbe', 'ou-preposition', 'Distinguer un adverbe et une préposition en contexte',
    'Indiquez la classe grammaticale du mot signalé.', 'choice', contrasts),
  classBank('9H', 'preposition', 'divers', 'Repérer et compléter avec une préposition',
    'Repérez le mot qui introduit le groupe.\nCochez la préposition.', 'choice', prepGroups.map((group, index) => {
      const word = initialPreposition(group)
      return selectLabel(group, 'Préposition', word, grammarOptions(['à', 'de', 'avec', 'dans', 'sous', 'sur'], word, index),
        'La préposition introduit un groupe de mots.')
    })),
  classBank('9H', 'preposition', 'ou-adverbe', 'Distinguer une préposition et un adverbe',
    'Indiquez si le mot ouvre un groupe ou s’il s’emploie seul.', 'choice', contrasts.slice().reverse()),
]
