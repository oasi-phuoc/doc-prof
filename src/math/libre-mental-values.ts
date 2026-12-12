import { fmt, gcd } from './column-arith'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { butterflyFlowerProducts, butterflyProductsForTotal, isPondValue, mentalTypes, optimalTrips, type MentalPractice } from './mental-practice'
import type { MathItem } from './types'

const types = new Set<string>(Object.values(mentalTypes))
export const hasMentalValues = (type: string) => types.has(type)
const numbers = (text: string) => (text.match(/\d+/g) ?? []).map(Number)
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
const result = (values: number[], subtract: boolean) => subtract ? values[0]! - sum(values.slice(1)) : sum(values)
const field = (label: string, value: number) => control(label, value, 0, 999_999)

function checkStatement(text: string, value: number) {
  const [a, b] = numbers(text)
  if (a === undefined) return undefined
  if (text.includes('plus petit que')) return value < a
  if (text.includes('plus grand que')) return value > a
  if (text.includes('est égal à')) return value === a
  if (text.includes('chiffre des unités')) return value % 10 === a
  if (text.includes('chiffres')) return String(value).length === a
  if (b === undefined) return undefined
  return text.includes('égale distance') ? Math.abs(value - a) === Math.abs(value - b)
    : Math.abs(value - a) < Math.abs(value - b)
}

