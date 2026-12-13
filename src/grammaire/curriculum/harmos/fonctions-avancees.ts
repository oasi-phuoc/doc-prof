import { capital, choice, copy, selectLabel } from './bank'
import { advancedCircumstances, cpClasses, cvClasses, directPronominal, grammaticalFunctions, groupClass,
  indirectPronominal, mixedPronominal, relatives, subordinateRows } from './developed'
import { attributiveExamples, functionBank, parts } from './fonctions'
import { complementForm, developedAnalysis } from './sentences'
import { developedNominals } from './nominals'
import { classBank, grammarOptions } from './classes'

export const cpValues = ['lieu', 'temps', 'manière', 'cause', 'but', 'condition', 'opposition']
const cpExplanation = 'Le complément de phrase apporte une information sur les circonstances.'
const attributeExplanation = 'L’attribut dit comment est le sujet ou qui il est.'
const cvRule = 'Le complément de verbe dépend du verbe.'
const classRule = 'La classe indique la nature du groupe. La fonction indique son rôle.'
const ciForm = 'Groupe avec préposition'
const classClause = 'Une phrase subordonnée contient un verbe et dépend d’une autre phrase.'

export const moreAttributes = developedNominals.map(row => {
  const verb = row.plural ? 'sont' : 'est'
  const attribute = row.adjective
  return { subject: row.base, verb, attribute, sentence: `${capital(row.base)} ${verb} ${attribute}.` }
})

const shortPronounRule = 'Le pronom reprend le complément et se place ici devant le verbe.'
export function replaceCv(row: (typeof directPronominal)[number]) {
  return copy(row.sentence, `Remplacez « ${row.target} » par un pronom.`, row.replaced, shortPronounRule)
}

function cvKinds(row: (typeof developedAnalysis)[number]) {
  const answers = row.complements.map(text => [complementForm(text) === ciForm ? 'CVI' : 'CVD', text] as const)
  return parts(answers) || 'Aucun complément de verbe'
}

export function facts(row: (typeof developedAnalysis)[number], withCvTypes = false) {
  return parts([
    ['Sujet', row.subject], ['Verbe', row.verb], ['GV', row.group], ['CP', row.adjunct],
    ...(withCvTypes ? row.complements.map(text => [complementForm(text) === ciForm ? 'CVI' : 'CVD', text] as const)
      : [['CV', row.complements] as const]),
  ])
}

function cpBanks(year: '7H' | '8H') {
  const dataset = year === '7H' ? advancedCircumstances : [
    ...advancedCircumstances.slice(0, 25).map(row => ({ ...row, sentence: row.moved, moved: row.sentence })),
    ...subordinateRows.slice(10, 35).map(row => ({
      sentence: row.sentence, adjunct: row.clause, value: row.value, className: 'Phrase subordonnée', core: row.main, moved: row.moved,
    })),
  ]
  return [
    functionBank(year, 'cp', 'reperer', 'Repérer le complément de phrase',
      'Lisez la phrase.\nRecopiez le complément de phrase.', 'transform',
      dataset.map(row => copy(row.sentence, '', row.adjunct, cpExplanation))),
    functionBank(year, 'cp', 'classe', 'Préciser la classe grammaticale du complément de phrase',
      'Regardez le complément de phrase indiqué.\nCochez sa classe grammaticale.', 'choice',
      dataset.map(row => selectLabel(row.sentence, `Classe de « ${row.adjunct} »`, row.className, cpClasses,
        `Ce complément a la forme suivante : ${row.className.toLowerCase()}.`))),
    functionBank(year, 'cp', 'valeur', year === '7H' ? 'Préciser la valeur du CP : lieu, temps ou manière' : 'Préciser la valeur du complément de phrase',
      'Regardez le complément indiqué.\nDites ce qu’il exprime.', 'choice',
      (year === '7H' ? [...dataset.slice(0, 25), ...developedAnalysis.slice(25).map(row => ({
        ...row, value: row.circumstance,
      }))] : dataset).map((row, index) => selectLabel(row.sentence, `Valeur de « ${row.adjunct} »`, row.value,
        year === '7H' ? cpValues.slice(0, 3) : grammarOptions(cpValues, row.value, index, 4), cpExplanation))),
    functionBank(year, 'cp', 'reviser', 'Réviser le complément de phrase',
      'Recopiez le complément de phrase.\nIndiquez sa classe et ce qu’il exprime.', 'transform',
      dataset.map(row => copy(row.sentence, '', `${row.adjunct} · ${row.className.toLowerCase()} · ${row.value}`, cpExplanation, 2))),
  ]
}

