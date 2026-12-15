import type { ReadingChart } from './reading-charts'
import { int, pick, shuffle, type Rng } from './rng'
import type { ExerciseType } from './types'

const TRIPS = 'graphiques-deplacements'
const MEASURES = 'graphiques-mesures'
const COMPARE = 'graphiques-comparer-groupes'
const VOLUME = 'graphiques-volume'
const BUILD = 'graphiques-tracer-situation'

export const chartSituationVariants = {
  [TRIPS]: { melange: 'Trajets mélangés', rencontre: 'Deux véhicules se croisent', ecole: 'Aller à l’école', horaires: 'Horaire de trains', situations: 'Arrêts, retours et dépassements', associer: 'Associer un débit ou une vitesse à sa droite' },
  [MEASURES]: { temperature: 'Températures', croissance: 'Croissance' },
  [COMPARE]: { notes: 'Résultats scolaires', cantine: 'Fréquentation de la cantine' },
  [VOLUME]: { piscines: 'Volume de bassins', robinets: 'Débit de robinets' },
  [BUILD]: { cyclistes: 'Deux cyclistes', tarifs: 'Tarifs d’un parking', robinets: 'Débit de robinets' },
} as const

const labels = {
  [TRIPS]: 'Lire des graphiques de déplacement', [MEASURES]: 'Lire des mesures au fil du temps',
  [COMPARE]: 'Comparer plusieurs groupes', [VOLUME]: 'Comparer des volumes d’eau', [BUILD]: 'Construire un graphique à partir d’une situation',
}
export const chartSituationTypes: ExerciseType[] = Object.entries(labels).map(([id, label]) => ({
  id, topic: 'lecture-graphiques', label, description: label, visual: 'texte',
  instruction: id === BUILD ? 'Complétez le tracé puis répondez.' : 'Lisez les graduations et répondez aux questions.',
  preferredColumns: 1, preferredCount: 1, maxCount: 4, supportsNumberRange: false,
}))

const q = (prompt: string, answer: string) => ({ prompt, answer })
const points = (xs: readonly number[], ys: readonly number[]) => xs.map((x, i) => ({ x, y: ys[i]! }))
type LineChart = Extract<ReadingChart, { kind: 'lines' }>

function motionStatements(rng: Rng): LineChart {
  const unit = int(rng, 2, 5)
  const start = int(rng, 6, 12)
  const returning = pick(rng, [true, false])
  const labels = shuffle(rng, ['Train A', 'Train B', 'Train C'])
  const series = [
    { label: labels[0]!, points: points([start, start + 1, start + 2, start + 4], [0, unit, unit, returning ? 0 : 4 * unit]) },
    { label: labels[1]!, points: points([start, start + 4], [0, 4 * unit]) },
    { label: labels[2]!, points: points([start, start + 4], [2 * unit, 2 * unit]) },
  ]
  return { kind: 'lines', title: 'Arrêts et changements de direction', context: 'Répondez par vrai ou faux en justifiant avec le graphique.',
    xTitle: 'Heure', yTitle: 'Distance à la gare de départ (km)', startX: start, stepX: 1, step: unit, series, questions: [
      q(`${labels[0]} retourne à la gare de départ.`, returning ? 'Vrai.' : 'Faux.'),
      q(`${labels[1]} croise ${labels[2]} à ${start + 2} h.`, `Vrai. Leurs distances valent ${2 * unit} km.`),
      q(`${labels[0]} et ${labels[1]} roulent à la même vitesse durant la première heure.`, `Vrai. Ils parcourent tous les deux ${unit} km.`),
      q(`${labels[0]} circule sans s’arrêter.`, `Faux. Sa distance reste constante de ${start + 1} h à ${start + 2} h.`),
    ] }
}

function matchRates(rng: Rng): LineChart {
  const base = int(rng, 2, 7), step = int(rng, 10, 20)
  const prices = pick(rng, [true, false])
  const rates = shuffle(rng, [base, base + 2, base + 4])
  const series = rates.map((rate, index) => ({ label: 'ABC'[index]!, points: points([0, step, 2 * step], [0, rate, 2 * rate]) }))
  const questions = shuffle(rng, rates).map(rate => q(`Quelle droite représente ${rate} ${prices ? 'CHF' : 'km'} pour ${step} ${prices ? 'g' : 'min'} ?`, 'ABC'[rates.indexOf(rate)]!))
  return { kind: 'lines', title: 'Associer une situation à une droite', context: '', xTitle: prices ? 'Masse (g)' : 'Temps (min)',
    yTitle: prices ? 'Prix (CHF)' : 'Distance (km)', stepX: step, step: 2, minorStep: 1, series, questions }
}

