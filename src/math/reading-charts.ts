import { int, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

export const CHART_TOPIC = 'lecture-graphiques'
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
} & (
  | { kind: 'horizontal' | 'bars'; bars: { label: string; value: number }[] }
  | { kind: 'lines'; series: { label: string; points: { x: number; y: number; name?: string }[] }[]; stepX: number }
)

export const chartExerciseTypes: ExerciseType[] = Object.entries(chartTopics).map(([id, label]) => ({
  id, topic: CHART_TOPIC, label, description: 'Lire les graduations du graphique, repérer des valeurs et les comparer.',
  instruction: 'Observe le titre, les axes et les graduations. Utilise le graphique pour répondre.',
  visual: 'texte', preferredColumns: 1, preferredCount: 1, maxCount: 5, supportsNumberRange: false,
}))

const format = (value: number) => value.toLocaleString('fr-CH').replace(/[’']/g, ' ')
const question = (prompt: string, answer: string) => ({ prompt, answer })

function ski(rng: Rng): ReadingChart {
  const stations = ['Zermatt', 'Laax', 'Aletsch Arena', 'Crans-Montana', 'Verbier', 'Davos', 'Saas-Fee', 'Grimentz-Zinal']
  const bars = shuffle(rng, stations).map((label, index) => ({ label, value: 200 + (index * 2 + int(rng, 0, 1)) * 50 }))
  const first = bars.at(-1)!
  const last = bars[0]!
  const selected = bars[3]!
  return { kind: 'horizontal', title: 'Fréquentation des stations de ski', context: 'Les nombres sont donnés en milliers de visites. Les données servent à l’exercice.',
    xTitle: 'Nombre de visites (en milliers)', yTitle: 'Stations', bars, step: 200, questions: [
      question('Quelle station reçoit le plus de visites ?', first.label),
      question('Quelle station reçoit le moins de visites ?', last.label),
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
  return { kind: 'bars', title: 'Pluie et neige sur une année', context: 'Le graphique donne la hauteur d’eau mesurée chaque mois, en millimètres. Les données servent à l’exercice.',
    xTitle: 'Mois', yTitle: 'Hauteur (mm)', bars, step: 20, questions: [
      question('Quel mois a reçu le plus d’eau ?', labels[values.indexOf(170)]!),
      question('Quel mois a reçu le moins d’eau ?', labels[values.indexOf(40)]!),
      question('Quelle hauteur lis-tu pour février ?', `${values[1]} mm`),
      question('Quels sont les deux mois avec 100 mm ?', labels.filter((_, i) => values[i] === 100).join(' et ')),
      question('Quelle est la différence entre septembre et décembre ?', `${Math.abs(values[8]! - values[11]!)} mm`),
    ],
  }
}

function salaries(rng: Rng): ReadingChart {
  const low = int(rng, 3, 4) * 5
  const high = low + 5
  const hours = int(rng, 2, 4)
  const wage = (rate: number) => Array.from({ length: 11 }, (_, x) => ({ x, y: x * rate }))
  return { kind: 'lines', title: 'Ce que gagnent Mila et Sami', context: 'Mila et Sami travaillent le week-end. Chaque point montre leur salaire pour un nombre d’heures.',
    xTitle: 'Durée du travail (h)', yTitle: 'Salaire (CHF)', series: [
      { label: 'Mila', points: wage(high) }, { label: 'Sami', points: wage(low) },
    ], step: 25, minorStep: 5, stepX: 1, questions: [
      question(`Combien Mila gagne-t-elle en ${hours} h ?`, `${hours * high} francs`),
      question('Combien Sami gagne-t-il en 5 h ?', `${5 * low} francs`),
      question('Qui gagne le plus en 1 h ?', 'Mila'),
      question(`Combien d’heures Sami travaille-t-il pour gagner ${low * 7} francs ?`, '7 h'),
      question('Après 8 h, combien de francs Mila gagne-t-elle de plus ?', `${8 * (high - low)} francs`),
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
  return { kind: 'lines', title: 'Profil d’un trajet en train', context: 'Les lettres A à F marquent les gares. La distance se lit en bas. L’altitude se lit à gauche. Les données servent à l’exercice.',
    xTitle: 'Distance depuis le départ (km)', yTitle: 'Altitude (m)',
    series: [{ label: 'Train', points }], step: 200, minorStep: 50, stepX: 10, questions: [
      question('Quelle gare est la plus haute ?', 'La gare E'),
      question('Quelle est la longueur du trajet de A à F ?', '140 km'),
      question('Quelle est la distance entre C et E ?', '60 km'),
      question('Quelle est la différence d’altitude entre D et F ?', '300 m'),
      question('Le train monte-t-il ou descend-il entre E et F ?', 'Il descend.'),
    ],
  }
}

function hotel(rng: Rng): ReadingChart {
  const shift = int(rng, 0, 8)
  const start = 2018 + int(rng, 0, 2)
  const bars = [122, 119, 118, 119, 117, 116, 115, 115].map((value, i) => ({ label: String(start + i), value: value + shift }))
  return { kind: 'bars', title: 'Une nuit à l’hôtel', context: 'Chaque barre indique le prix d’une nuit. Le prix se lit sur l’axe de gauche. Les données servent à l’exercice.',
    xTitle: 'Année', yTitle: 'Prix par nuit (CHF)', bars, step: 2, minorStep: 1,
    startAt: Math.floor((bars[7]!.value - 2) / 2) * 2, questions: [
      question(`Combien coûte une nuit en ${start} ?`, `${bars[0]!.value} francs`),
      question('Quelles sont les deux années où une nuit coûte ' + bars[1]!.value + ' francs ?', `${start + 1} et ${start + 3}`),
      question('De combien le prix baisse-t-il entre la première et la dernière année ?', '7 francs'),
      question(`Quelle différence paie-t-on pour 5 nuits entre ${start + 2} et ${start + 7} ?`, '15 francs'),
      question('Quelles sont les deux années les moins chères ?', `${start + 6} et ${start + 7}`),
    ],
  }
}

export function readingChartItems(type: string, count: number, rng: Rng): MathItem[] | undefined {
  const builders = {
    'graphiques-stations-ski': ski, 'graphiques-precipitations': rain, 'graphiques-salaires': salaries,
    'graphiques-train-altitudes': railway, 'graphiques-nuitees': hotel,
  } as const
  if (!Object.hasOwn(builders, type)) return undefined
  const build = builders[type as keyof typeof builders]
  return Array.from({ length: Math.min(5, count) }, () => {
    const readingChart = build(rng)
    return { layout: 'picture-math', readingChart, hideItemNumber: true, answer: readingChart.questions.map(({ answer }) => answer).join(' · ') }
  })
}
