import { capital, choice, copy, harmosBank, selectLabel, type SchoolYear, type ThemedBankArgs } from './bank'
import { complementForm, developedAnalysis, simpleAnalysis } from './sentences'

type Analysis = (typeof simpleAnalysis)[number]
export const subjectForms = ['Groupe nominal', 'Nom propre', 'Pronom personnel']
export const complementForms = ['Groupe nominal sans préposition', 'Groupe avec préposition']
export const subjectExplanation = 'Le sujet indique de qui ou de quoi parle le verbe.'
const verbExplanation = 'Le verbe change de forme quand on change le temps.'
const cvExplanation = 'Le complément de verbe précise le sens du verbe.'
const cpExplanation = 'Le complément de phrase donne une information sur l’action.'
const gvExplanation = 'Le groupe verbal contient le verbe et ses compléments.'
const groupForms = ['Verbe seul', 'Verbe avec complément']
const placeTime = ['lieu', 'temps']
const subjectPronouns = ['il', 'elle', 'ils', 'elles']

export function functionBank(year: SchoolYear, ...args: ThemedBankArgs) {
  return harmosBank(year, 'fonctions', ...args)
}

export function parts(labels: ReadonlyArray<readonly [string, string | readonly string[]]>): string {
  return labels.flatMap(([label, value]) => Array.isArray(value)
    ? value.length ? [`${label} = ${value.join(' et ')}`] : []
    : [`${label} = ${value}`]).join(' · ')
}

function formExplanation(form: string) {
  return form === 'Nom propre' ? 'Un nom propre désigne une personne précise.'
    : form === 'Pronom personnel' ? 'Un pronom personnel peut reprendre un nom.'
      : 'Le groupe nominal est construit autour d’un nom.';
}

function complementQuestion(complement: string) {
  if (/^chez /u.test(complement) || /^au village$|^à l’école$|^à leur nid$/u.test(complement)) return 'où ?'
  if (complementForm(complement) === complementForms[0]) return 'qui ou quoi ?'
  if (/^à |^au |^aux /u.test(complement)) return 'à qui ou à quoi ?'
  return 'de qui ou de quoi ?'
}

function readComplements(row: Analysis): string {
  return row.complements.join(' · ')
}

function classifyComplements(row: Analysis): string {
  return row.complements.map(text => `${text} (${complementForm(text).toLowerCase()})`).join(' · ')
}

function analyseAll(row: Analysis): string {
  return parts([
    ['Sujet', row.subject], ['Verbe', row.verb], ['CV', row.complements], ['GV', row.group], ['CP', row.adjunct],
  ])
}

const directedGroups = [
  ['sujet', 'subject', subjectExplanation],
  ['verbe', 'verb', verbExplanation],
  ['groupe verbal', 'group', gvExplanation],
  ['complément de phrase', 'adjunct', cpExplanation],
] as const

function directedAnalysis(row: Analysis, index: number) {
  if (index % 5 === 4 && row.complements.length) {
    return copy(row.sentence, 'Recopiez le ou les compléments de verbe.', readComplements(row), cvExplanation)
  }
  const [label, key, explanation] = directedGroups[index % directedGroups.length]!
  return copy(row.sentence, `Recopiez le ${label}.`, row[key], explanation)
}

const twoComplementRows = developedAnalysis.filter(row => row.complements.length > 0)
const secondLevel = [...twoComplementRows, ...simpleAnalysis.slice(-15)]
const differentVerbGroups = [...simpleAnalysis.slice(0, 35), ...developedAnalysis.filter(row => !row.complements.length)]
const nounSubjects = [...simpleAnalysis, ...developedAnalysis].filter(row => row.subject !== row.pronoun).slice(0, 50)

