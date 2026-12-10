import { BLACKJACK_MAX_START, blackjackTarget, CHOCOLATE_BAR_MAX_STACK, CHOCOLATE_BAR_MIN_SIDE, CHOCOLATE_DIVISION_PORTRAITS, CHOCOLATE_PORTION_MAX, chocolateDivisionResult, DESSERT_TRAY_MAX_COLUMNS, DESSERT_TRAY_MAX_ROWS, mazePaths, MULTIPLICATION_PICTURE_LIMIT, multiplicationImageMinObjects, pictureMathTypes, productPyramidBaseMax, pyramidRows, SUBTRACTION_PATH_MAX_TARGET, subtractionPathTargets, type PictureMathActivity } from './arithmetic-pictures'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { DIVISION_PICTURE_MAX_TOTAL, divisionPictureResult, divisionPictureStyle, ILLUSTRATED_DIVISION } from './illustrated-division'
import type { MathItem } from './types'

const editableTypes = new Set<string>([...Object.values(pictureMathTypes), ILLUSTRATED_DIVISION])
export const hasPictureMathValues = (type: string) => editableTypes.has(type)
const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0)
const unique = (values: number[]) => new Set(values).size === values.length
const terms = (text: string) => (text.match(/\d+/g) ?? []).map(Number)
const calculation = (target: number, offset: number, subtract: boolean) => ({
  text: subtract ? `${target + offset} − ${offset}` : `${offset} + ${target - offset}`,
  result: target,
})
const field = (label: string, value: number, min = 0, max = 99) => control(label, value, min, max)

