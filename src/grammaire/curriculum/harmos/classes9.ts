import { capital, choice, copy, selectLabel } from './bank'
import { classBank, grammarOptions, nounClasses, prepGroups } from './classes'
import { pronounClassRows, widerRelatives } from './classes-avancees'
import { directPronominal, indirectPronominal, subordinateRows } from './developed'
import { replaceCv } from './fonctions-avancees'
import { developedNominals } from './nominals'
import { shortStories } from './texts'

const concrete = [
  'marteau', 'papillon', 'sablier', 'ficelle', 'horloge', 'bouquet', 'boulanger', 'carnet', 'ardoise', 'nuage',
  'hangar', 'cerise', 'plume', 'médecin', 'rideau', 'éponge', 'lézard', 'couloir', 'gilet', 'pont',
  'cascade', 'rocher', 'mésange', 'infirmière', 'bassine',
]
const abstract = [
  'joie', 'patience', 'volonté', 'souvenir', 'effort', 'respect', 'paix', 'douleur', 'amitié', 'idée',
  'peur', 'liberté', 'espoir', 'courage', 'prudence', 'colère', 'pitié', 'vitesse', 'force', 'confiance',
  'gentillesse', 'honte', 'fierté', 'bonheur', 'justice',
]
const living = [
  'vétérinaire', 'cousin', 'hirondelle', 'spectatrice', 'collègue', 'mouton', 'enfant', 'marcheuse', 'perruche',
  'arbitre', 'abeille', 'voisin', 'jument', 'journaliste', 'lapin', 'pêcheuse', 'chien', 'déléguée', 'mésange',
  'libraire', 'castor', 'mécanicien', 'poule', 'caissière', 'cheval',
]
const inanimate = developedNominals.filter(row => !['écureuils', 'insectes', 'corbeau'].includes(row.noun))
const proper = [
  'Neuchâtel', 'Poitiers', 'Renens', 'Léna', 'Malik', 'Dora', 'Yanis', 'Bex', 'Genève', 'Léman',
  'Sion', 'Rolle', 'Avry', 'Noa', 'Maël', 'Aïcha', 'Farid', 'Salma', 'Rita', 'Eden',
  'Samir', 'Nyon', 'Locarno', 'Jura', 'Yverdon',
]
const nRule = 'Le nom désigne une personne, une chose, un lieu ou une idée.'
const nameBanks = [
  classBank('9H', 'nom', 'reperer', 'Repérer le nom principal',
    'Recopiez le nom principal dans le groupe.', 'transform', developedNominals.map(row =>
      copy(row.withAdjective, '', row.noun, nRule))),
  classBank('9H', 'nom', 'commun-propre', 'Distinguer le nom commun et le nom propre',
    'Regardez le mot.\nCochez sa famille.', 'choice', proper.flatMap((word, index) => [
      selectLabel(word, 'Famille', nounClasses[1]!, nounClasses, 'Un nom propre désigne ici quelqu’un ou un lieu précis.'),
      selectLabel(concrete[index]!, 'Famille', nounClasses[0]!, nounClasses, 'Le nom commun désigne ici un type de personne, d’animal ou de chose.'),
    ])),
  classBank('9H', 'nom', 'anime', 'Distinguer le nom animé et le nom inanimé',
    'Cochez « animé » si le nom désigne une personne ou un animal.', 'choice',
    living.flatMap((word, index) => [
      selectLabel(word, 'Famille', 'Animé', ['Animé', 'Inanimé'], 'Ce nom désigne une personne ou un animal.'),
      selectLabel(inanimate[index]!.noun, 'Famille', 'Inanimé', ['Animé', 'Inanimé'],
        'Ce nom désigne une chose ou un lieu.'),
    ])),
  classBank('9H', 'nom', 'concret', 'Distinguer le nom concret et le nom abstrait',
    'Lisez le nom.\nCochez sa famille.', 'choice', concrete.flatMap((word, index) => [
      selectLabel(word, 'Famille', 'Concret', ['Concret', 'Abstrait'], 'Le nom concret désigne ce que les sens peuvent percevoir.'),
      selectLabel(abstract[index]!, 'Famille', 'Abstrait', ['Concret', 'Abstrait'], 'Le nom abstrait désigne ici une idée, un sentiment ou une qualité.'),
    ])),
  classBank('9H', 'nom', 'revisions', 'Réviser les types de noms',
    'Lisez le nom.\nIndiquez les familles qui lui correspondent.', 'transform',
    [...living, ...abstract].map((word, index) => copy(`Le nom est « ${word} ».`, '', index < living.length
      ? 'nom commun · animé · concret' : 'nom commun · inanimé · abstrait', nRule))),
]

