import { capital, choice, copy, harmosBank, selectLabel, type SchoolYear, type ThemedBankArgs } from './bank'
import { attributiveExamples } from './fonctions'
import { articleNoun, developedNominals, simpleNominals } from './nominals'
import { developedAnalysis, simpleAnalysis } from './sentences'
import { questionModels } from './texts'

type Nominal = (typeof simpleNominals)[number]
type Analysis = (typeof simpleAnalysis)[number]
export const nounClasses = ['Nom commun', 'Nom propre']
export const classes = ['Nom', 'Verbe', 'Déterminant', 'Adjectif', 'Pronom personnel', 'Préposition']
const definiteOptions = ['le', 'la', 'les', 'l’']
const indefiniteOptions = ['un', 'une', 'des']
const demonstrativeOptions = ['ce', 'cet', 'cette', 'ces']
const knownPreps = ['à', 'avec', 'dans', 'de', 'derrière', 'devant', 'en', 'entre', 'par', 'pour', 'sans', 'sous', 'sur', 'vers']
const prepRule = 'Une préposition introduit ici un groupe de mots.'
const adjectiveRule = 'L’adjectif précise le nom. Il s’accorde avec lui.'
const determinantRule = 'Le déterminant accompagne le nom.'
const nGroupRule = 'Le groupe nominal est construit autour d’un nom.'
const nounComplementRule = 'Ce groupe donne une précision sur le nom.'
const pronounRule = 'Le pronom reprend le groupe nominal. Il garde son genre et son nombre.'
const pronounOptions = ['il', 'elle', 'ils', 'elles']
const gnForms = ['Déterminant + nom', 'Déterminant + nom + adjectif', 'Déterminant + nom + complément du nom',
  'Déterminant + nom + adjectif + complément du nom', 'Nom seul']

export function classBank(year: SchoolYear, ...args: ThemedBankArgs) {
  return harmosBank(year, 'classes', ...args)
}

export function grammarOptions(types: readonly string[], answer: string, index: number, count = 3) {
  const distractors = types.filter(text => text !== answer)
  const start = index % distractors.length
  return [answer, ...[...distractors.slice(start), ...distractors.slice(0, start)].slice(0, count - 1)]
}

function fillArticle(row: Nominal, kind: 'definite' | 'indefinite' | 'demonstrative') {
  const options = { definite: definiteOptions, indefinite: indefiniteOptions, demonstrative: demonstrativeOptions }[kind]
  return choice(`___${row[kind].endsWith('’') ? '' : ' '}${row.noun}`, row[kind], options,
    `On écrit « ${articleNoun(row[kind], row.noun)} ». Le nom ${row.number === 'pluriel' ? 'est au pluriel' : `est ${row.gender} singulier`}.`)
}

const properExamples = [
  ['Malia traverse la cour.', 'Malia'], ['Le tram arrive à Berne.', 'Berne'],
  ['Anouk écrit sur le tableau.', 'Anouk'], ['On pique-nique près du Léman.', 'Léman'],
  ['Je prends le train pour Delémont.', 'Delémont'], ['Ruben ouvre la porte.', 'Ruben'],
  ['Elle rend le cahier à Salomé.', 'Salomé'], ['Les joueurs visitent Sierre.', 'Sierre'],
  ['L’affiche annonce un concert à Nyon.', 'Nyon'], ['Farah regarde les nuages.', 'Farah'],
  ['Nous visitons le musée à Vevey.', 'Vevey'], ['Le Rhône traverse la vallée.', 'Rhône'],
  ['Elliot compte les crayons.', 'Elliot'], ['On attend le car près de Morat.', 'Morat'],
  ['Leila partage son goûter.', 'Leila'], ['Le sentier monte vers le Moléson.', 'Moléson'],
  ['Ismaël fait une passe.', 'Ismaël'], ['Nils remplit le panier.', 'Nils'],
  ['Le voyage commence à Genève.', 'Genève'], ['Inès montre sa photo.', 'Inès'],
  ['Elle envoie le colis à Payerne.', 'Payerne'], ['Le bus s’arrête à Bulle.', 'Bulle'],
  ['Maude rit avec sa sœur.', 'Maude'], ['L’équipe joue à Martigny.', 'Martigny'],
  ['Ali fixe un drapeau au mur.', 'Ali'],
] as const

