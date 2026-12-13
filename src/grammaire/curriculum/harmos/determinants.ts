import { choice, copy, selectLabel, type SchoolYear } from './bank'
import { classBank, grammarOptions } from './classes'
import { articleNoun, developedNominals, simpleNominals } from './nominals'

type Nominal = (typeof simpleNominals)[number]
const definite = ['le', 'la', 'les', 'l’']
const indefinite = ['un', 'une', 'des']
const contracted = ['au', 'aux', 'du', 'des']
const partitive = ['du', 'de la', 'de l’']
const demo = ['ce', 'cet', 'cette', 'ces']
const names = ['Article défini', 'Article indéfini', 'Article défini contracté', 'Article partitif']
const personal = ['Démonstratif', 'Possessif']
const detRule = 'Le déterminant accompagne le nom et s’accorde avec lui.'
const definiteRule = 'L’article défini accompagne un nom déjà connu ou bien identifié.'
const indefiniteRule = 'L’article indéfini introduit ici un nom dont on parle pour la première fois.'
const contractionRule = 'On contracte « à » ou « de » devant « le » et « les ».'
const partitiveRule = 'L’article partitif indique ici une quantité qu’on ne compte pas.'
const combined = [...developedNominals, ...simpleNominals]
const plurals = combined.filter(row => row.plural)
const bothNumbers = [...combined.filter(row => !row.plural).slice(0, 26), ...plurals.slice(0, 24)]
const contractions = combined.filter(row => row.plural || row.definite === 'le').slice(0, 50)
const masses = [
  ['du', 'riz', 'Le cuisinier ajoute'], ['de la', 'farine', 'Pour le gâteau, Léonie pèse'],
  ['de l’', 'eau', 'Vous versez'], ['du', 'sel', 'Pour la sauce, ajoute'],
  ['de la', 'neige', 'Les enfants ramassent'], ['de l’', 'huile', 'Mamie mesure'],
  ['du', 'chocolat', 'Les scouts font fondre'], ['de la', 'soupe', 'Le serveur apporte'],
  ['de l’', 'encre', 'Pour remplir le stylo, utilise'], ['du', 'beurre', 'J’étale'],
  ['de la', 'confiture', 'Mon frère prépare'], ['de l’', 'herbe', 'Le cheval mange'],
  ['du', 'sable', 'Elles transportent'], ['de la', 'terre', 'Nous ajoutons'],
  ['de l’', 'argile', 'La potière pétrit'], ['du', 'lait', 'Le bébé boit'],
  ['de la', 'moutarde', 'Mina prend'], ['de l’', 'avoine', 'Le cheval reçoit'],
  ['du', 'papier', 'Pour l’atelier, les enfants demandent'], ['de la', 'laine', 'Nora achète'],
  ['de l’', 'air', 'Ouvre la fenêtre pour faire entrer'], ['du', 'bois', 'Le groupe cherche'],
  ['de la', 'peinture', 'Le décorateur mélange'], ['de l’', 'essence', 'Le garagiste met'],
  ['du', 'courage', 'Pour parler devant la classe, il faut'], ['de la', 'chance', 'Tu as'],
  ['de l’', 'énergie', 'Après cette pause, j’ai'], ['du', 'silence', 'Pour écouter le poème, il faut'],
  ['de la', 'patience', 'Pour faire ce puzzle, il faut'], ['de l’', 'aide', 'Ce groupe demande'],
  ['du', 'bruit', 'Les travaux font'], ['de la', 'place', 'Je libère'],
  ['de l’', 'argent', 'Les élèves récoltent'], ['du', 'sucre', 'La pâtissière ajoute'],
  ['de la', 'crème', 'Pour le dessert, il reste'], ['de l’', 'orge', 'Le fermier cultive'],
  ['du', 'fromage', 'Éva râpe'], ['de la', 'semoule', 'On fait cuire'],
  ['de l’', 'ail', 'Pour la sauce, coupe'], ['du', 'vinaigre', 'Tu mets'],
  ['de la', 'compote', 'Le groupe goûte'], ['de l’', 'eau gazeuse', 'Nous commandons'],
  ['du', 'miel', 'Mon amie ajoute'], ['de la', 'colle', 'Étale'],
  ['de l’', 'huile de lin', 'On applique'], ['du', 'carton', 'Le groupe découpe'],
  ['de la', 'pâte', 'L’enfant étale'], ['de l’', 'eau tiède', 'Le jardinier utilise'],
  ['du', 'thé', 'Ma voisine sert'], ['de la', 'musique', 'Dans la cour, on entend'],
] as const

