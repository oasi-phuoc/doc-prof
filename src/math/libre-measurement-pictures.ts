import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { DOUGH_BALANCE_COUNTS, doughQuestionAnswer, resizeDoughQuestion, paperFigureArea, paperFigures, volumeLabels, type MeasurementPicture } from './measurement-pictures'
import { petanqueBalls, petanqueItem, validPetanqueSlots } from './petanque'
import { BEACH_GROUPS, beachItem, beachPortrait, beachPortraits, beachSwimmers, beachWithGroup, type BeachGroup } from './beach'
import { BEACH_LANDSCAPE_COUNT } from './beach-landscapes'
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
    case 'petanque': {
      if (!('targetOffset' in picture)) return
      const balls = petanqueBalls(picture)
      return model(balls.flatMap(({ label, x, y }) => [control(`Boule ${label} · Position horizontale (%)`, x, 2, 98),
        control(`Boule ${label} · Position verticale (%)`, y, 2, 98)]), (values, field) => {
        const i = Math.floor(field / 2)
        const { index } = balls[i]!
        const slots = picture.slots.with(index, { ...picture.slots[index]!, x: values[i * 2]!, y: values[i * 2 + 1]! })
        if (!validPetanqueSlots(slots)) return 'Espacez les boules et placez-les à des distances différentes du point rouge.'
        return petanqueItem({ ...picture, slots }, item)
      }, mathObjects('Boule', 'Boules', balls.length, 2))
    }
    case 'beach': {
      if (!('swimmers' in picture)) return
      const swimmers = beachSwimmers(picture)
      const groups = Object.keys(BEACH_GROUPS) as BeachGroup[]
      const available = swimmers.map(({ picture: id }, i) => beachPortraits.filter(candidate =>
        candidate === id || !swimmers.some((other, j) => j !== i && other.picture === candidate)))
      return model([
        option('Sens du classement', Number(picture.descending), ['De la plus proche à la plus éloignée', 'De la plus éloignée à la plus proche']),
        option('Vue de plage', picture.beach - 1, Array.from({ length: BEACH_LANDSCAPE_COUNT }, (_, i) => `Plage ${i + 1}`)),
        option('Tirage', groups.indexOf(picture.group ?? 'nageuses'), Object.values(BEACH_GROUPS)),
        ...swimmers.flatMap((swimmer, i) => [
          option('Illustration', available[i]!.indexOf(swimmer.picture), available[i]!.map(id => beachPortrait(id).label)),
          control('Distance au rivage (%)', swimmer.distance, 8, 55),
          control('Décalage vertical (%)', swimmer.offset, -2, 2),
        ]),
      ], (values, field) => {
        if (field === 0) return beachItem({ ...picture, descending: Boolean(values[0]) }, item)
        if (field === 1) return beachItem({ ...picture, beach: values[1]! + 1 }, item)
        if (field === 2) return beachItem(beachWithGroup(picture, groups[values[2]!]!), item)
        const i = Math.floor((field - 3) / 3)
        const [portrait, distance, offset] = values.slice(3 + i * 3, 6 + i * 3)
        if (swimmers.some((other, j) => j !== i && other.distance === distance)) return 'Choisissez des distances différentes.'
        const previous = picture.swimmers[i]!
        const selected = available[i]![portrait!]!
        const next = picture.swimmers.map((swimmer, j) => j === i
          ? { picture: selected, distance: distance!, offset: offset! }
          : { ...swimmer, picture: swimmer.picture === selected ? previous.picture : swimmer.picture,
            distance: swimmer.distance === distance ? previous.distance : swimmer.distance })
        return beachItem({ ...picture, swimmers: next }, item)
      }, { ...mathObjects('Personne', 'Personnes', swimmers.length, 3, 3), labels: swimmers.map(({ label }) => label) })
    }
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
      const { choices, order, comparisons } = question
      const counts = DOUGH_BALANCE_COUNTS.map(String)
      return model([
        option('Nombre de balances', counts.indexOf(String(comparisons.length)), counts),
        ...order.map((name, i) => option(`Forme au rang ${i + 1}`, choices.indexOf(name), choices)),
      ], (values, position) => {
        if (position === 0) {
          const resized = resizeDoughQuestion(question, DOUGH_BALANCE_COUNTS[values[0]!]!)
          return result({ ...picture, question: resized }, doughQuestionAnswer(resized))
        }
        const nextOrder = swap(order, position - 1, order.indexOf(choices[values[position]!]!))
        const rename = (name: string) => nextOrder[order.indexOf(name)] ?? name
        const nextComparisons = comparisons.map(({ left, right, heavier }) =>
          ({ left: rename(left), right: rename(right), heavier: rename(heavier) }))
        const revised = { ...question, comparisons: nextComparisons, order: nextOrder }
        return result({ ...picture, question: revised }, doughQuestionAnswer(revised))
      }, mathObjects('Forme', 'Formes', order.length, 1, 1))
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