function nounForms5() {
  const common = simpleNominals.slice(0, 25).map(row => [`Groupe : ${row.withAdjective}`, row.noun] as const)
  return [...properExamples, ...common].map(([sentence, target], index) =>
    selectLabel(sentence, `« ${target} » est un`, nounClasses[Number(index < properExamples.length)]!, nounClasses,
      index < properExamples.length ? 'Le nom propre désigne une personne ou un lieu précis.' : 'Le nom commun désigne une personne, un animal ou une chose.'))
}

function sortComponents(row: Nominal, index: number) {
  const nameOnly = index % 7 === 0
  const answer = gnForms[nameOnly ? 4 : row.composition]!
  return selectLabel(nameOnly ? row.noun : row.expanded, 'Composants', answer, grammarOptions(gnForms, answer, index, 4), nGroupRule)
}

function attributeEndings(row: Nominal) {
  return choice(`${row.base} ___`, row.adjective, row.forms, adjectiveRule)
}

function formCue(row: Nominal, index: number) {
  return [
    [row.withAdjective, row.det, 'Déterminant', `« ${row.det} » accompagne le nom « ${row.noun} ».`],
    [row.withAdjective, row.noun, 'Nom', `« ${row.noun} » est le nom principal.`],
    [row.withAdjective, row.adjective, 'Adjectif', adjectiveRule],
    [`Je choisis ${row.base}.`, 'choisis', 'Verbe', 'Ce mot indique ce que fait le sujet.'],
    [`${row.base} sert de modèle. ${capital(row.pronoun)} nous aide.`, row.pronoun, 'Pronom personnel', pronounRule],
  ][index % 5] as [string, string, string, string]
}

function sortWords(row: Nominal, index: number) {
  const [sentence, focus, group, explanation] = formCue(row, index)
  return selectLabel(sentence, `Classe de « ${focus} »`, group, grammarOptions(classes, group, index, 5), explanation)
}

function identifyWord(row: Nominal, index: number) {
  const [sentence, focus, group, explanation] = formCue(row, index)
  return copy(sentence, `Recopiez ce qui correspond à « ${group.toLowerCase()} ».`, focus, explanation)
}

function pronounContext(row: Analysis, index: number) {
  const target = row.subject !== row.pronoun ? row.subject : developedNominals[index]!.base
  const pronoun = row.subject !== row.pronoun ? row.pronoun : developedNominals[index]!.pronoun
  const ending = ['attend devant la porte', 'suit le groupe', 'sort de la salle', 'passe sous le préau', 'avance vers la sortie'][index % 5]!
  const pluralEnding = ['attendent devant la porte', 'suivent le groupe', 'sortent de la salle', 'passent sous le préau', 'avancent vers la sortie'][index % 5]!
  const action = ['ils', 'elles'].includes(pronoun) ? pluralEnding : ending
  return { target, pronoun, firstSentence: `${capital(target)} ${action}.` }
}

function nounGroupChoice(row: Nominal, index: number) {
  const answer = row.expanded
  const options = [answer, `il ${['marche', 'joue', 'arrive', 'attend'][index % 4]}`, ['demain matin', 'très bien', 'vite'][index % 3]!]
  return choice(`Mot à retrouver : « ${row.noun} ».\nLe groupe nominal est ___`, answer, options, nGroupRule)
}

