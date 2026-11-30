import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type PhotoRow = readonly [heading: string, caption: string, ...photos: string[]]
export type TheoryPhotoTable = readonly [heading: string, label: string, ...cells: TheoryImageCell[]]

type ModuleIllustrationSet = {
  module: string
  scope: 'commun' | 'cfc'
  glossaryRevision: string
  theoryRevision?: string
  course: readonly PhotoRow[]
  summary: readonly PhotoRow[]
}

type IllustratedTerms = Record<string, readonly [term: string, alt: string, description: string]>
export type ModulePhotoSet = ModuleIllustrationSet & { photos: IllustratedTerms }
export type ModuleExampleSet = ModuleIllustrationSet & { examples: IllustratedTerms }

export function addLogistiqueTheoryPhotoRows(blocks: readonly Block[], tables: readonly TheoryPhotoTable[]): Block[] {
  return blocks.flatMap<Block>((block) => block.kind === 'heading' ? [block,
    ...tables.filter(([heading]) => heading === block.text)
      .map(([, label, ...cells]) => ({ kind: 'image-row' as const, label, caption: label, cells })),
  ] : [block])
}

export function illustrateLogistiqueModules(units: readonly LogistiqueUnit[],
  sets: readonly (ModulePhotoSet | ModuleExampleSet)[]): LogistiqueUnit[] {
  const illustrations = new Map(sets.map((set) => {
    const [terms, suffix] = 'photos' in set ? [set.photos, 'photo-v014'] : [set.examples, 'exemple-v001']
    const figures = new Map(Object.entries(terms).map(([slug, [caption, alt, description]]) => [slug, {
      src: `/assets/logistique/${set.module[0]}00/${set.module}/${set.scope}/log-${set.module}-${slug}-${suffix}.webp`, caption, alt, description,
    } satisfies TheoryImageCell]))
    return [set.module, { set, figures }]
  }))

  return units.map((unit) => {
    const module = illustrations.get(unit.module)
    if (!module) return unit
    const { set, figures } = module
    if (unit.kind === 'glossaire') {
      return { ...unit, revision: set.glossaryRevision, illustrations: {
        ...unit.illustrations, ...Object.fromEntries([...figures.values()].map((figure) => [figure.caption, figure])),
      } }
    }
    if (unit.kind !== 'theorie') return unit

    function addRows(blocks: readonly Block[], rows: readonly PhotoRow[]): Block[] {
      const tables = rows.map(([heading, label, ...slugs]): TheoryPhotoTable =>
        [heading, label, ...slugs.map((slug) => figures.get(slug)!)])
      return addLogistiqueTheoryPhotoRows(blocks, tables)
    }

    return { ...unit, revision: set.theoryRevision ?? `${unit.module}-v004`, blocks: addRows(unit.blocks, set.course),
      summaryBlocks: unit.summaryBlocks && addRows(unit.summaryBlocks, set.summary) }
  })
}
