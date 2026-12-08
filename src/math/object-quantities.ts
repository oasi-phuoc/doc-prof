import { BAG_MAX_MOVED, BAG_MAX_START, isBagArithmetic, PICTURE_ADDITIONS, PICTURE_ADDITION_MAX_TOTAL } from './illustrated-arithmetic'
import { inlineOp } from './column-arith'
import type { CountingCollectionQuantityField } from './counting-collections'
import { spatialExerciseEditor } from './libre-spatial-exercises'
import { textExerciseEditor } from './libre-text-exercises'
import { SUBTRACTION_IMAGE_MAX_TOTAL } from './subtraction-objects'
import type { MathItem } from './types'

type Fields = readonly CountingCollectionQuantityField[]
type Update = (values: readonly number[]) => MathItem
type Quantities = Readonly<Record<string, number>>

function editableQuantities(item: MathItem, index: number, exerciseType?: string): { fields: Fields; update: Update } | undefined {
  const field = (key: string, label: string, value: number, max: number, min = 0): CountingCollectionQuantityField =>
    ({ key: `math:${index}:${key}`, label, value, min, max })
  const workshop = item.numberWorkshop
  if (item.baseTen || workshop?.kind === 'base-ten') {
    const blocks = item.baseTen
    const money = workshop?.kind === 'base-ten' && workshop.money
    const counts = workshop?.kind === 'base-ten' ? workshop.amount : [blocks!.hundreds, blocks!.tens, blocks!.ones]
    const labels = money ? ['Billets de 100 CHF', 'Billets de 10 CHF', 'Pièces de 1 CHF'] : ['Plaques de 100', 'Barres de 10', 'Unités']
    return {
      fields: counts.map((count, i) => field(`${money ? 'argent' : 'base-dix'}-${i}`, labels[i]!, count, [19, 28, 30][i]!)),
      update: ([hundreds, tens, ones]) => {
        const value = 100 * hundreds! + 10 * tens! + ones!
        if (workshop?.kind === 'base-ten') {
          return { ...item, numberWorkshop: { ...workshop, amount: [hundreds!, tens!, ones!] }, answer: String(value) }
        }
        const completeTens = Math.floor(value / 10)
        const answer = blocks?.scatterSeed !== undefined || item.hideItemNumber
          ? `${value} unité${value > 1 ? 's' : ''} · ${completeTens} dizaine${completeTens > 1 ? 's complètes' : ' complète'}`
          : `${value} = ${100 * hundreds!} + ${10 * tens!} + ${ones}`
        return { ...item, baseTen: { ...blocks, hundreds: hundreds!, tens: tens!, ones: ones! }, answer }
      },
    }
  }

  if (workshop?.kind === 'collection') {
    const labels = { moutons: 'Moutons', carres: 'Carrés', billes: 'Billes déjà présentes', feuilles: 'Feuilles' }
    return {
      fields: [field(workshop.subject, labels[workshop.subject], workshop.number, workshop.goal ?? 200, 1)],
      update: ([number]) => ({
        ...item,
        numberWorkshop: { ...workshop, number: number! },
        answer: String(workshop.goal == null ? number : workshop.goal - number!),
      }),
    }
  }

  if (workshop?.kind === 'throws') {
    const pieces = ['Jetons de 100 points', 'Jetons de 10 points', 'Jetons de 1 point']
    return {
      fields: workshop.players.flatMap(({ name, tokens }, player) =>
        tokens.map((count, i) => field(`lancer-${player}-${i}`, `${name} · ${pieces[i]}`, count, 12))),
      update: (values) => {
        const players = workshop.players.map((player, i) => ({
          ...player, tokens: [values[i * 3]!, values[i * 3 + 1]!, values[i * 3 + 2]!] as [number, number, number],
        }))
        return { ...item, numberWorkshop: { ...workshop, players },
          answer: players.map(({ tokens: [h, t, u] }) => 100 * h + 10 * t + u).join(' · ') }
      },
    }
  }

  const picture = item.pictureMath
  if (picture?.kind === 'multiply') {
    if (picture.form === 'eggs' || picture.form === 'counters') {
      const eggs = picture.form === 'eggs'
      return {
        fields: [
          field('groupes', eggs ? 'Boîtes' : 'Groupes de jetons', picture.groups, eggs ? 11 : 9, 1),
          field('objets-par-groupe', eggs ? 'Œufs par boîte' : 'Jetons par groupe', picture.groupSize!, eggs ? 6 : 9, eggs ? 4 : 2),
        ],
        update: ([groups, groupSize]) => ({
          ...item,
          pictureMath: { ...picture, groups: groups!, groupSize, columns: Math.ceil(groupSize! / picture.rows) },
          answer: String(groups! * groupSize!),
        }),
      }
    }
    return {
      fields: [
        field('rangees', 'Rangées', picture.rows, 12, 1),
        field('colonnes', 'Colonnes du quadrillage', picture.columns, 12, 1),
        ...(picture.form === 'chocolate' ? [field('plaques', 'Plaques de chocolat', picture.groups, 5, 1)] : []),
      ],
      update: ([rows, columns, groups = picture.groups]) => ({
        ...item,
        pictureMath: { ...picture, rows: rows!, columns: columns!, groups },
        answer: String(rows! * columns! * groups),
      }),
    }
  }

  const subtraction = item.subtractionObjects
  if (subtraction) {
    return {
      fields: [
        field('total', 'Objets au départ', subtraction.start, SUBTRACTION_IMAGE_MAX_TOTAL, subtraction.removed),
        field('enleves', 'Objets retirés', subtraction.removed, subtraction.start),
      ],
      update: ([start, removed]) => {
        const take = Math.min(start!, removed!)
        return { ...item, ...inlineOp('−', start!, take, start! - take), subtractionObjects: { ...subtraction, start: start!, removed: take } }
      },
    }
  }

  if ((item.bagObject || exerciseType && isBagArithmetic(exerciseType) || item.additionObject || exerciseType === PICTURE_ADDITIONS) &&
    item.a !== undefined && item.b !== undefined && (item.op === '+' || item.op === '−')) {
    const add = item.op === '+'
    const small = Boolean(item.additionObject) || exerciseType === PICTURE_ADDITIONS
    const labels = small ? ['Objets du premier groupe', 'Objets du deuxième groupe'] :
      ['Objets dans le sac', add ? 'Objets à ajouter' : 'Objets à retirer']
    return {
      fields: [
        field('premier-groupe', labels[0]!, item.a, small ? PICTURE_ADDITION_MAX_TOTAL - item.b : BAG_MAX_START, add ? 1 : item.b),
        field('deuxieme-groupe', labels[1]!, item.b, small ? PICTURE_ADDITION_MAX_TOTAL - item.a : add ? BAG_MAX_MOVED : Math.min(item.a, BAG_MAX_MOVED), 1),
      ],
      update: ([a, b]) => {
        const second = small ? Math.min(b!, PICTURE_ADDITION_MAX_TOTAL - a!) : add ? b! : Math.min(a!, b!)
        return { ...item, ...inlineOp(add ? '+' : '−', a!, second, add ? a! + second : a! - second) }
      },
    }
  }

  // Use the same validated operation as the existing geometry editor, so drawings
  // and their corrections change together when a dimension or a stack is edited.
  const spatialQuantities = item.areaFigures || item.rectangleMeasures || item.lengthUnits || item.measureScale ||
    item.spatial && 'stacks' in item.spatial
  const mathematicalQuantities = item.cfrGuided?.kind === 'fraction' || item.graphPractice
  if (!exerciseType || (!spatialQuantities && !mathematicalQuantities)) return
  const editor = spatialQuantities ? spatialExerciseEditor : textExerciseEditor
  const controls = editor(item, exerciseType)?.controls
  if (!controls) return
  const numeric = controls.flatMap((control, position) =>
    !control.options && control.min !== undefined && control.max !== undefined
      ? [{ position, ...field(`figure-${position}`, control.label, control.value, control.max, control.min),
        ...(control.integer === false && { step: .01 }) }] : [])
  return {
    fields: numeric,
    update: (values) => {
      let next = item
      let pending = numeric.map(({ position }, i) => ({ position, value: values[i]! }))
      while (pending.length) {
        const retry = []
        for (const change of pending) {
          const model = editor(next, exerciseType)
          if (!model || model.controls[change.position]?.value === change.value) continue
          const changed = model.change(change.position, change.value)
          if (typeof changed === 'string') retry.push(change)
          else next = changed
        }
        if (retry.length === pending.length) break
        pending = retry
      }
      return next
    },
  }
}

