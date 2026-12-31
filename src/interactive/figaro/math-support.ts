import { exactDecimal, formatDecimal, scaledDecimal } from '../domain/exact-math'
import { buildCscProblem } from '@/tcm-csc/problems'
import { createRng, shuffle } from '@/math/rng'
import { hash } from '../domain/seeds'
import type { MathItem } from '@/math/types'
import type { Question } from './catalog'

const strategies: Record<string, string> = {
  'addition-ligne': 'Commence par les dizaines, puis ajoute les unités.',
  'addition-colonne': 'Aligne les unités. Commence à droite et pense aux retenues.',
  'addition-trou': 'Retire du total le nombre que tu connais.',
  'soustraction-ligne': 'Retire les dizaines, puis les unités.',
  'soustraction-colonne': 'Commence par les unités. Échange une dizaine contre dix unités si nécessaire.',
  'soustraction-trou': 'Cherche si la case indique la quantité de départ ou la quantité à retirer.',
  'multiplication-ligne': 'Pense à des groupes de même taille et utilise tes tables.',
  'multiplication-colonne': 'Multiplie d’abord les unités. Garde la retenue pour le rang suivant.',
  'multiplication-2chiffres': 'Décompose le second facteur en dizaines et unités. Additionne les produits.',
  'multiplication-trou': 'Divise le produit par le facteur connu.',
  'division-ligne': 'Par quel nombre faut-il multiplier le diviseur pour retrouver le nombre de départ ?',
  'division-trou': 'Utilise la relation entre le dividende, le diviseur et le quotient.',
  'nombres-comparer': 'Place les deux nombres sur une droite graduée. Le plus grand est à droite.',
  'relatifs-comparer': 'Situe chaque nombre par rapport à zéro. Le plus petit est le plus à gauche.',
  'addition-comparer': 'Calcule les deux sommes séparément, puis compare-les.',
  'soustraction-comparer': 'Calcule chaque différence, puis compare les deux résultats.',
  'fractions-identifier': 'Repère la barre de fraction. Que désigne le nombre du haut ? Et celui du bas ?',
  'fractions-equivalentes': 'Cherche par quel nombre les deux termes de la fraction ont été multipliés ou divisés.',
  'fractions-simplifier': 'Cherche un diviseur commun au numérateur et au dénominateur.',
  'fractions-comparer': 'Écris les deux fractions avec le même dénominateur pour comparer les numérateurs.',
  'fractions-add': 'Cherche un dénominateur commun avant de calculer avec les numérateurs.',
  'fractions-sub': 'Mets les fractions au même dénominateur, puis soustrais les numérateurs.',
  'fractions-mul': 'Multiplie les numérateurs entre eux et les dénominateurs entre eux. Pense à simplifier.',
  'fractions-div': 'Inverse la deuxième fraction et transforme la division en multiplication.',
  'decimaux-comparer': 'Aligne les virgules. Compare les parties entières, puis les dixièmes et les centièmes.',
  'decimaux-add-colonne': 'Aligne les virgules et complète avec des zéros si nécessaire avant d’additionner.',
  'decimaux-sub-colonne': 'Aligne les virgules et complète avec des zéros si nécessaire avant de soustraire.',
  'decimaux-mul-colonne': 'Multiplie comme avec des entiers. Compte les chiffres après la virgule dans les deux facteurs.',
  'perimetres-carre': 'Combien de fois retrouve-t-on la même longueur sur le contour ?',
  'perimetres-rectangle': 'Suis le contour. Compte deux longueurs et deux largeurs.',
  'perimetres-triangle': 'Fais le tour de la figure en additionnant les trois côtés.',
  'perimetres-parallelogramme': 'Les côtés opposés ont la même longueur. Additionne les quatre côtés.',
  'perimetres-carre-manquant': 'Partage le périmètre en quatre longueurs égales.',
  'perimetres-rectangle-manquant': 'La moitié du périmètre correspond à une longueur et une largeur.',
  'perimetres-triangle-manquant': 'Retire du périmètre les deux mesures connues.',
  'perimetres-parallelogramme-manquant': 'Retire la longueur connue de la moitié du périmètre.',
  'aires-carre': 'Combien de rangées de carrés unités et combien de carrés par rangée ?',
  'aires-rectangle': 'Multiplie la longueur par la largeur. Utilise une unité d’aire.',
  'aires-triangle': 'Deux triangles identiques forment un parallélogramme de même base et de même hauteur.',
  'aires-parallelogramme': 'Repère la hauteur perpendiculaire à la base, puis multiplie ces deux mesures.',
  'aires-carre-manquant': 'Cherche le nombre qui, multiplié par lui-même, donne cette aire.',
  'aires-rectangle-manquant': 'Divise l’aire par la mesure connue.',
  'aires-triangle-manquant': 'Double l’aire avant de diviser par la mesure connue.',
  'aires-parallelogramme-manquant': 'Divise l’aire par la base pour retrouver la hauteur ou par la hauteur pour retrouver la base.',
}