export const classes5 = [
  classBank('5H', 'nom', 'reperer', 'Repérer le nom',
    'Lisez le groupe de mots.\nChoisissez le nom.',
    'choice', simpleNominals.map(row => selectLabel(row.withAdjective, 'Nom', row.noun,
      [row.noun, row.adjective, row.det], nGroupRule))),
  classBank('5H', 'nom', 'propre-commun', 'Distinguer un nom commun et un nom propre',
    'Regardez le nom indiqué.\nCochez « nom commun » ou « nom propre ».',
    'choice', nounForms5()),
  classBank('5H', 'determinant', 'reperer', 'Repérer le déterminant',
    'Lisez le groupe de mots.\nRecopiez le déterminant, puis le nom.',
    'transform', simpleNominals.map(row => copy(row.withAdjective, '', `${row.det} · ${row.noun}`, determinantRule))),
  classBank('5H', 'determinant', 'articles-definis', 'Compléter avec le, la, les ou l’',
    'Choisissez le, la, les ou l’.\nExemple\n___ orange → l’orange',
    'choice', simpleNominals.map(row => fillArticle(row, 'definite'))),
  classBank('5H', 'determinant', 'articles-indefinis', 'Compléter avec un, une ou des',
    'Choisissez un, une ou des.\nExemple\n___ chaise → une chaise',
    'choice', simpleNominals.map(row => fillArticle(row, 'indefinite'))),
  classBank('5H', 'determinant', 'demonstratifs', 'Compléter avec ce, cet, cette ou ces',
    'Choisissez ce, cet, cette ou ces.\nExemple\n___ immeuble → cet immeuble',
    'choice', simpleNominals.map(row => fillArticle(row, 'demonstrative'))),
  classBank('5H', 'determinant', 'possessifs', 'Compléter avec un déterminant possessif',
    'Lisez à qui appartient l’objet.\nCochez le déterminant possessif.',
    'choice', simpleNominals.map((row, index) => choice(`${capital(row.noun)} ${row.owner}.\n___ ${row.noun}`,
      row.possessive, grammarOptions([...new Set([...row.ownForms, 'tes', 'notre', 'son'])], row.possessive, index),
      `Le groupe « ${row.owner} » indique le possesseur.`))),
  classBank('5H', 'determinant', 'ces-ses', 'Choisir entre ces et ses',
    'Lisez le contexte.\nChoisissez ces pour montrer.\nChoisissez ses pour dire à qui cela appartient.',
    'choice', [...simpleNominals, ...developedNominals, { noun: 'flûtes', plural: true }, { noun: 'bâtons', plural: true }].filter(row => row.plural).map((row, index) => {
      const show = index % 2 === 0
      return choice(show ? `Je montre des objets du doigt.\nRegardez ___ ${row.noun} !` : `Ces objets sont à Nino.\nVoici ___ ${row.noun}.`,
        show ? 'ces' : 'ses', ['ces', 'ses'], show ? '« Ces » sert à montrer plusieurs objets.' : '« Ses » indique ici que les objets sont à Nino.')
    }).slice(0, 50)),
  classBank('5H', 'determinant', 'revisions', 'Réviser les déterminants',
    'Lisez l’indice.\nChoisissez le déterminant demandé.',
    'choice', simpleNominals.map((row, index) => {
      const kind = (['definite', 'indefinite', 'demonstrative', 'possessive'] as const)[index % 4]!
      const clue = ['Le nom est déjà connu.', 'On en parle pour la première fois.', 'On le montre.', `Le nom désigne ce qui est ${row.owner}.`][index % 4]!
      return choice(`${clue}\n___${row[kind].endsWith('’') ? '' : ' '}${row.noun}`, row[kind],
        [row.definite, row.indefinite, row.demonstrative, row.possessive], 'Le déterminant dépend du sens et du nom.')
    })),
  classBank('5H', 'adjectif', 'reperer', 'Repérer l’adjectif et le nom qu’il précise',
    'Recopiez l’adjectif.\nRecopiez aussi le nom qu’il précise.',
    'transform', simpleNominals.map(row => copy(row.withAdjective, '', `${row.adjective} · ${row.noun}`, adjectiveRule))),
  classBank('5H', 'adjectif', 'completer', 'Compléter avec un adjectif',
    'Lisez le groupe nominal.\nChoisissez la forme de l’adjectif qui convient.',
    'choice', simpleNominals.map(attributeEndings)),
  classBank('5H', 'gn', 'reperer', 'Repérer le groupe nominal',
    'Cochez le groupe nominal parmi les trois propositions.',
    'choice', simpleNominals.map(nounGroupChoice)),
  classBank('5H', 'gn', 'completer', 'Compléter le groupe nominal avec un nom',
    'Lisez le groupe.\nChoisissez le nom qui convient au sens et à l’accord.',
    'choice', simpleNominals.map((row, index) => {
      const distractors = row.plural ? ['lampe', 'ballon', 'train', 'pomme'] : ['cartes', 'arbres', 'vélos', 'cahiers']
      return choice(`${row.det}${row.det.endsWith('’') ? '' : ' '}___ ${row.adjective} ${row.extension}`,
        row.noun, grammarOptions(distractors, row.noun, index), `Le déterminant et l’adjectif s’accordent avec « ${row.noun} ».`)
    })),
  classBank('5H', 'complement-nom', 'reperer', 'Repérer le complément du nom',
    'Repérez la précision donnée sur le nom.\nRecopiez le complément entier et sa préposition.',
    'transform', simpleNominals.map(row => copy(row.withExtension, `Le nom à regarder est « ${row.noun} ».`,
      `${row.extension} · ${row.extension.split(/[’ ]/u)[0]}`, nounComplementRule))),
  classBank('5H', 'gn', 'composants', 'Préciser les composants du groupe nominal',
    'Lisez le groupe.\nIdentifiez ses composants.',
    'choice', simpleNominals.map(sortComponents)),
  classBank('5H', 'gn', 'reduire', 'Retirer les composants non essentiels du groupe nominal',
    'Recopiez le groupe nominal.\nGardez le déterminant et le nom.\nRetirez les précisions.',
    'transform', simpleNominals.map(row => copy(`${row.withAdjective} ${row.extension}`, '', row.base, nGroupRule))),
  classBank('5H', 'pronom', 'identifier-gn', 'Relier un pronom au groupe nominal qu’il reprend',
    'Lisez les deux phrases.\nRecopiez le groupe nominal que le pronom reprend.',
    'transform', simpleAnalysis.map((row, index) => {
      const context = pronounContext(row, index)
      return copy(`${context.firstSentence}\n${capital(context.pronoun)} va ${['ensuite au spectacle', 'bientôt sortir', 'à la buvette'][index % 3]}.`
        .replace(/(Ils|Elles) va /u, '$1 vont '),
      `Quel groupe remplace « ${context.pronoun} » ?`, context.target, pronounRule)
    })),
  classBank('5H', 'pronom', 'completer', 'Compléter avec des pronoms personnels',
    'Lisez les deux phrases.\nCochez le pronom personnel qui convient.',
    'choice', simpleAnalysis.map((row, index) => {
      const { pronoun, firstSentence } = pronounContext(row, index)
      const plural = pronoun.endsWith('s')
      return choice(`${firstSentence}\n___ ${plural ? 'retrouvent leurs amis' : 'retrouve un ami'}.`, capital(pronoun),
        pronounOptions.map(capital), pronounRule)
    })),
  classBank('5H', 'verbe', 'reperer', 'Repérer le verbe',
    'Repérez le verbe conjugué.\nCochez le bon mot.',
    'choice', simpleAnalysis.map(row => selectLabel(row.sentence, 'Verbe', row.verb,
      [row.verb, row.subject, row.adjunct], 'Le verbe indique ici ce que fait le sujet.'))),
  classBank('5H', 'verbe', 'action-etat', 'Distinguer un verbe d’action et un verbe d’état',
    'Repérez le verbe.\nDites s’il indique une action ou un état.',
    'choice', attributiveExamples.flatMap(({ sentence, predicate }, index) => {
      const action = simpleAnalysis[index]!
      const options = ['Verbe d’action', 'Verbe d’état']
      return [
        selectLabel(action.sentence, `« ${action.verb} »`, options[0]!, options, 'Le verbe indique ce que fait le sujet.'),
        selectLabel(sentence, `« ${predicate.split(' ')[0]} »`, options[1]!, options, 'Le verbe relie le sujet à ce qui le décrit.'),
      ]
    })),
  classBank('5H', 'revisions', 'classer', 'Classer les mots dans la commode des mots',
    'Regardez le mot indiqué.\nChoisissez sa classe grammaticale.',
    'choice', simpleNominals.map(sortWords)),
  classBank('5H', 'revisions', 'reperer', 'Repérer les classes de mots selon la consigne',
    'Lisez le groupe ou la phrase.\nSuivez la consigne.',
    'transform', simpleNominals.map(identifyWord)),
]

