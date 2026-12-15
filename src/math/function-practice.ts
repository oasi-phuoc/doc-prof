import { int, pick, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'
import { tryGenerateFunctionExercises } from './function-exercises'

function tableAndGraph(rng: Rng, index: number, difficulty: Difficulty): MathItem {
  const startHour = int(rng, 7, 10)
  const start = int(rng, 2, 4)
  const peak = start + int(rng, 3, 7)
  const values = [
    start, start + int(rng, 1, 2), peak, peak - int(rng, 1, 3), peak - int(rng, 2, 4),
  ]
  const pairs = values.map((y, i) => ({ x: startHour + i, y }))
  const task = index % 2 === 0 ? 'read' : 'plot'
  const yStep = difficulty === 'facile' ? 1 : 2
  return {
    layout: 'text',
    graphPractice: { pairs, task, yStep },
    prompt: task === 'read'
      ? 'Lisez les températures sur le graphique. Complétez le tableau.'
      : 'Placez les points du tableau sur le graphique. Reliez-les dans l’ordre des heures.',
    answer: pairs.map(({ x, y }) => `${x} h : ${y} °C`).join(' · '),
  }
}

function proportionOrAffine(rng: Rng, index: number): MathItem {
  const proportional = index % 2 === 0
  const rate = int(rng, 2, 7)
  const fee = proportional ? 0 : int(rng, 2, 8)
  const context = pick(rng, [
    { per: 'billet', plural: 'billets' },
    { per: 'jeu', plural: 'jeux' },
    { per: 'photo', plural: 'photos' },
  ])
  return {
    layout: 'text',
    functionPairs: [0, 1, 2, 4].map((x) => ({ x, y: rate * x + fee })),
    prompt: `Prix par ${context.per} : ${rate} CHF.${fee ? ` Frais fixes : ${fee} CHF.` : ''} x est le nombre de ${context.plural}. Donnez le prix y. Est-il proportionnel à x ? Expliquez.`,
    answer: fee
      ? `Non. y = ${rate}x + ${fee}. C’est une relation affine. Pour x = 0, y vaut ${fee} CHF.`
      : `Oui. y = ${rate}x. On multiplie toujours x par ${rate}. La droite passe par (0 ; 0).`,
  }
}

export function tryGenerateFunctionPractice(
  typeId: string, rng: Rng, count: number, difficulty: Difficulty, variant?: string,
): MathItem[] | undefined {
  const constructTariffs = typeId === 'fonctions-graphe-tableau' && variant === 'comparaison'
  if (constructTariffs || typeId === 'fonctions-lire-courbe' && variant === 'tarifs') {
    const scenarios = [['Entrées à la piscine', 'Nombre d’entrées'], ['Prix de deux boissons', 'Volume (L)'], ['Location de matériel', 'Durée (h)']] as const
    const first = int(rng, 0, scenarios.length - 1)
    return Array.from({ length: count }, (_, i): MathItem => {
      const [title, xTitle] = scenarios[(first + i) % scenarios.length]!
      const rate = int(rng, 2, 6), gap = int(rng, 1, 4), crossing = int(rng, 2, 7)
      const fee = i % 2 ? gap * crossing : 0
      const input = int(rng, 2, 8), value = (rate + gap) * input
      const series = [{ label: 'Tarif A', rate: rate + gap, fee: 0 }, { label: 'Tarif B', rate, fee }].map(line => ({
        label: line.label, points: Array.from({ length: 11 }, (_, x) => ({ x, y: line.fee + line.rate * x })),
      }))
      const questions = [
        { prompt: `Quel est le prix du tarif B pour ${input} unités ?`, answer: `${rate * input + fee} CHF` },
        { prompt: `Combien d’unités obtient-on avec ${value} CHF au tarif A ?`, answer: String(input) },
        { prompt: 'Pour quelle quantité les deux prix sont-ils égaux ?', answer: String(fee ? crossing : 0) },
      ]
      const context = constructTariffs
        ? `Le tarif A coûte ${rate + gap} CHF par unité. Le tarif B coûte ${rate} CHF par unité${fee ? ` auxquels s’ajoutent ${fee} CHF de frais fixes` : ''}. Complétez les valeurs puis tracez les deux droites.`
        : 'Comparez les deux tarifs présentés sur le graphique.'
      return { layout: 'picture-math', hideItemNumber: true, answer: questions.map(({ answer }) => answer).join(' · '),
        readingChart: { kind: 'lines', title, context, ...(constructTariffs && { construction: true, completeTable: true }),
          xTitle, yTitle: 'Prix (CHF)', step: 5, minorStep: 1, stepX: 1, series, questions } }
    })
  }
  if (typeId !== 'fonctions-graphe-tableau' && typeId !== 'fonctions-proportion-affine') {
    return tryGenerateFunctionExercises(typeId, rng, count, difficulty, variant)
  }
  if (typeId === 'fonctions-graphe-tableau' && variant === 'situation') {
    const scenarios = [
      { title: 'Entrées à la piscine', xTitle: 'Entrées', unit: 'CHF', base: true },
      { title: 'Achats de farine', xTitle: 'Masse (kg)', unit: 'CHF', base: false },
      { title: 'Location de vélos', xTitle: 'Durée (h)', unit: 'CHF', base: true },
      { title: 'Un robinet ouvert', xTitle: 'Durée (min)', unit: 'L', base: false },
    ]
    const first = int(rng, 0, scenarios.length - 1)
    return Array.from({ length: count }, (_, i) => {
      const scenario = scenarios[(first + i) % scenarios.length]!, rate = int(rng, 2, 7), fee = scenario.base ? int(rng, 2, 6) : 0
      const points = [0, 1, 2, 3, 4, 5].map(x => ({ x, y: fee + rate * x }))
      const target = int(rng, 2, 5), answer = `${points[target]!.y} ${scenario.unit}.`
      return { layout: 'picture-math', hideItemNumber: true, answer, readingChart: { kind: 'lines', construction: true, completeTable: true,
        title: scenario.title, context: fee ? `Valeur de départ : ${fee} ${scenario.unit}. Chaque unité supplémentaire ajoute ${rate} ${scenario.unit}.` : `Chaque unité correspond à ${rate} ${scenario.unit}.`,
        xTitle: scenario.xTitle, yTitle: `Valeur (${scenario.unit})`, step: 5, minorStep: 1, stepX: 1,
        series: [{ label: scenario.title, points }], questions: [{ prompt: `Quelle est l’image de ${target} ?`, answer }] } }
    })
  }
  const start = int(rng, 0, 1)
  const build = typeId === 'fonctions-graphe-tableau' ? tableAndGraph : proportionOrAffine
  return Array.from({ length: count }, (_, index) => build(rng, start + index, difficulty))
}