const shapeFacts: Record<string, string> = {
  carré: 'Les quatre côtés ont la même longueur et les quatre angles sont droits.',
  rectangle: 'Les angles sont droits. Ici, les longueurs et les largeurs sont différentes.',
  losange: 'Les quatre côtés sont de même longueur. Ici, les angles ne sont pas droits.',
  parallélogramme: 'Les côtés opposés sont parallèles deux à deux.',
  trapèze: 'On observe une seule paire de côtés parallèles.',
  cercle: 'Tous les points du contour sont à la même distance du centre.',
  ovale: 'Le contour est courbe et la figure est plus allongée dans une direction.',
  pentagone: 'On compte cinq segments sur le contour.',
  triangle: 'Le contour se compose de trois segments.',
  'triangle rectangle': 'Ce triangle a un angle droit.',
  'triangle isocèle': 'Deux côtés de ce triangle sont de même longueur.',
  'triangle équilatéral': 'Les trois côtés du triangle ont la même longueur.',
}

const properties = [
  ['angles', 'Repère chaque endroit où deux côtés se rencontrent et forment un angle.'],
  ['côtés', 'Suis le contour et compte les segments droits.'],
  ['paires de côtés parallèles', 'Prolonge mentalement les côtés. Regroupe ceux qui ne se rencontrent jamais.'],
  ['axes de symétrie', 'Imagine les plis qui superposent exactement les deux moitiés.'],
  ['sommets', 'Marque chaque point où deux côtés se rejoignent.'],
]

function sequenceCalculation({ terms, target }: NonNullable<Question['numberSequence']>, answer: string) {
  const index = terms.findIndex(Boolean)
  const original = exactDecimal(terms[index] ?? '')
  const result = exactDecimal(answer)
  if (!original || !result || index === target) return
  const precision = Math.max(original.precision, result.precision)
  const delta = scaledDecimal(result, precision) - scaledDecimal(original, precision)
  const distance = BigInt(Math.abs(target - index))
  const step = delta / distance
  if (step * distance !== delta) return
  const magnitude = formatDecimal(step < 0n ? -step : step, precision)
  const change = distance === 1n ? magnitude : distance + ' × ' + magnitude
  return terms[index] + (step < 0n ? ' − ' : ' + ') + change + ' = ' + answer
}

/** Complete verified worksheet corrections. Keep the answer and its position
 * when replacing generic distractors. Group steps that share a solution. */
