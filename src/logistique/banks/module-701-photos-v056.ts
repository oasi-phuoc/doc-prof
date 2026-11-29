import type { ModulePhotoSet } from './module-photos'

export const inventoryPhotos: readonly ModulePhotoSet[] = [{
  module: '701', scope: 'commun', glossaryRevision: '701-glossaire-illustre-v007',
  photos: {
    'stock-theorique': ['Stock théorique', 'Un relevé dans le système indique la quantité attendue d’un article.',
      'Les mouvements enregistrés déterminent la quantité attendue. Le comptage donne la quantité physique.'],
    'date-cloture': ['Date de clôture', 'Une date repérée dans un calendrier apparaît à côté du dossier de clôture.',
      'À cette date, l’entreprise arrête les comptes de la période.'],
    'inventaire-tournant': ['Inventaire tournant', 'Une personne compte les stocks d’une seule zone de l’entrepôt.',
      'On répartit le comptage entre les zones ou les articles selon un calendrier.'],
    'inventaire-sondage': ['Inventaire par sondage', 'Une personne met de côté des unités pour constituer un échantillon.',
      'On estime le stock à partir d’un échantillon choisi avec une méthode justifiée.'],
    'ecart-inventaire': ["Écart d'inventaire", 'La quantité comptée diffère de la quantité inscrite sur le relevé.',
      'On compare le stock physique et le stock théorique pour repérer un écart.'],
    recomptage: ['Recomptage', 'Une personne recompte les unités et utilise une deuxième feuille de relevé.',
      'Le deuxième comptage vérifie le premier résultat.'],
    'unite-comptage': ['Unité de comptage', 'Une personne mesure une longueur sur un rouleau à l’aide d’un ruban gradué.',
      'Le relevé indique l’unité utilisée, par exemple le mètre ou la pièce.'],
    'terminal-mobile': ['Terminal mobile', 'Un terminal portable permet de saisir le relevé à côté d’un article.',
      'On peut enregistrer le comptage au même endroit que les articles.'],
    justificatif: ['Justificatif', 'Une pièce est jointe au dossier d’un écart d’inventaire.',
      'Le justificatif permet de retrouver la raison d’un mouvement ou d’une correction.'],
  },
  course: [
    ['1.2.1 À date fixe (jour de clôture)', 'Compter à la date prévue', 'date-cloture'],
    ['1.2.2 Permanent (tournant)', 'Répartir le comptage dans le temps', 'inventaire-tournant'],
    ['1.2.3 Par sondage à jour fixe', 'Choisir un échantillon', 'inventaire-sondage'],
    ['1.3 Déroulement', 'Mesurer et saisir les relevés', 'unite-comptage', 'terminal-mobile'],
    ['1.4 Évaluation', 'Comparer les comptes et les articles', 'stock-theorique', 'ecart-inventaire'],
    ['1.5 Causes des différences', 'Confirmer et justifier une correction', 'recomptage', 'justificatif'],
  ],
  summary: [
    ["1.2 Types d'inventaire", 'Trois méthodes de comptage', 'date-cloture', 'inventaire-tournant', 'inventaire-sondage'],
    ['1.3 Déroulement', 'Mesurer et saisir les relevés', 'unite-comptage', 'terminal-mobile'],
    ['1.4 et 1.5 Évaluation et différences', 'Comparer les comptes et les articles', 'stock-theorique', 'ecart-inventaire'],
    ['1.4 et 1.5 Évaluation et différences', 'Confirmer et justifier une correction', 'recomptage', 'justificatif'],
  ],
}]
