import { fmt } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import type { ReadingChart } from './reading-charts'
import type { ExerciseType } from './types'

export const CHART_TOPIC = 'lecture-graphiques'
export const CHART_SCALE = 'graphiques-lire-echelle'
export const CHART_GROUPED = 'graphiques-deux-series'
export const CHART_CHANGE = 'graphiques-variations'
export const CHART_PIE = 'graphiques-diagramme-circulaire'
export const CHART_DRAW = 'graphiques-construire'
export const CHART_DRAW_VARIANTS = { barres: 'Diagramme en bâtons', courbe: 'Courbe' } as const

const practice = {
  [CHART_SCALE]: { label: 'Lire l’échelle et calculer', instruction: 'Repérez le pas des petites graduations. Lisez les quantités, puis calculez le total et l’écart demandés.' },
  [CHART_GROUPED]: { label: 'Comparer deux séries', instruction: 'Lisez la légende. Comparez les deux séries et utilisez les valeurs pour calculer.' },
  [CHART_CHANGE]: { label: 'Analyser les variations d’une courbe', instruction: 'Lisez les températures et les heures. Calculez les écarts et repérez quand la température monte, baisse ou reste stable.' },
  [CHART_PIE]: { label: 'Calculer avec un diagramme circulaire', instruction: 'Utilisez les pourcentages des secteurs. Retrouvez le pourcentage manquant et calculez les quantités demandées.' },
  [CHART_DRAW]: { label: 'Construire un graphique', instruction: 'Lisez le tableau. Tracez les bâtons à la bonne hauteur, puis répondez aux questions.' },
} as const

export type ChartPracticeType = keyof typeof practice
export const chartPracticeTypes: ExerciseType[] = Object.entries(practice).map(([id, { label, instruction }]) => ({
  id, topic: CHART_TOPIC, label, instruction, description: instruction, visual: 'texte',
  preferredCount: 1, preferredColumns: 1, maxCount: 5, supportsNumberRange: false,
}))

export function isChartPractice(type: string): type is ChartPracticeType {
  return Object.hasOwn(practice, type)
}

export function chartPracticeInstruction(type: ChartPracticeType, variant?: string): string {
  return type === CHART_DRAW && variant === 'courbe'
    ? 'Lisez le tableau. Placez les points, puis reliez-les dans l’ordre. Répondez aux questions.' : practice[type].instruction
}

const q = (prompt: string, answer: string) => ({ prompt, answer })
const months = ['Mars', 'Avril', 'Mai', 'Juin', 'Juillet'] as const
const days = ['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.'] as const
const activities = ['Lecture', 'Jeux', 'Dessin', 'Musique'] as const
const activityNames = ['la lecture', 'les jeux', 'le dessin', 'la musique'] as const
const sessions = [8, 10, 12, 14, 16] as const
const sum = (values: readonly number[]) => values.reduce((total, n) => total + n, 0)
const round = (target: number, step: number) => Math.ceil(target / step) * step
const scaleLabels = [ 'Lundi', 'Mardi', 'Jeudi', 'Vendredi' ] as const

export function scaleChart(values: number[], step: number): ReadingChart {
  return {
    kind: 'bars', title: 'Livres prêtés à la bibliothèque', context: '', xTitle: 'Jour', yTitle: 'Livres prêtés',
    step, minorStep: step / 5, endAt: round(Math.max(...values) + step / 5, step),
    bars: scaleLabels.map((label, i) => ({ label, value: values[i]! })),
    questions: [
      q('Combien de livres représente une petite graduation ?', `${step / 5} livres`),
      q('Combien de livres ont été prêtés jeudi ?', `${values[2]} livres`),
      q('Combien de livres ont été prêtés en tout ces quatre jours ?', `${sum(values)} livres`),
      q('Quel est l’écart entre mardi et vendredi ?', `${Math.abs(values[1]! - values[3]!)} livres`),
    ],
  }
}

export function groupedChart(first: number[], second: number[]): ReadingChart {
  return {
    kind: 'grouped', title: 'Inscriptions à deux ateliers', context: '', xTitle: 'Mois', yTitle: 'Inscriptions',
    step: 10, minorStep: 2, endAt: round(Math.max(...first, ...second) + 2, 10),
    categories: [...months].slice(0, first.length),
    groups: [{ label: 'Dessin', values: first }, { label: 'Musique', values: second }],
    questions: [
      q('Combien d’inscriptions y a-t-il aux deux ateliers en avril ?', `${first[1]! + second[1]!} inscriptions`),
      q('Quel est l’écart entre les deux ateliers en mai ?', `${Math.abs(first[2]! - second[2]!)} inscriptions`),
      q('Quel est le total des inscriptions en dessin ?', `${sum(first)} inscriptions`),
      q('Quelle est la moyenne mensuelle des inscriptions en dessin ?', `${fmt(sum(first) / first.length)} inscriptions par mois`),
      q('Quel atelier a le plus d’inscriptions sur toute la période ?',
        sum(first) === sum(second) ? 'Les deux ateliers en ont autant.' : sum(first) > sum(second) ? 'Dessin' : 'Musique'),
    ],
  }
}