const numberWords = ['deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze']
const quel = ['Quel', 'Quelle', 'Quels', 'Quelles']

function determinantBank(year: SchoolYear, slug: string, label: string, instruction: string,
  ...rows: [Parameters<typeof classBank>[5], Parameters<typeof classBank>[6]]) {
  return classBank(year, 'determinant', slug, label, instruction, ...rows)
}

function contraction(row: Nominal, index: number) {
  const withDe = index % 2 === 0
  const prep = withDe ? 'de' : 'à'
  const word = withDe ? row.plural ? 'des' : 'du' : row.plural ? 'aux' : 'au'
  const prefix = withDe ? 'Le catalogue parle' : 'La fiche est consacrée'
  return { sentence: `${prefix} ${word} ${row.noun}.`, word, prefix, prep, noun: row.noun,
    explanation: `« ${prep} » et « ${row.definite} » donnent « ${word} ».`, label: names[2]! }
}
function mass([word, noun, prefix]: (typeof masses)[number]) {
  return { sentence: `${prefix} ${articleNoun(word, noun)}.`, word, noun, prefix, explanation: partitiveRule, label: names[3]! }
}

function numberShift(row: Nominal, index: number) {
  const subject = row.noun
  const singular = row.plural ? subject.replace(/eaux$/u, 'eau').replace(/s$/u, '') : subject
  const plural = row.plural ? subject : /[sxz]$/u.test(subject) ? subject : /eau$/u.test(subject) ? subject + 'x' : subject + 's'
  const vowel = /^[aàâäeéèêëiîïoôöuùûüyœh]/iu.test(singular) && !/^(?:hameau|housse)/u.test(singular)
  const demonstrative = row.plural ? row.feminine ? 'cette' : vowel ? 'cet' : 'ce' : 'ces'
  const possessive = row.plural ? row.ownForms[row.feminine && !vowel ? 1 : 0] : row.ownForms[2]
  const show = index % 2 === 0
  return copy(articleNoun(show ? row.demonstrative : row.possessive, subject),
    row.plural ? 'Mettez ce groupe au singulier.' : 'Mettez ce groupe au pluriel.',
    articleNoun(show ? demonstrative : possessive, row.plural ? singular : plural), detRule)
}

function demoOrPoss(row: Nominal, index: number) {
  const show = index % 2 === 0
  const answer = show ? row.demonstrative : row.possessive
  const cue = show ? 'Montrez cet objet ou ces objets.' : `Indiquez à qui cela appartient. Indice : ${row.owner}.`
  return choice(`${cue}\n___ ${row.noun}`, answer,
    grammarOptions([...new Set([...demo, ...row.ownForms])], answer, index, 4), detRule)
}
function inquiry(row: Nominal, index: number) {
  const question = index % 2 === 0
  return choice(`___ ${row.noun} ${question ? 'veux-tu ?' : row.adjective + ' !'}`, quel[row.agreement]!, quel, question
    ? 'Le déterminant interrogatif accompagne le nom dans une question.' : 'Le déterminant exclamatif accompagne le nom dans une exclamation.')
}

const numbered = [...plurals, { ...plurals[0]!, noun: 'livreurs' }, { ...plurals[1]!, noun: 'jouets' }]
const desExamples = numbered.map((row, index) => ({
  text: index % 2 === 0 ? `Le magasin présente des ${row.noun}.` : `La photo montre le détail des ${row.noun}.`,
  label: names[index % 2 === 0 ? 1 : 2]!,
}))

