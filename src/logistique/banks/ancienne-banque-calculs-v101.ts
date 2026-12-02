import type { LogistiqueDocumentQuestion } from '../tables'
import { etapeEvaluee } from './ancienne-banque-formats'
import { selectionner } from './ancienne-banque-formats-v098'
import { activite } from './ancienne-banque-formats-v101'

export function nombre(valeur: number, decimales = 2) {
  return new Intl.NumberFormat('fr-CH', { minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(valeur)
}

export function etapeCalcul(normal: string, falc: string, calculation: string, answer: string,
  demarche = 'la démarche et les unités', resultat = 'le résultat avec l’unité'): LogistiqueDocumentQuestion {
  return { ...etapeEvaluee('appliquer', normal, falc, answer, [1, demarche], [1, resultat]), kind: 'calcul', calculation }
}

const convives = 213
type Ingredient = {
  article: string
  dose: number
  uniteDose: 'g' | 'cL'
  uniteTotale: 'kg' | 'L'
  conditionnement: number
  prix: number
  perte: number
}
const menuA: Ingredient[] = [
  { article: 'steak', dose: 265, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 1, prix: 37.90, perte: 0 },
  { article: 'laitue', dose: 94, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 0.25, prix: 2.20, perte: 0.14 },
  { article: 'vinaigrette', dose: 2.2, uniteDose: 'cL', uniteTotale: 'L', conditionnement: 2.5, prix: 7.95, perte: 0 },
  { article: 'pain', dose: 145, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 1, prix: 5.70, perte: 0 },
]
const menuB: Ingredient[] = [
  { article: 'steak', dose: 260, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 1, prix: 35.80, perte: 0 },
  { article: 'laitue', dose: 90, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 0.20, prix: 2.35, perte: 0.17 },
  { article: 'vinaigrette', dose: 1.9, uniteDose: 'cL', uniteTotale: 'L', conditionnement: 1.5, prix: 6.80, perte: 0 },
  { article: 'pain', dose: 125, uniteDose: 'g', uniteTotale: 'kg', conditionnement: 1, prix: 6.30, perte: 0 },
]

function coutIngredient({ dose, uniteDose, prix, conditionnement, perte }: Ingredient) {
  const conversion = uniteDose === 'g' ? 1000 : 100
  const quantite = dose * convives / conversion / (1 - perte)
  return { conversion, quantite, cout: quantite * prix / conditionnement }
}

function etapesMenu(nom: 'A' | 'B', ingredients: Ingredient[]): LogistiqueDocumentQuestion[] {
  const coutTotal = ingredients.reduce((total, ingredient) => total + coutIngredient(ingredient).cout, 0)
  return [
    ...ingredients.map((ingredient) => {
      const { article, dose, uniteDose, uniteTotale, prix, conditionnement, perte } = ingredient
      const { conversion, quantite, cout } = coutIngredient(ingredient)
      const doseLue = nombre(dose, uniteDose === 'g' ? 0 : 1)
      const taille = `${nombre(conditionnement, conditionnement === 1 ? 0 : 2)} ${uniteTotale}`
      const perteLue = perte ? ` Perte de ${nombre(perte * 100, 0)} % de la quantité brute.` : ''
      const calculPerte = perte ? ` ÷ ${nombre(1 - perte)}` : ''
      return etapeCalcul(
        `Menu ${nom} · ${article}. Pour 213 personnes : ${doseLue} ${uniteDose} par portion, CHF ${nombre(prix)} pour ${taille}.${perteLue} Calculez quantité brute et coût au prorata.`,
        `Menu ${nom} · ${article}. Il faut ${doseLue} ${uniteDose} par personne. Vous servez 213 personnes. ${taille} coûte CHF ${nombre(prix)}.${perteLue} Calculez la quantité totale et son prix.`,
        `Quantité = 213 × ${doseLue} ÷ ${conversion}${calculPerte}. Coût = quantité brute × ${nombre(prix)} ÷ ${nombre(conditionnement)}.`,
        `${nombre(quantite)} ${uniteTotale} et CHF ${nombre(cout)}.`,
        'la quantité brute et sa démarche', 'le coût au prorata et sa démarche')
    }),
    etapeCalcul(`Menu ${nom}. Calculez le coût total puis le coût par assiette. Arrondissez les résultats au centime.`,
      `Menu ${nom}. Additionnez les quatre coûts. Divisez par 213. Donnez le total et le coût d’une assiette au centime.`,
      `Addition des quatre coûts calculés avant arrondi, puis division du total par 213.`,
      `Total CHF ${nombre(coutTotal)}. Une assiette coûte CHF ${nombre(coutTotal / convives)}.`,
      'l’addition des coûts', 'le coût par assiette arrondi au centime'),
  ]
}

export const casRepasV101 = activite(2380, '308', 'chiffrer-les-menus', 'Préparer 213 repas pour la manifestation',
  'Comparez le coût matière de deux menus pour 213 personnes. Travaillez au prorata et arrondissez les résultats au centime.',
  'Comparez deux menus pour 213 personnes. Calculez le coût de ce que vous utilisez. Arrondissez à la fin.',
  ['Quantités', 'Arrondis'], [['Au prorata des quantités brutes', 'Gardez les valeurs avant arrondi pour les totaux.']], [
    selectionner('appliquer', 'Perte de 14 %. Quel calcul donne la quantité brute ?',
      'Il reste 86 % après la perte. Comment calculez-vous la quantité de départ ?',
      'Quantité nette ÷ 0,86.', ['Quantité nette × 0,86.', 'Quantité nette + 14 g.']),
    ...etapesMenu('A', menuA),
    ...etapesMenu('B', menuB),
  ])

type Livraison = {
  camionDiametre: number
  longueur: number
  siloHauteur: number
  fraction: number
  fractionLue: string
  masseVolumique: number
  pains: number
  farineKg: number
}

function etapesSilo(nom: 'A' | 'B', livraison: Livraison): LogistiqueDocumentQuestion[] {
  const { camionDiametre: d, longueur, siloHauteur, fraction, fractionLue, masseVolumique, pains, farineKg } = livraison
  const silo = Math.PI * 4 ** 2 * siloHauteur
  const camion = Math.PI * (d / 2) ** 2 * longueur
  const restant = silo * (1 - fraction)
  const apres = silo * fraction + camion
  const masseApres = apres * masseVolumique
  const parJour = pains * farineKg / 1000
  return [
    etapeCalcul(`Livraison ${nom}. Silo Ø 8 m, haut de ${siloHauteur} m, rempli à ${fractionLue}. Camion plein Ø ${nombre(d, 1)} m, long de ${nombre(longueur, 1)} m. Comparez les volumes utiles.`,
      `Livraison ${nom}. Le silo fait 8 m de diamètre et ${siloHauteur} m de haut. Il est rempli à ${fractionLue}. Camion plein : diamètre ${nombre(d, 1)} m, longueur ${nombre(longueur, 1)} m. Tout tient-il dans le silo ? Montrez le calcul.`,
      `Silo : π × 4² × ${siloHauteur} = ${nombre(silo)} m³. Disponible : silo × (1 − ${fractionLue}), soit ${nombre(restant)} m³. Camion : π × (${nombre(d, 1)} ÷ 2)² × ${nombre(longueur, 1)} = ${nombre(camion)} m³.`,
      `Oui. ${nombre(camion)} m³ à livrer pour ${nombre(restant)} m³ libres.`,
      'les deux volumes comparés', 'la décision fondée sur les volumes'),
    etapeCalcul(`Livraison ${nom}. Calculez le pourcentage de remplissage après livraison complète.`,
      `Livraison ${nom}. Tout le camion a été vidé. Quel pourcentage du silo est rempli ?`,
      `Volume après livraison : volume initial + camion = ${nombre(apres)} m³. Diviser par la capacité de ${nombre(silo)} m³ et multiplier par 100.`,
      `Silo rempli à ${nombre(100 * apres / silo)} %.`),
    etapeCalcul(`Livraison ${nom}. Silo plein, farine à ${nombre(masseVolumique)} t/m³. Calculez la masse de farine par pied, avec quatre pieds équilibrés. Ignorez la tare du silo.`,
      `Livraison ${nom}. Le silo est plein pour ce calcul. Un m³ de farine pèse ${nombre(masseVolumique)} t. Répartissez la masse de farine sur quatre pieds de façon égale.`,
      `${nombre(silo)} × ${nombre(masseVolumique)} ÷ 4 = ${nombre(silo * masseVolumique / 4)} t par pied, pour la farine seule.`,
      `${nombre(silo * masseVolumique / 4)} t de farine par pied dans ce modèle.`),
    etapeCalcul(`Livraison ${nom}. Le silo contient ${nombre(apres)} m³ après livraison. Farine à ${nombre(masseVolumique)} t/m³. Besoin : ${nombre(pains, 0)} pains par jour à ${nombre(farineKg, 2)} kg par pain. Calculez l’autonomie en jours.`,
      `Livraison ${nom}. Après la livraison, il y a ${nombre(apres)} m³ de farine. Un m³ pèse ${nombre(masseVolumique)} t. Chaque jour, on fabrique ${nombre(pains, 0)} pains. Il faut ${nombre(farineKg, 2)} kg par pain. Pour combien de jours suffit la farine ?`,
      `Réserve après livraison : ${nombre(masseApres)} t. Besoin journalier : ${nombre(pains, 0)} × ${nombre(farineKg)} ÷ 1 000 = ${nombre(parJour)} t. Autonomie = réserve ÷ besoin journalier.`,
      `${nombre(masseApres / parJour)} jours théoriques, soit ${Math.floor(masseApres / parJour)} jours complets.`),
  ]
}

export const casSilosV101 = activite(2385, '408', 'capacite-des-silos', 'Gérer la réserve de farine',
  'Comparez deux variantes de livraison. Le silo et la citerne sont assimilés à des cylindres.',
  'Vous comparez deux livraisons de farine. Pour le calcul, le silo et la citerne ont une forme de cylindre.',
  ['Modèle de calcul', 'Arrondi'], [['Cylindre de volume π × rayon² × hauteur', 'Arrondissez à deux décimales à la fin.']], [
    selectionner('appliquer', 'Pour savoir si la livraison tient dans le silo, quelle capacité comparez-vous au volume livré ?',
      'Quel volume comparez-vous au volume du camion ?', 'L’espace encore libre dans le silo.',
      ['Le volume déjà occupé.', 'La capacité totale du silo.']),
    ...etapesSilo('A', { camionDiametre: 2.6, longueur: 12.5, siloHauteur: 12, fraction: 0.75,
      fractionLue: '3/4', masseVolumique: 0.80, pains: 16000, farineKg: 0.8 }),
    ...etapesSilo('B', { camionDiametre: 3.1, longueur: 10.5, siloHauteur: 14, fraction: 2/3,
      fractionLue: '2/3', masseVolumique: 0.85, pains: 17000, farineKg: 0.75 }),
  ])
