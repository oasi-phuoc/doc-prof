import type { ModuleExampleSet } from './module-photos'

export const identificationExamples: readonly ModuleExampleSet[] = [{
  module: '801', scope: 'commun', glossaryRevision: '801-glossaire-illustre-v007',
  examples: {
    gtin: ['GTIN', 'Deux niveaux d’emballage sont distingués avec un exemple d’identifiant imprimé.',
      'Le GTIN identifie une référence commerciale à un niveau d’emballage donné.'],
    'gtin-8': ['GTIN-8', 'Un symbole EAN-8 contient les huit chiffres 95012346.',
      'L’exemple utilise un identifiant de huit chiffres.'],
    'gtin-13': ['GTIN-13', 'Un symbole EAN-13 contient les treize chiffres 9501234567891.',
      'Le dernier chiffre est le chiffre de contrôle.'],
    'gs1-128': ['GS1-128', 'Un symbole GS1-128 encode un SSCC et son préfixe d’application (00).',
      'Le symbole permet de lire une donnée GS1 identifiée par son préfixe.'],
    'identifiant-application': ["Identifiant d'application", 'Un tableau associe (00) au SSCC et (01) au GTIN sur 14 chiffres.',
      'Le préfixe indique le type de donnée et son format.'],
    isbn: ['ISBN', 'L’exemple montre le code-barres d’un ISBN-13 de démonstration.',
      'Ce numéro identifie une édition ou un format d’une publication.'],
    'data-matrix': ['Data Matrix', 'Un symbole Data Matrix présente deux bordures pleines adjacentes.',
      'Repérez le L formé par les deux bordures pleines.'],
    'code-qr': ['Code QR', 'Un code QR présente trois grands carrés dans les coins.',
      'Les trois carrés aident le lecteur à repérer et orienter le code.'],
    'chiffre-controle': ['Chiffre de contrôle', 'Une somme pondérée de 54 est complétée par 6 pour atteindre 60.',
      'Le chiffre de contrôle permet de détecter certaines erreurs de saisie.'],
  },
  course: [
    ['1.2.1 Global Trade Item Number (GTIN)', 'Identifier une référence commerciale', 'gtin'],
    ['1.3 Structure GTIN-13, GTIN-8, ISBN', 'Comparer les longueurs et vérifier le dernier chiffre', 'gtin-8', 'gtin-13', 'chiffre-controle'],
    ['1.3.1 ISBN vs GTIN-13', 'Identifier une édition', 'isbn'],
    ['1.4 GS1-128', 'Lire le préfixe et la donnée', 'gs1-128', 'identifiant-application'],
    ['1.5 Code QR (Quick Response)', 'Reconnaître les trois repères', 'code-qr'],
    ['1.6 Code Data Matrix', 'Reconnaître les deux bords pleins', 'data-matrix'],
  ],
  summary: [
    ['1.2 à 1.4 GTIN, ISBN et GS1-128', 'Identifier l’article ou l’édition', 'gtin', 'isbn'],
    ['1.2 à 1.4 GTIN, ISBN et GS1-128', 'Comparer les longueurs et vérifier le dernier chiffre', 'gtin-8', 'gtin-13', 'chiffre-controle'],
    ['1.2 à 1.4 GTIN, ISBN et GS1-128', 'Lire le préfixe et la donnée', 'gs1-128', 'identifiant-application'],
    ['1.5 et 1.6 QR et Data Matrix', 'Comparer les repères des deux codes', 'code-qr', 'data-matrix'],
  ],
}]
