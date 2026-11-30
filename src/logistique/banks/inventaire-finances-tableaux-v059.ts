import type { TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { addLogistiqueTheoryPhotoRows, type TheoryPhotoTable } from './module-photos'

function photo(path: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/${path}.webp`, caption, alt, description }
}

const stockReadings = photo('700/704/cfc/log-704-stock-releves-photo-v014', 'Dates des relevés',
  'Une fiche de relevé distingue le début, le milieu et la fin de la période à côté de pièces de vissage.',
  'On peut faire la moyenne de deux bornes ou utiliser plusieurs relevés. La liste ci-dessous compare trois séries.')
const slowStock = photo('400/401/glossaire/log-401-stock-de-securite-photo-v009', 'Stock de réserve',
  'Des articles sont gardés en réserve sur un rayonnage.',
  'Une faible rotation peut être normale quand la disponibilité d’une pièce de rechange est importante.')
const personnel = photo('700/703/cfc/log-703-charge-employeur-photo-v014', 'Personnel',
  'Un responsable vérifie les coûts de personnel.', 'Les coûts incluent notamment le salaire et les charges supportées par l’employeur.')
const interest = photo('700/705/cfc/log-705-cout-capital-photo-v014', 'Intérêts',
  'Un document de financement accompagne un équipement.', 'Un financement réel ou un taux théorique peut servir à estimer le coût du capital.')
const rent = photo('700/702/cfc/log-702-cout-fixe-photo-v014', 'Loyers',
  'Une personne consulte le loyer de l’entrepôt.', 'Le contrat précise le coût et les conditions d’usage des locaux.')
const maintenance = photo('700/705/cfc/log-705-entretien-photo-v014', 'Entretien et maintenance',
  'Un technicien inspecte un transpalette à un poste d’entretien.', 'L’entretien prévu prolonge la durée de vie de l’équipement.')
const insurance = photo('700/705/cfc/log-705-assurance-photo-v014', 'Assurances',
  'Un dossier d’assurance est posé sur une table de travail.', 'Le coût dépend des biens et des risques couverts.')
const system = photo('800/809/commun/log-809-poste-photo-v002', 'Systèmes de gestion',
  'Un poste informatique sert à suivre le travail dans l’entrepôt.', 'Les licences, les mises à jour et l’entretien du système ont un coût.')
const goods = photo('400/401/glossaire/log-401-capital-immobilise-photo-v009', 'Marchandises stockées',
  'Des marchandises occupent de la place dans l’entrepôt.', 'Leur valeur immobilise du capital jusqu’à la vente ou à l’utilisation.')
const losses = photo('700/705/cfc/log-705-prevention-pertes-photo-v014', 'Pertes et dépréciation',
  'Une personne sépare un emballage vieilli des cartons en bon état.', 'Les contrôles aident à repérer le vieillissement. L’inventaire aide à repérer les pertes de stock.')
const storageCapacity = photo('700/705/cfc/log-705-manque-place-photo-v014', 'Manque de place',
  'Un rayonnage est complet et un employé cherche une place libre.', 'Un manque de place peut entraîner des frais de location ou de stockage externe.')
const energy = photo('700/705/cfc/log-705-energie-photo-v014', 'Énergie',
  'Un compteur en kilowattheures est visible près d’un équipement de stockage.', 'L’énergie utilisée pour stocker les marchandises fait partie des dépenses à suivre.')
const orderPoint = photo('300/301/glossaire/log-301-point-de-commande-photo-v009', 'Point de commande',
  'Un repère indique à partir de quel niveau il faut recommander.', 'Le point de commande tient compte des besoins pendant le délai et du stock de sécurité.')
const maximum = photo('700/705/cfc/log-705-stock-maximum-photo-v014', 'Stock maximum',
  'Une limite est indiquée sur un rayon de stockage.', 'Le stock maximum fixe la quantité qu’on cherche à ne pas dépasser.')
const supplies = photo('700/702/cfc/log-702-consommable-photo-v014', 'Utiliser les consommables',
  'On utilise du ruban au poste d’emballage.', 'Utiliser la quantité prévue limite le gaspillage de fournitures.')
const indicators = photo('700/704/cfc/log-704-indicateurs-photo-v002', 'Suivre les niveaux de stock',
  'L’équipe suit ses indicateurs de stock.', 'Les indicateurs aident à ajuster la quantité stockée et le moment de la commande.')
const equipment = photo('400/409/commun/log-409-contrepoids-photo-v002', 'Moyens de manutention',
  'Un chariot de manutention sert à déplacer des stocks.', 'Les engins et les moyens auxiliaires ont un coût à l’achat et à l’usage.')
const protection = photo('100/105/glossaire/log-105-epi-photo-v009', 'Équipement de protection individuelle',
  'Des équipements de protection sont disponibles pour le travail en entrepôt.', 'Portez les équipements prescrits pour les risques du poste.')

const fixedA = ['Personnel, financement et locaux', personnel, interest, rent] as const
const fixedB = ['Entretien, assurance et informatique', maintenance, insurance, system] as const
const variableA = ['Marchandises, pertes et place disponible', goods, losses, storageCapacity] as const
const variableB = ['Dépenses d’énergie', energy] as const
const reorder = ['Seuil de commande et limite de stockage', orderPoint, maximum] as const
const optimisation = ['Limiter les dépenses et suivre le stock', supplies, maintenance, indicators] as const

const modules: Record<string, { course: readonly TheoryPhotoTable[]; summary: readonly TheoryPhotoTable[] }> = {
  '702': {
    course: [
      ['2.1 Les cinq catégories de coûts', 'Les personnes, les marchandises et les locaux', personnel, goods, rent],
      ['2.1 Les cinq catégories de coûts', 'L’équipement et les consommables', equipment, supplies],
    ],
    summary: [
      ['2.1 et 2.2 Familles de coûts', 'Les personnes, les marchandises et les locaux', personnel, goods, rent],
      ['2.1 et 2.2 Familles de coûts', 'L’équipement et les consommables', equipment, supplies],
    ],
  },
  '703': {
    course: [['3.3.1 Protection santé (LAA art. 82)', 'Porter l’équipement prévu', protection]],
    summary: [['3.3 Droits et obligations (CO)', 'Porter l’équipement prévu', protection]],
  },
  '704': {
    course: [
      ['Exemple — matériel de vissage pour A1CC530AS', 'Situer les mesures de stock dans le temps', stockReadings],
      ['4.2 La rotation des stocks', 'Comprendre le cas des pièces de rechange', slowStock],
    ],
    summary: [
      ['4.1 Le stock moyen', 'Situer les mesures de stock dans le temps', stockReadings],
      ['4.2 La rotation des stocks', 'Comprendre le cas des pièces de rechange', slowStock],
    ],
  },
  '705': {
    course: [
      ['5.2.2–5.2.7 Autres coûts fixes', ...fixedA], ['5.2.2–5.2.7 Autres coûts fixes', ...fixedB],
      ['5.2.8–5.2.11 Coûts variables', ...variableA], ['5.2.8–5.2.11 Coûts variables', ...variableB],
      ["5.3.4 Point de commande (cote d'alerte)", ...reorder],
      ['Autres leviers', ...optimisation],
    ],
    summary: [
      ['5.2 Coûts de stockage', ...fixedA], ['5.2 Coûts de stockage', ...fixedB],
      ['5.2 Coûts de stockage', ...variableA], ['5.2 Coûts de stockage', ...variableB],
      ['5.3 Niveaux de stocks', ...reorder],
      ['5.4 Minimisation des coûts de stockage', ...optimisation],
    ],
  },
}

export function illustrateLogistiqueInventoryAndFinanceLists(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const module = modules[unit.module]
    if (unit.kind !== 'theorie' || !module) return unit
    return { ...unit, revision: `${unit.module}-v005`, blocks: addLogistiqueTheoryPhotoRows(unit.blocks, module.course),
      summaryBlocks: unit.summaryBlocks && addLogistiqueTheoryPhotoRows(unit.summaryBlocks, module.summary) }
  })
}