export const functions5 = [
  functionBank('5H', 'sujet', 'reperer', 'Repérer le sujet',
    'Repérez le verbe conjugué.\nRecopiez le sujet, puis le verbe.',
    'transform', simpleAnalysis.map(row => copy(row.sentence, '', parts([
      ['Sujet', row.subject], ['Verbe', row.verb],
    ]), subjectExplanation))),
  functionBank('5H', 'sujet', 'forme', 'Reconnaître la forme du sujet',
    'Lisez la phrase.\nCochez la forme du sujet indiqué.',
    'choice', simpleAnalysis.map(row => selectLabel(row.sentence, `« ${row.subject} » est`, row.form, subjectForms, formExplanation(row.form)))),
  functionBank('5H', 'sujet', 'reperer-forme', 'Repérer le sujet et préciser sa forme',
    'Recopiez le sujet.\nIndiquez sa forme.\nChoisissez entre groupe nominal, nom propre et pronom personnel.',
    'transform', simpleAnalysis.map(row => copy(row.sentence, '', `${row.subject} · ${row.form}`, formExplanation(row.form)))),
  functionBank('5H', 'sujet', 'remplacer', 'Remplacer le sujet par un pronom',
    'Lisez le sujet indiqué.\nChoisissez le pronom personnel qui le remplace.',
    'choice', nounSubjects.map(row => {
      const atStart = row.sentence.startsWith(capital(row.subject) + ' ')
      const targetSentence = row.sentence.replace(atStart ? capital(row.subject) : row.subject, '___')
      const prompt = `Sujet de départ : « ${row.subject} ».\n${targetSentence}`
      return choice(prompt, atStart ? capital(row.pronoun) : row.pronoun,
        atStart ? subjectPronouns.map(capital) : subjectPronouns, 'Gardez le genre et le nombre du sujet.')
    })),
  functionBank('5H', 'sujet', 'accord', 'Relier le sujet et le verbe',
    'Lisez le verbe et les indices.\nChoisissez le sujet qui convient.',
    'choice', simpleAnalysis.map((row, index) => {
      const [personClue, alternatives] = [
        ['Le sujet garde la personne du verbe.', ['nous', 'vous']],
        ['Le verbe s’accorde avec ce sujet.', ['mes amis', 'je']],
        ['Regardez la personne et le nombre du verbe.', ['vous', 'tu']],
      ][index % 3] as [string, string[]]
      const distractors = row.pronoun === 'vous' ? ['nous', 'je'] : row.pronoun === 'nous' ? ['vous', 'tu']
        : row.pronoun === 'je' ? ['nous', 'vous'] : row.pronoun === 'tu' ? ['nous', 'il'] :
          row.pronoun === 'ils' || row.pronoun === 'elles' ? ['je', 'tu'] : alternatives.filter(pronoun => pronoun !== 'je')
      return choice(`${personClue}\n___ ${row.group} ${row.adjunct}.`, capital(row.subject),
        [capital(row.subject), ...distractors.map(capital)], 'Le sujet et le verbe s’accordent en personne et en nombre.')
    })),
  functionBank('5H', 'cv', 'reperer-1', 'Repérer le complément de verbe · niveau 1',
    'Cherchez le verbe.\nRecopiez son complément.\nExemple\nAli range son sac. → son sac',
    'transform', simpleAnalysis.map(row => copy(row.sentence, `Posez la question « ${complementQuestion(row.complements[0]!)} » après le verbe.`,
      readComplements(row), cvExplanation))),
  functionBank('5H', 'cv', 'reperer-2', 'Repérer le complément de verbe · niveau 2',
    'Recopiez le ou les compléments de verbe.\nUn verbe peut avoir deux compléments.',
    'transform', secondLevel.map(row => copy(row.sentence, '', readComplements(row), cvExplanation))),
  functionBank('5H', 'cv', 'forme', 'Reconnaître la forme du complément de verbe',
    'Regardez le complément indiqué.\nCochez sa forme.',
    'choice', simpleAnalysis.map(row => {
      const cv = row.complements[0]!
      return selectLabel(row.sentence, `« ${cv} » est`, complementForm(cv), complementForms,
        complementForm(cv) === complementForms[0] ? 'Le groupe suit le verbe sans mot de liaison.' : 'Un mot comme « à » ou « de » introduit ce groupe.')
    })),
  functionBank('5H', 'cv', 'reperer-forme', 'Repérer le complément de verbe et préciser sa forme',
    'Recopiez le ou les compléments de verbe.\nIndiquez si chaque groupe commence par une préposition.',
    'transform', secondLevel.map(row => copy(row.sentence, '', classifyComplements(row), cvExplanation, 2))),
  functionBank('5H', 'gv', 'reperer', 'Repérer le groupe verbal',
    'Recopiez le groupe verbal.\nIl contient le verbe et ses compléments.',
    'transform', differentVerbGroups.map(row => copy(row.sentence, '', row.group, gvExplanation))),
  functionBank('5H', 'gv', 'reperer-forme', 'Repérer le groupe verbal et préciser sa forme',
    'Recopiez le groupe verbal.\nPrécisez sa forme.\nÉcrivez « verbe seul » ou « verbe avec complément ».',
    'transform', differentVerbGroups.map(row => copy(row.sentence, '',
      `${row.group} · ${groupForms[Number(row.complements.length > 0)]!.toLowerCase()}`, gvExplanation))),
  functionBank('5H', 'gv', 'sujet-verbal', 'Repérer le sujet et le groupe verbal',
    'Recopiez le sujet.\nRecopiez ensuite le groupe verbal.',
    'transform', differentVerbGroups.map(row => copy(row.sentence, '', parts([['Sujet', row.subject], ['GV', row.group]]),
      'Le sujet et le groupe verbal forment le noyau de ces phrases.'))),
  functionBank('5H', 'cp', 'reperer', 'Repérer le complément de phrase',
    'Recopiez le complément de phrase.\nCherchez quand ou où l’action se passe.',
    'transform', simpleAnalysis.map(row => copy(row.sentence, '', row.adjunct, cpExplanation))),
  functionBank('5H', 'cp', 'valeur', 'Préciser la valeur du complément de phrase',
    'Lisez les mots indiqués.\nCochez « lieu » ou « temps ».',
    'choice', simpleAnalysis.map(row => selectLabel(row.sentence, `« ${row.adjunct} » indique le`, row.circumstance, placeTime,
      row.circumstance === 'temps' ? 'Ce groupe répond à « quand ? ».' : 'Ce groupe répond à « où ? ».'))),
  functionBank('5H', 'cp', 'deplacer', 'Supprimer ou déplacer le complément de phrase',
    'Lisez la consigne sous la phrase.\nRéécrivez la phrase.',
    'transform', simpleAnalysis.map((row, index) => copy(row.sentence,
      index % 2 === 0 ? 'Supprimez le complément de phrase.' : 'Déplacez le complément de phrase à l’autre bout.',
      index % 2 === 0 ? row.core : row.moved,
      'On peut déplacer ou retirer ce complément. Le reste de la phrase garde son sens.'))),
  functionBank('5H', 'analyse', 'toutes', 'Analyser toutes les fonctions',
    'Recopiez le sujet, le verbe et les compléments.\nRecopiez aussi le groupe verbal.\nCV signifie complément de verbe. CP signifie complément de phrase.',
    'transform', simpleAnalysis.map(row => copy(row.sentence, '', analyseAll(row), 'Le complément de phrase reste en dehors du groupe verbal.', 2))),
  functionBank('5H', 'analyse', 'consigne', 'Analyser les fonctions selon la consigne',
    'Lisez la consigne sous chaque phrase.',
    'transform', simpleAnalysis.map(directedAnalysis)),
]

