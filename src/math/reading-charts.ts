import { int, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'
import { CHART_TOPIC, chartPracticeTypes, isChartPractice, randomChartPractice } from './reading-chart-practice'
import { buildChartSituation, chartSituationTypes } from './chart-situations'

export { CHART_TOPIC }
const chartTopics = {
  'graphiques-stations-ski': 'Stations de ski',
  'graphiques-precipitations': 'Précipitations mensuelles',
  'graphiques-salaires': 'Salaires et heures de travail',
  'graphiques-train-altitudes': 'Le profil d’une ligne de train',
  'graphiques-nuitees': 'Prix des nuitées',
} as const

export type ReadingChart = {
  title: string
  context: string
  xTitle: string
  yTitle: string
  questions: { prompt: string; answer: string }[]
  step: number
  startAt?: number
  minorStep?: number
  endAt?: number
  construction?: true
  completeTable?: true
} & (
  | { kind: 'horizontal' | 'bars'; bars: { label: string; value: number }[] }
  | { kind: 'lines'; series: { label: string; points: { x: number; y: number; name?: string }[] }[]; stepX: number; startX?: number }
  | { kind: 'grouped'; categories: string[]; groups: { label: string; values: number[] }[] }
  | { kind: 'pie'; sectors: { label: string; percent: number; hidden?: boolean }[]; total: number }
)

const legacyChartTypes: ExerciseType[] = Object.entries(chartTopics).map(([id, label]) => ({
  id, topic: CHART_TOPIC, label, description: 'Lire les graduations du graphique, repérer des valeurs et les comparer.',
  instruction: 'Observez le titre, les axes et les graduations. Utilisez le graphique pour répondre.',
  visual: 'texte', preferredColumns: 1, preferredCount: 1, maxCount: 5, supportsNumberRange: false,
}))

export const chartExerciseTypes = [...chartPracticeTypes, ...legacyChartTypes, ...chartSituationTypes]
const chartExerciseIds = new Set(chartExerciseTypes.map(({ id }) => id))
export const isReadingChartExercise = (type: string) => chartExerciseIds.has(type)

const format = (value: number) => value.toLocaleString('fr-CH').replace(/[’']/g, ' ')
const question = (prompt: string, answer: string) => ({ prompt, answer })
type ChartBar = { label: string; value: number }
type RailwayPoint = { x: number; y: number; name?: string }

function ski(rng: Rng): ReadingChart {
  const stations = ['Zermatt', 'Laax', 'Aletsch Arena', 'Crans-Montana', 'Verbier', 'Davos', 'Saas-Fee', 'Grimentz-Zinal']
  const bars = shuffle(rng, stations).map((label, index) => ({ label, value: 200 + (index * 2 + int(rng, 0, 1)) * 50 }))
  return buildSkiChart(bars)
}

export function buildSkiChart(bars: ChartBar[]): ReadingChart {
  const ordered = bars.toSorted((a, b) => a.value - b.value)
  const first = ordered.at(-1)!
  const last = ordered[0]!
  const selected = bars[3]!
  return { kind: 'horizontal', title: 'Fréquentation des stations de ski', context: 'Les nombres sont donnés en milliers de visites. Les données servent à l’exercice.',
    xTitle: 'Nombre de visites (en milliers)', yTitle: 'Stations', bars, step: 200, questions: [
      question('Quelle station reçoit le plus de visites ?', bars.filter(bar => bar.value === first.value).map(bar => bar.label).join(' et ')),
      question('Quelle station reçoit le moins de visites ?', bars.filter(bar => bar.value === last.value).map(bar => bar.label).join(' et ')),
      question(`Combien de milliers de visites reçoit ${selected.label} ?`, `${selected.value} milliers`),
      question(`Combien de visites cela représente-t-il pour ${selected.label} ?`, `${format(selected.value * 1000)} visites`),
      question(`Combien de milliers de visites séparent ${first.label} et ${last.label} ?`, `${first.value - last.value} milliers`),
    ],
  }
}

function rain(rng: Rng): ReadingChart {
  const labels = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
  const values = shuffle(rng, [40, 50, 70, 80, 90, 100, 100, 120, 130, 140, 150, 170])
  const bars = labels.map((label, i) => ({ label, value: values[i]! }))
  return buildRainChart(bars)
}

export function buildRainChart(bars: ChartBar[], target = 100): ReadingChart {
  const values = bars.map(({ value }) => value)
  const monthsAt = (value: number) => bars.filter(bar => bar.value === value).map(({ label }) => label).join(' et ')
  return { kind: 'bars', title: 'Pluie et neige sur une année', context: 'Le graphique donne la hauteur d’eau mesurée chaque mois, en millimètres. Les données servent à l’exercice.',
    xTitle: 'Mois', yTitle: 'Hauteur (mm)', bars, step: 20, questions: [
      question('Quel mois a reçu le plus d’eau ?', monthsAt(Math.max(...values))),
      question('Quel mois a reçu le moins d’eau ?', monthsAt(Math.min(...values))),
      question('Quelle hauteur d’eau le graphique indique-t-il pour février ?', `${values[1]} mm`),
      question(`Quels mois ont reçu ${target} mm ?`, monthsAt(target) || 'Aucun mois.'),
      question('Quelle est la différence entre septembre et décembre ?', `${Math.abs(values[8]! - values[11]!)} mm`),
    ],
  }
}

function salaries(rng: Rng): ReadingChart {
  const low = int(rng, 3, 4) * 5
  const high = low + 5
  const hours = int(rng, 2, 4)
  return buildSalaryChart(high, low, hours)
}

export function buildSalaryChart(mila: number, sami: number, hours: number): ReadingChart {
  const wage = (rate: number) => Array.from({ length: 11 }, (_, x) => ({ x, y: x * rate }))
  return { kind: 'lines', title: 'Ce que gagnent Mila et Sami', context: 'Mila et Sami travaillent le week-end. Chaque point montre leur salaire pour un nombre d’heures.',
    xTitle: 'Durée du travail (h)', yTitle: 'Salaire (CHF)', series: [
      { label: 'Mila', points: wage(mila) }, { label: 'Sami', points: wage(sami) },
    ], step: 25, minorStep: 5, stepX: 1, questions: [
      question(`Combien Mila gagne-t-elle en ${hours} h ?`, `${hours * mila} francs`),
      question('Combien Sami gagne-t-il en 5 h ?', `${5 * sami} francs`),
      question('Qui gagne le plus en 1 h ?', mila > sami ? 'Mila' : mila < sami ? 'Sami' : 'Ils gagnent la même somme.'),
      question(`Combien d’heures Sami travaille-t-il pour gagner ${sami * 7} francs ?`, '7 h'),
      question('Quelle différence y a-t-il entre leurs salaires après 8 h ?', `${8 * Math.abs(mila - sami)} francs`),
    ],
  }
}

function railway(rng: Rng): ReadingChart {
  const offset = int(rng, 0, 3) * 50
  const points = [
    { x: 0, y: 450 + offset, name: 'A' }, { x: 20, y: 650 + offset, name: 'B' },
    { x: 50, y: 1050 + offset, name: 'C' }, { x: 80, y: 900 + offset, name: 'D' },
    { x: 110, y: 1250 + offset, name: 'E' }, { x: 140, y: 600 + offset, name: 'F' },
  ]
  return buildRailwayChart(points)
}

export function buildRailwayChart(points: RailwayPoint[]): ReadingChart {
  const [a, , c, d, e, f] = points
  const top = Math.max(...points.map(({ y }) => y))
  return { kind: 'lines', title: 'Profil d’un trajet en train', context: 'Les lettres A à F marquent les gares. La distance se lit en bas. L’altitude se lit à gauche. Les données servent à l’exercice.',
    xTitle: 'Distance depuis le départ (km)', yTitle: 'Altitude (m)',
    series: [{ label: 'Train', points }], step: 200, minorStep: 50, stepX: 10, questions: [
      question('Quelle gare est la plus haute ?', points.filter(point => point.y === top).map(({ name }) => `Gare ${name}`).join(' et ')),
      question('Quelle est la longueur du trajet de A à F ?', `${f!.x - a!.x} km`),
      question('Quelle est la distance entre C et E ?', `${e!.x - c!.x} km`),
      question('Quelle est la différence d’altitude entre D et F ?', `${Math.abs(d!.y - f!.y)} m`),
      question('Comment l’altitude change-t-elle entre E et F ?', f!.y > e!.y ? 'Il monte.' : f!.y < e!.y ? 'Il descend.' : 'Elle reste la même.'),
    ],
  }
}

function hotel(rng: Rng): ReadingChart {
  const shift = int(rng, 0, 8)
  const start = 2018 + int(rng, 0, 2)
  const bars = [122, 119, 118, 119, 117, 116, 115, 115].map((value, i) => ({ label: String(start + i), value: value + shift }))
  return buildHotelChart(bars)
}

export function buildHotelChart(bars: ChartBar[]): ReadingChart {
  const first = bars[0]!, second = bars[1]!, third = bars[2]!, last = bars.at(-1)!
  const ordered = bars.toSorted((a, b) => a.value - b.value)
  const minimum = ordered[0]!.value
  const nextLowest = ordered[1]!.value
  const leastExpensive = bars.filter(({ value }) => value <= nextLowest)
  return { kind: 'bars', title: 'Une nuit à l’hôtel', context: 'Chaque barre indique le prix d’une nuit. Le prix se lit sur l’axe de gauche. Les données servent à l’exercice.',
    xTitle: 'Année', yTitle: 'Prix par nuit (CHF)', bars, step: 2, minorStep: 1,
    startAt: Math.max(0, Math.floor((minimum - 2) / 2) * 2), questions: [
      question(`Combien coûte une nuit en ${first.label} ?`, `${first.value} francs`),
      question(`En quelle(s) année(s) une nuit coûte-t-elle ${second.value} francs ?`,
        bars.filter(({ value }) => value === second.value).map(({ label }) => label).join(' et ')),
      question('Quelle est la différence de prix entre la première et la dernière année ?', `${Math.abs(first.value - last.value)} francs`),
      question(`Quelle différence paie-t-on pour 5 nuits entre ${third.label} et ${last.label} ?`, `${5 * Math.abs(third.value - last.value)} francs`),
      question(leastExpensive.length === 2 ? 'Quelles sont les deux années les moins chères ?'
        : `Pour quelles années une nuit coûte-t-elle ${nextLowest} francs ou moins ?`,
      leastExpensive.map(({ label }) => label).join(' et ')),
    ],
  }
}

export function readingChartItems(type: string, count: number, rng: Rng, variant?: string): MathItem[] | undefined {
  const builders = {
    'graphiques-stations-ski': ski, 'graphiques-precipitations': rain, 'graphiques-salaires': salaries,
    'graphiques-train-altitudes': railway, 'graphiques-nuitees': hotel,
  } as const
  const build = isChartPractice(type) ? () => randomChartPractice(type, rng, variant) :
    Object.hasOwn(builders, type) ? () => builders[type as keyof typeof builders](rng) :
      chartSituationTypes.some(({ id }) => id === type) ? () => buildChartSituation(type, rng, variant)! : undefined
  if (!build) return undefined
  return Array.from({ length: Math.min(5, count) }, () => {
    const readingChart = build()
    return { layout: 'picture-math', readingChart, hideItemNumber: true, answer: readingChart.questions.map(({ answer }) => answer).join(' · ') }
  })
}
