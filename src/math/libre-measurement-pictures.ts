import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { paperFigureArea, paperFigures, volumeLabels, type MeasurementPicture } from './measurement-pictures'
import type { MathItem } from './types'

const option = (label: string, index: number, options: readonly string[]) =>
  ({ ...control(label, index, 0, options.length - 1), options })

function swap<T>(values: readonly T[], a: number, b: number): T[] {
  const next = [...values]
  next[a] = values[b]!
  next[b] = values[a]!
  return next
}

export function measurementPictureEditor(item: MathItem) {
  const picture = item.measurement
  if (!picture) return
  const model = numericQuestionModel(item)
  const result = (measurement: MeasurementPicture, answer: string) => ({ measurement, answer })
  const distinct = (values: number[]) => new Set(values).size === values.length

  switch (picture.kind) {
    case 'petanque':
      return model(picture.balls.map(({ name, distance }) => control(`Distance · boule ${name} (mm)`, distance, 25, 72)), (values) => {
        if (!distinct(values)) return 'Choisissez des distances différentes.'
        const balls = picture.balls.map((ball, index) => {
          const distance = values[index]!
          const angle = Math.atan2(ball.y - 17, ball.x - 82)
          return { ...ball, distance, x: 82 + Math.cos(angle) * distance, y: 17 + Math.sin(angle) * distance }
        })
        return result({ ...picture, balls }, balls.reduce((a, b) => a.distance < b.distance ? a : b).name)
      }, mathObjects('Boule', 'Boules', picture.balls.length))
    case 'beach':
      return model(picture.children.map(({ label, distance, shore }) => control(`Distance · ${label} (mm)`, distance, 8, shore - 12)), (values) => {
        if (!distinct(values)) return 'Choisissez des distances différentes.'
        const children = picture.children.map((child, index) => ({ ...child, distance: values[index]! }))
        const order = children.toSorted((a, b) => a.distance - b.distance).map(({ label }) => label)
        return result({ ...picture, children, order }, order.join(' · '))
      }, mathObjects('Enfant', 'Enfants', picture.children.length))
    case 'liquid':
      return model(picture.heights.map((height, i) => control(`Niveau du récipient ${volumeLabels[i]} (%)`, height, 0, 100)), (heights) => {
        if (!distinct(heights)) return 'Choisissez des niveaux différents.'
        const order = heights.map((_, i) => i).sort((a, b) => heights[b]! - heights[a]!).map((i) => volumeLabels[i]!)
        return result({ ...picture, heights, order }, `${order.at(-1)} contient le moins. ${order.join(' · ')}`)
      }, mathObjects('Récipient', 'Récipients', picture.heights.length))
    case 'paper': {
      const [a, b] = picture.pair ?? [0, 1]
      const choices = paperFigures.map((_, index) => `Modèle ${index + 1}`)
      return model([option('Forme A', a, choices), option('Forme B', b, choices)], ([left, right]) => {
        const areaA = paperFigureArea(left!), areaB = paperFigureArea(right!)
        const choice = areaA === areaB ? 'Les deux formes utilisent autant de papier.'
          : `La forme ${areaA > areaB ? 'A' : 'B'} utilise le plus de papier.`
        return result({ ...picture, pair: [left!, right!] },
          `${choice} A couvre ${String(areaA).replace('.', ',')} carreaux. B couvre ${String(areaB).replace('.', ',')} carreaux.`)
      }, mathObjects('Forme', 'Formes', 2))
    }
    case 'paint':
      return model([control('Place du tableau qui utilise le moins de rouge', picture.answer, 1, picture.pictures.length)], ([position]) => {
        const pictures = swap(picture.pictures, picture.answer - 1, position! - 1)
        return result({ ...picture, pictures, answer: position! }, String(position))
      })
    case 'seesaw': {
      const names = [...new Set([...picture.names, 'Joanne', 'Gil', 'Boris', 'Dina', 'Yanis', 'Léa'])]
      return model(picture.names.map((name, index) => option(`Enfant ${index + 1}`, names.indexOf(name), names)), (values, position) => {
        const chosen = names[values[position]!]!
        const existing = picture.names.indexOf(chosen)
        const nextNames = existing >= 0 ? swap(picture.names, existing, position) : picture.names.with(position, chosen)
        const rename = (name: string) => nextNames[picture.names.indexOf(name)] ?? name
        const pairs = picture.pairs.map(({ left, right, heavier }) =>
          ({ left: rename(left), right: rename(right), heavier: rename(heavier) }))
        return result({ ...picture, names: nextNames, pairs }, rename(item.answer))
      }, mathObjects('Enfant', 'Enfants', picture.names.length))
    }
    case 'dough': {
      const question = picture.question
      if (!question) {
        const groups = picture.groups ?? []
        return model(groups.flatMap((group, i) => group.map(({ shape, weight }) =>
          control(`Groupe ${i + 1} · poids du ${shape}`, weight, 1, 9))), (values) => {
          let offset = 0
          const nextGroups = groups.map((group) => group.map((shape) => ({ ...shape, weight: values[offset++]! })))
          if (nextGroups.some((group) => !distinct(group.map(({ weight }) => weight)))) return 'Choisissez des poids différents dans chaque groupe.'
          return result({ kind: 'dough', groups: nextGroups },
            nextGroups.map((group) => group.toSorted((a, b) => b.weight - a.weight)[0]?.shape).join(' · '))
        })
      }
      const { choices, order, comparisons, variant } = question
      return model(order.map((name, i) => option(`Forme au rang ${i + 1}`, choices.indexOf(name), choices)), (values, position) => {
        const nextOrder = swap(order, position, order.indexOf(choices[values[position]!]!))
        const rename = (name: string) => nextOrder[order.indexOf(name)] ?? name
        const nextComparisons = comparisons.map(({ left, right, heavier }) =>
          ({ left: rename(left), right: rename(right), heavier: rename(heavier) }))
        const answer = variant === 'lourde' ? nextOrder[0]! : variant === 'legere' ? nextOrder.at(-1)! : nextOrder.join(' · ')
        return result({ ...picture, question: { ...question, comparisons: nextComparisons, order: nextOrder } }, answer)
      }, mathObjects('Forme', 'Formes', order.length))
    }
    case 'weights': {
      const choices = picture.choices ?? [...picture.order]
      return model(picture.order.map((name, i) => option(`Forme au rang ${i + 1}`, choices.indexOf(name), choices)), (values, position) => {
        const order = swap(picture.order, position, picture.order.indexOf(choices[values[position]!]!))
        const rename = (name: string) => order[picture.order.indexOf(name)] ?? name
        const comparisons = picture.comparisons.map(({ left, right, heavier }) =>
          ({ left: rename(left), right: rename(right), heavier }))
        return result({ ...picture, order, comparisons, choices }, order.join(' · '))
      }, mathObjects('Forme', 'Formes', picture.order.length))
    }
  }
}