export function mentalValueEditor(item: MathItem) {
  const data = item.mentalPractice
  if (!data) return undefined
  const model = numericQuestionModel(item, true)
  const update = (mentalPractice: MentalPractice, answer: string) => ({ mentalPractice, answer })
  if (data.kind === 'ladybugs') {
    const controls = data.leaves.flatMap(({ dividend, divisor }) =>
      [control('Dividende', dividend, 2, 10_000), control('Diviseur', divisor, 2, 12)])
    return model(controls, values => {
      const leaves = data.leaves.map((_, index) => ({ dividend: values[index * 2]!, divisor: values[index * 2 + 1]! }))
      const remainders = leaves.map(({ dividend, divisor }) => dividend % divisor)
      if (leaves.some(({ dividend, divisor }, index) => dividend < divisor || !data.targets.includes(remainders[index]!))) {
        return 'Choisissez une division dont le reste figure sur une coccinelle.'
      }
      if (data.targets.some(target => !remainders.includes(target))) return 'Gardez au moins une feuille pour chaque coccinelle.'
      if (new Set(leaves.map(({ dividend, divisor }) => `${dividend} ÷ ${divisor}`)).size !== leaves.length) {
        return 'Choisissez une division différente pour chaque feuille.'
      }
      return update({ ...data, leaves }, remainders.join(' · '))
    }, mathObjects('Feuille', 'Feuilles', data.leaves.length, 2))
  }
  if (data.kind === 'butterflies') {
    const flowers = butterflyFlowerProducts(data.flowers)
    const targetCount = data.targets.length
    const controls = [...data.targets.map((value, index) => field(`Papillon ${index + 1}`, value)),
      ...flowers.flatMap(({ left, right }) => [field('Facteur 1', left), field('Facteur 2', right)])]
    return model(controls, (values, position) => {
      const targets = values.slice(0, targetCount)
      if (position < targetCount) {
        const oldTotal = data.targets[position]!
        const total = targets[position]!
        if (new Set(targets).size !== targetCount || flowers.some(flower => flower.total === total && !data.targets.includes(total))) {
          return 'Choisissez un résultat différent des autres papillons et des fleurs leurres.'
        }
        if (oldTotal === total) return update({ ...data, flowers }, targets.join(' · '))
        const choices = butterflyProductsForTotal(total)
        let used = 0
        return update({ ...data, targets, flowers: flowers.map(flower =>
          flower.total === oldTotal ? choices[used++ % choices.length]! : flower) }, targets.join(' · '))
      }
      const index = Math.floor((position - targetCount) / 2)
      const first = (position - targetCount) % 2 === 0
      const flower = flowers[index]!
      const factor = values[position]!
      let left = first ? factor : flower.left
      let right = first ? flower.right : factor
      if (targets.includes(flower.total)) {
        if ((factor === 0 && flower.total !== 0) || (factor !== 0 && flower.total % factor !== 0)) {
          return `Choisissez un facteur qui permet d’obtenir ${flower.total}.`
        }
        if (factor !== 0) {
          if (first) right = flower.total / factor
          else left = flower.total / factor
        }
      } else if (targets.includes(left * right) || flowers.some((other, i) => i !== index && other.total === left * right)) {
        return 'Choisissez un produit différent des résultats déjà utilisés.'
      }
      if (left * right > 999_999) return 'Choisissez un produit inférieur ou égal à 999 999.'
      const next = flowers.map((entry, i) => i === index ? { left, right, total: left * right } : entry)
      return update({ ...data, flowers: next }, targets.join(' · '))
    }, mathObjects('Fleur', 'Fleurs', flowers.length, 2, targetCount))
  }
  if (data.kind === 'truth' || data.kind === 'closest') {
    const operands = numbers(data.calculation)
    const subtract = data.calculation.includes('−')
    const multiply = data.calculation.includes('×')
    const divide = data.calculation.includes('÷')
    const operator = divide ? '÷' : multiply ? '×' : subtract ? '−' : '+'
    const statements = data.kind === 'truth' ? data.statements : []
    return model([...operands.map((n, i) => divide
      ? control(i === 0 ? 'Dividende' : 'Diviseur', n, i === 0 ? 0 : 1, 999_999)
      : field(`${multiply ? 'Facteur' : 'Terme'} ${i + 1}`, n)),
      ...statements.flatMap(({ text }, i) => numbers(text).map((value, j) => field(`Affirmation ${i + 1} · nombre ${j + 1}`, value))),
      ...(data.kind === 'closest' ? [control('Pas d’arrondi', data.unit ?? Math.min(100, gcd(data.target, data.distractor)), 1, 5000),
        field('Autre résultat proposé', data.distractor)] : [])], values => {
      const terms = values.slice(0, operands.length)
      const calculation = terms.map(fmt).join(` ${operator} `)
      if (divide && terms[0]! % terms[1]! !== 0) return 'Choisissez une division sans reste.'
      const value = divide ? terms[0]! / terms[1]! : multiply ? terms[0]! * terms[1]! : result(terms, subtract)
      if (value < 0) return 'Le résultat doit être positif ou nul.'
      if (data.kind === 'closest') {
        const [unit, distractor] = values.slice(operands.length) as [number, number]
        const target = Math.round(value / unit) * unit
        if (target === distractor) return 'Choisissez un résultat distracteur différent de la bonne réponse.'
        const distractors = [distractor, ...(data.distractors?.slice(1) ?? [])]
        return update({ ...data, calculation, unit, target, distractor, distractors }, String(target))
      }
      let position = operands.length
      const next = statements.map(statement => {
        const text = statement.text.replace(/\d+/g, () => String(values[position++]!))
        return { text, correct: checkStatement(text, value) ?? statement.correct }
      })
      return update({ ...data, calculation, result: value, statements: next }, next.map(s => s.correct ? 'Vrai' : 'Faux').join(' · '))
    })
  }
  if (data.kind === 'move') {
    return model([control('Charge maximale', data.limit, 1, 9999),
      ...data.weights.map((weight, index) => control(`Poids de la caisse ${index + 1}`, weight, 1, 9999))], ([limit, ...weights]) => {
      if (weights.some(weight => weight > limit!)) return 'Aucune caisse ne peut dépasser la charge maximale.'
      const trips = optimalTrips(weights, limit!)
      return update({ ...data, limit: limit!, weights, trips, total: sum(weights) }, `Il faut au minimum ${trips.length} trajets.`)
    })
  }
  if (data.kind === 'marbles') {
    return model(data.colors.flatMap(({ name, groups, size }) => [control(`${name} · groupes`, groups, 1, 12),
      control(`${name} · billes par groupe`, size, 1, 12)]), values => {
      const colors = data.colors.map((color, i) => ({ ...color, groups: values[i * 2]!, size: values[i * 2 + 1]! }))
      return update({ ...data, colors }, colors.map(({ name, groups, size }) => `${name} : ${groups} × ${size} = ${groups * size}`).join(' · '))
    })
  }
  if (data.kind === 'pastries' || data.kind === 'chocolates') {
    return model([control('Nombre de lignes', data.rows, 1, 12), control('Nombre de colonnes', data.columns, 1, 12)], ([rows, columns]) => {
      const visible = new Set(data.visible.map(index => [Math.floor(index / data.columns), index % data.columns])
        .filter(([y, x]) => y! < rows! && x! < columns!).map(([y, x]) => y! * columns! + x!))
      if (data.kind === 'pastries') {
        for (let x = 0; x < columns!; x++) visible.add(x)
        for (let y = 0; y < rows!; y++) visible.add(y * columns!)
      }
      return update({ ...data, rows: rows!, columns: columns!, visible: [...visible] }, `${rows} × ${columns} = ${rows! * columns!}`)
    })
  }
  if (data.kind === 'squirrel') {
    const { cells, path, width } = data.trail
    const offPath = cells.flatMap((_, i) => path.includes(i) ? [] : [i])
    return model([control('Premier nombre du chemin', Number(cells[path[0]!]), 1, 999),
      control('Deuxième nombre du chemin', Number(cells[path[1]!]), 1, 999),
      ...offPath.map(i => control(`Arbre ${i + 1} hors du chemin`, Number(cells[i]), 1, 9999))], ([first, second, ...others]) => {
      const route = [first!, second!]
      while (route.length < path.length) route.push(route.at(-1)! + route.at(-2)!)
      if (first! >= second! || route.at(-1)! > 9999) return 'Le deuxième nombre doit être plus grand que le premier et le dernier doit tenir dans la case.'
      const height = cells.length / width
      const start = path[0]!
      const neighbor = (i: number) => (Math.floor(i / width) === Math.floor(start / width) && Math.abs(i - start) === 1) ||
        (i >= 0 && i < width * height && Math.abs(i - start) === width)
      const visible = [...cells]
      path.forEach((cell, i) => { visible[cell] = String(route[i]) })
      offPath.forEach((cell, i) => {
        const value = others[i]!
        visible[cell] = String(route.includes(value) || neighbor(cell) && value <= route.at(-1)!
          ? route.at(-1)! + 1 : value)
      })
      return update({ ...data, trail: { ...data.trail, cells: visible } }, route.join(' → '))
    })
  }
  if (data.kind === 'pond') {
    const { cells, path } = data.trail
    const signs = cells.map(text => text.includes('−'))
    return model(cells.flatMap((text, i) => numbers(text).map((n, j) => field(`Case ${i + 1} · terme ${j + 1}`, n))), values => {
      const totals = cells.map((_, i) => result(values.slice(i * 2, i * 2 + 2), signs[i]!))
      if (totals.some((total, i) => total < 0 || isPondValue(total) !== isPondValue(result(numbers(cells[i]!), signs[i]!)))) {
        return 'Conservez une valeur autorisée sur le chemin et le statut des autres cases.'
      }
      const updated = cells.map((_, i) => `${values[i * 2]} ${signs[i] ? '−' : '+'} ${values[i * 2 + 1]}`)
      return update({ ...data, trail: { ...data.trail, cells: updated } }, path.map(cell => totals[cell]).join(' → '))
    })
  }
  if (data.kind === 'match' || data.kind === 'flowers') {
    const entries = data.kind === 'match' ? [...data.productMatch.left, ...data.productMatch.right] : data.productColors.products
    const proposed = data.kind === 'match' ? data.productMatch.targets : data.productColors.flowers
    return model([...entries.flatMap(({ left, right }, i) => [field(`Produit ${i + 1} · premier facteur`, left),
      field(`Produit ${i + 1} · second facteur`, right)]), ...proposed.map((n, i) => field(`Résultat proposé ${i + 1}`, n))], (values, position) => {
      const products = entries.map((_, i) => ({ left: values[i * 2]!, right: values[i * 2 + 1]!, total: values[i * 2]! * values[i * 2 + 1]! }))
      const targets = values.slice(entries.length * 2)
      if (position < entries.length * 2) {
        const i = Math.floor(position / 2)
        const previous = entries[i]!.total
        if (entries.filter(entry => entry.total === previous).length === 1 || data.kind === 'flowers') {
          const slot = targets.indexOf(previous)
          if (slot >= 0) targets[slot] = products[i]!.total
        }
      }
      if (new Set(targets).size !== targets.length) return 'Choisissez des résultats proposés distincts.'
      if (data.kind === 'flowers') {
        if (products.some(({ total }) => !targets.includes(total))) return 'Chaque produit doit avoir un résultat parmi les fleurs.'
        return update({ ...data, productColors: { products, flowers: targets } }, products.map(({ left, right, total }) => `${left} × ${right} = ${total}`).join(' · '))
      }
      const split = data.productMatch.left.length
      return update({ ...data, productMatch: { left: products.slice(0, split), right: products.slice(split), targets } },
        products.map(({ left, right, total }) => `${left} × ${right} : ${targets.includes(total) ? total : 'sans réponse'}`).join(' · '))
    })
  }
}