function trips(rng: Rng, variant?: string): LineChart {
  if (variant === 'situations') return motionStatements(rng)
  if (variant === 'associer') return matchRates(rng)
  const choice = !variant || variant === 'melange' ? pick(rng, ['rencontre', 'ecole', 'horaires']) : variant
  const factor = int(rng, 2, 6)
  if (choice === 'ecole') {
    const meters = factor * 100
    return { kind: 'lines', title: 'Deux trajets pour aller à l’école', context: 'Nora et Sam partent du même immeuble.',
      xTitle: 'Temps (min)', yTitle: 'Distance depuis l’immeuble (m)', step: meters, stepX: 2,
      series: [{ label: 'Nora', points: points([0, 4, 8, 12], [0, meters, meters, 3 * meters]) },
        { label: 'Sam', points: points([2, 6, 10], [0, 2 * meters, 3 * meters]) }], questions: [
        q('Qui arrive à l’école en premier ?', 'Sam, après 10 minutes sur l’horloge du graphique.'),
        q('Quand et où Nora s’arrête-t-elle ?', `De 4 à 8 min, à ${meters} m de l’immeuble.`),
        q('À quelle distance se trouve l’école ?', `${3 * meters} m.`),
      ] }
  }
  if (choice === 'horaires') {
    const distance = factor * 8
    return { kind: 'lines', title: 'Horaire de trois trains', context: 'Le kilomètre zéro correspond à la gare du Lac.',
      xTitle: 'Heure', yTitle: 'Distance depuis la gare du Lac (km)', step: factor * 2, stepX: 1, startX: 7,
      series: [{ label: 'Train A', points: points([7, 8, 9], [0, distance / 2, distance]) },
        { label: 'Train B', points: points([8, 9, 10], [0, distance / 2, distance]) },
        { label: 'Train C', points: points([8, 9, 10], [distance, distance / 2, 0]) }], questions: [
        q('Quel train roule vers la gare du Lac ?', 'Le train C.'),
        q('À quelle heure les trains B et C se croisent-ils ?', 'À 9 h.'),
        q('Quelle distance sépare les deux terminus ?', `${distance} km.`),
      ] }
  }
  const plus = int(rng, 1, 4), speed = factor * 5, speedOther = speed + plus * 5, crossing = int(rng, 2, 4)
  const total = (speed + speedOther) * crossing
  return { kind: 'lines', title: 'Deux véhicules roulent l’un vers l’autre', context: 'Chaque distance est mesurée depuis la ville de départ du véhicule A.',
    xTitle: 'Temps (h)', yTitle: 'Distance à la ville A (km)', step: speed + speedOther, minorStep: 5, stepX: 1,
    series: [{ label: 'Véhicule A', points: points([0, crossing, crossing + 1], [0, speed * crossing, speed * (crossing + 1)]) },
      { label: 'Véhicule B', points: points([0, crossing, crossing + 1], [total, speed * crossing, total - speedOther * (crossing + 1)]) }], questions: [
      q('Quelle distance sépare les deux villes ?', `${total} km.`),
      q('Quand les véhicules se croisent-ils ?', `Après ${crossing} h.`),
      q('À quelle distance de la ville A a lieu la rencontre ?', `${speed * crossing} km.`),
    ] }
}

function measures(rng: Rng, variant?: string): ReadingChart {
  if (variant === 'croissance') {
    const start = int(rng, 2, 5), step = int(rng, 1, 3), ages = [2, 4, 6, 8, 10, 12]
    const values = ages.map((_, i) => start + Math.min(i, 3) * step + Math.max(0, i - 3))
    return { kind: 'bars', title: 'Grandir au fil des mois', context: 'Un vétérinaire suit la masse d’un jeune chien.',
      xTitle: 'Âge (mois)', yTitle: 'Masse (kg)', step: 2, minorStep: 1,
      bars: ages.map((age, i) => ({ label: String(age), value: values[i]! })), questions: [
        q('Quelle est sa masse à 6 mois ?', `${values[2]} kg.`),
        q('Combien de kilogrammes a-t-il pris entre 2 et 12 mois ?', `${values[5]! - values[0]!} kg.`),
      ] }
  }
  const start = int(rng, 36, 37), rise = int(rng, 2, 3), maxDay = int(rng, 2, 4)
  const xs = [1, 2, 3, 4, 5, 6]
  const values = xs.map(x => x === maxDay ? start + rise : x < maxDay ? start + x - 1 - Math.max(0, x - rise) : start + Math.max(0, 5 - x))
  return { kind: 'lines', title: 'Relevé de température', context: 'La température a été mesurée chaque jour à 8 h.',
    xTitle: 'Jour', yTitle: 'Température (°C)', startAt: 35, step: 1, stepX: 1, startX: 1,
    series: [{ label: 'Température', points: points(xs, values) }], questions: [
      q('Quel jour la température a-t-elle été la plus élevée ?', `Jour ${xs.filter((_, i) => values[i] === Math.max(...values)).join(' et ')}.`),
      q('De combien la température baisse-t-elle entre le maximum et le jour 6 ?', `${Math.max(...values) - values[5]!} °C.`),
    ] }
}

