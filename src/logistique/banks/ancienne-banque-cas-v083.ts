import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats'

type Mouvement = {
  normal: string
  falc: string
  entree: number
  sortie: number
  solde: [reserve: number, qualite: number, bloque: number, total: number]
  calcul?: string
}

const mouvements: Mouvement[] = [
  {
    normal: 'Réceptionnez 5 000 pièces et affectez-les intégralement au stock en assurance qualité. Mettez à jour la fiche.',
    falc: 'Vous recevez 5 000 pièces. Toutes les pièces vont au contrôle qualité. Mettez les nombres à jour.',
    entree: 5000, sortie: 0, solde: [0, 5000, 0, 30000],
  },
  {
    normal: 'Expédiez 2 500 pièces à Julie. Le même jour, Yvan réserve 3 250 pièces. Passez les deux opérations.',
    falc: 'Vous livrez 2 500 pièces à Julie. Yvan réserve 3 250 pièces. Il viendra les chercher plus tard.',
    entree: 0, sortie: 2500, solde: [3250, 5000, 0, 27500],
  },
  {
    normal: 'Expédiez 780 pièces à Sierre et 920 à Martigny. Calculez la sortie totale, puis les soldes.',
    falc: 'Vous livrez 780 pièces à Sierre et 920 à Martigny. Calculez combien de pièces sortent en tout. Notez les nouvelles quantités.',
    entree: 0, sortie: 1700, solde: [3250, 5000, 0, 25800],
    calcul: '780 + 920 = 1 700 pièces expédiées.\n27 500 − 1 700 = 25 800 pièces en stock total.\n25 800 − 3 250 − 5 000 = 17 550 pièces disponibles.',
  },
  {
    normal: 'Le contrôle du premier lot est terminé. Sur 5 000 pièces, 2 000 sont non conformes et passent au stock bloqué. Libérez le solde du lot.',
    falc: 'Le contrôle est terminé. Sur 5 000 pièces, 2 000 sont défectueuses. Mettez ces pièces en stock bloqué. Rendez les autres disponibles.',
    entree: 0, sortie: 0, solde: [3250, 0, 2000, 25800],
  },
  {
    normal: 'Retournez au fournisseur les 2 000 pièces bloquées. Remettez à Yvan les 3 250 pièces qu’il avait réservées.',
    falc: 'Vous renvoyez les 2 000 pièces bloquées au fournisseur. Yvan vient chercher ses 3 250 pièces réservées.',
    entree: 0, sortie: 5250, solde: [0, 0, 0, 20550],
  },
  {
    normal: 'Céline réserve 1 460 pièces. Un autre client achète et emporte 7 500 pièces prises en stock disponible.',
    falc: 'Céline réserve 1 460 pièces. Ensuite, un autre client prend 7 500 pièces disponibles et les emporte.',
    entree: 0, sortie: 7500, solde: [1460, 0, 0, 13050],
  },
  {
    normal: 'Enregistrez une livraison supplémentaire de 10 000 pièces. Le lot entier est placé en assurance qualité.',
    falc: 'Le fournisseur livre 10 000 pièces. Toutes vont au contrôle qualité.',
    entree: 10000, sortie: 0, solde: [1460, 10000, 0, 23050],
  },
  {
    normal: 'Expédiez 3 000 pièces à Céline, dont la totalité des 1 460 qu’elle avait réservées.',
    falc: 'Céline reçoit 3 000 pièces. Les 1 460 pièces qu’elle avait réservées font partie de cette livraison.',
    entree: 0, sortie: 3000, solde: [0, 10000, 0, 20050],
  },
]

const formater = new Intl.NumberFormat('fr-FR')

function questionMouvement({ normal, falc, entree, sortie, solde, calcul }: Mouvement): LogistiqueDocumentQuestion {
  const [reserve, qualite, bloque, total] = solde
  const disponible = total - reserve - qualite - bloque
  const mouvements = [entree, sortie].map((nombre) => formater.format(nombre)).join(' · ')
  const stocks = [reserve, qualite, bloque, disponible, total].map((nombre) => formater.format(nombre)).join(' · ')
  const answer = `Entrée et sortie : ${mouvements}.\nSoldes : ${stocks}.`
  const commun = { prompt: normal, wording: { normal, falc }, points: 2.5, answer }
  return calcul ? { ...commun, kind: 'calcul', calculation: calcul } : commun
}

const introduction = 'Vous tenez la fiche de l’article ZH2O44. Le stock initial comprend 25 000 pièces disponibles et aucun autre solde. Les étapes se suivent. Pour chaque étape, relevez l’entrée et la sortie physiques, puis les cinq soldes dans l’ordre indiqué.'

export const ancienneBanqueFicheDeStockV083: LogistiqueUnit = {
  id: 'log-312-cas-fiche-de-stock-pdf-0595-v083', module: '312', revision: 'ancienne-banque-v083',
  approvedFor: deuxDiplomes, kind: 'situation', prompt: introduction, answer: '',
  wording: {
    normal: introduction,
    falc: 'Vous gérez l’article ZH2O44. Au début, 25 000 pièces sont disponibles. Les autres soldes sont à 0. À chaque étape, écrivez les entrées et sorties réelles, puis les cinq soldes dans l’ordre du tableau.',
  },
  table: {
    presentation: 'cas-mixte', title: 'Fiche de stock ZH2O44', supportOnce: true,
    headers: ['Quoi noter', 'Dans quel ordre'],
    rows: [
      ['Mouvements physiques', 'Entrée, puis sortie. Un changement de statut reste dans le dépôt.'],
      ['Soldes en pièces', 'Réservé, en contrôle qualité (AQ), bloqué, disponible, total.'],
    ],
    questions: mouvements.map(questionMouvement),
  },
}
