import { fmt } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

const TABLE = 'proportion-tableaux'
const SITUATION = 'proportion-reconnaitre'
export const proportionWorksheetVariants = {
  [TABLE]: { completer: 'Compléter le tableau', facteur: 'Trouver le facteur', verifier: 'Vérifier la proportionnalité' },
  'proportion-problemes': { melange: 'Problèmes mélangés', proportion: 'Proportions', pourcentage: 'Pourcentages' },
} as const

export const proportionWorksheetTypes: ExerciseType[] = [{
  id: TABLE, topic: 'proportionnalite', label: 'Tableaux de proportionnalité', visual: 'texte',
  description: 'Compléter des cases, calculer le coefficient et vérifier une relation.',
  instruction: 'Lisez chaque tableau et répondez à la question.',
  preferredCount: 4, preferredColumns: 2, supportsNumberRange: false,
}, {
  id: SITUATION, topic: 'proportionnalite', label: 'Reconnaître une situation proportionnelle', visual: 'texte',
  description: 'Chercher un facteur constant ou donner un contre-exemple.',
  instruction: 'Dites si les deux grandeurs sont proportionnelles et justifiez.',
  preferredCount: 4, preferredColumns: 2, supportsNumberRange: false,
}]

type Values = { a: number; b: number; k: number; rate: number }
type Template = (values: Values) => readonly [prompt: string, answer: string]

const proportions: readonly Template[] = [
  ({ a, b, k }) => [`${a} cahiers coûtent ${fmt(a * k / 2)} CHF. Combien coûtent ${b} cahiers identiques ?`, `${fmt(b * k / 2)} CHF`],
  ({ a, b, k }) => [`Une recette pour ${a} personnes demande ${a * k * 20} g de riz. Quelle quantité pour ${b} personnes ?`, `${b * k * 20} g`],
  ({ a, b, k }) => [`À débit constant, un robinet remplit ${a * k} L en ${a} min. Combien de temps pour ${b * k} L ?`, `${b} min`],
  ({ a, b, k }) => [`Dans un agrandissement, un côté de ${a} cm devient ${a * k} cm. Quelle était la longueur d’un côté qui mesure maintenant ${b * k} cm ?`, `${b} cm`],
  ({ a, b, k }) => [`Une personne compte ${a * k} pulsations en ${a * 5} s. Si le rythme reste constant, combien de pulsations compte-t-elle en ${b * 5} s ?`, `${b * k} pulsations`],
  ({ a, b, k }) => [`Un plan est à l’échelle 1 : ${k * 1000}. Deux lieux y sont séparés de ${a + b} cm. Quelle distance réelle les sépare en mètres ?`, `${(a + b) * k * 10} m`],
  ({ a, b, k }) => [`${a} cartes bleues valent ${2 * a} cartes vertes. ${b} cartes vertes valent ${b * k} points. Combien de points valent ${b} cartes bleues ?`, `${2 * b * k} points`],
  ({ a, b, k }) => [`Une machine produit ${k * a} pièces en ${a} minutes. Elle fonctionne ${b} minutes, s’arrête ${a} minutes, puis fonctionne encore ${a} minutes. Combien de pièces produit-elle ?`, `${k * (a + b)} pièces`],
  ({ b }) => [`Dans le tableau arrondi, 82 pieds correspondent à 25 mètres. Convertissez ${82 * b} pieds avec le même coefficient.`, `${25 * b} mètres`],
  ({ a, b, k }) => [`Un lot de ${a * 100} g coûte ${fmt(a * k / 2)} CHF. Quel est le prix au kilogramme ? Quelle masse peut-on acheter pour ${fmt(b * k / 2)} CHF ?`, `${5 * k} CHF/kg et ${b * 100} g.`],
  ({ a, b, k }) => [`Un artisan couvre ${a * k} m² en ${a * 15} minutes. Combien de minutes lui faut-il pour couvrir ${b * k} m² au même rythme ?`, `${b * 15} minutes.`],
  ({ a, b, k }) => [`Deux personnes ont joué ${a} et ${b} minutes. Ils partagent ${k * (a + b)} CHF proportionnellement à leur durée de jeu. Quelle est la part de chacun ?`, `${k * a} CHF et ${k * b} CHF.`],
  ({ a, b, k }) => [`Le magasin A propose ${a} unités pour ${a * k} CHF. Le magasin B propose ${b} unités pour ${b * (k + 1)} CHF. Quelle offre est la moins chère par unité ?`, `A. ${k} CHF par unité contre ${k + 1} CHF.`],
  ({ a, b, k }) => [`Une recette pour ${a} personnes utilise ${a * k * 10} g de farine, ${a * 20} g de sucre et ${a * 50} mL de lait. Quelles quantités faut-il pour ${b} personnes ?`, `${b * k * 10} g de farine, ${b * 20} g de sucre et ${b * 50} mL de lait.`],
  ({ a, b, k }) => [`Dans le bureau A, ${a} CHF donnent ${a * k} unités de monnaie. Dans le bureau B, ${b} CHF donnent ${b * k - 1} unités. Quel bureau offre le meilleur change par franc ?`, `A. ${k} unités par franc, contre moins de ${k} au bureau B.`],
]