export function mathSupport(q: Question, original?: MathItem) {
  const source = q.origin?.source
  if (!source || q.audio) return
  const { exerciseType: type, page, block, item, part } = source
  const answer = q.choices[q.correct]
  const paired = () => {
    q.group = [page, block, item, type].join('/')
    q.delayed = true
  }
  const help = (hint: string, explanation?: string) => {
    q.hint ||= hint
    if (explanation) q.explanation = explanation
  }
  if (type === 'figures-proprietes' && q.figure && properties[part]) {
    const [name, hint] = properties[part]
    paired()
    q.prompt = 'Combien ' + (/^[ae]/.test(name) ? 'd’' : 'de ') + name + ' possède cette figure ?'
    // The generic decimal generator offers 100 sides or angles. For a circle
    // it can also mix its infinite axes with unrelated word choices.
    const pool = ['0', '1', '2', '3', '4', name === 'axes de symétrie' ? 'Une infinité' : '5']
    const distractors = shuffle(createRng(hash(q.origin!.id)), pool.filter(value => value !== answer))
    if (pool.includes(answer)) q.choices = q.choices.map((_, i) => i === q.correct ? answer : distractors.shift()!)
    const reason = part === 3 && q.figure.type === 'circle'
      ? 'Chaque diamètre est un axe de symétrie du cercle.'
      : part === 2 ? 'Deux côtés parallèles gardent le même écart quand on les prolonge.'
        : part === 3 ? 'Le pli sur un axe de symétrie superpose les deux moitiés.'
          : answer === '0' ? 'Le contour est courbe. Il ne comporte aucun segment.'
            : 'Chaque sommet relie deux côtés et forme un angle.'
    return help(hint, name.charAt(0).toUpperCase() + name.slice(1) + ' · ' + answer + '. ' + reason)
  }
  if (q.figure && (type === 'perimetres-figures' || type === 'perimetres-cotes-manquants')) {
    const shapes: Record<string, string> = { square: 'carre', rectangle: 'rectangle', triangle: 'triangle', parallelogram: 'parallelogramme' }
    const strategy = strategies['perimetres-' + shapes[q.figure.type] + (type === 'perimetres-cotes-manquants' ? '-manquant' : '')]
    if (strategy) return help(strategy)
  }
  if (type === 'tcm-cfr-ex16' && q.figure) paired()
  if (q.figure && q.figure.dims?.bare) {
    if (shapeFacts[answer]) return help('Observe le contour, les longueurs des côtés et les angles.', shapeFacts[answer])
    return help('Repère les côtés égaux, les côtés parallèles et les angles droits.')
  }
  if (q.fractionFigure) {
    const colored = q.fractionFigure.colored
    return help('Compte toutes les parts égales, puis uniquement les parts coloriées.',
      'Parts coloriées · ' + colored.filter(Boolean).length + ' sur ' + colored.length + '.')
  }
  if (q.numberSequence) {
    if (q.numberSequence.terms.filter(t => t == null).length > 1) paired()
    return help('Compare deux termes visibles. Combien de pas les séparent ?', sequenceCalculation(q.numberSequence, answer))
  }
  if (type === 'tcm-csc-ex06' || type === 'tcm-cfr-ex03') {
    paired()
    return help('Vérifie le sens du classement. Compare les nombres et compte les places dans cet ordre.')
  }
  if (type === 'nombres-pair' && /^\d(?:[\d'’\s]*\d)?$/.test(q.prompt)) {
    const digit = q.prompt.slice(-1)
    q.prompt = 'Le nombre ' + q.prompt + ' est-il pair ou impair ?'
    return help('Regarde le chiffre des unités.', 'Le chiffre des unités est ' + digit + '. Un entier est pair si ce chiffre est 0, 2, 4, 6 ou 8.')
  }
  if (type === 'fractions-identifier') {
    return help(strategies[type], q.explanation + ' Le numérateur est au-dessus de la barre. Le dénominateur est au-dessous.')
  }
  if (q.prompt.startsWith('Décompose ')) {
    // The complete decomposition would disclose answers on later turns.
    const label = /pour les (milliers|centaines|dizaines|unités)/.exec(q.prompt)?.[1]
    if (label) {
      const place = { milliers: 1000, centaines: 100, dizaines: 10, unités: 1 }[label]!
      const value = exactDecimal(answer)
      if (value?.precision === 0) return help('Lis les rangs de droite à gauche en commençant par les unités.',
        'Valeur des ' + label + ' · ' + (value.units / BigInt(place)) + ' × ' + place + ' = ' + answer + '.')
    }
  }
  if (type === 'tcm-csc-ex09') {
    const signs: Record<string, string> = { plus: 'On réunit des quantités.', moins: 'On retire une quantité.', égal: 'Les deux écritures désignent la même valeur.' }
    return help('Imagine une opération avec ce symbole. À quoi sert-il ?', signs[answer])
  }
  if (original?.cscTask?.kind === 'problem') {
    const { templateId, a, b, c } = original.cscTask
    const problem = buildCscProblem(templateId, a, b, c)
    if (String(problem.result) === answer) return help('Repère la quantité de départ, les ajouts et les retraits.',
      problem.calculation + '. Résultat · ' + problem.answer + '.')
  }
  if (type === 'tcm-csc-ex10' || type === 'tcm-cfr-ex07') {
    return help(q.prompt.includes('−') ? strategies['soustraction-colonne'] : strategies['addition-colonne'])
  }
  const alias = type === 'tcm-csc-ex07' ? 'nombres-comparer' : type === 'tcm-cfr-ex04' ? 'decimaux-comparer' : type
  if (Object.hasOwn(strategies, alias)) help(strategies[alias])
}
