import type { LogistiqueUnit } from '../approved-banks'
import { deuxDiplomes } from './ancienne-banque-formats'

const intro = 'Comparez les deux livraisons à l’aller. Le temps coûte CHF 30/h et la voiture CHF 0,70/km.'

export const ancienneBanqueTourneesV086: LogistiqueUnit = {
  id: 'log-605-cas-cout-tournees-pdf-0848-v086',
  module: '605', revision: 'ancienne-banque-v086', approvedFor: deuxDiplomes,
  kind: 'situation', prompt: intro, answer: '',
  wording: {
    normal: intro,
    falc: 'Comptez seulement l’aller. Une heure de travail coûte CHF 30. Un kilomètre en voiture coûte CHF 0,70.',
  },
  table: {
    presentation: 'cas-mixte', supportOnce: true, title: 'Une livraison à l’immeuble et une à la ferme',
    headers: ['Immeuble de 30 appartements', 'Ferme Au Bonheur'],
    rows: [
      ['20 min à pied', '30 min en voiture, 50 km'],
    ],
    questions: [
      {
        prompt: 'Immeuble. En CHF, 15 lettres à 1, 26 à 0,85, 6 grands formats à 2,20 et 30 journaux à 0,35. Ajoutez 1 prospectus issu d’un lot de 2 000 facturé 220. Calculez les recettes et le coût du trajet.',
        wording: {
          normal: 'Immeuble. En CHF, 15 lettres à 1, 26 à 0,85, 6 grands formats à 2,20 et 30 journaux à 0,35. Ajoutez 1 prospectus issu d’un lot de 2 000 facturé 220. Calculez les recettes et le coût du trajet.',
          falc: 'Les tarifs sont en francs. Comptez 15 lettres à 1, 26 à 0,85, 6 grands formats à 2,20 et 30 journaux à 0,35. Ajoutez un prospectus du lot de 2 000 payé 220. Calculez les recettes et le coût du trajet.',
        },
        points: 2,
        answer: 'Recettes CHF 60,91. Coût du temps CHF 10.',
      },
      {
        kind: 'calcul',
        prompt: 'À la ferme, les recettes sont de CHF 1 pour la lettre, CHF 0,35 pour le journal et CHF 4 pour le colis. Calculez les recettes et le coût du trajet.',
        wording: {
          normal: 'À la ferme, les recettes sont de CHF 1 pour la lettre, CHF 0,35 pour le journal et CHF 4 pour le colis. Calculez les recettes et le coût du trajet.',
          falc: 'Pour la ferme, la lettre rapporte CHF 1, le journal CHF 0,35 et le colis CHF 4. Calculez les recettes, puis le coût du temps et de la voiture.',
        },
        points: 2,
        calculation: '1 + 0,35 + 4 = CHF 5,35 de recettes.\n30 × 30 ÷ 60 = CHF 15 de temps.\n50 × 0,70 = CHF 35 de voiture.\n15 + 35 = CHF 50 de coût.',
        answer: 'Recettes CHF 5,35. Coût CHF 50.',
      },
      {
        prompt: 'Pour chaque livraison, retranchez le coût du montant des recettes. Comparez les résultats dans ce modèle.',
        wording: {
          normal: 'Pour chaque livraison, retranchez le coût du montant des recettes. Comparez les résultats dans ce modèle.',
          falc: 'Pour chaque livraison, faites recettes moins coût. Laquelle laisse un montant positif ?',
        },
        points: 2,
        answer: 'Immeuble : CHF 50,91. Ferme : −CHF 44,65. Le trajet de la ferme est plus coûteux et ses recettes ne couvrent pas les frais retenus dans l’exercice.',
      },
    ],
  },
}
