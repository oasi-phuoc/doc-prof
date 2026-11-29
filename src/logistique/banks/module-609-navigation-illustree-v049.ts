import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module609 } from './module-609-v003.generated.ts'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type Glossary = Extract<LogistiqueUnit, { kind: 'glossaire' }>

function photo(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `/assets/logistique/600/609/commun/log-609-${slug}-photo-v013.webp`, caption, alt, description }
}

function row(caption: string, ...cells: TheoryImageCell[]): Extract<Block, { kind: 'image-row' }> {
  return { kind: 'image-row', label: caption, caption, cells }
}

const photos = {
  'Amont': photo('amont', 'Amont',
    'Deux personnes préparent une palette à l’usine, avant son départ.',
    'L’amont regroupe les opérations avant l’étape étudiée.'),
  'Barge': photo('barge', 'Barge',
    'Une embarcation à fond plat transporte des conteneurs. Un pousseur est visible derrière.',
    'La barge transporte des marchandises, notamment sur un fleuve.'),
  'Cale': photo('cale', 'Cale',
    'Des caisses sont visibles sous le pont, dans l’ouverture de la cale.',
    'La cale est un espace de chargement sous le pont.'),
  'Corridor': photo('corridor', 'Corridor de transport',
    'Un train, une route et un bateau suivent le même axe dans une vallée.',
    'Un corridor relie des lieux de départ, de transit et d’arrivée.'),
  'EVP': photo('evp', 'EVP · Équivalent vingt pieds',
    'Un conteneur court de vingt pieds est montré de trois quarts.',
    'Un conteneur de vingt pieds représente un EVP.'),
  'Navigation fluviale': photo('navigation-fluviale', 'Navigation fluviale',
    'Un bateau de fret passe entre les deux murs d’une écluse.',
    'Le transport fluvial emprunte les cours d’eau et leurs ouvrages.'),
  'Post-acheminement': photo('post-acheminement', 'Post-acheminement',
    'Le camion chargé d’un conteneur arrive au quai du destinataire.',
    'Ce trajet relie le terminal d’arrivée au destinataire.'),
  'Pré-acheminement': photo('pre-acheminement', 'Pré-acheminement',
    'Un camion avec un conteneur quitte le site de production.',
    'Ce premier trajet relie l’expéditeur au terminal de départ.'),
  'Roulis': photo('roulis', 'Roulis',
    'Le navire est incliné sur le côté. L’horizon reste horizontal.',
    'Le navire oscille d’un côté à l’autre autour de son axe longitudinal.'),
} satisfies Record<string, TheoryImageCell>

const river = row('Suivre un axe de navigation', photos.Corridor, photos.Barge, photos['Navigation fluviale'])
const legs = row('Repérer les trajets avant et après la navigation',
  photos.Amont, photos['Pré-acheminement'], photos['Post-acheminement'])
const roll = row('Repérer l’inclinaison latérale du navire', photos.Roulis)
const stowage = row('L’unité de mesure et l’espace de chargement', photos.EVP, photos.Cale)

const theory = module609[0]!

function addRows(blocks: readonly Block[], rowsByTitle: Partial<Record<string, readonly Block[]>>): Block[] {
  return blocks.flatMap((block) => block.kind === 'heading' ? [block, ...(rowsByTitle[block.text] ?? [])] : [block])
}

export const illustratedNavigation: LogistiqueUnit = {
  ...theory,
  revision: '609-v004',
  blocks: addRows(theory.blocks, {
    '9.1 Principales voies': [river],
    '9.3 Transbordement': [legs],
    '9.4 Forces dynamiques': [roll],
    '9.5 Charger correctement': [stowage],
  }),
  summaryBlocks: addRows(theory.summaryBlocks, {
    '9.1 et 9.2 Voies et ports': [river],
    '9.3 Transbordement': [legs],
    '9.4 et 9.5 Forces et chargement': [roll, stowage],
  }),
}

export function illustrateNavigationGlossary(previous: Glossary): Glossary {
  return { ...previous, revision: '609-glossaire-illustre-v007', illustrations: { ...previous.illustrations, ...photos } }
}