const percentages: readonly Template[] = [
  ({ a, rate }) => [`Un article coûte ${a * 20} CHF. Il bénéficie d’une remise de ${rate} %. Quel est le prix réduit ?`, `${fmt(a * 20 * (100 - rate) / 100)} CHF`],
  ({ a, rate }) => [`Une association comptait ${a * 20} membres. Le nombre augmente de ${rate} %. Quel est le nouvel effectif ?`, `${a * (100 + rate) / 5} membres`],
  ({ a, rate }) => [`Sur ${a * 20} élèves, ${a * rate / 5} viennent à vélo. Quel pourcentage représente ce groupe ?`, `${rate} %`],
  ({ a, rate }) => [`Un abonnement coûte ${fmt(a * (100 - rate) / 5)} CHF après remise de ${rate} %. Quel était son prix initial ?`, `${a * 20} CHF`],
  ({ a, rate }) => [`Un prix de ${a * 100} CHF augmente de ${rate} %, puis baisse de ${rate} %. Quel est le prix final ?`, `${fmt(a * (100 + rate) * (100 - rate) / 100)} CHF`],
  ({ a, rate }) => [`Dans un groupe de ${a * 20} personnes, ${rate} % ont choisi l’option A. Combien ont choisi une autre option ?`, `${a * (100 - rate) / 5} personnes`],
]

const situations: readonly Template[] = [
  ({ k }) => [`Un cinéma vend chaque billet au prix de ${k} CHF. Le prix total est-il proportionnel au nombre de billets ?`, `Oui. Chaque quantité de billets est multipliée par ${k}.`],
  ({ k, a }) => [`Un taxi facture ${a} CHF pour la prise en charge et ${k} CHF par km. Le prix est-il proportionnel à la distance ?`, `Non. À 0 km, le prix est déjà ${a} CHF.`],
  ({ a }) => [`Un carré a un côté de ${a} cm. On double le côté. L’aire est-elle proportionnelle à la longueur du côté ?`, `Non. Doubler le côté multiplie l’aire par 4.`],
  ({ k }) => [`Un marcheur parcourt ${k} km chaque heure à vitesse constante. La distance totale est-elle proportionnelle au temps de marche ?`, `Oui. Le facteur est ${k} km par heure.`],
  ({ a }) => [`Sam a ${a} années de plus que Lou. L’âge de Sam est-il proportionnel à celui de Lou ?`, `Non. La différence est constante, à savoir ${a} ans.`],
  ({ a, b }) => [`Un gâteau est réparti en ${a} parts égales. Un second gâteau identique est réparti en ${a * b} parts. La taille d’une part est-elle proportionnelle au nombre de parts ?`, `Non. Multiplier le nombre de parts par ${b} divise leur taille par ${b}.`],
]

export function tryGenerateProportionWorksheet(type: string, count: number, rng: Rng, variant?: string, customRange?: boolean): MathItem[] | undefined {
  if (type === TABLE) return Array.from({ length: count }, (_, i) => {
    const coefficient = pick(rng, [0.5, 1.5, 2, 2.5, 3, 4, 5])
    const inputs = [1, 3, 5, 8].map((value, j) => value + int(rng, 0, j === 0 ? 0 : 1))
    const error = variant === 'verifier' && i % 2 === 1
    const hidden = variant === 'facteur' || variant === 'verifier' ? [] : shuffle(rng, [0, 1, 2, 3]).slice(0, 2)
    const pairs = inputs.map((x, j) => ({ x, y: x * coefficient + (error && j === 2 ? 1 : 0), hidden: hidden[0] === j, hiddenX: hidden[1] === j }))
    const prompt = variant === 'verifier' ? 'Ce tableau est-il proportionnel ? Justifiez.'
      : variant === 'facteur' ? 'Quel est le coefficient de proportionnalité de x vers y ?' : 'Complétez les cases vides puis indiquez le coefficient.'
    const answer = error ? `Non. Pour x = ${inputs[2]}, il faudrait y = ${fmt(inputs[2]! * coefficient)}.`
      : `${variant === 'verifier' ? 'Oui. ' : ''}Coefficient : ${fmt(coefficient)}.`
    return { layout: 'text', prompt, answer, functionPairs: pairs }
  })
  const templates = type === SITUATION ? situations : type === 'proportion-problemes' && !customRange
    ? variant === 'proportion' ? proportions : variant === 'pourcentage' ? percentages : [...proportions, ...percentages] : undefined
  if (!templates) return undefined
  const order = shuffle(rng, templates)
  return Array.from({ length: count }, (_, i) => {
    const a = int(rng, 3, 9), b = a + int(rng, 2, 6), k = int(rng, 2, 9), rate = pick(rng, [5, 10, 15, 20, 25, 30, 35, 40, 50])
    const [prompt, answer] = order[i % order.length]!({ a, b, k, rate })
    return { layout: 'text', prompt, answer, responseAnswer: answer }
  })
}
