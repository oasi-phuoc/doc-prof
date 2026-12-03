import { cfc, juger } from './ancienne-banque-formats-v116'

export const stocksV116 = [
  juger(2579, '502', 'Cochez les affirmations exactes sur les zones de stockage et les consommables de production.',
    'Cochez les phrases justes sur les réserves dans l’atelier.', [
      ['Le stock aval peut accueillir brièvement les produits finis.', true],
      ['Le stock de proximité est réservé aux pièces rarement utilisées.', false],
      ['Tous les stocks intermédiaires sont prévus pour une conservation durable.', false],
      ['Un combustible peut être une matière consommée dans l’exploitation.', true],
    ], cfc),
  juger(2598, '502', 'Cochez les affirmations exactes sur l’amont, le tampon, l’aval et la proximité.',
    'Quelles phrases sont justes sur le rangement des articles pendant la fabrication ?', [
      ['Le stock amont peut contenir des matières premières.', true], ['Les installations font partie des moyens d’exploitation.', true],
      ['Le stock aval doit toujours durer plusieurs mois.', false], ['Un stock intermédiaire peut servir de tampon.', true],
      ['Le rôle principal du stock aval est d’approvisionner le premier poste.', false], ['La proximité facilite l’accès au matériel utilisé souvent.', true],
    ], cfc),
]
