import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module610 } from './module-610-v003.generated.ts'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type Glossary = Extract<LogistiqueUnit, { kind: 'glossaire' }>

function photo(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/600/610/commun/log-610-${slug}-photo-v013.webp`, caption, alt, description }
}

function row(caption: string, ...cells: TheoryImageCell[]): Extract<Block, { kind: 'image-row' }> {
  return { kind: 'image-row', label: caption, caption, cells }
}

const photos = {
  'Caisse mobile': photo('caisse-mobile', 'Caisse mobile',
    'Une caisse repose sur ses béquilles, à côté d’un châssis routier.',
    'La caisse se sépare du véhicule. Ses béquilles permettent de la poser au sol.'),
  'Correspondance': photo('correspondance', 'Correspondance',
    'Au terminal, un agent vérifie l’heure de départ près du train et du camion.',
    'L’arrivée du premier trajet doit laisser assez de temps pour le transfert.'),
  'Desserte locale': photo('desserte-locale', 'Desserte locale',
    'Un camion de livraison arrive au quai d’un entrepôt de la région.',
    'Un trajet court relie le terminal au destinataire.'),
  'Envoi accompagné': photo('envoi-accompagne', 'Envoi accompagné',
    'Un conducteur rejoint la voiture destinée aux voyageurs. Son véhicule peut faire le trajet sur le même train.',
    'Le conducteur voyage avec son véhicule, dans une voiture prévue pour lui.'),
  'Intermodal': photo('intermodal', 'Transport intermodal',
    'Un portique soulève un conteneur fermé entre les voies et la zone de chargement routier.',
    'Le conteneur change de mode. Les marchandises restent à l’intérieur.'),
  'Transport combiné': photo('transport-combine', 'Transport combiné',
    'Un train de fret et des camions desservent le même terminal.',
    'Le rail assure le trajet principal. Les camions assurent les trajets de liaison.'),
  'UTI': photo('uti', 'UTI · Unité de transport intermodal',
    'Un conteneur est posé sur un support. Ses pièces de coin restent visibles.',
    'Une UTI se prend et se transfère entière avec un équipement compatible.'),
} satisfies Record<string, TheoryImageCell>

const roadRail = row('Du trajet principal à la livraison locale', photos['Transport combiné'],
  photos.Correspondance, photos['Desserte locale'])
const unitTransfer = row('Garder les marchandises dans la même unité', photos.Intermodal, photos.UTI)
const accompanied = row('Le conducteur voyage avec le véhicule', photos['Envoi accompagné'])
const swapBody = row('Déposer une caisse mobile sur ses béquilles', photos['Caisse mobile'])

function addRows(blocks: readonly Block[], figures: Partial<Record<string, readonly Block[]>>): Block[] {
  return blocks.flatMap((block) => block.kind === 'heading' ? [block, ...(figures[block.text] ?? [])] : [block])
}

const theory = module610[0]!
export const illustratedCombinedTransport: LogistiqueUnit = {
  ...theory,
  revision: '610-v004',
  blocks: addRows(theory.blocks, {
    '10. Le transport combiné': [roadRail],
    '10.1 Chaussée roulante (ROLA)': [accompanied],
    '10.2 Conteneurs ISO': [unitTransfer],
    '10.3.2 Caisses / conteneurs interchangeables': [swapBody],
  }),
  summaryBlocks: addRows(theory.summaryBlocks, {
    '10. Le transport combiné': [roadRail],
    '10.1 Chaussée roulante (ROLA)': [accompanied],
    '10.2 Conteneurs ISO': [unitTransfer],
    "10.3 Autres systèmes d'échange": [swapBody],
  }),
}

export function illustrateCombinedTransportGlossary(previous: Glossary): Glossary {
  return { ...previous, revision: '610-glossaire-illustre-v009', illustrations: { ...previous.illustrations, ...photos } }
}
