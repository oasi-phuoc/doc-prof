import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module408 } from './module-408-v006.generated.ts'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type ImageRow = Extract<Block, { kind: 'image-row' }>

function photo(path: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/${path}.webp`, caption, alt, description }
}

function row(caption: string, ...cells: TheoryImageCell[]): ImageRow {
  return { kind: 'image-row', label: caption, caption, cells }
}

const reception = photo('300/303/commun/log-303-quai-photo-v002', 'Réception et contrôle',
  'Deux personnes comparent le bon avec des cartons au quai.', 'Comparez les quantités et vérifiez l’état des colis.')
const transit = photo('400/408/glossaire/log-408-zone-de-transit-photo-v010', 'Zone de transit',
  'Deux palettes attendent dans des places matérialisées près du quai.', 'Les marchandises attendent ici leur prochain déplacement.')
const pick = photo('600/601/commun/log-601-pick-photo-v002', 'Préparation de commandes',
  'Une personne dépose dans un carton un article pris en rayon.', 'Prélevez les articles demandés et regroupez-les pour le client.')
const plan = photo('400/408/commun/log-408-organisation-photo-v002', 'Plan d’implantation',
  'Une vue en hauteur montre les zones et les allées d’un entrepôt.', 'Placez les zones et les allées selon le trajet des marchandises.')
const planZones = row('Prévoir les zones et les déplacements', plan, transit)

const floorStorage = row('Trois façons de ranger au sol',
  photo('400/403/commun/log-403-bloc-plat-photo-v011', 'En blocs',
    'Des palettes forment un bloc compact au sol.', 'On gagne de la place. Les palettes au milieu sont plus difficiles à reprendre.'),
  photo('400/403/commun/log-403-rangees-photo-v011', 'En rangées',
    'Une allée sépare des rangées droites de palettes.', 'Les allées donnent accès à plus de palettes. Elles prennent de la place.'),
  photo('400/408/commun/log-408-epis-photo-v005', 'En épis',
    'Des places en biais longent l’allée centrale.', 'L’angle peut faciliter certaines manœuvres. Il faut prévoir la place nécessaire.'),
)

const floorLoads = row('Les charges qui s’exercent sur le sol',
  photo('400/403/commun/log-403-sol-photo-v003', 'Charge statique',
    'Des charges palettisées sont empilées au sol.', 'Le stock immobile exerce une force sur le sol.'),
  photo('400/408/commun/log-408-charge-ponctuelle-photo-v010', 'Charge ponctuelle',
    'Une petite platine soutient un montant de rayonnage.', 'Le pied concentre la charge. Vérifiez le sol et l’installation.'),
  photo('400/409/commun/log-409-transstockeur-photo-v003', 'Charge dynamique',
    'Un transstockeur circule dans une allée de stockage.', 'La manœuvre d’un engin modifie les efforts exercés sur le sol.'),
)

const aisleWidths = row('Choisir la largeur de travail de l’allée',
  photo('400/409/commun/log-409-contrepoids-photo-v002', 'Chariot à contrepoids',
    'Le contrepoids est derrière la cabine. Les fourches sont devant.', 'L’exemple du cours donne environ 4 m pour un chariot à trois roues.'),
  photo('400/409/commun/log-409-mat-retractable-photo-v002', 'Chariot à mât rétractable',
    'Le chariot présente deux bras porteurs à l’avant.', 'L’exemple donne environ 3 m. Pour décider, vérifiez la fiche du modèle et la charge.'),
)

const surfaces = row('Surface globale, brute et nette',
  { ...plan, caption: 'Surface globale', description: 'Additionnez la surface de tous les étages pris en compte.' },
  photo('400/408/glossaire/log-408-surface-brute-photo-v010', 'Surface brute',
    'La vue en hauteur montre les places de stockage et les allées.', 'Enlevez les surfaces inutilisables pour ce calcul. Gardez les allées.'),
  photo('400/408/glossaire/log-408-surface-nette-photo-v010', 'Surface nette',
    'Les lignes au sol délimitent les places de stockage des palettes.', 'Enlevez aussi les allées. Il reste la surface utile au stockage.'),
)

const racks = row('Lire la hauteur et les places d’un rayonnage',
  photo('400/403/commun/log-403-grande-hauteur-photo-v011', 'Volume exploité',
    'Des palettes sont stockées sur plusieurs niveaux.', 'Utilisez les niveaux selon les limites de hauteur et de charge.'),
  photo('400/403/glossaire/log-403-travee-photo-v009', 'Travée',
    'Deux montants délimitent une travée et ses niveaux.', 'Repérez les montants, les traverses et les places entre eux.'),
  photo('400/408/commun/log-408-taux-doccupation-photo-v010', 'Places occupées',
    'Quatre des six places du rayonnage contiennent une palette.', 'Ici, 4 places sur 6 sont occupées, soit 67 % environ.'),
)

const label = photo('800/801/commun/log-801-etiquette-photo-v002', 'Identification',
  'Une étiquette est fixée sur une palette filmée près d’un lecteur.', 'Une référence identifie l’article. Elle aide à le retrouver et à le contrôler.')
const address = photo('100/110/commun/log-110-mouvement-photo-v002', 'Adresse de stockage',
  'Une personne utilise un terminal pour enregistrer le rangement d’un carton.', 'L’adresse indique où ranger ou retrouver l’article.')
const identifiers = row('La référence dit quoi. L’adresse dit où.', label, address)
const firstStages = row('Du quai à la préparation', reception, transit, pick)
const inventory = row('Observer le stock et le mettre à jour',
  photo('700/701/commun/log-701-inventaire-photo-v002', 'État réel du stock',
    'Un inventaire est réalisé dans la zone de stockage.', 'Contrôlez quelles places sont occupées et ce qu’elles contiennent.'),
  { ...address, caption: 'Suivi numérique', description: 'Enregistrez chaque entrée, déplacement et sortie dans le système de stock.' },
)

const completeFigures: Partial<Record<string, readonly ImageRow[]>> = {
  "8.1 Structure d'une entreprise de stockage": [firstStages],
  "8.2 Planification d'un entrepôt": [planZones],
  "8.3 Types d'entrepôts par fonction": [
    row('Des espaces de stockage pour trois besoins',
      { ...transit, caption: 'Stock intermédiaire', description: 'Un stock tampon relie deux étapes de travail.' },
      { ...label, caption: 'Produits finis', description: 'Les produits prêts attendent près de l’expédition.' },
      { ...pick, caption: 'Préparation', description: 'Les références utiles restent accessibles pour préparer les commandes.' }),
  ],
  '8.4 Formes simples (sol)': [floorStorage],
  '8.5 Charge au sol': [floorLoads],
  "8.6 Largeur d'allée (Ast)": [aisleWidths],
  '8.7 Utilisation des surfaces': [surfaces],
  "8.8 Utilisation de l'espace": [row('Stocker aussi en hauteur', racks.cells[0]!)],
  '8.9 Stockage sur rayonnages': [racks],
  '8.10 Numérotation des articles': [row('Identifier un article', label)],
  '8.11 Numérotation des emplacements': [row('Retrouver un emplacement', address)],
  '8.12 Flux de marchandises': [row('Réception, stockage et départ', reception, address,
    { ...label, caption: 'Expédition', description: 'L’unité est contrôlée et identifiée avant le chargement.' })],
  '8.13 Images de stock': [inventory],
}

const summaryFigures: Partial<Record<string, readonly ImageRow[]>> = {
  '8.1 à 8.4 Rôles, planification et types de dépôt': [planZones, floorStorage],
  '8.5 Charge au sol': [floorLoads],
  "8.6 Largeur d'allée (Ast)": [aisleWidths],
  '8.7 à 8.9 Surface, volume et rayonnages': [surfaces, racks],
  '8.10 à 8.13 Références et flux': [identifiers, inventory],
}

function illustrate(blocks: readonly Block[], figures: typeof completeFigures): Block[] {
  return blocks.flatMap((block) => {
    if (block.kind === 'image') return []
    const rows = block.kind === 'heading' ? figures[block.text] : undefined
    return rows ? [block, ...rows] : [block]
  })
}

const theory = module408[0]!
export const illustratedWarehouseOrganisation = [{
  ...theory,
  revision: '408-v007',
  blocks: illustrate(theory.blocks, completeFigures),
  summaryBlocks: illustrate(theory.summaryBlocks, summaryFigures),
}] satisfies readonly LogistiqueUnit[]