const prepGroups = developedAnalysis.concat(simpleAnalysis).map(({ adjunct }) => adjunct).filter(adjunct =>
  /^(?:à |au(?:x)? |après |avant |chez |dans |de |derrière |devant |en |entre |par |pendant |près |sans |sous |sur |depuis |durant |jusqu’)/u.test(adjunct)
    && adjunct !== 'avant de partir').filter((value, index, all) => all.indexOf(value) === index).slice(0, 50)

function initialPreposition(group: string) {
  if (group.startsWith('au ') || group.startsWith('aux ')) return 'à'
  if (group.startsWith('près de') || group.startsWith('près du')) return 'près de'
  if (group.startsWith('jusqu’')) return 'jusqu’à'
  return group.split(' ')[0]!
}

function prepPrompt(group: string, index: number) {
  return selectLabel(group, 'Préposition ou groupe prépositionnel introducteur', initialPreposition(group),
    grammarOptions(knownPreps, initialPreposition(group), index), prepRule)
}

const equivalentComplements = [
  ['un rayon', 'du soleil', 'solaire'], ['un gâteau', 'avec du sucre', 'sucré'],
  ['une route', 'de montagne', 'montagnarde'], ['une crème', 'sans sel', 'non salée'],
  ['une leçon', 'à l’oral', 'orale'], ['une mare', 'sans eau', 'sèche'],
  ['un jouet', 'en bois', 'en bois'], ['un animal', 'de la mer', 'marin'],
  ['un sentier', 'avec des pierres', 'pierreux'], ['une porte', 'de côté', 'latérale'],
  ['des poissons', 'des lacs', 'lacustres'], ['des fruits', 'des tropiques', 'tropicaux'],
  ['un terrain', 'avec de l’herbe', 'herbeux'], ['une boisson', 'avec des bulles', 'gazeuse'],
  ['un rideau', 'sans trous', 'intact'], ['un bruit', 'de métal', 'métallique'],
  ['une lumière', 'du jour', 'diurne'], ['un sport', 'd’hiver', 'hivernal'],
  ['une sortie', 'de nuit', 'nocturne'], ['un chant', 'de fête', 'festif'],
  ['des bottes', 'contre l’eau', 'imperméables'], ['une élection', 'de la commune', 'communale'],
  ['un produit', 'de la région', 'régional'], ['une affiche', 'sans couleurs', 'monochrome'],
  ['des affaires', 'de l’école', 'scolaires'], ['une réunion', 'de famille', 'familiale'],
  ['un sol', 'avec des bosses', 'bosselé'], ['des panneaux', 'de forme ronde', 'ronds'],
  ['une table', 'de forme carrée', 'carrée'], ['une carte', 'du canton', 'cantonale'],
  ['des fruits', 'de la forêt', 'sauvages'], ['une poire', 'sans tache', 'intacte'],
  ['un animal', 'de compagnie', 'domestique'], ['un vêtement', 'de sport', 'sportif'],
  ['une route', 'de forêt', 'forestière'], ['une course', 'à pied', 'pédestre'],
  ['un projet', 'de groupe', 'collectif'], ['un sport', 'avec une équipe', 'collectif'],
  ['une exposition', 'de photos', 'photographique'], ['un tableau', 'de nombres', 'numérique'],
  ['un rayon', 'de lumière', 'lumineux'], ['une porte', 'avec deux battants', 'double'],
  ['un château', 'du Moyen Âge', 'médiéval'], ['une pelouse', 'sans eau', 'sèche'],
  ['une couche', 'avec de la poussière', 'poussiéreuse'], ['un matin', 'avec du brouillard', 'brumeux'],
  ['un jour', 'avec de la pluie', 'pluvieux'], ['une nuit', 'sans bruit', 'silencieuse'],
  ['des valises', 'sans contenu', 'vides'], ['un livre', 'avec des images', 'illustré'],
] as const

