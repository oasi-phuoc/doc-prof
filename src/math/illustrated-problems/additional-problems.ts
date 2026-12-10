import { additionalProblemContexts } from './additional-contexts'
import type { GroupedProblemFamily } from '../grouped-problem-families'
import type { problemPatterns } from './patterns'

type Context = (typeof additionalProblemContexts)[number] & { contributors: string }

const groupsOfGirls = new Set([6, 8, 11, 12, 15, 21, 35, 39, 51, 57])
const groupsOfBoys = new Set([2, 7, 13, 16, 23, 27, 43, 47, 49, 55])

function contributorsFor(contextNumber: number) {
  if (groupsOfGirls.has(contextNumber)) return 'filles'
  if (groupsOfBoys.has(contextNumber)) return 'garçons'
  return 'élèves'
}
type Family = Exclude<GroupedProblemFamily, 'problemes-toutes-operations'>
type Template = (context: Context) => [first: string, second: string, ...otherFacts: string[], question: string, answer: string]
type Pattern = {
  rule: keyof typeof problemPatterns
  title: string
  statement: Template
  alternatives?: readonly Pattern[]
}

const collection: Pattern[] = [
  { rule: 'A', title: 'Un apport', statement: ({ objects, people }) => [
    `${people} ont {a} ${objects}.`, 'Ils en reçoivent {b} de plus.', 'Combien en ont-ils maintenant ?', `${people} en ont {r}.`,
  ], alternatives: [
    { rule: 'T', title: 'Deux réserves réunies', statement: ({ objects, contributors }) => [
      `Des ${contributors} apportent {a} ${objects} le matin.`, `D’autres ${contributors} en apportent {b} l’après-midi.`,
      'Combien en a-t-on apporté en tout ?', 'On en a apporté {r} en tout.',
    ] },
  ] },
  { rule: 'D', title: 'Une partie utilisée', statement: ({ objects, people }) => [
    `${people} ont {a} ${objects}.`, 'Ils en utilisent {b}.', 'Combien leur en reste-t-il ?', 'Il leur en reste {r}.',
  ] },
  { rule: 'M', title: 'Des lots identiques', statement: ({ objects, people }) => [
    `${people} préparent {a} lots.`, `Chaque lot contient {b} ${objects}.`, 'Combien en préparent-ils en tout ?', 'Ils en préparent {r}.',
  ] },
  { rule: 'Q', title: 'Des parts égales', statement: ({ objects, people }) => [
    `${people} ont {a} ${objects}.`, 'Ils les répartissent entre {b} groupes, à parts égales.', 'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'G', title: 'Former des lots', statement: ({ objects, people }) => [
      `${people} ont {a} ${objects}.`, 'Ils en mettent {b} dans chaque lot.',
      'Combien de lots obtiennent-ils ?', 'Ils obtiennent {r} lots.',
    ] },
  ] },
  { rule: 'AS', title: 'Deux changements', statement: ({ objects, people }) => [
    `${people} ont {a} ${objects}.`, 'Ils en reçoivent {b}.', 'Ils en prêtent {c}.', 'Combien leur en reste-t-il ?', 'Il leur en reste {r}.',
  ] },
  { rule: 'MA', title: 'Des lots et un supplément', statement: ({ objects, people }) => [
    `${people} reçoivent {a} lots de {b} articles. Tous les articles sont des ${objects}.`, 'Ils en trouvent encore {c} dans la réserve.',
    'Combien d’articles réunissent-ils ?', 'Ils en réunissent {r}.',
  ], alternatives: [
    { rule: 'AM', title: 'Deux groupes de lots', statement: ({ objects, people }) => [
      `${people} ont préparé {a} lots le matin.`, 'Ils en préparent {b} autres l’après-midi.',
      `Chaque lot contient {c} ${objects}.`, 'Combien d’articles ont-ils préparés ?', 'Ils en ont préparé {r}.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux réserves à partager', statement: ({ objects, contributors }) => [
    `Des ${contributors} apportent {a} ${objects}.`, `D’autres ${contributors} en apportent {b}.`,
    'Les deux groupes réunissent les articles et les partagent entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DA', title: 'Un lot complété après le partage', statement: ({ objects, people }) => [
      `${people} ont {a} ${objects}.`, 'Ils les partagent entre {b} groupes, à parts égales.', 'Un des groupes en reçoit {c} de plus.',
      'Combien ce groupe en a-t-il maintenant ?', 'Ce groupe en a {r}.',
    ] },
  ] },
  { rule: 'MS', title: 'Des lots à trier', statement: ({ objects, people }) => [
    `${people} reçoivent {a} lots. Chaque lot contient {b} ${objects}.`, 'Ils en mettent {c} de côté pour un autre jour.',
    'Combien peuvent-ils en utiliser aujourd’hui ?', 'Ils peuvent en utiliser {r}.',
  ], alternatives: [
    { rule: 'SM', title: 'Des lots mis de côté', statement: ({ objects, people }) => [
      `${people} préparent {a} lots.`, 'Ils mettent {b} lots de côté.', `Chaque lot restant contient {c} ${objects}.`,
      'Combien d’articles contient le reste ?', 'Le reste contient {r} articles.',
    ] },
  ] },
  { rule: 'SD', title: 'Un partage après le tri', statement: ({ objects, people }) => [
    `${people} réunissent {a} ${objects}.`, 'Ils en gardent {b} pour demain.', 'Ils répartissent le reste entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DS', title: 'Une part mise en réserve', statement: ({ objects, people }) => [
      `${people} réunissent {a} ${objects}.`, 'Ils les partagent entre {b} groupes, à parts égales.', 'Un groupe en met {c} en réserve.',
      'Combien ce groupe peut-il encore en utiliser ?', 'Il peut encore en utiliser {r}.',
    ] },
  ] },
  { rule: 'MD', title: 'Des lots à répartir', statement: ({ objects, people }) => [
    `${people} reçoivent {a} lots de {b} articles. Tous les articles sont des ${objects}.`, 'Ils répartissent le tout entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DM', title: 'Une commande de lots identiques', statement: ({ objects, people }) => [
      `Une première commande de {b} lots contient {a} ${objects}.`, 'Tous les lots sont identiques.', `${people} commandent {c} lots identiques.`,
      'Combien d’articles y aura-t-il dans cette nouvelle commande ?', 'La nouvelle commande contient {r} articles.',
    ] },
  ] },
  { rule: 'MAS', title: 'Une livraison puis un prêt', statement: ({ objects, people }) => [
    `${people} reçoivent {a} lots. Chaque lot contient {b} ${objects}.`, 'On leur en donne {c} de plus.',
    'Ils en prêtent {d}.', 'Combien leur en reste-t-il ?', 'Il leur en reste {r}.',
  ], alternatives: [
    { rule: 'MSD', title: 'Des lots triés et partagés', statement: ({ objects, people }) => [
      `${people} reçoivent {a} lots. Chaque lot contient {b} ${objects}.`, 'Ils en mettent {c} de côté.',
      'Ils partagent le reste entre {d} groupes, à parts égales.', 'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
    ] },
    { rule: 'MASD', title: 'Des lots, des échanges et un partage', statement: ({ objects, people }) => [
      `${people} reçoivent {a} lots. Chaque lot contient {b} ${objects}.`, 'Ils en trouvent {c} de plus dans la réserve.',
      'Ils en gardent {d} pour demain.', 'Ils partagent le reste entre {e} groupes, à parts égales.',
      'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
    ] },
  ] },
]