const articleSamples = bothNumbers.map((row, index) => {
  const kind = index % 4
  if (kind === 2) return contraction(contractions[index]!, index)
  if (kind === 3) return mass(masses[index]!)
  const word = kind === 0 ? row.definite : row.indefinite
  return { sentence: `Je dessine ${articleNoun(word, row.noun)}.`, word, label: names[kind]!, explanation: kind === 0 ? definiteRule : indefiniteRule }
})
const detSamples = developedNominals.map((row, index) => {
  if (index % 5 === 3) return [`${quel[row.agreement]} ${row.noun} veux-tu ?`, quel[row.agreement]!, 'Interrogatif'] as const
  if (index % 5 === 4) return [`${quel[row.agreement]} ${row.noun} ${row.adjective} !`, quel[row.agreement]!, 'Exclamatif'] as const
  return [row.withAdjective, row.det, row.det === row.definite ? names[0]! : row.det === row.indefinite ? names[1]!
    : row.det === row.demonstrative ? personal[0]! : personal[1]!] as const
})
const articleReview = articleSamples.map(row => selectLabel(row.sentence, `Famille de « ${row.word} »`, row.label, names, row.explanation))

function numeralChoice(row: Nominal, index: number) {
  const word = numberWords[index % numberWords.length]!
  return choice(`Quantité : ${2 + index % numberWords.length}\n___ ${row.noun}`, word,
    grammarOptions(numberWords, word, index), 'Le déterminant numéral indique une quantité précise.')
}

export const determinants8 = [
  determinantBank('8H', 'articles', 'Repérer et classer les articles', 'Cochez la famille de l’article indiqué.', 'choice', articleReview),
  determinantBank('8H', 'des', 'Distinguer les emplois de des',
    'Dites à quelle famille appartient « des ».', 'choice',
    desExamples.map(row => selectLabel(row.text, 'Famille de « des »', row.label, [names[1]!, names[2]!],
      row.label === names[2] ? 'Ici, « des » est la contraction de « de » et « les ».' : 'Ici, « des » est le pluriel de « un » ou « une ».'))),
  determinantBank('8H', 'demo-poss-completer', 'Compléter avec un déterminant démonstratif ou possessif',
    'Lisez l’indice.\nChoisissez le déterminant adapté.', 'choice', developedNominals.map(demoOrPoss)),
  determinantBank('8H', 'demo-poss-nombre', 'Écrire les démonstratifs et les possessifs au singulier ou au pluriel',
    'Changez le nombre du groupe.\nChangez aussi le déterminant.', 'transform', developedNominals.map(numberShift)),
  determinantBank('8H', 'demo-poss-reperer', 'Repérer et distinguer les démonstratifs et les possessifs',
    'Regardez le déterminant.\nCochez sa famille.', 'choice', developedNominals.map((row, index) => {
      const det = index % 2 === 0 ? row.demonstrative : row.possessive
      return selectLabel(articleNoun(det, row.noun), `Famille de « ${det} »`, personal[index % 2]!, personal, detRule)
    })),
  determinantBank('8H', 'articles-demo-poss-completer', 'Compléter avec un article, un démonstratif ou un possessif',
    'Lisez l’indice.\nChoisissez le déterminant.', 'choice', developedNominals.map((row, index) => {
      const kind = index % 4
      const answer = [row.definite, row.indefinite, row.demonstrative, row.possessive][kind]!
      const cue = ['Le nom est déjà connu.', 'Le nom apparaît pour la première fois.', 'On montre du doigt.', `On dit à qui cela appartient. Indice : ${row.owner}.`][kind]!
      return choice(`${cue}\n___${answer === 'l’' ? '' : ' '}${row.noun}`, answer,
        [row.definite, row.indefinite, row.demonstrative, row.possessive], detRule)
    })),
  determinantBank('8H', 'articles-demo-poss-remplacer', 'Remplacer un article par un démonstratif ou un possessif',
    'Réécrivez le groupe.\nUtilisez la famille de déterminants demandée.', 'transform', developedNominals.map((row, index) =>
      copy(articleNoun(row.indefinite, `${row.noun} ${row.adjective}`),
        index % 2 === 0 ? 'Montrez ce que le nom désigne.' : `Indiquez à qui cela appartient. Indice : ${row.owner}.`,
        articleNoun(index % 2 === 0 ? row.demonstrative : row.possessive, `${row.noun} ${row.adjective}`), detRule))),
  determinantBank('8H', 'tous-reperer', 'Repérer les déterminants dans les phrases',
    'Recopiez les déterminants de la phrase.', 'transform', developedNominals.map((row, index) => {
      const other = developedNominals[(index + 3) % developedNominals.length]!
      return copy(`Je compare ${row.withAdjective} avec ${other.withAdjective}.`, '', `${row.det} · ${other.det}`, detRule)
    })),
  determinantBank('8H', 'interrogatifs-exclamatifs', 'Employer les déterminants interrogatifs et exclamatifs',
    'Choisissez quel, quelle, quels ou quelles.', 'choice', developedNominals.map(inquiry)),
  determinantBank('8H', 'numeraux-indefinis', 'Distinguer les déterminants numéraux et indéfinis',
    'Lisez l’indice.\nCochez le déterminant qui convient.', 'choice', numbered.map((row, index) => index % 2 === 0
      ? numeralChoice(row, index)
      : choice(`Un nombre qui reste vague.\n___ ${row.noun}`, 'plusieurs',
        ['plusieurs', 'trois', 'cinq'], 'Un déterminant indéfini ne précise pas le nombre.'))),
  determinantBank('8H', 'revisions', 'Repérer et classer les déterminants',
    'Recopiez le déterminant.\nIndiquez sa famille.', 'transform',
    detSamples.map(([sentence, det, category]) => copy(sentence, '', `${det} · ${category.toLowerCase()}`, detRule))),
  classBank('8H', 'adjectif', 'groupe', 'Distinguer un adjectif et un groupe adjectival',
    'Regardez les mots indiqués.\nCochez « adjectif seul » ou « groupe adjectival ».', 'choice',
    developedNominals.map((row, index) => {
      const target = index % 2 === 0 ? row.adjective : `vraiment ${row.adjective}`
      return selectLabel(`${row.base} ${target}`, `Nature de « ${target} »`, index % 2 === 0 ? 'Adjectif seul' : 'Groupe adjectival',
        ['Adjectif seul', 'Groupe adjectival'], 'Le mot principal du groupe adjectival est un adjectif.')
    })),
]