export const classes6 = [
  classBank('6H', 'determinant', 'reperer-completer', 'Repérer ou compléter le déterminant',
    'Lisez la consigne.\nRecopiez le déterminant ou complétez le groupe.',
    'transform', developedNominals.map((row, index) => index % 2 === 0
      ? copy(row.withAdjective, 'Recopiez le déterminant et le nom.', `${row.det} · ${row.noun}`, determinantRule)
      : copy(`${row.noun} ${row.adjective}`, 'Ajoutez le, la, les ou l’.', articleNoun(row.definite, `${row.noun} ${row.adjective}`), determinantRule))),
  classBank('6H', 'determinant', 'remplacer', 'Remplacer un déterminant par un autre',
    'Réécrivez le groupe nominal avec le déterminant demandé.',
    'transform', developedNominals.map((row, index) => {
      const from = index % 2 === 0 ? row.indefinite : row.definite
      const target = index % 2 === 0 ? row.definite : row.demonstrative
      return copy(articleNoun(from, `${row.noun} ${row.adjective}`),
        index % 2 === 0 ? 'Utilisez le, la, les ou l’.' : 'Utilisez ce, cet, cette ou ces.',
        articleNoun(target, `${row.noun} ${row.adjective}`), determinantRule)
    })),
  classBank('6H', 'adjectif', 'reperer', 'Repérer un ou plusieurs adjectifs',
    'Recopiez tous les adjectifs du groupe nominal.',
    'transform', developedNominals.map((row, index) => {
      const second = ['solide', 'sucré', 'noir', 'moelleux', 'paisible', 'épais', 'sec', 'curieux', 'sombre', 'propre', 'dur', 'étroit', 'silencieux'][index / 4]
      return copy(second ? `${row.withAdjective} et ${second}` : row.withAdjective, '',
        second ? `${row.adjective} · ${second}` : row.adjective, adjectiveRule)
    })),
  classBank('6H', 'gn', 'reperer', 'Repérer le groupe nominal dans une série',
    'Cochez le groupe nominal.',
    'choice', developedNominals.map(nounGroupChoice)),
  classBank('6H', 'gn', 'preposition', 'Repérer le groupe nominal avec préposition',
    'Recopiez la proposition qui commence par une préposition.\nIndiquez cette préposition.',
    'transform', prepGroups.map((group, index) => copy(`${developedNominals[index]!.expanded}   /   ${group}`, '',
      `${group} · ${initialPreposition(group)}`, prepRule))),
  classBank('6H', 'gn', 'composants', 'Préciser les composants du groupe nominal',
    'Lisez le groupe.\nIdentifiez ses composants.',
    'choice', developedNominals.map(sortComponents)),
  classBank('6H', 'complement-nom', 'completer', 'Compléter avec un complément du nom',
    'Lisez le groupe nominal.\nChoisissez le complément qui a du sens.',
    'choice', developedNominals.map(row => choice(`${row.base} ___`, row.extension, [row.extension, ...row.extensionOptions], nounComplementRule))),
  classBank('6H', 'complement-nom', 'reperer', 'Repérer les précisions du nom',
    'Cherchez le nom indiqué.\nRecopiez les mots qui le précisent.',
    'transform', developedNominals.map(row => copy(`${row.withAdjective} ${row.extension}`, `Le nom est « ${row.noun} ».`,
      `${row.adjective} · ${row.extension}`, nounComplementRule))),
  classBank('6H', 'complement-nom', 'remplacer', 'Remplacer un complément du nom par un adjectif',
    'Réécrivez le groupe nominal.\nRemplacez le complément du nom par l’adjectif qui convient.',
    'transform', equivalentComplements.map(([base, extension, adjective], index) => {
      const replacement = index === 6 ? ['un sol', 'avec des fissures', 'fissuré'] as const : [base, extension, adjective]
      return copy(`${replacement[0]} ${replacement[1]}`, `Utilisez « ${replacement[2]} ».`,
        `${replacement[0]} ${replacement[2]}`, 'L’adjectif et le complément du nom donnent ici une précision proche.')
    })),
  classBank('6H', 'pronom', 'gn', 'Choisir le pronom qui remplace un groupe nominal',
    'Lisez le groupe nominal.\nChoisissez le pronom personnel qui peut le reprendre.',
    'choice', developedNominals.map(row => selectLabel(row.expanded, 'Pronom', row.pronoun, pronounOptions, pronounRule))),
  classBank('6H', 'pronom', 'verbe', 'Relier le pronom personnel et le verbe',
    'Lisez le verbe et le groupe de mots.\nChoisissez le pronom sujet qui convient.',
    'choice', questionModels.map(([subject, verb, rest], index) => choice(`___ ${verb} ${rest}.`, capital(subject),
      grammarOptions(['Vous', 'Nous', 'Tu'], capital(subject), index), 'Le pronom sujet et le verbe s’accordent.'))),
  classBank('6H', 'preposition', 'reperer', 'Repérer la préposition',
    'Lisez le groupe.\nChoisissez la préposition qui l’introduit.',
    'choice', prepGroups.map(prepPrompt)),
  classBank('6H', 'revisions', 'classer', 'Classer les mots par classe grammaticale',
    'Regardez le mot indiqué.\nCochez sa classe grammaticale.',
    'choice', developedNominals.map((row, index) => index % 3 === 0
      ? selectLabel(prepGroups[index]!, `Classe de « ${initialPreposition(prepGroups[index]!)} »`, 'Préposition', classes, prepRule)
      : sortWords(row, index))),
  classBank('6H', 'revisions', 'reperer', 'Repérer les classes grammaticales',
    'Lisez la consigne sous la phrase.',
    'transform', developedNominals.map((row, index) => index % 3 === 0 ? copy(prepGroups[index]!, 'Recopiez la préposition.',
      initialPreposition(prepGroups[index]!), prepRule) : identifyWord(row, index))),
]

export { gnForms, initialPreposition, prepGroups, prepPrompt, sortWords, identifyWord, pronounContext, nounComplementRule, pronounRule }
