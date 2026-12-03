import { formatsEvalues } from './ancienne-banque-formats-evalues'

const { juger, notions } = formatsEvalues('v113')
const cfc = ['CFC'] as const

export const historiqueV113 = [
  notions('101').lister(16,
    'En plus des ports rhénans, nommez deux infrastructures de fret de la région bâloise, une ferroviaire et une aérienne.',
    'Des bateaux de marchandises arrivent dans les ports du Rhin. Près de Bâle, où trie-t-on les wagons ? Quel aéroport accueille le fret aérien ?',
    ['La gare de triage de Bâle-Muttenz', 'L’EuroAirport de Bâle-Mulhouse'], {
      ordered: true, long: true,
      note: '0,5 point pour la gare de triage de Bâle-Muttenz et 0,5 point pour l’EuroAirport de Bâle-Mulhouse',
    }),
  notions('308').calculer(2458,
    'Une citerne de granulés d’acier est assimilée à un cylindre de diamètre intérieur 2,5 m et de longueur 8,2 m. Calculez sa capacité géométrique en m³, au centième.',
    'La citerne a la forme d’un cylindre. Son diamètre intérieur est de 2,5 m et sa longueur est de 8,2 m. Quel volume peut-elle contenir ? Donnez le résultat en m³, au centième.',
    'Le rayon vaut 2,5 ÷ 2 = 1,25 m. Le volume vaut π × 1,25² × 8,2, soit environ 40,2517 m³.',
    '40,25 m³.', [1, 'le rayon de 1,25 m'], [1, 'la formule du volume et le résultat en m³']),
  notions('505', cfc).calculer(2522,
    'Convertissez en mètres par minute les deux vitesses de chaîne de montage : 1,1 km/h et 0,7 km/h. Arrondissez au centième.',
    'Une chaîne avance à 1,1 km/h. Une autre avance à 0,7 km/h. Combien de mètres chacune parcourt-elle en une minute ? Arrondissez au centième.',
    '1,1 km/h = 1 100 m/h. 1 100 ÷ 60 ≈ 18,33 m/min. 0,7 km/h = 700 m/h. 700 ÷ 60 ≈ 11,67 m/min.',
    '18,33 m/min puis 11,67 m/min.', [1, 'la conversion de 1,1 km/h'], [1, 'la conversion de 0,7 km/h']),
  juger(2579, '502', 'Cochez les affirmations exactes sur les stocks de production.',
    'Cochez les phrases vraies sur ce que l’atelier garde avant et après la fabrication.', [
      ['Le stock en aval garde les produits finis en attendant leur expédition.', true],
      ['Le stock en amont peut contenir des composants déjà fabriqués par un fournisseur.', true],
      ['Les produits finis sont stockés en amont parce qu’ils attendent une livraison.', false],
    ], cfc),
]
