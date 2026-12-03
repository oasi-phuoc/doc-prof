import type { TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { addLogistiqueTheoryPhotoRows, type TheoryPhotoTable } from './module-photos'

type GlossaryReference = { module: string; term: string; caption: string; description: string }
type Illustration = TheoryImageCell | GlossaryReference

type IllustratedList = readonly [
  heading: string,
  summaryHeading: string | undefined,
  caption: string,
  ...cells: Illustration[],
]

export type ModuleListIllustrations = Readonly<Partial<Record<string, readonly IllustratedList[]>>>

export function explainGlossaryPhoto(module: string, term: string, caption: string, description: string): GlossaryReference {
  return { module, term, caption, description }
}

export function theoryListImage(module: string, slug: string, kind: 'photo' | 'exemple',
  caption: string, alt: string, description: string): TheoryImageCell {
  const version = kind === 'photo' ? '014' : '001'
  return {
    src: `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-${slug}-${kind}-v${version}.webp`,
    caption, alt, description,
  }
}

function resolveTheoryTables(units: readonly LogistiqueUnit[]) {
  const glossaries = new Map(units.filter(unit => unit.kind === 'glossaire').map(unit => [unit.module, unit.illustrations]))
  function cell(illustration: Illustration): TheoryImageCell {
    if ('src' in illustration) return illustration

    const { module, term, caption, description } = illustration
    const figure = glossaries.get(module)?.[term]
    if (!figure) throw new Error(`Illustration logistique introuvable pour le module ${module} et le terme ${term}`)
    return { src: figure.src, alt: figure.alt, caption, description }
  }

  return function tables(heading: string, label: string, figures: Illustration[]): TheoryPhotoTable[] {
    const cells = figures.map(cell)
    const result: TheoryPhotoTable[] = []
    for (let start = 0; start < cells.length; start += 3) {
      result.push([heading, start === 0 ? label : `${label}, suite`, ...cells.slice(start, start + 3)])
    }
    return result
  }
}

export function illustrateLogistiqueLists(units: readonly LogistiqueUnit[], plans: ModuleListIllustrations, revision: string): LogistiqueUnit[] {
  const tables = resolveTheoryTables(units)
  return units.map(unit => {
    const plan = plans[unit.module]
    if (!plan || unit.kind !== 'theorie') return unit

    let heading = ''
    let index = 0
    const blocks = unit.blocks.flatMap<Extract<LogistiqueUnit, { kind: 'theorie' }>['blocks'][number]>((block) => {
      if (block.kind === 'heading') heading = block.text
      const next = plan[index]
      if (block.kind !== 'list' || !next || next[0] !== heading) return [block]

      index++
      const [, , label, ...figures] = next
      return [block, ...tables(heading, label, figures).map(([, title, ...cells]) => ({
        kind: 'image-row' as const, label: title, caption: title, cells,
      }))]
    })
    if (index !== plan.length) throw new Error(`Liste à illustrer introuvable dans le module ${unit.module} · ${plan[index]?.[0]}`)

    const summary = plan.flatMap<TheoryPhotoTable>(([, summaryHeading, label, ...figures]) =>
      summaryHeading ? tables(summaryHeading, label, figures) : [])
    return {
      ...unit, revision: `${unit.module}-${revision}`, blocks,
      summaryBlocks: unit.summaryBlocks && addLogistiqueTheoryPhotoRows(unit.summaryBlocks, summary),
    }
  })
}

export function illustrateLogistiqueChapters(units: readonly LogistiqueUnit[], plans: ModuleListIllustrations,
  revision: string): LogistiqueUnit[] {
  const tables = resolveTheoryTables(units)
  return units.map(unit => {
    const plan = plans[unit.module]
    if (!plan || unit.kind !== 'theorie') return unit

    const illustrate = (blocks: Extract<LogistiqueUnit, { kind: 'theorie' }>['blocks'], view: 'course' | 'summary') => {
      const headings = new Set(blocks.flatMap(block => block.kind === 'heading' ? [block.text] : []))
      const rows = plan.flatMap(([course, summary, label, ...figures]) => {
        const heading = view === 'course' ? course : summary
        if (!heading) return []
        if (!headings.has(heading)) throw new Error(`Chapitre à illustrer introuvable dans le module ${unit.module} · ${view} · ${heading}`)
        return tables(heading, label, figures)
      })
      return addLogistiqueTheoryPhotoRows(blocks, rows)
    }

    return {
      ...unit,
      revision: `${unit.module}-${revision}`,
      blocks: illustrate(unit.blocks, 'course'),
      summaryBlocks: unit.summaryBlocks && illustrate(unit.summaryBlocks, 'summary'),
    }
  })
}
