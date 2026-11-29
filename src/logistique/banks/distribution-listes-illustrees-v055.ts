import type { TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { addLogistiqueTheoryPhotoRows, type TheoryPhotoTable } from './module-photos'

function photo(path: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/${path}.webp`, caption, alt, description }
}

function newPhoto(code: string, slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return photo(`600/${code}/commun/log-${code}-${slug}-photo-v014`, caption, alt, description)
}

const horizontal = photo('600/611/commun/log-611-temps-deplacement-photo-v014', 'Déplacement horizontal',
  'Un chariot avance au niveau du sol dans une allée.', 'Le chariot circule au même niveau pour atteindre les articles à sa hauteur.')
const vertical = photo('400/409/commun/log-409-transstockeur-photo-v003', 'Déplacement horizontal et vertical',
  'Un transstockeur dessert des rayonnages sur plusieurs niveaux.', 'Le transstockeur se déplace le long de l’allée et dessert plusieurs hauteurs.')
const manual = photo('100/103/commun/log-103-preparation-photo-v002', 'Prélèvement manuel',
  'Une personne prépare les marchandises dans l’entrepôt.', 'Le préparateur prend l’article, puis le place dans le contenant prévu.')
const automatic = newPhoto('601', 'prelevement-automatique', 'Prélèvement automatique',
  'Un bras robotisé transfère un carton dans une cellule protégée.', 'Un équipement prend et déplace les articles adaptés à la procédure.')
const central = photo('600/601/commun/log-601-pick-photo-v002', 'Transfert centralisé',
  'Des articles sont rassemblés à un poste d’emballage.', 'La zone centrale reçoit les articles à emballer pour l’expédition.')
const local = newPhoto('601', 'transfert-decentralise', 'Transfert décentralisé',
  'Une personne dépose une commande en bout d’allée.', 'Le dépôt près de la zone de préparation précède le regroupement central.')
const order = photo('600/601/commun/log-601-ligne-de-commande-photo-v010', 'Une commande à la fois',
  'Le bon de préparation est posé près des marchandises de la commande.', 'Les lignes d’une même commande sont réunies pour un client.')
const batch = photo('600/611/commun/log-611-batch-picking-photo-v014', 'Plusieurs commandes par article',
  'Une personne prélève avec plusieurs bacs sur un chariot.', 'On peut prélever un article pour plusieurs commandes, puis répartir les unités.')
const parallel = photo('600/611/commun/log-611-prelevement-zone-photo-v014', 'Préparation parallèle',
  'Deux personnes travaillent en même temps dans des zones différentes.', 'Chaque zone prépare sa partie. Un regroupement réunit ensuite la commande.')

const sale = photo('300/307/glossaire/log-307-emballage-de-vente-photo-v009', 'Emballage de vente',
  'Un produit est présenté dans son emballage de vente.', 'Il protège et présente le produit au client, avec les informations utiles.')
const misleading = newPhoto('602', 'emballage-fictif', 'Emballage fictif',
  'Un grand emballage ouvert contient un petit produit maintenu dans un gros calage.', 'Le volume apparent peut donner une idée exagérée de la quantité de produit.')
const outer = photo('300/307/glossaire/log-307-suremballage-photo-v009', 'Suremballage',
  'Plusieurs emballages sont protégés par une enveloppe extérieure.', 'Il protège ou regroupe un ou plusieurs emballages de vente.')
const transport = photo('100/102/glossaire/log-102-logistique-emballage-photo-v009', 'Emballage final',
  'Les marchandises sont préparées dans leur emballage de transport.', 'Il forme l’unité prête à partir et tient compte des contraintes de transport.')
const drop = newPhoto('602', 'chute-colis', 'Chute', 'Un colis est soumis à un essai de chute.',
  'Le dommage dépend notamment de la hauteur, de la masse et du point d’impact.')
const impact = newPhoto('602', 'choc-lateral', 'Cisaillement et choc', 'Un carton présente un enfoncement latéral et une déformation du côté.',
  'Un choc ou un déplacement des charges peut endommager un emballage par le côté.')
const pressure = photo('100/105/glossaire/log-105-pression-empilage-photo-v009', 'Pression à l’empilage',
  'Des cartons superposés exercent une pression sur les couches du bas.', 'Vérifiez la résistance avant d’empiler. Disposez les charges lourdes conformément au plan.')
const vibration = newPhoto('602', 'secousses', 'Secousses', 'Un carton est fixé sur une plateforme d’essai vibrante.',
  'Les secousses répétées peuvent déplacer le contenu. Le calage limite ces mouvements.')

const film = photo('300/310/commun/log-310-mise-en-stock-photo-v002', 'Filmage',
  'Une charge est enveloppée et maintenue sur une palette.', 'Le film étirable maintient les articles d’une charge compatible.')
const straps = photo('600/603/glossaire/log-603-cerclage-photo-v010', 'Cerclage complémentaire',
  'Un feuillard entoure la charge.', 'La procédure précise quand ajouter du cerclage et comment protéger les angles.')

const freightStation = photo('600/607/commun/log-607-fret-photo-v010', 'Gare de marchandises',
  'Un train de fret dessert une installation ferroviaire.', 'Les marchandises peuvent rejoindre la route depuis une gare de fret équipée.')
const containerTerminal = photo('600/607/commun/log-607-terminal-photo-v010', 'Terminal à conteneurs',
  'Une installation ferroviaire reçoit des conteneurs.', 'Le terminal transfère les conteneurs entre la route et le rail.')
const postal = photo('600/605/commun/log-605-tri-colis-photo-v002', 'Centre de tri',
  'Un centre oriente des colis sur une ligne de tri.', 'Le centre groupe les envois avant leur départ par la route ou le rail.')
const port = photo('600/609/commun/log-609-port-photo-v002', 'Installation portuaire',
  'Des marchandises transitent par une installation portuaire.', 'Une installation équipée relie la voie d’eau à la route ou au rail.')
const airport = photo('600/608/commun/log-608-fret-aerien-photo-v013', 'Aéroport de fret',
  'Une installation prépare des marchandises pour le transport aérien.', 'Le fret aérien rejoint un trajet terrestre par une installation de liaison.')

const paper = newPhoto('611', 'preparation-hors-ligne', 'Préparation hors ligne',
  'Une personne contrôle un article avec une liste imprimée.', 'La liste transmise est utilisée sans connexion pendant le prélèvement.')
const light = photo('600/601/commun/log-601-lumiere-photo-v003', 'Pick-by-Light',
  'Un signal lumineux indique un contenant au poste de préparation.', 'Le système guide le prélèvement et reçoit la confirmation.')
const rfid = photo('800/801/commun/log-801-rfid-photo-v003', 'Pick-by-RFID',
  'Un appareil identifie des marchandises à partir de leur étiquette RFID.', 'La radio permet de lire l’identifiant sans viser un code-barres.')
const consolidation = photo('600/601/glossaire/log-601-consolidation-photo-v010', 'Transfert et consolidation',
  'Des articles provenant de plusieurs bacs sont rassemblés.', 'Les articles rejoignent le point prévu avant de quitter l’entrepôt.')
const control = photo('600/601/glossaire/log-601-controle-de-preparation-photo-v010', 'Contrôle de préparation',
  'Une personne contrôle les articles placés près du bon de préparation.', 'Le contrôle rapproche les articles attendus et les articles prêts à partir.')

const homePickup = photo('600/614/commun/log-614-enlevement-photo-v014', 'Prise en charge chez un particulier',
  'Une personne vient retirer un colis à une adresse résidentielle.', 'Le retrait se fait à l’adresse choisie selon les conditions du prestataire.')
const businessPickup = photo('600/613/commun/log-613-cec-photo-v014', 'Prestations pour les entreprises',
  'Un dépôt prépare des plis et des colis pour plusieurs modes de livraison.', 'L’offre couvre différents envois selon les besoins et le service choisi.')

const intake = newPhoto('616', 'entree-colis', 'Entrée', 'Une personne met de côté un carton abîmé à l’entrée du convoyeur.',
  'À l’entrée, les colis endommagés ou incompatibles sortent du circuit normal.')
const scan = photo('600/601/glossaire/log-601-scan-photo-v010', 'Identification',
  'Un appareil lit le code attaché à l’envoi.', 'L’identifiant relie le colis à ses données et détermine le traitement.')
const sorting = photo('600/616/commun/log-616-routage-photo-v014', 'Tri',
  'Un convoyeur dirige un carton vers une voie de sortie.', 'La destination détermine si l’envoi reste au centre ou repart vers un autre.')
const nextCenter = photo('600/607/commun/log-607-terminal-photo-v010', 'Vers un autre centre',
  'Un terminal ferroviaire reçoit des contenants de transport.', 'Un transfert peut rejoindre le centre suivant par rail selon le plan de départs.')
const departure = photo('600/616/commun/log-616-base-distribution-photo-v014', 'Vers la distribution',
  'Des camionnettes chargent les envois avant la tournée.', 'Le trajet routier peut relier le centre de tri à une base de distribution.')

const packagingTypes = ['Emballage de vente, fictif et suremballage', sale, misleading, outer] as const
const packagingEnd = ['Préparer l’emballage final pour le départ', transport] as const
const mechanicalA = ['Deux impacts à comparer', drop, impact] as const
const mechanicalB = ['Pression et secousses pendant le transport', pressure, vibration] as const
const interfacesA = ['Trois installations du réseau terrestre', freightStation, containerTerminal, postal] as const
const interfacesB = ['Relier les modes maritime et aérien à la terre', port, airport] as const
const parcelIntake = ['À l’entrée du centre de tri', intake, scan] as const
const parcelOut = ['Trois étapes vers la destination finale', sorting, nextCenter, departure] as const

const sections: Record<string, { revision: string; course: readonly TheoryPhotoTable[]; summary: readonly TheoryPhotoTable[] }> = {
  '601': {
    revision: '601-v005',
    course: [
      ['1.1.2 Modes de déplacement', 'Deux façons de se déplacer', horizontal, vertical],
      ['1.1.3 Prélèvement', 'Comparer le prélèvement manuel et automatisé', manual, automatic],
      ["1.1.4 Transfert (dans l'entrepôt)", 'Deux endroits pour déposer les commandes', central, local],
      ['1.1.7 Une ou plusieurs commandes', 'Prélever pour un client ou plusieurs commandes', order, batch],
      ['1.1.8 Série ou parallèle', 'Série ou travail en parallèle',
        { ...horizontal, caption: 'Préparation en série', description: 'Une personne traite les zones les unes après les autres.' }, parallel],
    ],
    summary: [
      ['1.1 Stratégies et notions', 'Déplacements et prise d’articles', horizontal, vertical, automatic],
      ['1.1 Stratégies et notions', 'Préparer une commande, par lots ou par zones', order, batch, parallel],
      ['1.1 Stratégies et notions', 'Deux endroits pour déposer les commandes', central, local],
    ],
  },
  '602': {
    revision: '602-v005',
    course: [
      ['2.2.1 Autres termes (hors DIN)', ...packagingTypes],
      ['2.2.1 Autres termes (hors DIN)', ...packagingEnd],
      ['2.4.1 Mécaniques', ...mechanicalA], ['2.4.1 Mécaniques', ...mechanicalB],
    ],
    summary: [
      ['2.2 et 2.3 Choisir le conditionnement', ...packagingTypes],
      ['2.2 et 2.3 Choisir le conditionnement', ...packagingEnd],
      ['2.4 Contraintes de protection', ...mechanicalA], ['2.4 Contraintes de protection', ...mechanicalB],
    ],
  },
  '603': {
    revision: '603-v005',
    course: [['Filmage / stretching', 'Filmage et maintien de la charge', film, straps]],
    summary: [['Filmage, rétraction et cerclage', 'Filmage et maintien de la charge', film, straps]],
  },
  '610': {
    revision: '610-v005',
    course: [['10. Le transport combiné', ...interfacesA], ['10. Le transport combiné', ...interfacesB]],
    summary: [['10. Le transport combiné', ...interfacesA], ['10. Le transport combiné', ...interfacesB]],
  },
  '611': {
    revision: '611-v005',
    course: [
      ["11.3.1 Flux d'informations", 'Guider le prélèvement et confirmer l’opération', paper, light, rfid],
      ['11.3.2 Flux de matériel', 'Du prélèvement au contrôle', manual, consolidation, control],
    ],
    summary: [
      ['11.1 à 11.3 Principes, termes et systèmes', 'Guider le prélèvement et confirmer l’opération', paper, light, rfid],
      ['11.1 à 11.3 Principes, termes et systèmes', 'Regrouper et contrôler les marchandises', consolidation, control],
    ],
  },
  '614': {
    revision: '614-v005',
    course: [['14.3.1 Prise en charge', 'Organiser une prise en charge', homePickup, businessPickup]],
    summary: [['14.3 Possibilités', 'Une offre selon les besoins du déposant', businessPickup]],
  },
  '616': {
    revision: '616-v005',
    course: [['16.8–16.9 Tri colis (Poste)', ...parcelIntake], ['16.8–16.9 Tri colis (Poste)', ...parcelOut]],
    summary: [['16.2–16.9 Flux, tri lettres et colis', ...parcelIntake], ['16.2–16.9 Flux, tri lettres et colis', ...parcelOut]],
  },
}

export function illustrateLogistiqueDistributionLists(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const section = sections[unit.module]
    if (unit.kind !== 'theorie' || !section) return unit
    return { ...unit, revision: section.revision, blocks: addLogistiqueTheoryPhotoRows(unit.blocks, section.course),
      summaryBlocks: unit.summaryBlocks && addLogistiqueTheoryPhotoRows(unit.summaryBlocks, section.summary) }
  })
}