export function changeChart(values: number[], startAt: number): ReadingChart {
  const from = sessions[0], to = sessions.at(-1)!
  const max = Math.max(...values), min = Math.min(...values)
  const rising = values.slice(1).flatMap((value, i) => value > values[i]! ? [`de ${sessions[i]} h à ${sessions[i + 1]} h`] : [])
  const steady = values.slice(1).flatMap((value, i) => value === values[i] ? [`de ${sessions[i]} h à ${sessions[i + 1]} h`] : [])
  return {
    kind: 'lines', title: 'Température au cours de la journée', context: 'Chaque point correspond à un relevé.',
    xTitle: 'Heure (h)', yTitle: 'Température (°C)', step: 2, minorStep: 1, startAt,
    endAt: startAt + Math.ceil((max - startAt + 1) / 2) * 2, startX: from, stepX: 2,
    series: [{ label: 'Température', points: sessions.map((x, i) => ({ x, y: values[i]! })) }],
    questions: [
      q(`Quelle est la température à ${sessions[1]} h ?`, `${values[1]} °C`),
      q('Quel est l’écart entre la température maximale et la température minimale ?', `${max - min} °C`),
      q('Entre quels relevés successifs la température monte-t-elle ?', rising.join(', ') || 'Entre aucun de ces relevés.'),
      q('Entre quels relevés successifs garde-t-elle la même valeur ?', steady.join(', ') || 'Entre aucun de ces relevés.'),
      q(`De combien la température a-t-elle changé de ${from} h à ${to} h ?`, values.at(-1) === values[0]
        ? 'Elle a gardé la même valeur.' : `${values.at(-1)! > values[0]! ? 'Hausse' : 'Baisse'} de ${Math.abs(values.at(-1)! - values[0]!)} °C`),
    ],
  }
}

export function pieChart(percentages: number[], total: number, hidden: number): ReadingChart {
  const shown = percentages.map((_, i) => i).filter(i => i !== hidden)
  return {
    kind: 'pie', title: 'Activité préférée au centre de loisirs',
    context: `${total} personnes ont répondu. Chaque personne a choisi une activité.`,
    step: 1, xTitle: '', yTitle: '', total,
    sectors: activities.map((label, i) => ({ label, percent: percentages[i]!, hidden: i === hidden })),
    questions: [
      q(`Quel pourcentage des personnes a choisi ${activityNames[hidden]} ?`, `${percentages[hidden]} %`),
      q(`Combien de personnes cela représente-t-il ?`, `${total * percentages[hidden]! / 100} personnes`),
      q(`Combien de personnes ont choisi ${activityNames[shown[0]!]} ou ${activityNames[shown[1]!]} ?`,
        `${total * (percentages[shown[0]!]! + percentages[shown[1]!]!) / 100} personnes`),
      q('Quel est l’angle du secteur dont vous avez retrouvé le pourcentage ?', `${percentages[hidden]! * 360 / 100}°`),
    ],
  }
}

export function drawChart(values: number[], line: boolean): ReadingChart {
  const endAt = round(Math.max(...values) + 1, 5)
  const first = values[0]!, last = values.at(-1)!
  const common = {
    title: line ? 'Niveau de l’eau dans une cuve' : 'Paniers de légumes préparés',
    context: '', step: 5, minorStep: 1, endAt, construction: true as const,
  }
  return line ? {
    ...common, kind: 'lines', xTitle: 'Heure (h)', yTitle: 'Quantité d’eau (L)', startX: 8, stepX: 2,
    series: [{ label: 'Eau', points: sessions.map((x, i) => ({ x, y: values[i]! })) }],
    questions: [
      q('Combien de litres y a-t-il à 12 h ?', `${values[2]} L`),
      q('Comment le niveau a-t-il changé entre 8 h et 16 h ?', last === first
        ? 'Il a gardé la même valeur.' : `${last > first ? 'Hausse' : 'Baisse'} de ${Math.abs(last - first)} L`),
    ],
  } : {
    ...common, kind: 'bars', xTitle: 'Jour', yTitle: 'Paniers',
    bars: days.map((label, i) => ({ label, value: values[i]! })),
    questions: [
      q('Combien de paniers ont été préparés vendredi ?', `${last} paniers`),
      q('Combien de paniers ont été préparés sur les cinq jours ?', `${sum(values)} paniers`),
    ],
  }
}

export function randomChartPractice(type: ChartPracticeType, rng: Rng, variant?: string): ReadingChart {
  switch (type) {
    case CHART_SCALE: {
      const smallStep = pick(rng, [1, 2, 5, 10])
      return scaleChart(shuffle(rng, [int(rng, 4, 6), int(rng, 7, 9), int(rng, 11, 14), int(rng, 16, 19)])
        .map(value => value * smallStep), 5 * smallStep)
    }
    case CHART_GROUPED: {
      const series = () => Array.from({ length: 4 }, () => 2 * int(rng, 2, 14))
      return groupedChart(series(), series())
    }
    case CHART_CHANGE: {
      const start = pick(rng, [0, 8, 12, 16])
      const minimum = start + int(rng, 1, 3)
      const maximum = minimum + int(rng, 3, 5)
      return changeChart([minimum + 1, minimum, maximum, maximum, maximum - int(rng, 1, 3)], start)
    }
    case CHART_PIE:
      return pieChart(shuffle(rng, pick(rng, [[10, 20, 25, 45], [15, 20, 30, 35], [10, 15, 25, 50], [10, 20, 30, 40]])),
        20 * int(rng, 2, 10), int(rng, 0, 3))
    case CHART_DRAW:
      return drawChart(Array.from({ length: 5 }, () => int(rng, 2, 22)), variant === 'courbe')
  }
}
