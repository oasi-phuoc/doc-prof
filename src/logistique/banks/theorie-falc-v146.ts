import type { LogistiqueUnit } from '../approved-banks'
import type { ReviewBlock } from './revue-pdf-100-200-v143'
import { approvisionnement } from './falc/approvisionnement'
import { fondationsService } from './falc/fondations-service'
import { gestionNumeriqueProjets, optionStockage } from './falc/gestion-numerique-projets'
import type { FalcIdea, FalcModules } from './falc/ideas'
import { stockageProduction } from './falc/stockage-production'
import { transport } from './falc/transport'

const modules: FalcModules = {
  ...fondationsService, ...approvisionnement, ...stockageProduction, ...transport, ...gestionNumeriqueProjets,
}

function renderIdeas(ideas: readonly FalcIdea[], sources: readonly ReviewBlock[]): ReviewBlock[] {
  return ideas.flatMap<ReviewBlock>(({ title, tone, points, figure }) => {
    const image = figure && sources.find((block) =>
      block.kind === 'image' && block.src.includes(`-${figure}-schema-`))
    return [
      { kind: 'heading', sub: true, text: title, logistiqueFalcTone: tone },
      { kind: 'list', items: [...points] },
      ...(image ? [image] : []),
    ]
  })
}

export function addLogistiqueFalc(unit: LogistiqueUnit): LogistiqueUnit {
  if (unit.kind !== 'theorie') return unit
  const ideas = modules[unit.module]
  const title = unit.blocks.find((block) => block.kind === 'heading')
  if (!ideas || !title) return unit

  const falcBlocks = { ...unit.falcBlocks }
  const content = renderIdeas(ideas, unit.blocks)
  for (const diploma of unit.approvedFor) {
    falcBlocks[diploma] ??= [
      title,
      { kind: 'note', text: `{g}L’essentiel en FALC{/g} · ${diploma}` },
      ...content,
    ]
  }

  const stock = unit.optionBlocks?.['option-stockage']
  const complement = optionStockage[unit.module]
  if (!stock || !complement) return { ...unit, falcBlocks }
  return {
    ...unit,
    falcBlocks,
    optionBlocks: {
      ...unit.optionBlocks,
      'falc-stockage': [
        title,
        { kind: 'note', text: '{g}L’essentiel en FALC{/g} · CFC · Option Stockage' },
        ...content,
        ...renderIdeas(complement, stock),
      ],
    },
  }
}