const comparisons = ['Comparatif de supériorité', 'Comparatif d’égalité', 'Comparatif d’infériorité', 'Superlatif']
const adjectiveBanks = [
  classBank('9H', 'adjectif', 'reperer', 'Repérer l’adjectif qualificatif',
    'Lisez le groupe nominal.\nRecopiez l’adjectif et le nom qu’il décrit.', 'transform',
    developedNominals.map(row => copy(row.withAdjective, '', `${row.adjective} · ${row.noun}`, 'L’adjectif décrit le nom.'))),
  classBank('9H', 'adjectif', 'groupe', 'Repérer le groupe adjectival',
    'Recopiez le groupe adjectival.\nIndiquez le mot principal.', 'transform', developedNominals.map((row, index) => {
      const group = `${['très', 'assez', 'plutôt', 'vraiment', 'peu'][index % 5]} ${row.adjective}`
      return copy(`${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${group}.`, '', `${group} · ${row.adjective}`,
        'Le mot principal du groupe adjectival est l’adjectif.')
    })),
  classBank('9H', 'adjectif', 'comparaison', 'Reconnaître les degrés de comparaison',
    'Repérez les mots qui servent à comparer.\nIndiquez le degré de comparaison.', 'choice',
    developedNominals.map((row, index) => {
      const kind = index % 4
      const compared = row.plural ? 'les autres' : row.feminine ? 'l’autre chose' : 'l’autre objet'
      const form = row.plural ? 'les' : row.feminine ? 'la' : 'le'
      const phrase = kind === 3 ? `${form} plus ${row.adjective} de la série`
        : `${['plus', 'aussi', 'moins'][kind]} ${row.adjective} que ${compared}`
      return selectLabel(`${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${phrase}.`, 'Degré', comparisons[kind]!,
        comparisons, 'Le comparatif compare deux éléments. Le superlatif situe un élément dans un ensemble.')
    })),
  classBank('9H', 'adjectif', 'intensite', 'Reconnaître les degrés d’intensité',
    'Lisez les mots qui accompagnent l’adjectif.\nIndiquez l’intensité.', 'choice', developedNominals.map((row, index) => {
      const degree = index % 3
      const word = ['peu', 'assez', 'très'][degree]!
      const options = ['Faible', 'Moyenne', 'Forte']
      return selectLabel(`${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${word} ${row.adjective}.`,
        'Intensité', options[degree]!, options, `« ${word} » indique ici une intensité ${options[degree]!.toLowerCase()}.`)
    })),
  classBank('9H', 'gn', 'avec-sans-preposition', 'Distinguer le groupe nominal avec ou sans préposition',
    'Regardez le début du groupe.\nIndiquez s’il est introduit par une préposition.', 'choice', developedNominals.map((row, index) => {
      const preposition = index % 2 === 0
      return selectLabel(preposition ? prepGroups[index]! : row.expanded, 'Forme',
        preposition ? 'Avec préposition' : 'Sans préposition', ['Avec préposition', 'Sans préposition'],
        'Regardez le premier mot. Un complément interne du nom ne change pas le début du groupe.')
    })),
]

const familyNames = [
  ['personnel', 'Pronom personnel'], ['demonstratif', 'Pronom démonstratif'], ['possessif', 'Pronom possessif'],
  ['indefini', 'Pronom indéfini'], ['relatif', 'Pronom relatif'], ['interrogatif', 'Pronom interrogatif'],
] as const
const familyLabels = familyNames.map(([, label]) => label)
const pronounBanks = familyNames.map(([slug, label], family) => classBank('9H', 'autres-pronoms', slug, `Repérer le ${label.toLowerCase()}`,
  'Lisez la phrase.\nRecopiez le pronom de la famille indiquée.', 'transform', pronounClassRows.map(group => {
    const row = group[family]!
    return copy(row.sentence, '', row.target, `Le mot relevé est un ${label.toLowerCase()}.`)
  })))