function compare(rng: Rng, variant?: string): ReadingChart {
  const classes = variant === 'cantine'
  const categories = classes ? ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.'] : ['Alex', 'Lou', 'Noa', 'Sam']
  const labels = classes ? ['Menu A', 'Menu B'] : ['Maths', 'Français', 'Allemand']
  const groups = labels.map(label => ({ label, values: categories.map(() => int(rng, 3, classes ? 14 : 6) * (classes ? 5 : 1)) }))
  const [first, second] = groups
  const delta = first!.values[2]! - second!.values[2]!
  return { kind: 'grouped', title: classes ? 'Fréquentation de la cantine' : 'Résultats dans trois matières', context: '',
    xTitle: classes ? 'Jour' : 'Élève', yTitle: classes ? 'Nombre de repas' : 'Note sur 6', step: classes ? 10 : 1,
    ...(classes ? { minorStep: 5 } : { endAt: 6 }), categories, groups, questions: [
      q(`Pour ${categories[2]}, quelle différence y a-t-il entre ${labels[0]} et ${labels[1]} ?`, String(Math.abs(delta))),
      q(`Pour ${categories[0]}, quelle série a la valeur la plus élevée ?`, groups.filter(({ values }) => values[0] === Math.max(...groups.map(group => group.values[0]!))).map(({ label }) => label).join(' et ')),
    ] }
}

function volume(rng: Rng, taps: boolean, construction = false): LineChart {
  const slopes = shuffle(rng, [int(rng, 1, 3), int(rng, 4, 6), int(rng, 7, 9)])
  const unit = taps ? 10 : 5
  const series = slopes.map((slope, i) => ({ label: `${taps ? 'Robinet' : 'Bassin'} ${'ABC'[i]}`,
    points: points([0, 1, 2, 3, 4], [0, slope * unit, 2 * slope * unit, 3 * slope * unit, 4 * slope * unit]) }))
  return { kind: 'lines', title: taps ? 'Comparer les débits' : 'Hauteur et volume de trois bassins',
    context: taps ? 'Les robinets ont chacun un débit constant.' : 'Les bassins ont une section horizontale constante.',
    xTitle: taps ? 'Temps (min)' : 'Hauteur d’eau (m)', yTitle: 'Volume (L)', step: 5 * unit, minorStep: unit, stepX: 1,
    ...(construction ? { construction: true } : {}), series, questions: [
      q(taps ? 'Quel robinet remplit le plus vite ?' : 'Quel bassin contient le plus d’eau pour une même hauteur ?', series[slopes.indexOf(Math.max(...slopes))]!.label),
      q(`Quel volume indique la série A pour ${taps ? '2 min' : '2 m'} ?`, `${2 * slopes[0]! * unit} L.`),
    ] }
}

function build(rng: Rng, variant?: string): LineChart {
  if (variant === 'robinets') return volume(rng, true, true)
  const price = variant === 'tarifs', a = int(rng, 2, 5), gap = int(rng, 1, 3), crossing = int(rng, 2, 4)
  const feeOrLead = gap * crossing
  const rateB = a + gap
  const xs = [0, 1, 2, 3, 4, 5]
  const series = [{ label: 'A', points: xs.map(x => ({ x, y: a * x + feeOrLead })) },
    { label: 'B', points: xs.map(x => ({ x, y: rateB * x })) }]
  return { kind: 'lines', title: price ? 'Comparer les prix de stationnement' : 'Deux cyclistes sur la même route',
    context: price ? `Le parking A facture ${gap * crossing} CHF à l’entrée puis ${a} CHF par heure. Le parking B facture ${rateB} CHF par heure.`
      : `Au départ du chronomètre, A a ${gap * crossing} km d’avance. A roule à ${a} km/h et B à ${rateB} km/h.`,
    xTitle: 'Temps (h)', yTitle: price ? 'Prix (CHF)' : 'Distance (km)', step: 5, minorStep: 1, stepX: 1, construction: true, series,
    questions: [q(price ? 'Après combien d’heures les tarifs sont-ils égaux ?' : 'Après combien d’heures B rejoint-il A ?', `${crossing} h.`),
      q(price ? 'Quel est alors le prix ?' : 'À quelle distance se retrouvent-ils ?', `${rateB * crossing} ${price ? 'CHF' : 'km'}.`)] }
}

export function buildChartSituation(type: string, rng: Rng, variant?: string): ReadingChart | undefined {
  switch (type) {
    case TRIPS: return trips(rng, variant)
    case MEASURES: return measures(rng, variant)
    case COMPARE: return compare(rng, variant)
    case VOLUME: return volume(rng, variant === 'robinets')
    case BUILD: return build(rng, variant)
  }
}
