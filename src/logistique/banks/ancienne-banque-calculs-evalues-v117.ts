import type { LogistiqueUnit } from '../approved-banks'
import { questionEvaluee, type CritereHistorique } from './ancienne-banque-formats'

type Calcul = Extract<LogistiqueUnit, { kind: 'maths' }>

const conversionsEnTableau = new Set([213, 231, 232, 233])
const calculsEnPlusieursEtapes: Readonly<Partial<Record<number, readonly CritereHistorique[]>>> = {
  36: [[1, 'la méthode de calcul des frais de transport'], [1, 'les frais de 1 266 CHF'], [1, 'le prix hors transport de 40 934 CHF']],
  38: [[1, 'le surcoût de 35 CHF'], [1, 'le rapport entre le surcoût et le tarif initial'], [1, 'le résultat de 466,67 %']],
  40: [[1, 'le coût d’achat total'], [1, 'la valeur d’achat des sacs perdus'], [1, 'le nombre de sacs encore vendables'], [1, 'le prix minimal arrondi au centime supérieur']],
  85: [[1, 'le rapport entre la marge et le coût d’achat du format 9 × 13'], [1, 'son taux de 13,64 %'],
    [1, 'le rapport entre la marge et le coût d’achat du format 10 × 15'], [1, 'son taux de 27,27 %']],
  167: [[1, 'le calcul de 13,65 gallons sur 350 km'], [1, 'la conversion en litres'], [1, 'le résultat de 51,73 l']],
  169: [[1, 'le lien entre la masse nette et les 89 % de masse brute'], [1, 'le calcul de la tare maximale'], [1, 'le résultat de 98,87 g sans dépasser la limite']],
  185: [[1, 'les conversions en centimètres'], [1, 'l’addition des trois longueurs'], [1, 'le résultat de 721 cm']],
  186: [[1, 'les conversions en décimètres'], [1, 'la soustraction des deux ventes'], [1, 'la longueur restante de 9 880 dm']],
  188: [[1, 'la conversion de la longueur et de la largeur'], [1, 'la conversion de l’épaisseur nominale'],
    [1, 'la conclusion sur la longueur et la largeur'], [1, 'l’écart d’épaisseur de 0,51 cm dans le bon sens']],
  204: [[1, 'la conversion des pouces en centimètres'], [1, 'la conversion des centimètres en millimètres'], [1, 'le résultat de 431,8 mm']],
  206: [[1, 'la conversion des pouces en centimètres'], [1, 'la conversion des centimètres en décimètres'], [1, 'le résultat de 5,588 dm']],
  221: [[1, 'le calcul de la tare'], [1, 'le résultat de 468 kg'], [1, 'la masse nette de 4 732 kg']],
  225: [[1, 'la conversion du prix du baril et son résultat'], [1, 'la mise en proportion pour 100 l'], [1, 'le prix de 76,14 CHF pour 100 l']],
  228: [[1, 'le nombre de grosses dans le lot'], [1, 'la conversion en crayons'], [1, 'le résultat de 259 200 crayons']],
  434: [[1, 'les dimensions mises en mètres'], [1, 'le calcul du volume des six caisses'], [1, 'le résultat arrondi en m³']],
  450: [[1, 'les dimensions mises en décimètres'], [1, 'le calcul du volume des cinq caisses'], [1, 'le résultat arrondi en dm³']],
  464: [[1, 'le choix des productions des années 2008 à 2010'], [1, 'le total de 17 687 t'],
    [1, 'la valorisation au prix indiqué'], [1, 'le résultat de 3 318 081,20 EUR']],
  563: [[1, 'la conversion de la lisse et du jeu'], [1, 'le pas de 1,69 m'],
    [1, 'la division de la hauteur utile par le pas'], [1, 'le résultat de quatre niveaux entiers']],
  621: [[1, 'la diminution du stock en assurance qualité'], [1, 'l’augmentation du stock disponible'], [1, 'le stock total inchangé']],
  622: [[1, 'la diminution du stock en assurance qualité'], [1, 'l’augmentation du stock bloqué'],
    [1, 'le stock disponible inchangé'], [1, 'le stock total inchangé']],
  680: [[4, 'chaque ligne, 0,5 point pour la démarche et 0,5 point pour le résultat']],
  941: [[1, 'le calcul du rapport longueur sur largeur'], [1, 'le rapport 3:2'], [1, 'un avantage pertinent pour l’occupation ou la combinaison des emballages']],
  942: [[1, 'le rapport sur les longueurs'], [1, 'le rapport sur les largeurs'], [1, 'la conclusion de proportionnalité et le facteur 1,435']],
}

export function evaluerCalculHistoriqueV117(unit: Calcul, reference: number): Calcul {
  if (conversionsEnTableau.has(reference)) {
    const cellules = unit.table!.rows.length
    return questionEvaluee(unit, 'appliquer', [cellules / 2, 'les conversions correctes dans l’unité demandée, 0,5 point par ligne'])
  }
  const corrige = reference === 680 ? {
    ...unit,
    table: unit.table && { ...unit.table, rowCalculations: true as const },
    calculation: [
      '15 × 312 = 4 680 positions par jour.',
      '4 680 × 6 = 28 080 positions en six jours.',
      '8,5 h × 0,13 = 1,105 h par personne, soit 66,3 min.',
      '1,105 × 15 = 16,575 h de prélèvement quotidien pour l’équipe.',
    ].join('\n'),
  } : unit
  const niveau = [188, 941, 942].includes(reference) ? 'analyser' : 'appliquer'
  return questionEvaluee(corrige, niveau, ...(calculsEnPlusieursEtapes[reference] ?? [
    [1, 'la démarche ou la conversion correcte'], [1, 'le résultat dans l’unité demandée'],
  ]))
}