const coordination = [
  ['Maya regarde la neige', 'mais', 'elle ne sort pas'],
  ['Le train est en retard', 'donc', 'nous attendons sur le quai'],
  ['Tu viens à vélo', 'ou', 'tu prends le tram ?'],
  ['Le repas est prêt', 'car', 'le cuisinier a bien avancé'],
  ['On cherche le ballon', 'et', 'on prépare le terrain'],
  ['Les enfants avaient faim', 'or', 'la cantine était fermée'],
  ['Je ne prends ni mon sac', 'ni', 'mon manteau'],
  ['Le sentier est long', 'mais', 'il reste facile'],
  ['Le soleil se couche', 'donc', 'la cour devient sombre'],
  ['Voulez-vous attendre ici', 'ou', 'préférez-vous entrer ?'],
  ['Nous avons ouvert les fenêtres', 'car', 'la salle était chaude'],
  ['La gardienne ouvre le portail', 'et', 'les élèves entrent'],
  ['Je comptais sortir', 'or', 'une averse a commencé'],
  ['Elle ne regarde ni sa montre', 'ni', 'son écran'],
  ['Le livre est court', 'mais', 'l’histoire est riche'],
  ['Ce livre est réservé', 'donc', 'je choisis un autre roman'],
  ['Tu peux répondre par écrit', 'ou', 'tu peux téléphoner'],
  ['Mina prend son casque', 'car', 'elle va sortir à vélo'],
  ['Tom pose les assiettes', 'et', 'Joana distribue les verres'],
  ['Le chemin est annoncé ouvert', 'or', 'le panneau indique un détour'],
  ['Ce fruit n’est ni mûr', 'ni', 'sucré'],
  ['Le jardin est petit', 'mais', 'il est fleuri'],
  ['La clé est perdue', 'donc', 'on appelle le concierge'],
  ['Tu ranges les livres', 'ou', 'tu nettoies la table ?'],
  ['Elle se dépêche', 'car', 'le train va partir'],
] as const
const coordinationRows = [
  ...coordination.map(([first, word, second]) => ({ sentence: `${first} ${word} ${second}${second.endsWith('?') ? '' : '.'}`, word })),
  ...shortStories.slice(25).map(([first, second]) => ({ sentence: `${first.slice(0, -1)} et ${second[0]!.toLowerCase() + second.slice(1)}`, word: 'et' })),
]

export const classes9 = [
  ...nameBanks, ...adjectiveBanks, ...pronounBanks,
  classBank('9H', 'autres-pronoms', 'revisions', 'Réviser les différentes familles de pronoms',
    'Regardez le pronom indiqué.\nCochez sa famille.', 'choice',
    pronounClassRows.map((group, index) => {
      const row = group[index % group.length]!
      const answer = familyLabels[index % group.length]!
      return selectLabel(row.sentence, `Famille de « ${row.target} »`, answer, grammarOptions(familyLabels, answer, index, 4),
        'Le rôle et le sens du pronom aident à trouver sa famille.')
    })),
  classBank('9H', 'pronom', 'det-ou-pronom', 'Distinguer un pronom et un déterminant',
    'Regardez le mot indiqué.\nIndiquez sa classe.', 'choice', developedNominals.map((row, index) => {
      const pronoun = row.plural ? 'les' : row.feminine ? 'la' : 'le'
      return selectLabel(`Elle trouve ${row.expanded}.\nElle ${pronoun} rapporte à l’école.`,
        index % 2 === 0 ? `« ${row.det} » dans la première phrase` : `« ${pronoun} » dans la seconde phrase`,
        index % 2 === 0 ? 'Déterminant' : 'Pronom personnel', ['Pronom personnel', 'Déterminant'],
        'Le déterminant accompagne un nom. Le pronom le reprend.')
    })),
  classBank('9H', 'pronom', 'reprises', 'Pronominaliser les groupes de mots',
    'Repérez le groupe indiqué.\nRéécrivez la phrase avec un pronom.', 'transform',
    directPronominal.map((row, index) => index % 2 === 0 ? replaceCv(row) : replaceCv({
      ...indirectPronominal[index]!, sentence: indirectPronominal[index]!.moved,
    }))),
  classBank('9H', 'conjonction', 'coordination', 'Repérer les conjonctions de coordination',
    'Recopiez la conjonction indiquant le lien entre les éléments.', 'transform',
    coordinationRows.map(row => copy(row.sentence, '', row.word, 'La conjonction de coordination relie des éléments du même niveau.'))),
  classBank('9H', 'conjonction', 'subordination', 'Employer une conjonction de subordination',
    'Lisez la valeur souhaitée.\nChoisissez les mots qui introduisent la subordonnée.', 'choice',
    subordinateRows.map((row, index) => {
      const exemplars = { temps: 'quand', cause: 'parce que', but: 'pour que', condition: 'si', opposition: 'bien que' }
      const candidates = [row.intro, ...Object.entries(exemplars).filter(([key]) => key !== row.value).map(([, word]) => word)]
      return choice(`Valeur : ${row.value}.\n${row.main.slice(0, -1)} ___ ${row.rest}.`,
        row.intro, grammarOptions(candidates, row.intro, index), 'La conjonction introduit la subordonnée.')
    })),
]

export { widerRelatives }
