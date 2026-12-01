import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion } from '../tables'
import { deuxDiplomes } from './ancienne-banque-formats'

type Mouvement = {
  entree?: number
  sortie?: number
  reserve?: number
  qualite?: number
  bloque?: number
}

const mouvements: Mouvement[] = [
  { entree: 5800, qualite: 5800 },
  { sortie: 1000, reserve: 100, qualite: -5800, bloque: 800 },
  { entree: 2000, sortie: 7700, reserve: -100 },
  { sortie: 3100, bloque: 450 },
  { sortie: 8600 },
  { entree: 9000, reserve: 4000, qualite: 9000 },
  { sortie: 6500, reserve: -2000, bloque: -1050 },
  { sortie: 4200, qualite: -9000 },
  { sortie: 6000, reserve: 650 },
  { entree: 21300, sortie: 4300, reserve: -2000, qualite: 14600 },
  { sortie: 1000, reserve: -650 },
  { sortie: 8400, qualite: -14600 },
  { entree: 10500, sortie: 4600, bloque: 500 },
  { sortie: 7200, reserve: 300 },
]

const nombre = new Intl.NumberFormat('fr-FR')
function quantite(valeur: number) {
  return nombre.format(valeur).replace('-', '−')
}

function questionsMouvements(): LogistiqueDocumentQuestion[] {
  let total = 25000
  let reserve = 0
  let qualite = 0
  let bloque = 0
  return mouvements.map((mouvement, index) => {
    const avant = total
    total += (mouvement.entree ?? 0) - (mouvement.sortie ?? 0)
    reserve += mouvement.reserve ?? 0
    qualite += mouvement.qualite ?? 0
    bloque += mouvement.bloque ?? 0
    const disponible = total - reserve - qualite - bloque
    const etape = index + 2
    const changements = [
      ['Entrée', mouvement.entree], ['Sortie', mouvement.sortie], ['Réservé', mouvement.reserve],
      ['Contrôle qualité', mouvement.qualite], ['Bloqué', mouvement.bloque],
    ].flatMap(([nom, valeur]) => typeof valeur === 'number'
      ? [`${nom} ${valeur > 0 && nom !== 'Entrée' && nom !== 'Sortie' ? '+' : ''}${quantite(valeur)}`]
      : [])
    const donnees = changements.join(' · ')
    const normal = `Ligne ${etape}. Actualisez le disponible et le total après enregistrement. ${donnees}.`
    const falc = `Ligne ${etape}. ${donnees}. Notez le disponible et le total.`
    const question = {
      prompt: normal, wording: { normal, falc }, points: 1,
      answer: `Disponible ${quantite(disponible)} pièces. Total ${quantite(total)} pièces.`,
    }
    if (etape !== 4) return question
    const calculation = `${quantite(avant)} + ${quantite(mouvement.entree ?? 0)} − ${quantite(mouvement.sortie ?? 0)} = ${quantite(total)} pièces en stock total.\n${quantite(total)} − ${quantite(reserve)} − ${quantite(qualite)} − ${quantite(bloque)} = ${quantite(disponible)} pièces disponibles.`
    return { ...question, kind: 'calcul', calculation }
  })
}

const introduction = 'Actualisez le disponible et le total de l’article ZH2O44 après chaque mouvement. Les variations sont en pièces.'

export const ancienneBanqueLedgerV084: LogistiqueUnit = {
  id: 'log-312-cas-registre-stock-pdf-0630-v084', module: '312', revision: 'ancienne-banque-v084',
  kind: 'situation', approvedFor: deuxDiplomes, answer: '', prompt: introduction,
  wording: {
    normal: introduction,
    falc: 'Vous gérez le stock ZH2O44. Lisez les lignes dans l’ordre. Le signe + ajoute des pièces. Le signe − en retire.',
  },
  table: {
    presentation: 'cas-mixte', supportOnce: true, title: 'Registre de mouvements ZH2O44',
    headers: ['Repère', 'Règle ou valeur'],
    rows: [
      ['Ligne 1', '25 000 pièces disponibles et au total. Autres soldes à zéro.'],
      ['Total', 'Ancien total + entrées − sorties physiques.'],
      ['Disponible', 'Total − réservé − contrôle qualité − bloqué.'],
    ],
    questions: questionsMouvements(),
  },
}