const attributes = [
  ['la soupe', 'est chaude', 'chaude', 'est sur la table', 'sur la table'],
  ['le manteau', 'reste sec', 'sec', 'est dans le casier', 'dans le casier'],
  ['les chemins', 'sont glissants', 'glissants', 'sont derrière l’école', 'derrière l’école'],
  ['le lac', 'semble calme', 'calme', 'est au pied du Jura', 'au pied du Jura'],
  ['les fleurs', 'sont jaunes', 'jaunes', 'sont dans un vase', 'dans un vase'],
  ['la vitre', 'est cassée', 'cassée', 'est au-dessus de la porte', 'au-dessus de la porte'],
  ['le jeune garçon', 'devient un bon skieur', 'un bon skieur', 'est sur la piste', 'sur la piste'],
  ['le bus', 'est plein', 'plein', 'est devant la gare', 'devant la gare'],
  ['la cour', 'semble vide', 'vide', 'est à côté du terrain', 'à côté du terrain'],
  ['les boîtes', 'restent fermées', 'fermées', 'sont sous l’étagère', 'sous l’étagère'],
  ['l’écharpe', 'est douce', 'douce', 'est dans mon sac', 'dans mon sac'],
  ['le chat', 'paraît inquiet', 'inquiet', 'est chez la voisine', 'chez la voisine'],
  ['les verres', 'sont propres', 'propres', 'sont dans l’armoire', 'dans l’armoire'],
  ['la souris', 'semble curieuse', 'curieuse', 'est derrière la caisse', 'derrière la caisse'],
  ['l’eau', 'devient froide', 'froide', 'est dans la gourde', 'dans la gourde'],
  ['les chaussettes', 'restent humides', 'humides', 'sont près du radiateur', 'près du radiateur'],
  ['la directrice', 'est notre voisine', 'notre voisine', 'est au bureau', 'au bureau'],
  ['le ballon', 'est léger', 'léger', 'est sous le banc', 'sous le banc'],
  ['le couloir', 'semble sombre', 'sombre', 'est entre les deux classes', 'entre les deux classes'],
  ['la joueuse', 'devient capitaine', 'capitaine', 'est près du filet', 'près du filet'],
  ['le jus', 'reste frais', 'frais', 'est au réfrigérateur', 'au réfrigérateur'],
  ['les villages', 'semblent tranquilles', 'tranquilles', 'sont près du col', 'près du col'],
  ['la tarte', 'paraît délicieuse', 'délicieuse', 'est au four', 'au four'],
  ['les valises', 'sont lourdes', 'lourdes', 'sont dans le coffre', 'dans le coffre'],
  ['le passage', 'est étroit', 'étroit', 'est derrière la bibliothèque', 'derrière la bibliothèque'],
] as const

