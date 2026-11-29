import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module608 } from './module-608-v003.generated.ts'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type Glossary = Extract<LogistiqueUnit, { kind: 'glossaire' }>

const photos = {
  'AWB': photo('awb', 'AWB · Lettre de transport aérien',
    'Une lettre de transport aérien est posée sur un carton identifié.',
    'Le document relie l’envoi à sa prise en charge par le transporteur.'),
  'Correspondance': photo('correspondance', 'Correspondance',
    'Un chariot transfère un conteneur de fret entre deux avions.',
    'Le fret quitte un premier vol pour prendre le suivant.'),
  'Dédouanement': photo('dedouanement', 'Dédouanement',
    'Une agente contrôle la déclaration d’un colis au guichet du fret.',
    'Le dossier permet de vérifier les formalités qui s’appliquent à l’envoi.'),
  'Fret aérien': photo('fret-aerien', 'Fret aérien',
    'Une plateforme amène un conteneur à la porte de fret d’un avion.',
    'L’avion transporte des colis et d’autres marchandises.'),
  'Heure limite': photo('heure-limite', 'Heure limite',
    'Une horloge et une heure limite affichée sont visibles près du colis.',
    'Comparez l’heure actuelle et la dernière heure de remise.'),
  'Hub': photo('hub', 'Hub',
    'Des convoyeurs répartissent les colis vers plusieurs zones de départ.',
    'Ce centre reçoit les marchandises et les dirige vers les prochains départs.'),
  'Identifiant de vol': photo('identifiant-de-vol', 'Identifiant de vol',
    'Un écran affiche l’identifiant du vol prévu pour le fret.',
    'Repérez le numéro du vol pour suivre la bonne étape du trajet.'),
  'Liaison de substitution': photo('liaison-de-substitution', 'Liaison de substitution',
    'Un agent compare un trajet annulé et un trajet replanifié.',
    'Le trajet de remplacement permet de poursuivre l’acheminement.'),
  'Masse déclarée': photo('masse-declaree', 'Masse déclarée',
    'Un carton est sur une balance, à côté du formulaire du fret.',
    'Reportez sur le dossier la masse déterminée selon la procédure.'),
  'Sûreté': photo('surete', 'Sûreté',
    'Un colis passe devant un dispositif de contrôle du fret.',
    'L’envoi fait l’objet d’un contrôle de sûreté avant le départ.'),
} satisfies Record<string, TheoryImageCell>

function photo(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/600/608/commun/log-608-${slug}-photo-v013.webp`, caption, alt, description }
}

function row(caption: string, ...cells: TheoryImageCell[]): Extract<Block, { kind: 'image-row' }> {
  return { kind: 'image-row', label: caption, caption, cells }
}

const flights = row('Suivre le fret d’un vol à l’autre',
  photos['Fret aérien'], photos['Correspondance'], photos['Identifiant de vol'])
const controls = row('Dossier et contrôles avant le départ',
  photos['Dédouanement'], photos['Sûreté'])
const handover = row('Préparer la remise du fret',
  photos['Heure limite'], photos['Masse déclarée'], photos.AWB)
const connection = row('Regrouper et orienter les envois',
  photos.Hub, photos['Liaison de substitution'])

const theory = module608[0]!

function addRows(blocks: readonly Block[], rowsByTitle: Partial<Record<string, readonly Block[]>>): Block[] {
  return blocks.flatMap((block) => block.kind === 'heading' ? [block, ...(rowsByTitle[block.text] ?? [])] : [block])
}

export const illustratedAirTransport: LogistiqueUnit = {
  ...theory,
  revision: '608-v004',
  blocks: addRows(theory.blocks, {
    '8.1 Importance du fret aérien': [flights],
    '8.3 Trafic de remplacement aérien': [connection],
    '8.6 Dédouanement et contrôles': [controls],
    '8.8 Expédition': [row('Respecter l’heure de remise et peser le colis', photos['Heure limite'], photos['Masse déclarée'])],
    '8.8.4 Air Waybill (AWB)': [row('La lettre de transport relie le dossier et le colis', photos.AWB)],
  }),
  summaryBlocks: addRows(theory.summaryBlocks, {
    '8.1 et 8.2 Importance et domaines': [flights],
    '8.3 et 8.4 Trafic et aéroports': [connection],
    '8.6 à 8.8 Contrôles et expédition': [controls, handover],
  }),
}

export function illustrateAirTransportGlossary(previous: Glossary): Glossary {
  return { ...previous, revision: '608-glossaire-illustre-v007', illustrations: { ...previous.illustrations, ...photos } }
}
