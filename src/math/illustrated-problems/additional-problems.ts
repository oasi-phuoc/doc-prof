import { additionalProblemContexts } from './additional-contexts'
import type { GroupedProblemFamily } from '../grouped-problem-families'
import type { problemPatterns } from './patterns'

type Context = (typeof additionalProblemContexts)[number]
type Family = Exclude<GroupedProblemFamily, 'problemes-toutes-operations'>
type Template = (context: Context) => [first: string, second: string, ...otherFacts: string[], question: string, answer: string]
type Pattern = {
  rule: keyof typeof problemPatterns
  title: string
  statement: Template
  illustrations: readonly string[]
  alternatives?: readonly Pattern[]
}

const collection: Pattern[] = [
  { rule: 'A', title: 'Un apport', illustrations: ['table', 'panier'], statement: ({ objects }) => [
    `L’équipe a {a} ${objects}.`, 'Elle en reçoit {b} de plus.', 'Combien en a-t-elle maintenant ?', 'L’équipe en a {r}.',
  ], alternatives: [
    { rule: 'T', title: 'Deux réserves réunies', illustrations: ['boite', 'panier'], statement: ({ objects }) => [
      `Une équipe apporte {a} ${objects} le matin.`, 'Une autre en apporte {b} l’après-midi.',
      'Combien en ont-elles apporté en tout ?', 'Elles en ont apporté {r}.',
    ] },
  ] },
  { rule: 'D', title: 'Une partie utilisée', illustrations: ['table', 'panier'], statement: ({ objects }) => [
    `L’équipe a {a} ${objects}.`, 'Elle en utilise {b}.', 'Combien lui en reste-t-il ?', 'Il lui en reste {r}.',
  ] },
  { rule: 'M', title: 'Des lots identiques', illustrations: ['boite', 'boite'], statement: ({ objects }) => [
    'L’équipe prépare {a} lots.', `Chaque lot contient {b} ${objects}.`, 'Combien en prépare-t-elle en tout ?', 'Elle en prépare {r}.',
  ] },
  { rule: 'Q', title: 'Des parts égales', illustrations: ['table', 'personnes/adultes'], statement: ({ objects }) => [
    `L’équipe a {a} ${objects}.`, 'Elle les répartit entre {b} groupes, à parts égales.', 'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'G', title: 'Former des lots', illustrations: ['table', 'boite'], statement: ({ objects }) => [
      `L’équipe a {a} ${objects}.`, 'Elle en met {b} dans chaque lot.',
      'Combien de lots obtient-elle ?', 'Elle obtient {r} lots.',
    ] },
  ] },
  { rule: 'AS', title: 'Deux changements', illustrations: ['table', 'panier', 'boite'], statement: ({ objects }) => [
    `L’équipe a {a} ${objects}.`, 'Elle en reçoit {b}.', 'Elle en prête {c}.', 'Combien lui en reste-t-il ?', 'Il lui en reste {r}.',
  ] },
  { rule: 'MA', title: 'Des lots et un supplément', illustrations: ['boite', 'panier'], statement: ({ objects }) => [
    `L’équipe reçoit {a} lots de {b} articles. Tous les articles sont des ${objects}.`, 'Elle en trouve encore {c} dans la réserve.',
    'Combien en réunit-elle ?', 'Elle en réunit {r}.',
  ], alternatives: [
    { rule: 'AM', title: 'Deux groupes de lots', illustrations: ['boite', 'boite', 'table'], statement: ({ objects }) => [
      'L’équipe a préparé {a} lots le matin.', 'Elle en prépare {b} autres l’après-midi.',
      `Chaque lot contient {c} ${objects}.`, 'Combien a-t-elle préparé d’articles ?', 'Elle en a préparé {r}.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux réserves à partager', illustrations: ['boite', 'panier', 'personnes/adultes'], statement: ({ objects }) => [
    `Une équipe apporte {a} ${objects}.`, 'Une autre équipe en apporte {b}.', 'Elles partagent le tout entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DA', title: 'Un lot complété après le partage', illustrations: ['table', 'personnes/adultes', 'panier'], statement: ({ objects }) => [
      `L’équipe a {a} ${objects}.`, 'Elle les partage entre {b} groupes, à parts égales.', 'Un des groupes en reçoit {c} de plus.',
      'Combien ce groupe en a-t-il maintenant ?', 'Ce groupe en a {r}.',
    ] },
  ] },
  { rule: 'MS', title: 'Des lots à trier', illustrations: ['boite', 'panier'], statement: ({ objects }) => [
    `L’équipe reçoit {a} lots. Chaque lot contient {b} ${objects}.`, 'Elle en met {c} de côté pour un autre jour.',
    'Combien peut-elle en utiliser aujourd’hui ?', 'Elle peut en utiliser {r}.',
  ], alternatives: [
    { rule: 'SM', title: 'Des lots mis de côté', illustrations: ['boite', 'panier', 'table'], statement: ({ objects }) => [
      'L’équipe prépare {a} lots.', 'Elle met {b} lots de côté.', `Chaque lot restant contient {c} ${objects}.`,
      'Combien d’articles contient le reste ?', 'Le reste contient {r} articles.',
    ] },
  ] },
  { rule: 'SD', title: 'Un partage après le tri', illustrations: ['table', 'panier', 'personnes/adultes'], statement: ({ objects }) => [
    `L’équipe réunit {a} ${objects}.`, 'Elle en garde {b} pour demain.', 'Elle répartit le reste entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DS', title: 'Une part mise en réserve', illustrations: ['table', 'personnes/adultes', 'panier'], statement: ({ objects }) => [
      `L’équipe réunit {a} ${objects}.`, 'Elle les partage entre {b} groupes, à parts égales.', 'Un groupe en met {c} en réserve.',
      'Combien ce groupe peut-il encore en utiliser ?', 'Il peut encore en utiliser {r}.',
    ] },
  ] },
  { rule: 'MD', title: 'Des lots à répartir', illustrations: ['boite', 'personnes/adultes'], statement: ({ objects }) => [
    `L’équipe reçoit {a} lots de {b} articles. Tous les articles sont des ${objects}.`, 'Elle répartit le tout entre {c} groupes, à parts égales.',
    'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
  ], alternatives: [
    { rule: 'DM', title: 'Une commande de lots identiques', illustrations: ['boite', 'boite', 'table'], statement: ({ objects }) => [
      `Une première commande de {b} lots contient {a} ${objects}.`, 'Tous les lots sont identiques.', 'L’équipe commande {c} lots identiques.',
      'Combien d’articles y aura-t-il dans cette nouvelle commande ?', 'La nouvelle commande contient {r} articles.',
    ] },
  ] },
  { rule: 'MAS', title: 'Une livraison puis un prêt', illustrations: ['boite', 'panier', 'table'], statement: ({ objects }) => [
    `L’équipe reçoit {a} lots. Chaque lot contient {b} ${objects}.`, 'On lui en donne {c} de plus.',
    'Elle en prête {d}.', 'Combien lui en reste-t-il ?', 'Il lui en reste {r}.',
  ], alternatives: [
    { rule: 'MSD', title: 'Des lots triés et partagés', illustrations: ['boite', 'panier', 'personnes/adultes'], statement: ({ objects }) => [
      `L’équipe reçoit {a} lots. Chaque lot contient {b} ${objects}.`, 'Elle en met {c} de côté.',
      'Elle partage le reste entre {d} groupes, à parts égales.', 'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
    ] },
    { rule: 'MASD', title: 'Des lots, des échanges et un partage', illustrations: ['boite', 'panier', 'table', 'personnes/adultes'], statement: ({ objects }) => [
      `L’équipe reçoit {a} lots. Chaque lot contient {b} ${objects}.`, 'Elle en trouve {c} de plus dans la réserve.',
      'Elle en garde {d} pour demain.', 'Elle partage le reste entre {e} groupes, à parts égales.',
      'Combien chaque groupe en reçoit-il ?', 'Chaque groupe en reçoit {r}.',
    ] },
  ] },
]