export const attributiveExamples = attributes.map(([subject, predicate, attribute]) => ({
  sentence: `${capital(subject)} ${predicate}.`, subject, predicate, attribute,
}))

export const functions6 = [
  functionBank('6H', 'sujet', 'reperer-forme', 'Repérer le sujet, le verbe et la forme du sujet',
    'Recopiez le sujet et le verbe.\nIndiquez la forme du sujet.\nChoisissez entre groupe nominal, nom propre et pronom personnel.',
    'transform', developedAnalysis.map(row => copy(row.sentence, '', parts([
      ['Sujet', row.subject], ['Verbe', row.verb], ['Forme du sujet', row.form],
    ]), subjectExplanation))),
  functionBank('6H', 'gv', 'cv-gv', 'Repérer le complément de verbe et le groupe verbal',
    'Recopiez le sujet et le verbe.\nÉcrivez les compléments de verbe s’il y en a.\nRecopiez le groupe verbal en entier.',
    'transform', developedAnalysis.map(row => copy(row.sentence, '', parts([
      ['Sujet', row.subject], ['Verbe', row.verb], ['CV', row.complements], ['GV', row.group],
    ]), gvExplanation, 2))),
  functionBank('6H', 'cp', 'reperer-valeur', 'Repérer le complément de phrase et préciser sa valeur',
    'Recopiez le complément de phrase.\nPrécisez sa valeur.\nÉcrivez « lieu » ou « temps ».',
    'transform', developedAnalysis.map(row => copy(row.sentence, '', `${row.adjunct} · ${row.circumstance}`, cpExplanation))),
  functionBank('6H', 'analyse', 'toutes', 'Analyser toutes les fonctions',
    'Repérez le sujet et le verbe.\nRecopiez le groupe verbal, les compléments de verbe et le complément de phrase.\nCV signifie complément de verbe. CP signifie complément de phrase.',
    'transform', developedAnalysis.map(row => copy(row.sentence, '', analyseAll(row),
      'Le groupe verbal comprend le verbe et les compléments qui en dépendent.', 2))),
  functionBank('6H', 'analyse', 'consigne', 'Analyser les fonctions selon la consigne',
    'Lisez la consigne sous chaque phrase.',
    'transform', developedAnalysis.map(directedAnalysis)),
  functionBank('6H', 'attribut', 'etre', 'Distinguer l’attribut du sujet et le complément de lieu',
    'Regardez les mots entre guillemets.\nCochez la fonction qui convient.',
    'choice', attributes.flatMap(([subject, predicate, attribute, locationPhrase, location]) => [
      selectLabel(`${capital(subject)} ${predicate}.`, `« ${attribute} » est`, 'Attribut du sujet',
        ['Attribut du sujet', 'Complément du verbe être'], 'L’attribut dit comment est le sujet ou qui il est.'),
      selectLabel(`${capital(subject)} ${locationPhrase}.`, `« ${location} » est`, 'Complément du verbe être',
        ['Attribut du sujet', 'Complément du verbe être'], 'Ce complément de « être » indique où se trouve le sujet.'),
    ])),
]