const cvExamples = mixedPronominal.map((row, index) => index % 3 === 0
  ? { sentence: row.replaced, target: row.shortPronoun, cls: cvClasses[2]! }
  : { sentence: row.sentence, target: row.target, cls: groupClass(row.target) })

type AnalysisFocus = { sentence: string; target: string; cls: string; role: string; related: string }
const baseFocus: AnalysisFocus[] = developedAnalysis.map((row, index) => {
  if (index % 3 === 0) return { sentence: row.sentence, target: row.subject, cls: row.form,
    role: 'Sujet', related: row.verb }
  if (index % 3 === 1 && row.complements.length) return { sentence: row.sentence, target: row.complements[0]!,
    cls: groupClass(row.complements[0]!), role: 'Complément de verbe', related: row.verb }
  return { sentence: row.sentence, target: row.adjunct, cls: /^[aàdeps]|^au/u.test(row.adjunct) && row.adjunct.includes(' ') &&
    !/^(?:ce |cet |cette |le |la |en classe$)/u.test(row.adjunct) ? 'Groupe avec préposition'
    : row.adjunct === 'en classe' ? 'Groupe avec préposition'
      : row.adjunct.includes(' ') ? 'Groupe nominal' : 'Adverbe', role: 'Complément de phrase', related: row.verb }
})

function classAndFunction(year: '7H' | '8H') {
  const rows = year === '7H' ? baseFocus : [
    ...cvExamples.slice(0, 16).map(row => ({ ...row, role: 'Complément de verbe', related: 'verbe' })),
    ...moreAttributes.slice(0, 17).map(row => ({ sentence: row.sentence, target: row.attribute, cls: 'Adjectif',
      role: 'Attribut du sujet', related: row.verb })),
    ...advancedCircumstances.slice(0, 17).map(row => ({ sentence: row.sentence, target: row.adjunct, cls: row.className,
      role: 'Complément de phrase', related: row.verb })),
  ]
  return [
    classBank(year, 'classes-fonctions', 'fonction-classe', 'Indiquer la fonction d’une classe grammaticale',
      'Repérez les mots indiqués.\nChoisissez leur fonction.', 'choice',
      rows.map(row => selectLabel(row.sentence, `Fonction de « ${row.target} »`, row.role, grammaticalFunctions, classRule))),
    classBank(year, 'classes-fonctions', 'classe-fonction', 'Indiquer la classe grammaticale et la fonction',
      'Regardez les mots indiqués.\nÉcrivez leur classe et leur fonction.', 'transform',
      rows.map(row => copy(row.sentence, `Analysez « ${row.target} ».`, `${row.cls} · ${row.role}`, classRule))),
    classBank(year, 'classes-fonctions', 'reperer-classe', 'Repérer une classe grammaticale et indiquer sa fonction',
      'Recopiez un groupe de la classe demandée.\nIndiquez sa fonction.', 'transform',
      rows.map(row => copy(row.sentence, `Relevez un élément de la classe « ${row.cls.toLowerCase()} ».`,
        `${row.target} · ${row.role}`, 'Le corrigé donne un exemple de réponse possible.'))),
    classBank(year, 'classes-fonctions', 'reperer-fonction', 'Repérer une fonction et indiquer sa classe grammaticale',
      'Recopiez le groupe demandé.\nIndiquez sa classe grammaticale.', 'transform',
      rows.map(row => copy(row.sentence, `Relevez un ${row.role.toLowerCase()}.`, `${row.target} · ${row.cls}`,
        'Le corrigé donne un exemple de réponse possible.'))),
  ]
}

const subjectAttributes = [...attributiveExamples, ...moreAttributes.slice(25).map(row => ({
  ...row, predicate: `${row.verb} ${row.attribute}`,
}))]
const attributeVsCv = subjectAttributes.map((row, index) => index % 2 === 0
  ? { sentence: row.sentence, target: row.attribute, role: 'Attribut du sujet' }
  : { sentence: directPronominal[index]!.sentence, target: directPronominal[index]!.target, role: 'Complément de verbe' })

const allFunctionsWithAttributes = developedAnalysis.map((row, index) => {
  if (index % 2 === 1) return { sentence: row.moved, answer: facts(row, true) }
  const a = moreAttributes[index]!
  return { sentence: a.sentence, answer: parts([['Sujet', a.subject], ['Verbe', a.verb],
    ['Attribut du sujet', a.attribute], ['GV', `${a.verb} ${a.attribute}`]]) }
})