export function pictureMathEditor(item: MathItem) {
  const picture = item.pictureMath
  if (!picture) return
  const model = numericQuestionModel(item, picture.kind === 'divide' && picture.form === 'crayons')
  const result = (pictureMath: PictureMathActivity, answer: string) => ({ pictureMath, answer })

  switch (picture.kind) {
    case 'chocolate-division':
      return model([
        field('Carrés à la fois', picture.squares, 1, CHOCOLATE_PORTION_MAX),
        field('Lignes par plaque', picture.rows, CHOCOLATE_BAR_MIN_SIDE, MULTIPLICATION_PICTURE_LIMIT),
        field('Colonnes par plaque', picture.columns, CHOCOLATE_BAR_MIN_SIDE, MULTIPLICATION_PICTURE_LIMIT),
        field('Nombre de plaques', picture.groups, 1, CHOCOLATE_BAR_MAX_STACK),
        field('Illustration', picture.portrait, 1, CHOCOLATE_DIVISION_PORTRAITS),
      ], ([squares, rows, columns, groups, portrait]) => {
        const total = rows! * columns! * groups!
        if (!picture.allowRemainder && total % squares! !== 0) {
          return `Choisissez une portion qui divise ${total} sans reste, ou autorisez le reste.`
        }
        const division = { ...picture, squares: squares!, rows: rows!, columns: columns!, groups: groups!, portrait: portrait! }
        return result(division, chocolateDivisionResult(division).answer)
      })
    case 'divide': {
      const { capacityMin, capacityMax } = divisionPictureStyle(picture.form)
      const iceCream = picture.form === 'glaces'
      const labels = iceCream ? ['Boules de glace', 'Boules par plateau']
        : picture.form === 'billes' ? ['Nombre de billes', 'Billes par lettre'] : ['Nombre de crayons', 'Places par boîte']
      return model([field(labels[0]!, picture.total, 1, DIVISION_PICTURE_MAX_TOTAL),
        field(labels[1]!, picture.capacity, capacityMin, capacityMax)], ([requestedTotal, requestedCapacity], position) => {
        let total = requestedTotal!
        let capacity = requestedCapacity!
        if (!picture.allowRemainder && total % capacity !== 0) {
          if (!iceCream && !(picture.form === 'crayons' && position === 1)) {
            return `Choisissez un total multiple de ${capacity} ou autorisez le reste.`
          }
          // La valeur saisie reste prioritaire quand la division doit être exacte.
          if (position === 1) {
            const groups = Math.round(total / capacity)
            total = capacity * Math.max(1, Math.min(groups, Math.floor(DIVISION_PICTURE_MAX_TOTAL / capacity)))
          } else {
            const sizes = Array.from({ length: capacityMax }, (_, i) => i + 1)
            capacity = sizes.filter(size => total % size === 0).reduce((best, size) =>
              Math.abs(size - requestedCapacity!) < Math.abs(best - requestedCapacity!) ? size : best, capacityMin)
          }
        }
        const division = { ...picture, total, capacity }
        return result(division, divisionPictureResult(division).answer)
      })
    }
    case 'thirty': case 'twenty': {
      const total = picture.kind === 'thirty' ? blackjackTarget(picture.target) : 20
      const positions = picture.values.flatMap((_, index) => index === picture.hidden ? [] : [index])
      if (picture.kind === 'thirty' && picture.subtract) {
        const controls = positions.map((position, index) => field(index ? 'Nombre à retirer' : 'Départ', picture.values[position]!, index ? 0 : total + 1, BLACKJACK_MAX_START))
        return model(controls, ([start, ...removed]) => {
          const missing = start! - sum(removed) - total
          if (missing < 0) return `Les nombres retirés doivent permettre d’atteindre ${total}.`
          return result({ ...picture, values: [start!, ...removed, missing] }, String(missing))
        }, mathObjects('Carte', 'Cartes', positions.length))
      }
      return model(positions.map((pos, index) => field(`Nombre donné ${index + 1}`, picture.values[pos]!, 0, total)), (values) => {
        const missing = total - sum(values)
        if (missing < 0) return `Le total des nombres donnés doit être au plus ${total}.`
        const numbers = [...values]
        numbers.splice(picture.hidden, 0, missing)
        return result({ ...picture, values: numbers }, String(missing))
      }, mathObjects('Carte', 'Cartes', positions.length))
    }
    case 'pyramid': {
      const max = picture.multiply ? productPyramidBaseMax(picture.rows.length) : 100
      return model(picture.rows[0]!.map((value, i) => field(`Brique de la base ${i + 1}`, value, picture.multiply ? 1 : 0,
        Math.max(max, value))), (base) => {
        const rows = pyramidRows(base, picture.multiply)
        return result({ ...picture, rows }, rows.flat().join(', '))
      }, mathObjects('Brique', 'Briques de la base', picture.rows[0]!.length))
    }
    case 'decompose': {
      const subtract = picture.formula[1] === ' − '
      const compensate = !subtract && picture.formula[7] === ' − '
      return model([field('Premier nombre', Number(picture.formula[0]), 10, 99),
        field(subtract ? 'Nombre à retirer' : 'Nombre à ajouter', Number(picture.formula[2]), 1, 9)], ([first, second]) => {
        const a = first!, b = second!
        const bridge = 10 - a % 10
        if (subtract && a % 10 !== 0) return 'Choisissez une dizaine entière pour le premier nombre.'
        if (!subtract && !compensate && b < bridge) return 'Le deuxième nombre doit permettre d’atteindre la dizaine suivante.'
        const formula = subtract
          ? [a, ' − ', b, ' = ', a - 10, ' + ', 10, ' − ', b, ' = ', a - 10, ' + ', 10 - b, ' = ', a - b]
          : [a, ' + ', b, ' = ', a, ' + ', compensate ? 10 : bridge,
            compensate ? ' − ' : ' + ', compensate ? 10 - b : b - bridge, ' = ', a + b]
        return result({ ...picture, formula }, String(subtract ? a - b : a + b))
      })
    }
    case 'maze':
      return model(picture.cells.map(({ text }, i) => field(`Case ${i + 1}`, Number(text), 1, 99)), (values) => {
        const target = sum(picture.route.map((cell) => values[cell]!))
        const finish = picture.route.at(-1)!
        const paths = mazePaths(picture.width, picture.height, finish)
        if (paths.filter((path) => sum(path.map((cell) => values[cell]!)) === target).length !== 1) {
          return 'Ce changement donne plusieurs chemins possibles pour le même total.'
        }
        return result({ ...picture, cells: values.map((value) => ({ text: String(value) })), target }, String(target))
      }, mathObjects('Case', 'Cases', picture.cells.length))
    case 'paths': {
      const [biche, renarde] = subtractionPathTargets(picture)
      return model([field('Résultat de la biche', biche, 0, SUBTRACTION_PATH_MAX_TARGET),
        field('Résultat de la renarde', renarde, 0, SUBTRACTION_PATH_MAX_TARGET)], ([first, second]) => {
        if (first === second) return 'Choisissez deux résultats différents.'
        const targets: [number, number] = [first!, second!]
        const distractors = Array.from({ length: SUBTRACTION_PATH_MAX_TARGET + 1 }, (_, value) => value)
          .filter(value => !targets.includes(value))
        const cells = picture.cells.map((cell, index) => {
          const [left, right] = terms(cell.text)
          const previous = left! - right!
          const target = cell.route !== undefined ? targets[cell.route]!
            : targets.includes(previous) ? distractors[index % distractors.length]! : previous
          const offset = Math.min(right!, SUBTRACTION_PATH_MAX_TARGET - target)
          return { ...cell, text: calculation(target, offset, true).text }
        })
        return result({ ...picture, cells, target: targets[0], pathTargets: targets }, targets.join(' et '))
      })
    }
    case 'bee': {
      const offsets = picture.cells.map(({ text }) => terms(text)[0]!)
      const answers = picture.cells.map(({ text }) => {
        const [a, b] = terms(text)
        return a! + b!
      }, mathObjects('Case', 'Cases', picture.cells.length))
      return model(offsets.map((value, i) =>
        field(`Case ${i + 1} · premier terme`, value, 0, answers[i]!)), (values) => {
        const cells = picture.cells.map((cell, i) => ({ ...cell, text: calculation(answers[i]!, values[i]!, false).text }))
        return result({ ...picture, cells }, item.answer)
      })
    }
    case 'keys': {
      const isSub = picture.keys.map(({ text }) => text.includes('−'))
      const fields = [...picture.doors.map((n, i) => field(`Porte ${i + 1}`, n, 10, 99)),
        ...picture.keys.map(({ text, result }, i) => field(`Clé ${i + 1} · ${isSub[i] ? 'nombre retiré' : 'premier terme'}`,
          terms(text)[isSub[i] ? 1 : 0]!, 0, isSub[i] ? 99 : result))]
      return model(fields, (values) => {
        const doors = values.slice(0, picture.doors.length)
        if (!unique(doors)) return 'Choisissez un nombre différent pour chaque porte.'
        const distractors = picture.keys.filter(({ result }) => !picture.doors.includes(result))
        if (distractors.some(({ result }) => doors.includes(result))) return 'Ce nombre est déjà utilisé sur une clé qui ne doit ouvrir aucune porte.'
        const keys = picture.keys.map((key, index) => {
          const door = picture.doors.indexOf(key.result)
          const target = doors[door] ?? key.result
          const offset = values[picture.doors.length + index]!
          return calculation(target, isSub[index] ? offset : Math.min(target, offset), Boolean(isSub[index]))
        })
        return result({ ...picture, doors, keys }, keys.map(({ result }) => doors.includes(result) ? result : '—').join(', '))
      }, mathObjects('Étiquette', 'Portes et clés', fields.length))
    }
    case 'birds': {
      const fields = [...picture.bags.map((value, i) => field(`Sac en haut ${i + 1}`, value, 1, 10000)),
        ...picture.birds.flatMap(({ name, given }) => given.map((count, i) => field(`${name} · sac reçu ${i + 1}`, count, 1, 10000)))]
      return model(fields, (values) => {
        const bags = values.slice(0, picture.bags.length)
        if (!unique(bags)) return 'Choisissez un nombre différent sur chaque sac disponible.'
        let offset = bags.length
        const birds = picture.birds.map((bird) => {
          const given = values.slice(offset, offset + bird.given.length)
          offset += given.length
          const remaining = bird.bags.map((value) => bags[picture.bags.indexOf(value)] ?? value)
          return { ...bird, given, bags: remaining, total: sum([...given, ...remaining]) }
        })
        return result({ ...picture, bags, birds }, birds.map(({ name, bags }) => `${name} : ${bags.join(' + ')}`).join(' ; '))
      }, mathObjects('Sac', 'Sacs', fields.length))
    }
    case 'pirates':
      return model(picture.code.map((value, i) => field(`Nombre ${i + 1} du code`, value, 10, 99)), (code) => {
        if (!unique(code)) return 'Choisissez quatre nombres différents pour le code.'
        const scrolls = picture.scrolls.map((scroll) => {
          const calculations = scroll.calculations.map((entry) => {
            const index = picture.code.indexOf(entry.result)
            if (index < 0) return entry
            const target = code[index]!
            const subtract = entry.text.includes('−')
            const offset = terms(entry.text)[subtract ? 1 : 0]!
            return calculation(target, subtract ? offset : Math.min(target, offset), subtract)
          })
          return { ...scroll, calculations, valid: code.every((value) => calculations.some(({ result }) => value === result)) }
        })
        return result({ ...picture, code, scrolls }, scrolls.filter(({ valid }) => valid).map(({ name }) => name).join(', '))
      }, mathObjects('Nombre', 'Nombres du code', picture.code.length))
    case 'multiply': {
      const { form } = picture
      if (form === 'pastries' || form === 'chocolates') {
        return model([field('Nombre de lignes', picture.rows, 1, DESSERT_TRAY_MAX_ROWS),
          field('Nombre de colonnes', picture.columns, 1, DESSERT_TRAY_MAX_COLUMNS)], ([rows, columns]) =>
          result({ ...picture, rows: rows!, columns: columns! }, String(rows! * columns!)))
      }
      if (form === 'eggs' || form === 'counters' || form === 'marbles') {
        const labels = {
          eggs: ['Nombre de boîtes', 'Œufs par boîte'],
          counters: ['Nombre de sacs', 'Jetons par sac'],
          marbles: ['Nombre de lettres', 'Billes par lettre'],
        } as const
        const [groupLabel, sizeLabel] = labels[form]
        const groupLimit = Math.max(picture.groups, MULTIPLICATION_PICTURE_LIMIT)
        return model([field(groupLabel, picture.groups, 1, groupLimit),
          field(sizeLabel, picture.groupSize ?? picture.rows * picture.columns, multiplicationImageMinObjects(form), MULTIPLICATION_PICTURE_LIMIT)],
        ([count, size]) => result({ ...picture, groups: count!, groupSize: size! }, String(count! * size!)))
      }
      const chocolate = form === 'chocolate'
      const groups = field('Nombre de plaques', picture.groups, 1, Math.max(CHOCOLATE_BAR_MAX_STACK, picture.groups))
      const minimumRows = chocolate ? Math.min(CHOCOLATE_BAR_MIN_SIDE, picture.rows) : 1
      const minimumColumns = chocolate ? Math.min(CHOCOLATE_BAR_MIN_SIDE, picture.columns) : 1
      return model([field('Nombre de lignes', picture.rows, minimumRows, MULTIPLICATION_PICTURE_LIMIT),
        field('Nombre de colonnes', picture.columns, minimumColumns, MULTIPLICATION_PICTURE_LIMIT),
        ...(chocolate ? [groups] : [])], ([rows, columns, count = picture.groups]) =>
        result({ ...picture, rows: rows!, columns: columns!, groups: count }, String(rows! * columns! * count)))
    }
  }
}
