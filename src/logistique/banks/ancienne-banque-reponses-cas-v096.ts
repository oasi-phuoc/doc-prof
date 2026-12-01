import type { LogistiqueResponseLines } from '@/math/types'
import type { LogistiqueUnit } from '../approved-banks'
import { reponsesNumerotees } from '../responses'
import { ancienneBanqueCasFerroviaireV091 } from './ancienne-banque-cas-ferroviaire-v091'
import { ancienneBanqueCasProduitsFraisV093 } from './ancienne-banque-cas-produits-frais-v093'
import { ancienneBanqueCasAutomobileV094 } from './ancienne-banque-cas-automobile-v094'

type Cas = Extract<LogistiqueUnit, { kind: 'situation' }>

const citer = (...answers: string[]) => reponsesNumerotees(answers)
const rediger = (count: number): LogistiqueResponseLines => ({ kind: 'simple', count })
const definir = (...answers: string[]): LogistiqueResponseLines => ({ kind: 'numbered', answers, linesPerAnswer: 2 })

function avecEspacesDeReponse(cas: Cas, espaces: Record<number, LogistiqueResponseLines>): Cas {
  const table = cas.table!
  return { ...cas, revision: 'ancienne-banque-v096', table: { ...table, questions: table.questions!.map((question, index) => {
    const responseLines = espaces[index + 1]
    return responseLines ? { ...question, responseLines } : question
  }) } }
}

export const casAvecEspacesDeReponseV096 = [
  avecEspacesDeReponse(ancienneBanqueCasFerroviaireV091, {
    4: citer('Scellé numéroté et contrôlé.', 'Remise tracée à chaque transfert.', 'Stationnement en zone surveillée.'),
    5: citer('Parcours et climats traversés.', 'Modes de transport et ruptures de charge.', 'Durée totale d’exposition.'),
    7: rediger(3),
    8: rediger(3),
    19: citer('Fragilité', 'Masse', 'Dimensions', 'Sensibilité à l’humidité ou à l’électricité statique.', 'Sollicitations prévues selon le trajet.'),
    20: citer('Coupure par une arête.', 'Salissure d’autres colis par une fuite.', 'Pollution due au rejet d’un liquide.'),
    21: rediger(3),
    22: rediger(3),
    23: rediger(3),
    25: rediger(3),
    26: citer('Résistance à l’humidité.', 'Emboîtement stable de bacs compatibles.', 'Réemploi grâce à un nettoyage adapté.'),
    27: rediger(3),
    28: citer('Fond plat', 'Fond renforcé', 'Fond ajouré'),
    29: rediger(3),
    30: definir('Emballage final : conditionnement de la marchandise pour le transport.',
      'Unité d’emballage : produit et emballage prêts à expédier ou à stocker.'),
    31: citer('Hauteur de chute', 'Masse du colis', 'Surface touchée', 'Orientation à l’impact'),
    32: citer('Faciliter la prise.', 'Mieux utiliser l’espace de chargement.', 'Accélérer le chargement ou le déchargement.'),
  }),
  avecEspacesDeReponse(ancienneBanqueCasProduitsFraisV093, {
    1: citer('Information du client', 'Présentation du produit'),
    2: citer('Protéger le contenu.', 'Permettre le stockage.', 'Faciliter le chargement ou le transport.'),
    3: definir('Paquet : ensemble du produit et de son emballage.',
      'Suremballage : protège ou regroupe des produits déjà emballés.'),
    5: citer('Plusieurs tailles', 'Contenant rigide', 'Scellé compatible', 'Retour pour réemploi'),
    6: rediger(3),
    7: rediger(3),
    8: rediger(3),
    10: citer('Pharmacie', 'Industrie automobile'),
    11: rediger(3),
    13: rediger(2),
    14: rediger(2),
    17: citer('Aptitude au contact alimentaire.', 'Conditions d’usage adaptées au produit, comme sa température ou sa ventilation.'),
    18: citer('Rongeurs', 'Insectes', 'Oiseaux'),
    19: citer('Risques climatiques', 'Vol ou ouverture non autorisée'),
    21: citer('Respecter la charge d’empilage.', 'Placer des colis compatibles et résistants en bas.', 'Réduire la hauteur des piles avec un rayonnage adapté.'),
    22: citer('Irrégularités de la chaussée.', 'Vibrations du véhicule.'),
  }),
  avecEspacesDeReponse(ancienneBanqueCasAutomobileV094, {
    1: rediger(2),
    2: rediger(3),
    3: definir('Moyen d’emballage : contenant ou support du produit, par exemple une caisse.',
      'Accessoire d’emballage : élément qui complète le contenant, par exemple une cale.'),
    4: citer('Fragilité', 'Masse', 'Dimensions', 'Conditions du trajet', 'Consignes du transporteur'),
    5: citer('Résiste à l’humidité.', 'Peut être réutilisé après nettoyage.', 'S’emboîte si les bacs sont compatibles.'),
    6: citer('Papier VCI compatible dans une enveloppe fermée.', 'Revêtement de protection adapté à la pièce.'),
    7: citer('Calage adapté aux chocs.', 'Enveloppe faisant barrière à l’humidité.', 'Emballage ESD adapté aux décharges électrostatiques.'),
    9: { kind: 'numbered', answers: ['400 × 300 mm', '300 × 200 mm', '200 × 200 mm', '200 × 100 mm'], columns: 2 },
    10: citer('Parcours et lieux traversés.', 'Modes de transport et transferts.', 'Durée d’exposition.'),
    11: rediger(3),
    12: citer('Agroalimentaire', 'Pharmacie'),
    13: citer('Bac à parois pleines', 'Bac à couvercle empilable', 'Bac compartimenté', 'Bac à bec avec rebord'),
    14: citer('Fond plat', 'Fond renforcé', 'Fond nervuré', 'Fond ajouré'),
    15: rediger(3),
    16: rediger(3),
    17: citer('Regrouper les pièces.', 'Protéger le contenu.', 'Faciliter la prise ou la manutention.'),
    18: citer('Hauteur de chute', 'Masse du colis', 'Surface touchée', 'Orientation à l’impact'),
  }),
]