export const functions7 = [
  functionBank('7H', 'cv', 'pronom', 'Remplacer le complément de verbe par un pronom',
    'Réécrivez la phrase.\nRemplacez le complément indiqué par un pronom.', 'transform', mixedPronominal.map(replaceCv)),
  functionBank('7H', 'cv', 'classe', 'Repérer le complément de verbe et sa classe grammaticale',
    'Lisez le complément indiqué.\nCochez sa classe grammaticale.', 'choice',
    cvExamples.map(row => selectLabel(row.sentence, `Classe du CV « ${row.target} »`, row.cls, cvClasses, cvRule))),
  functionBank('7H', 'cp', 'subordonnee', 'Repérer la phrase subordonnée',
    'Recopiez la phrase subordonnée et son mot de liaison.\nRelevez aussi le verbe principal.', 'transform',
    subordinateRows.map(row => copy(row.sentence, '', parts([['Subordonnée', row.clause], ['Lien', row.intro],
      ['Verbe principal', row.mainVerb]]), classClause, 2))),
  ...cpBanks('7H'),
  functionBank('7H', 'cp', 'deplacer', 'Supprimer ou déplacer le complément de phrase',
    'Réécrivez la phrase avec la modification demandée.', 'transform',
    advancedCircumstances.map((row, index) => copy(row.sentence,
      index % 2 === 0 ? 'Supprimez le complément de phrase.' : 'Déplacez le complément de phrase à l’autre bout.',
      index % 2 === 0 ? row.core : row.moved, cpExplanation))),
  functionBank('7H', 'attribut', 'reperer', 'Repérer l’attribut du sujet',
    'Recopiez le sujet.\nRecopiez aussi l’attribut du sujet.', 'transform',
    subjectAttributes.map(row => copy(row.sentence, '', parts([['Sujet', row.subject], ['Attribut', row.attribute]]), attributeExplanation))),
  functionBank('7H', 'attribut', 'ou-cv', 'Distinguer l’attribut du sujet et le complément de verbe',
    'Regardez le groupe indiqué.\nChoisissez sa fonction.', 'choice', attributeVsCv.map(row =>
      selectLabel(row.sentence, `Fonction de « ${row.target} »`, row.role, ['Attribut du sujet', 'Complément de verbe'],
        row.role === 'Attribut du sujet' ? attributeExplanation : cvRule))),
  functionBank('7H', 'analyse', 'sans-attribut', 'Analyser les fonctions sans attribut du sujet',
    'Recopiez le sujet, le verbe et les compléments.\nRecopiez le groupe verbal.\nUtilisez CV pour complément de verbe et CP pour complément de phrase.',
    'transform', developedAnalysis.map(row => copy(row.moved, '', facts(row), cpExplanation, 2))),
  functionBank('7H', 'analyse', 'avec-attribut', 'Analyser les fonctions, y compris l’attribut du sujet',
    'Recopiez le sujet et le verbe.\nRelevez le groupe verbal et les compléments.\nRelevez l’attribut s’il y en a.',
    'transform', allFunctionsWithAttributes.map(row => copy(row.sentence, '', row.answer, attributeExplanation, 2))),
  functionBank('7H', 'analyse', 'consigne', 'Analyser les fonctions selon la consigne',
    'Suivez la consigne sous chaque phrase.', 'transform', baseFocus.map(row =>
      copy(row.sentence, `Recopiez un ${row.role.toLowerCase()}.`, row.target, 'Le corrigé indique le groupe attendu.'))),
  ...classAndFunction('7H'),
]