const money: Pattern[] = [
  { rule: 'A', title: 'Une aide pour la caisse', illustrations: ['franc', 'franc'], statement: ({ objects }) => [
    `La caisse pour les ${objects} contient {a} CHF.`, 'Une association ajoute {b} CHF.', 'Combien contient la caisse maintenant ?', 'La caisse contient {r} CHF.',
  ] },
  { rule: 'D', title: 'Une dépense', illustrations: ['franc', 'franc'], statement: ({ objects }) => [
    'L’équipe a {a} CHF.', `Elle dépense {b} CHF pour les ${objects}.`, 'Combien d’argent lui reste-t-il ?', 'Il lui reste {r} CHF.',
  ] },
  { rule: 'M', title: 'Un achat à la pièce', illustrations: ['boite', 'franc'], statement: ({ objects }) => [
    `L’équipe achète {a} ${objects}.`, 'Chaque article coûte {b} CHF.', 'Combien paie-t-elle ?', 'Elle paie {r} CHF.',
  ] },
  { rule: 'U', title: 'Le prix d’un article', illustrations: ['franc', 'boite'], statement: ({ objects }) => [
    `L’équipe paie {a} CHF pour {b} ${objects}.`, 'Tous les articles ont le même prix.', 'Combien coûte un article ?', 'Un article coûte {r} CHF.',
  ] },
  { rule: 'AS', title: 'Un don et un achat', illustrations: ['franc', 'franc', 'boite'], statement: ({ objects }) => [
    'L’équipe a {a} CHF en caisse.', 'Une personne donne {b} CHF.', `L’équipe dépense {c} CHF pour les ${objects}.`,
    'Combien d’argent reste-t-il en caisse ?', 'Il reste {r} CHF.',
  ] },
  { rule: 'MA', title: 'Le prix avec la livraison', illustrations: ['franc', 'paquet'], statement: ({ objects }) => [
    `L’équipe commande {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.',
    'Combien paie l’équipe en tout ?', 'Elle paie {r} CHF.',
  ], alternatives: [
    { rule: 'AM', title: 'Deux commandes au même prix', illustrations: ['boite', 'paquet', 'franc'], statement: ({ objects }) => [
      `Un groupe commande {a} ${objects}.`, 'Un autre en commande {b}.', 'Chaque article coûte {c} CHF.',
      'Combien les deux groupes paient-ils au total ?', 'Ils paient {r} CHF au total.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux frais à partager', illustrations: ['franc', 'paquet', 'personnes/adultes'], statement: ({ objects }) => [
    `Les ${objects} coûtent {a} CHF.`, 'La livraison coûte {b} CHF.', '{c} personnes partagent la facture à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DA', title: 'Une dépense pour un seul groupe', illustrations: ['franc', 'personnes/adultes', 'franc'], statement: ({ objects }) => [
      `Les ${objects} coûtent {a} CHF au total.`, '{b} groupes se partagent la facture à parts égales.', 'Un groupe paie aussi {c} CHF pour le transport.',
      'Combien paie ce groupe en tout ?', 'Ce groupe paie {r} CHF en tout.',
    ] },
  ] },
  { rule: 'MS', title: 'Une remise sur le total', illustrations: ['franc', 'franc'], statement: ({ objects }) => [
    `L’équipe commande {a} ${objects} à {b} CHF pièce.`, 'Elle obtient une remise de {c} CHF sur la facture.',
    'Combien paie-t-elle ?', 'Elle paie {r} CHF.',
  ], alternatives: [
    { rule: 'SM', title: 'Des articles rendus', illustrations: ['boite', 'paquet', 'franc'], statement: ({ objects }) => [
      `L’équipe prend {a} ${objects}.`, 'Elle en rend {b} avant de payer.', 'Le prix est de {c} CHF par article.',
      'Combien paie-t-elle pour ce qu’elle garde ?', 'Elle paie {r} CHF.',
    ] },
  ] },
  { rule: 'SD', title: 'Une facture avec acompte', illustrations: ['franc', 'franc', 'personnes/adultes'], statement: ({ objects }) => [
    `Les ${objects} coûtent {a} CHF en tout.`, 'L’association verse {b} CHF.', '{c} personnes partagent le reste à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DS', title: 'Un bon sur une part', illustrations: ['franc', 'personnes/adultes', 'franc'], statement: ({ objects }) => [
      `Les ${objects} coûtent {a} CHF.`, '{b} personnes partagent la facture à parts égales.', 'Une personne utilise un bon de {c} CHF sur sa part.',
      'Combien paie-t-elle après avoir utilisé son bon ?', 'Elle paie {r} CHF.',
    ] },
  ] },
  { rule: 'MD', title: 'Le coût pour chacun', illustrations: ['franc', 'personnes/adultes'], statement: ({ objects }) => [
    `L’équipe achète {a} ${objects} à {b} CHF pièce.`, '{c} personnes partagent le prix à parts égales.',
    'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
  ], alternatives: [
    { rule: 'DM', title: 'Un deuxième achat au même tarif', illustrations: ['franc', 'boite', 'paquet'], statement: ({ objects }) => [
      `Le premier groupe paie {a} CHF pour {b} ${objects}.`, 'Le deuxième groupe en achète {c} au même prix par article.',
      'Combien paie le deuxième groupe ?', 'Le deuxième groupe paie {r} CHF.',
    ] },
  ] },
  { rule: 'MAS', title: 'Un achat avec des frais et une remise', illustrations: ['franc', 'paquet', 'franc'], statement: ({ objects }) => [
    `L’équipe commande {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.', 'Le magasin fait une remise de {d} CHF sur le total.',
    'Combien paie l’équipe ?', 'Elle paie {r} CHF.',
  ], alternatives: [
    { rule: 'MSD', title: 'Un prix réduit puis partagé', illustrations: ['franc', 'franc', 'personnes/adultes'], statement: ({ objects }) => [
      `L’équipe achète {a} ${objects} à {b} CHF pièce.`, 'Le magasin retire {c} CHF du total.',
      '{d} personnes partagent la facture à parts égales.', 'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
    ] },
    { rule: 'MASD', title: 'Une facture avec livraison et remise', illustrations: ['franc', 'paquet', 'franc', 'personnes/adultes'], statement: ({ objects }) => [
      `L’équipe commande {a} ${objects} à {b} CHF pièce.`, 'La livraison coûte {c} CHF.',
      'Le magasin accorde une remise de {d} CHF sur la facture.', '{e} personnes partagent la facture à parts égales.',
      'Combien paie chaque personne ?', 'Chaque personne paie {r} CHF.',
    ] },
  ] },
]

const durations: Pattern[] = [
  { rule: 'A', title: 'Deux périodes de travail', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe travaille {a} minutes pour ${task}.`, 'Elle y consacre encore {b} minutes.', 'Combien de temps a-t-elle travaillé ?', 'Elle a travaillé {r} minutes.',
  ] },
  { rule: 'D', title: 'Le temps restant', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe a {a} minutes pour ${task}.`, 'Il s’est déjà écoulé {b} minutes.', 'Combien de minutes lui reste-t-il ?', 'Il lui reste {r} minutes.',
  ] },
  { rule: 'M', title: 'Des passages identiques', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe organise {a} passages pour ${task}.`, 'Un passage dure {b} minutes.', 'Combien de temps durent tous les passages ?', 'Ils durent {r} minutes.',
  ] },
  { rule: 'Q', title: 'Des créneaux égaux', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe dispose de {a} minutes pour ${task}.`, 'Elle partage ce temps en {b} créneaux identiques.', 'Combien de minutes dure un créneau ?', 'Un créneau dure {r} minutes.',
  ] },
  { rule: 'AS', title: 'Un créneau prolongé', illustrations: ['horloge', 'horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe a {a} minutes pour ${task}.`, 'On lui accorde {b} minutes de plus.', 'Elle prend {c} minutes de pause sur ce temps.',
    'Combien de minutes peut-elle travailler ?', 'Elle peut travailler {r} minutes.',
  ] },
  { rule: 'MA', title: 'Des passages et une pause', illustrations: ['chronometre', 'horloge'], statement: ({ task }) => [
    `L’équipe fait {a} passages de {b} minutes pour ${task}.`, 'Elle prend aussi une pause de {c} minutes.',
    'Combien dure le tout ?', 'Le tout dure {r} minutes.',
  ], alternatives: [
    { rule: 'AM', title: 'Des créneaux le matin et l’après-midi', illustrations: ['horloge', 'horloge', 'chronometre'], statement: ({ task }) => [
      `L’équipe prévoit {a} séances le matin pour ${task}.`, 'Elle prévoit {b} autres séances l’après-midi.', 'Chaque séance dure {c} minutes.',
      'Combien de minutes durent toutes les séances ?', 'Elles durent {r} minutes.',
    ] },
  ] },
  { rule: 'AD', title: 'Deux moments à répartir', illustrations: ['horloge', 'horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe dispose de {a} minutes le matin pour ${task}.`, 'Elle a droit à {b} minutes de plus l’après-midi.',
    'Elle partage ce temps total en {c} séances égales.', 'Combien dure une séance ?', 'Une séance dure {r} minutes.',
  ], alternatives: [
    { rule: 'DA', title: 'Du temps en plus pour un groupe', illustrations: ['horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
      `On réserve {a} minutes pour ${task}.`, '{b} groupes se partagent ce temps à parts égales.', 'Un des groupes reçoit {c} minutes de plus.',
      'Combien de minutes ce groupe a-t-il ?', 'Ce groupe a {r} minutes.',
    ] },
  ] },
  { rule: 'MS', title: 'Un planning raccourci', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe prévoit {a} séances de {b} minutes pour ${task}.`, 'Elle retire {c} minutes du temps total.',
    'Combien de minutes prévoit-elle désormais ?', 'Elle prévoit {r} minutes.',
  ], alternatives: [
    { rule: 'SM', title: 'Des séances annulées', illustrations: ['horloge', 'horloge', 'chronometre'], statement: ({ task }) => [
      `L’équipe prévoit {a} séances pour ${task}.`, 'Elle annule {b} séances.', 'Chaque séance restante dure {c} minutes.',
      'Combien de minutes durent les séances restantes ?', 'Elles durent {r} minutes.',
    ] },
  ] },
  { rule: 'SD', title: 'Un temps de travail sans la pause', illustrations: ['horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
    `L’équipe a {a} minutes pour ${task}.`, 'Elle fait d’abord une pause de {b} minutes.', 'Elle partage le temps restant en {c} périodes égales.',
    'Combien dure une période ?', 'Une période dure {r} minutes.',
  ], alternatives: [
    { rule: 'DS', title: 'Une pause sur un créneau', illustrations: ['horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
      `On prévoit {a} minutes pour ${task}.`, '{b} groupes se partagent ce temps à parts égales.', 'Un groupe prend {c} minutes de pause sur son temps.',
      'Combien de minutes ce groupe peut-il travailler ?', 'Il peut travailler {r} minutes.',
    ] },
  ] },
  { rule: 'MD', title: 'Du temps à répartir', illustrations: ['horloge', 'chronometre'], statement: ({ task }) => [
    `L’équipe dispose de {a} créneaux de {b} minutes pour ${task}.`, 'Elle répartit ce temps total entre {c} personnes, à parts égales.',
    'Combien de minutes chaque personne aura-t-elle ?', 'Chaque personne aura {r} minutes.',
  ], alternatives: [
    { rule: 'DM', title: 'Reprendre la même durée', illustrations: ['chronometre', 'horloge'], statement: ({ task }) => [
      `L’équipe a consacré {a} minutes à {b} séances identiques pour ${task}.`, 'Elle prévoit {c} nouvelles séances de même durée.',
      'Combien de minutes dureront les nouvelles séances ?', 'Elles dureront {r} minutes.',
    ] },
  ] },
  { rule: 'MAS', title: 'Un créneau de plus et une pause', illustrations: ['horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
    `L’équipe a {a} créneaux de {b} minutes pour ${task}.`, 'On lui accorde {c} minutes de plus.',
    'Elle prend {d} minutes de pause sur ce temps.', 'Combien de minutes peut-elle travailler ?', 'Elle peut travailler {r} minutes.',
  ], alternatives: [
    { rule: 'MSD', title: 'Des créneaux plus courts', illustrations: ['horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
      `L’équipe a {a} créneaux de {b} minutes pour ${task}.`, 'Elle enlève {c} minutes du temps total.',
      'Elle répartit le temps restant en {d} périodes de même durée.', 'Combien dure chaque période ?', 'Chaque période dure {r} minutes.',
    ] },
    { rule: 'MASD', title: 'Du temps en plus, une pause et un partage', illustrations: ['horloge', 'horloge', 'chronometre', 'horloge'], statement: ({ task }) => [
      `L’équipe a {a} créneaux de {b} minutes pour ${task}.`, 'On lui accorde {c} minutes de plus.',
      'Elle prend une pause de {d} minutes sur ce temps.', 'Elle partage le reste en {e} périodes de même durée.',
      'Combien dure chaque période ?', 'Chaque période dure {r} minutes.',
    ] },
  ] },
]

const additiveRules = new Set(['A', 'D', 'AS'])
const catalogues: [string, Pattern[], (pattern: Pattern) => Family][] = [
  ['objets', collection, ({ rule }) => additiveRules.has(rule) ? 'problemes-additions-soustractions' : 'problemes-multiplications-divisions'],
  ['budget', money, () => 'problemes-argent'],
  ['temps', durations, () => 'problemes-horaires'],
]

export const additionalProblemMaterial = catalogues.flatMap(([kind, patterns, familyFor]) =>
  patterns.flatMap(base => additionalProblemContexts.map((context, index) => {
    const variants = [base, ...(base.alternatives ?? [])]
    const pattern = variants[index % variants.length]!
    const [first, ...rest] = pattern.statement(context)
    const answer = rest.pop()!
    const factsAndQuestion = [`${context.place}, ${first!.charAt(0).toLowerCase()}${first!.slice(1)}`, ...rest]
    return {
      id: `probleme-${kind}-${pattern.rule.toLowerCase()}-${index + 1}`,
      label: `${context.title} · ${pattern.title}`,
      code: pattern.rule,
      family: familyFor(base),
      visual: kind === 'budget' ? 'franc' : context.asset,
      prompt: factsAndQuestion.join('\n'),
      answer,
      scene: { object: context.asset, setting: context.setting, accessories: pattern.illustrations },
    }
  })))