const money: Pattern[] = [
  { rule: 'A', title: 'Une aide pour la caisse', statement: ({ objects }) => [
    `La caisse pour les ${objects} contient {a} CHF.`, 'Une association ajoute {b} CHF.', 'Combien contient la caisse maintenant ?', 'La caisse contient {r} CHF.',
  ] },
  { rule: 'D', title: 'Une dépense', statement: ({ objects, people }) => [
    `${people} ont {a} CHF.`, `Ils dépensent {b} CHF pour les ${objects}.`, 'Combien d’argent leur reste-t-il ?', 'Il leur reste {r} CHF.',
  ] },
  { rule: 'M', title: 'Un achat à la pièce', statement: ({ objects, people }) => [
    `${people} achètent {a} ${objects}.`, 'Chaque article coûte {b} CHF.', 'Combien paient-ils ?', 'Ils paient {r} CHF.',
  ] },
  { rule: 'U', title: 'Le prix d’un article', statement: ({ objects, people }) => [
    `${people} paient {a} CHF pour {b} ${objects}.`, 'Tous les articles ont le même prix.', 'Combien coûte un article ?', 'Un article coûte {r} CHF.',
  ] },
  { rule: 'AS', title: 'Un don et un achat', statement: ({ objects, people }) => [
    `${people} ont {a} CHF en caisse.`, 'Une personne donne {b} CHF.', `${people} dépensent {c} CHF pour les ${objects}.`,
    'Combien d’argent reste-t-il en caisse ?', 'Il reste {r} CHF.',
  ] },
  { rule: 'MA', title: 'Le prix avec la livraison', statement: ({ objects, people }) => [
    `${people} commandent {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.',
    'Combien paient-ils en tout ?', 'Ils paient {r} CHF.',
  ], alternatives: [
    { rule: 'AM', title: 'Deux commandes au même prix', statement: ({ objects, people }) => [
      `Un premier groupe${people === 'Les élèves' ? ' d’élèves' : ''} commande {a} ${objects}.`,
      `Un second groupe${people === 'Les élèves' ? ' d’élèves' : ''} en commande {b}.`, 'Chaque article coûte {c} CHF.',
      'Combien les deux groupes paient-ils au total ?', 'Ils paient {r} CHF au total.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux frais à partager', statement: ({ objects }) => [
    `Les ${objects} coûtent {a} CHF.`, 'La livraison coûte {b} CHF.', '{c} personnes partagent la facture à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DA', title: 'Une dépense pour un seul groupe', statement: ({ objects }) => [
      `Les ${objects} coûtent {a} CHF au total.`, '{b} groupes se partagent la facture à parts égales.', 'Un groupe paie aussi {c} CHF pour le transport.',
      'Combien paie ce groupe en tout ?', 'Ce groupe paie {r} CHF en tout.',
    ] },
  ] },
  { rule: 'MS', title: 'Une remise sur le total', statement: ({ objects, people }) => [
    `${people} commandent {a} ${objects} à {b} CHF pièce.`, 'Ils obtiennent une remise de {c} CHF sur la facture.',
    'Combien paient-ils ?', 'Ils paient {r} CHF.',
  ], alternatives: [
    { rule: 'SM', title: 'Des articles rendus', statement: ({ objects, people }) => [
      `${people} prennent {a} ${objects}.`, 'Ils en rendent {b} avant de payer.', 'Le prix est de {c} CHF par article.',
      'Combien paient-ils pour ce qu’ils gardent ?', 'Ils paient {r} CHF.',
    ] },
  ] },
  { rule: 'SD', title: 'Une facture avec acompte', statement: ({ objects }) => [
    `Les ${objects} coûtent {a} CHF en tout.`, 'L’association verse {b} CHF.', '{c} personnes partagent le reste à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DS', title: 'Un bon sur une part', statement: ({ objects }) => [
      `Les ${objects} coûtent {a} CHF.`, '{b} personnes partagent la facture à parts égales.', 'Une personne utilise un bon de {c} CHF sur sa part.',
      'Combien paie-t-elle après avoir utilisé son bon ?', 'Elle paie {r} CHF.',
    ] },
  ] },
  { rule: 'MD', title: 'Le coût pour chacun', statement: ({ objects, people }) => [
    `${people} achètent {a} ${objects} à {b} CHF pièce.`, '{c} personnes partagent le prix à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DM', title: 'Un deuxième achat au même tarif', statement: ({ objects, people }) => [
      `Un premier groupe${people === 'Les élèves' ? ' d’élèves' : ''} paie {a} CHF pour {b} ${objects}.`,
      `Un second groupe${people === 'Les élèves' ? ' d’élèves' : ''} en achète {c} au même prix par article.`,
      'Combien paie le deuxième groupe ?', 'Le deuxième groupe paie {r} CHF.',
    ] },
  ] },
  { rule: 'MAS', title: 'Un achat avec des frais et une remise', statement: ({ objects, people }) => [
    `${people} commandent {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.', 'Le magasin fait une remise de {d} CHF sur le total.',
    'Combien paient-ils ?', 'Ils paient {r} CHF.',
  ], alternatives: [
    { rule: 'MSD', title: 'Un prix réduit puis partagé', statement: ({ objects, people }) => [
      `${people} achètent {a} ${objects} à {b} CHF pièce.`, 'Le magasin retire {c} CHF du total.',
      '{d} personnes partagent la facture à parts égales.', 'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
    ] },
    { rule: 'MASD', title: 'Une facture avec livraison et remise', statement: ({ objects, people }) => [
      `${people} commandent {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.',
      'Le magasin accorde une remise de {d} CHF sur la facture.', '{e} personnes partagent la facture à parts égales.',
      'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
    ] },
  ] },
]

const durations: Pattern[] = [
  { rule: 'A', title: 'Deux périodes de travail', statement: ({ task, people }) => [
    `${people} travaillent {a} minutes pour ${task}.`, 'Ils y consacrent encore {b} minutes.', 'Combien de temps ont-ils travaillé ?', 'Ils ont travaillé {r} minutes.',
  ] },
  { rule: 'D', title: 'Le temps restant', statement: ({ task, people }) => [
    `${people} ont {a} minutes pour ${task}.`, 'Il s’est déjà écoulé {b} minutes.', 'Combien de minutes leur reste-t-il ?', 'Il leur reste {r} minutes.',
  ] },
  { rule: 'M', title: 'Des passages identiques', statement: ({ task, people }) => [
    `${people} organisent {a} passages pour ${task}.`, 'Un passage dure {b} minutes.', 'Combien de temps durent tous les passages ?', 'Ils durent {r} minutes.',
  ] },
  { rule: 'Q', title: 'Des créneaux égaux', statement: ({ task, people }) => [
    `${people} disposent de {a} minutes pour ${task}.`, 'Ils partagent ce temps en {b} créneaux identiques.', 'Combien de minutes dure un créneau ?', 'Un créneau dure {r} minutes.',
  ] },
  { rule: 'AS', title: 'Un créneau prolongé', statement: ({ task, people }) => [
    `${people} ont {a} minutes pour ${task}.`, 'On leur accorde {b} minutes de plus.', 'Ils prennent {c} minutes de pause sur ce temps.',
    'Combien de minutes peuvent-ils travailler ?', 'Ils peuvent travailler {r} minutes.',
  ] },
  { rule: 'MA', title: 'Des passages et une pause', statement: ({ task, people }) => [
    `${people} font {a} passages de {b} minutes pour ${task}.`, 'Ils prennent aussi une pause de {c} minutes.',
    'Combien dure le tout ?', 'Le tout dure {r} minutes.',
  ], alternatives: [
    { rule: 'AM', title: 'Des créneaux le matin et l’après-midi', statement: ({ task, people }) => [
      `${people} prévoient {a} séances le matin pour ${task}.`, 'Ils prévoient {b} autres séances l’après-midi.', 'Chaque séance dure {c} minutes.',
      'Combien de minutes durent toutes les séances ?', 'Elles durent {r} minutes.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux moments à répartir', statement: ({ task, people }) => [
    `${people} disposent de {a} minutes le matin pour ${task}.`, 'Ils ont droit à {b} minutes de plus l’après-midi.',
    'Ils partagent ce temps total en {c} séances égales.', 'Combien dure une séance ?', 'Une séance dure {r} minutes.',
  ], alternatives: [
    { rule: 'DA', title: 'Du temps en plus pour un groupe', statement: ({ task }) => [
      `On réserve {a} minutes pour ${task}.`, '{b} groupes se partagent ce temps à parts égales.', 'Un des groupes reçoit {c} minutes de plus.',
      'Combien de minutes ce groupe a-t-il ?', 'Ce groupe a {r} minutes.',
    ] },
  ] },
  { rule: 'MS', title: 'Un planning raccourci', statement: ({ task, people }) => [
    `${people} prévoient {a} séances de {b} minutes pour ${task}.`, 'Ils retirent {c} minutes du temps total.',
    'Combien de minutes prévoient-ils désormais ?', 'Ils prévoient {r} minutes.',
  ], alternatives: [
    { rule: 'SM', title: 'Des séances annulées', statement: ({ task, people }) => [
      `${people} prévoient {a} séances pour ${task}.`, 'Ils annulent {b} séances.', 'Chaque séance restante dure {c} minutes.',
      'Combien de minutes durent les séances restantes ?', 'Elles durent {r} minutes.',
    ] },
  ] },
  { rule: 'SD', title: 'Un temps de travail sans la pause', statement: ({ task, people }) => [
    `${people} ont {a} minutes pour ${task}.`, 'Ils font d’abord une pause de {b} minutes.', 'Ils partagent le temps restant en {c} périodes égales.',
    'Combien dure une période ?', 'Une période dure {r} minutes.',
  ], alternatives: [
    { rule: 'DS', title: 'Une pause sur un créneau', statement: ({ task }) => [
      `On prévoit {a} minutes pour ${task}.`, '{b} groupes se partagent ce temps à parts égales.', 'Un groupe prend {c} minutes de pause sur son temps.',
      'Combien de minutes ce groupe peut-il travailler ?', 'Il peut travailler {r} minutes.',
    ] },
  ] },
  { rule: 'MD', title: 'Du temps à répartir', statement: ({ task, people }) => [
    `${people} disposent de {a} créneaux de {b} minutes pour ${task}.`, 'Ils répartissent ce temps total entre {c} personnes, à parts égales.',
    'Combien de minutes chaque personne aura-t-elle ?', 'Chaque personne aura {r} minutes.',
  ], alternatives: [
    { rule: 'DM', title: 'Reprendre la même durée', statement: ({ task, people }) => [
      `${people} ont consacré {a} minutes à {b} séances identiques pour ${task}.`, 'Ils prévoient {c} nouvelles séances de même durée.',
      'Combien de minutes dureront les nouvelles séances ?', 'Elles dureront {r} minutes.',
    ] },
  ] },
  { rule: 'MAS', title: 'Un créneau de plus et une pause', statement: ({ task, people }) => [
    `${people} ont {a} créneaux de {b} minutes pour ${task}.`, 'On leur accorde {c} minutes de plus.',
    'Ils prennent {d} minutes de pause sur ce temps.', 'Combien de minutes peuvent-ils travailler ?', 'Ils peuvent travailler {r} minutes.',
  ], alternatives: [
    { rule: 'MSD', title: 'Des créneaux plus courts', statement: ({ task, people }) => [
      `${people} ont {a} créneaux de {b} minutes pour ${task}.`, 'Ils enlèvent {c} minutes du temps total.',
      'Ils répartissent le temps restant en {d} périodes de même durée.', 'Combien dure chaque période ?', 'Chaque période dure {r} minutes.',
    ] },
    { rule: 'MASD', title: 'Du temps en plus, une pause et un partage', statement: ({ task, people }) => [
      `${people} ont {a} créneaux de {b} minutes pour ${task}.`, 'On leur accorde {c} minutes de plus.',
      'Ils prennent une pause de {d} minutes sur ce temps.', 'Ils partagent le reste en {e} périodes de même durée.',
      'Combien dure chaque période ?', 'Chaque période dure {r} minutes.',
    ] },
  ] },
]

const additiveRules = new Set(['A', 'D', 'AS'])
const sellers = new Set(['Les vendeurs', 'Les boulangers', 'Les chocolatiers', 'Les artisans', 'Les employés'])
const catalogues: [string, Pattern[], (pattern: Pattern) => Family][] = [
  ['objets', collection, ({ rule }) => additiveRules.has(rule) ? 'problemes-additions-soustractions' : 'problemes-multiplications-divisions'],
  ['budget', money, () => 'problemes-argent'],
  ['temps', durations, () => 'problemes-horaires'],
]

export const additionalProblemMaterial = catalogues.flatMap(([kind, patterns, familyFor]) =>
  patterns.flatMap(base => additionalProblemContexts.map((context, index) => {
    const variants = [base, ...(base.alternatives ?? [])]
    const pattern = variants[index % variants.length]!
    const people = kind === 'budget' && sellers.has(context.people) ? 'Les participants' : context.people
    const [first, ...rest] = pattern.statement({ ...context, people, contributors: contributorsFor(index + 1) })
    const answer = rest.pop()!
    const factsAndQuestion = [`${context.place}, ${first!.charAt(0).toLowerCase()}${first!.slice(1)}`, ...rest]
    return {
      id: `probleme-${kind}-${pattern.rule.toLowerCase()}-${index + 1}`,
      label: `${context.title} · ${pattern.title}`,
      code: pattern.rule,
      family: familyFor(base),
      prompt: factsAndQuestion.join('\n'),
      answer,
    }
  })))