const identityRoles = [
  ['Aïcha', 'la déléguée de la classe'], ['Léo', 'le capitaine de l’équipe'], ['Noé', 'le gardien du parc'],
  ['Lina', 'la responsable des inscriptions'], ['Nadir', 'le premier lecteur'], ['Sofia', 'la monitrice du groupe'],
  ['Joana', 'la guide de la visite'], ['Rayan', 'le jeune musicien'], ['Zoé', 'la dessinatrice de l’affiche'],
  ['Malo', 'le vainqueur du match'], ['Éva', 'la gardienne du but'], ['Sami', 'le conducteur du train'],
  ['Maya', 'la première candidate'], ['Eden', 'le dernier candidat'], ['Sanaa', 'la responsable du refuge'],
  ['Sam', 'le guide du musée'], ['Nina', 'la plus jeune joueuse'], ['Jonas', 'le bibliothécaire du village'],
  ['Inès', 'la voisine de Salma'], ['Alia', 'la gagnante du concours'], ['Ilyas', 'le jardinier de l’école'],
  ['Léonie', 'la propriétaire du chien'], ['Elio', 'le frère de Mina'], ['Farah', 'la cousine de Lila'],
  ['Yanis', 'le voisin du dessus'], ['Liam', 'le photographe du journal'], ['Jade', 'l’illustratrice du livre'],
  ['Anouk', 'la nouvelle élève'], ['Dario', 'le chef du petit orchestre'], ['Emma', 'la guitariste du groupe'],
  ['Liam et Sami', 'les premiers participants'], ['Éva et Rita', 'les gagnantes du tirage'],
  ['Malo et Noé', 'les deux skieurs du club'], ['Sofia et Lina', 'les deux responsables du stand'],
  ['Zoé et Maya', 'les artistes de l’exposition'], ['Sami et Elio', 'les jumeaux de cette famille'],
  ['Nina et Rania', 'les joueuses du premier groupe'], ['Ali et Léo', 'les trésoriers du club'],
  ['Aïcha et Aya', 'les arbitres du match'], ['Ruben et Sam', 'les mécaniciens du village'],
  ['Les filles au bonnet bleu', 'les déléguées du conseil'], ['Les voisins du haut', 'les propriétaires du verger'],
  ['Les enfants au premier rang', 'les jeunes lecteurs du jour'], ['Les filles du quartier', 'les organisatrices de la fête'],
  ['Noé et Sami', 'les gagnants de la première manche'], ['Joana et Emma', 'les musiciennes du spectacle'],
  ['Les enfants du groupe vert', 'les premiers visiteurs'], ['Rita et Mina', 'les nouvelles monitrices'],
  ['Aya et Alia', 'les deux journalistes'], ['Noam et Eliott', 'les joueurs de l’autre équipe'],
] as const

const schoolValues = ['temps', 'cause', 'but', 'condition', 'opposition']
const clauseBanks = [
  functionBank('8H', 'subordination', 'reperer', 'Repérer la phrase subordonnée',
    'Recopiez la phrase subordonnée et son mot de liaison.\nRelevez aussi le verbe principal.', 'transform',
    subordinateRows.map(row => copy(row.moved, '', parts([['Subordonnée', row.clause], ['Lien', row.intro],
      ['Verbe principal', row.mainVerb]]), classClause, 2))),
  functionBank('8H', 'subordination', 'valeur', 'Préciser la valeur de la phrase subordonnée',
    'Lisez la phrase.\nDites ce qu’exprime la subordonnée indiquée.', 'choice',
    subordinateRows.map(row => selectLabel(row.sentence, `Valeur de « ${row.clause} »`, row.value, schoolValues,
      `La subordonnée indique ici ${row.value === 'opposition' ? 'une opposition' : row.value === 'cause' || row.value === 'condition' ? 'une ' + row.value : 'le ' + row.value}.`))),
  functionBank('8H', 'subordination', 'completer', 'Compléter avec une conjonction de subordination',
    'Lisez l’indice.\nChoisissez les mots qui relient les deux parties.', 'choice',
    subordinateRows.map((row, index) => {
      const groups = ['quand', 'parce que', 'pour que', 'si', 'bien que', row.intro]
      const choices = grammarOptions([...new Set(groups.filter(value =>
        value !== ['quand', 'parce que', 'pour que', 'si', 'bien que'][schoolValues.indexOf(row.value)] || value === row.intro))],
      row.intro, index)
      return choice(`Valeur attendue : ${row.value}.\n${row.main.slice(0, -1)} ___ ${row.rest}.`, row.intro, choices, classClause)
    })),
  functionBank('8H', 'subordination', 'remplacer', 'Remplacer un groupe par une phrase subordonnée',
    'Réécrivez la phrase.\nRemplacez le groupe indiqué par une subordonnée.', 'transform',
    subordinateRows.map(row => copy(row.replaced,
      `Remplacez « ${row.substitute} ». Commencez par « ${row.intro} ».`,
      `${capital(row.clause)}, ${row.main[0]!.toLowerCase() + row.main.slice(1)}`, classClause, 2))),
]