export const determinants9 = [
  determinantBank('9H', 'article-defini', 'Employer l’article défini',
    'Le nom est déjà connu.\nChoisissez l’article qui convient.', 'choice', bothNumbers.map(row =>
      choice(`___${row.definite === 'l’' ? '' : ' '}${row.noun} ${row.adjective}`, row.definite, definite, definiteRule))),
  determinantBank('9H', 'article-indefini', 'Employer l’article indéfini',
    'Complétez le groupe avec un, une ou des.', 'choice', bothNumbers.map(row =>
      choice(`___ ${row.noun} ${row.adjective}`, row.indefinite, indefinite, indefiniteRule))),
  determinantBank('9H', 'defini-indefini', 'Distinguer les articles définis et indéfinis',
    'Regardez l’article indiqué.\nCochez sa famille.', 'choice', bothNumbers.map((row, index) => {
      const word = index % 2 === 0 ? row.definite : row.indefinite
      return selectLabel(articleNoun(word, `${row.noun} ${row.adjective}`), `Famille de « ${word} »`, names[index % 2]!,
        names.slice(0, 2), index % 2 === 0 ? definiteRule : indefiniteRule)
    })),
  determinantBank('9H', 'contracte', 'Employer les articles définis contractés',
    'Lisez les deux mots donnés.\nChoisissez la forme contractée.', 'choice', contractions.map((row, index) => {
      const item = contraction(row, index)
      return choice(`${item.prep} + ${row.definite}\n${item.prefix} ___ ${row.noun}.`, item.word, contracted, contractionRule)
    })),
  determinantBank('9H', 'partitif', 'Employer les articles partitifs',
    'Lisez la phrase.\nCochez l’article qui convient.', 'choice', masses.map(row => {
      const item = mass(row)
      return choice(`${item.prefix} ___${item.word.endsWith('’') ? '' : ' '}${item.noun}.`, item.word, partitive, partitiveRule)
    })),
  determinantBank('9H', 'contracte-partitif', 'Distinguer un article défini contracté et un article partitif',
    'Regardez l’article indiqué.\nIndiquez sa famille.', 'choice', masses.map((row, index) => {
      const item = index % 2 === 0 ? contraction(contractions[index]!, index) : mass(row)
      return selectLabel(item.sentence, `Famille de « ${item.word} »`, item.label, names.slice(2), item.explanation)
    })),
  determinantBank('9H', 'articles-revisions', 'Réviser les articles',
    'Indiquez la famille du mot donné.', 'choice', articleReview),
  determinantBank('9H', 'demonstratif', 'Employer les déterminants démonstratifs',
    'Choisissez ce, cet, cette ou ces.', 'choice', developedNominals.map(row =>
      choice(`Regardez ___ ${row.noun} ${row.adjective}.`, row.demonstrative, demo, detRule))),
  determinantBank('9H', 'possessif', 'Employer les déterminants possessifs',
    'Lisez à qui cela appartient.\nCochez le déterminant.', 'choice', developedNominals.map((row, index) =>
      choice(`À qui ? ${row.owner}.\n___ ${row.noun} ${row.adjective}`, row.possessive,
        grammarOptions([...new Set([...row.ownForms, 'mon', 'mes', 'sa'])], row.possessive, index), detRule))),
  determinantBank('9H', 'interrogatif-exclamatif', 'Employer les déterminants interrogatifs et exclamatifs',
    'Choisissez le déterminant qui s’accorde avec le nom.', 'choice', simpleNominals.map(inquiry)),
  determinantBank('9H', 'numeral', 'Employer les déterminants numéraux',
    'Choisissez le nombre en lettres.', 'choice', numbered.map(numeralChoice)),
  determinantBank('9H', 'indefini', 'Employer les déterminants indéfinis',
    'Lisez l’indice.\nChoisissez le déterminant indéfini.', 'choice', bothNumbers.map(row => {
      const answer = row.plural ? 'plusieurs' : 'chaque'
      return choice(`${row.plural ? 'Plus d’un, sans nombre précis.' : 'Un par un, sans exception.'}\n___ ${row.noun}`, answer,
        ['plusieurs', 'chaque', 'aucun'], 'Le déterminant indéfini indique ici une quantité sans donner un nombre précis.')
    })),
  determinantBank('9H', 'autres-revisions', 'Réviser les autres déterminants',
    'Suivez l’indice.\nChoisissez le déterminant.', 'choice', developedNominals.map((row, index) =>
      index % 3 === 0 ? inquiry(row, index) : demoOrPoss(row, index))),
  determinantBank('9H', 'det-ou-pronom', 'Distinguer un déterminant et un pronom',
    'Regardez le mot indiqué.\nCochez sa classe.', 'choice', developedNominals.map((row, index) => {
      const same = row.plural ? 'les' : row.feminine ? 'la' : 'le'
      return selectLabel(`Je regarde ${row.base}.\nJe ${same} montre à Lina.`,
        index % 2 === 0 ? `« ${row.det} » dans la première phrase` : `« ${same} » dans la deuxième phrase`,
        index % 2 === 0 ? 'Déterminant' : 'Pronom', ['Déterminant', 'Pronom'], 'Le déterminant accompagne un nom. Le pronom le reprend.')
    })),
  determinantBank('9H', 'revisions', 'Réviser toutes les familles de déterminants',
    'Indiquez la famille du déterminant signalé.', 'choice',
    detSamples.map(([sentence, det, category], index) => selectLabel(sentence, `Famille de « ${det} »`, category,
      grammarOptions([...names, ...personal, 'Interrogatif', 'Exclamatif'], category, index, 4), detRule))),
]
