import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type PhotoRow = readonly [heading: string, caption: string, ...photos: string[]]
export type TheoryPhotoTable = readonly [heading: string, label: string, ...cells: TheoryImageCell[]]

export type ModulePhotoSet = {
  module: string
  scope: 'commun' | 'cfc'
  glossaryRevision: string
  photos: Record<string, readonly [term: string, alt: string, description: string]>
  course: readonly PhotoRow[]
  summary: readonly PhotoRow[]
}

export function addLogistiqueTheoryPhotoRows(blocks: readonly Block[], tables: readonly TheoryPhotoTable[]): Block[] {
  return blocks.flatMap<Block>((block) => block.kind === 'heading' ? [block,
    ...tables.filter(([heading]) => heading === block.text)
      .map(([, label, ...cells]) => ({ kind: 'image-row' as const, label, caption: label, cells })),
  ] : [block])
}

export function illustrateLogistiqueModules(units: readonly LogistiqueUnit[], sets: readonly ModulePhotoSet[]): LogistiqueUnit[] {
  const illustrations = new Map(sets.map((set) => {
    const photos = new Map(Object.entries(set.photos).map(([slug, [caption, alt, description]]) => [slug, {
      src: `/assets/logistique/${set.module[0]}00/${set.module}/${set.scope}/log-${set.module}-${slug}-photo-v014.webp`, caption, alt, description,
    } satisfies TheoryImageCell]))
    return [set.module, { set, photos }]
  }))

  return units.map((unit) => {
    const module = illustrations.get(unit.module)
    if (!module) return unit
    const { set, photos } = module
    if (unit.kind === 'glossaire') {
      return { ...unit, revision: set.glossaryRevision, illustrations: {
        ...unit.illustrations, ...Object.fromEntries([...photos.values()].map((photo) => [photo.caption, photo])),
      } }
    }
    if (unit.kind !== 'theorie') return unit

    function addRows(blocks: readonly Block[], rows: readonly PhotoRow[]): Block[] {
      const tables = rows.map(([heading, label, ...slugs]): TheoryPhotoTable =>
        [heading, label, ...slugs.map((slug) => photos.get(slug)!)])
      return addLogistiqueTheoryPhotoRows(blocks, tables)
    }

    return { ...unit, revision: `${unit.module}-v004`, blocks: addRows(unit.blocks, set.course),
      summaryBlocks: unit.summaryBlocks && addRows(unit.summaryBlocks, set.summary) }
  })
}