export const functions8 = [
  ...clauseBanks,
  functionBank('8H', 'cv', 'direct-indirect', 'Repérer et distinguer les compléments de verbe directs et indirects',
    'Recopiez les compléments de verbe.\nIndiquez CVD pour le direct et CVI pour l’indirect.', 'transform',
    developedAnalysis.map(row => copy(row.moved, '', cvKinds(row), 'Le complément indirect est introduit ici par une préposition.'))),
  functionBank('8H', 'cv', 'pronom-cvd', 'Remplacer le complément de verbe direct par un pronom',
    'Réécrivez la phrase.\nRemplacez le CVD indiqué par un pronom.', 'transform', directPronominal.map(replaceCv)),
  functionBank('8H', 'cv', 'pronom-cvi', 'Remplacer le complément de verbe indirect par un pronom',
    'Réécrivez la phrase.\nRemplacez le CVI indiqué par un pronom.', 'transform',
    indirectPronominal.map(replaceCv)),
  functionBank('8H', 'cv', 'pronom-melange', 'Remplacer les compléments directs et indirects par des pronoms',
    'Repérez le complément indiqué.\nRéécrivez la phrase avec un pronom.', 'transform', mixedPronominal.map(replaceCv)),
  ...cpBanks('8H'),
  functionBank('8H', 'attribut', 'reperer', 'Repérer l’attribut du sujet et sa classe',
    'Recopiez l’attribut.\nIndiquez s’il s’agit d’un adjectif ou d’un groupe nominal.', 'transform',
    subjectAttributes.map(row => copy(row.sentence, '', `${row.attribute} · ${row.attribute.includes(' ') || row.attribute === 'capitaine'
      ? 'groupe nominal' : 'adjectif'}`, attributeExplanation))),
  functionBank('8H', 'attribut', 'completer', 'Compléter avec un attribut du sujet',
    'Lisez le sujet.\nChoisissez l’adjectif qui convient.', 'choice',
    developedNominals.map(row => choice(`${capital(row.base)} ${row.plural ? 'sont' : 'est'} ___ .`, row.adjective,
      row.forms, 'L’attribut qui est un adjectif s’accorde avec le sujet.'))),
  functionBank('8H', 'attribut', 'intervertir', 'Intervertir le sujet et l’attribut du sujet',
    'Placez l’attribut au début.\nMettez l’ancien sujet à la fin.', 'transform',
    identityRoles.map(([subject, role], index) => {
      const verb = index < 30 ? 'est' : 'sont'
      return copy(`${subject} ${verb} ${role}.`, '', `${capital(role)} ${verb} ${/^Les /u.test(subject) ? subject.toLowerCase() : subject}.`,
        'Avec « être », ces deux groupes désignent la même personne ou les mêmes personnes.')
    })),
  functionBank('8H', 'attribut', 'remplacer-sujet', 'Changer le sujet et accorder l’attribut',
    'Remplacez le sujet.\nAccordez le verbe et l’attribut.', 'transform', developedNominals.map(row => {
      const subject = row.plural ? row.feminine ? 'Cette chose' : 'Cet objet' : row.feminine ? 'Ces choses' : 'Ces objets'
      const index = row.plural ? Number(row.feminine) : row.feminine ? 3 : 2
      const inflections = row.inflections
      return copy(`${capital(row.base)} ${row.plural ? 'sont' : 'est'} ${row.adjective}.`,
        `Commencez par « ${subject} ».`, `${subject} ${row.plural ? 'est' : 'sont'} ${inflections[index]}.`,
        'Quand le sujet change de nombre, le verbe et l’adjectif changent si nécessaire.')
    })),
  functionBank('8H', 'analyse', 'toutes', 'Analyser toutes les fonctions',
    'Recopiez le sujet, le verbe et le groupe verbal.\nIndiquez chaque complément et chaque attribut présent.',
    'transform', allFunctionsWithAttributes.map(row => copy(row.sentence, '', row.answer,
      'Regardez quels groupes dépendent du verbe.', 2))),
  functionBank('8H', 'analyse', 'consigne', 'Analyser les fonctions selon la consigne',
    'Lisez chaque consigne.\nRecopiez le groupe demandé.', 'transform', baseFocus.map((row, index) =>
      index % 2 === 0 ? copy(row.sentence, `Relevez un ${row.role.toLowerCase()}.`, row.target, classRule)
        : copy(moreAttributes[index]!.sentence, 'Relevez l’attribut du sujet.', moreAttributes[index]!.attribute, attributeExplanation))),
  ...classAndFunction('8H'),
]

export const relativeFunctions = relatives.map(row => row.pronoun === 'qui' ? 'Sujet' : 'Complément de verbe direct')