export function mathObjectQuantityFields(item: MathItem, index: number, exerciseType?: string): Fields {
  return item.countingCase?.quantityFields ?? editableQuantities(item, index, exerciseType)?.fields ?? []
}

export function withMathObjectQuantities(item: MathItem, index: number, quantities: Quantities, exerciseType?: string): MathItem {
  const editable = editableQuantities(item, index, exerciseType)
  if (!editable) return item
  const { fields, update } = editable
  const subtractionLimits = item.subtractionObjects ? [SUBTRACTION_IMAGE_MAX_TOTAL, SUBTRACTION_IMAGE_MAX_TOTAL]
    : item.bagObject && item.op === '−' ? [BAG_MAX_START, BAG_MAX_MOVED] : undefined
  const subtractionMin = item.subtractionObjects ? 0 : 1
  // Valider les deux valeurs enregistrées ensemble, indépendamment des nombres tirés.
  const values = fields.map(({ key, value, min, max, step = 1 }, position) => {
    const override = quantities[key]
    const lower = subtractionLimits ? subtractionMin : min
    const limit = subtractionLimits?.[position] ?? (item.additionObject ? PICTURE_ADDITION_MAX_TOTAL - 1 : max)
    return typeof override === 'number' && Number.isFinite(override)
      ? Math.max(lower, Math.min(limit, Number((lower + step * Math.round((override - lower) / step)).toFixed(6)))) : value
  })
  return values.some((value, i) => value !== fields[i]?.value) ? update(values) : item
}
