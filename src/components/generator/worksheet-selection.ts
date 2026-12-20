import { exerciseTypeById } from '@/math/catalog'
import { pageBlocks, replacePageBlocks } from '@/math/page-model'
import type { ExerciseBlock } from '@/math/types'
import { TCM_CFR_STEPS } from '@/tcm-cfr/test'
import { markFrenchAssessmentCopy } from '@/tcf/assessment'
import { TCF_COMPETENCES } from '@/tcf/catalog'
import { tcfExerciseById } from '@/tcf/loader'
import { TCF_PO_GROUPS, tcfGroupId } from '@/tcf/sources'
import { markMathAssessmentCopy, mathAssessmentBlockGroups, renumberMathAssessment } from '@/tpm/assessment'
import { isTheoryMenuType } from './generator-derived'
import { mathTopicOptions } from './math-topic-variants'
import type { WorksheetPlan } from './usePageNavigation'

export function normalizeSearch(text: string) {
  return text.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}/gu, '').replace(/œ/g, 'oe').replace(/[’‘]/g, "'")
}

type Choice = { id: string, label: string }
export type WorksheetChoiceGroup = { title: string, choices: Choice[] }

export function isTestPlan(plan: WorksheetPlan) {
  return plan.kind === 'math-test' || plan.kind === 'french-test'
}

// Une position identifie le choix, même si le type revient plusieurs fois.
// Les parties d'un même exercice de test portent le même numéro.
function entries(plan: WorksheetPlan, pageIndex: number) {
  const page = plan.pages[pageIndex]!
  const blocks = pageBlocks(page)
  const groups = plan.kind === 'math-test' ? mathAssessmentBlockGroups(page) : blocks.map((_, i) => [i])
  return groups.map(indices => ({
    id: pageIndex + '-' + indices[0],
    blocks: indices.map(i => blocks[i]!),
  }))
}

function testLabel(block: ExerciseBlock, label: string, domain: string) {
  if (domain === 'tcm-cfr') {
    const step = TCM_CFR_STEPS.find(s => s.id === block.exerciseNo)
    if (step) return step.label
  }
  if (block.exerciseType === 'tcf-po') {
    const ex = tcfExerciseById(block.tcfBankId, domain)
    const group = ex ? tcfGroupId(ex) : block.tcfScenario
    return TCF_PO_GROUPS.find(item => item.id === group)?.label ?? label
  }
  return label.replace(/^\d+(?:–\d+)?\s*—\s*/, '')
}

export function worksheetChoices(plan: WorksheetPlan) {
  const groups: WorksheetChoiceGroup[] = []
  const variants = new Map<string, ReturnType<typeof mathTopicOptions>>()
  plan.pages.forEach((page, index) => {
    if (index === 0 && isTestPlan(plan)) return
    for (const { id, blocks } of entries(plan, index)) {
      const block = blocks[0]!
      const type = block.exerciseType
      let label = exerciseTypeById[type]?.label || block.sheetTitle || 'Activité ' + (index + 1)
      let title = ''
      if (isTestPlan(plan)) {
        label = testLabel(block, label, page.domain)
        if (plan.kind === 'math-test') label = block.exerciseNo + ' · ' + label
        else title = TCF_COMPETENCES.find(item => item.topic === block.topic)?.label ?? ''
      } else if (page.domain === 'algèbre' || page.domain === 'géométrie') {
        if (!variants.has(type)) variants.set(type, mathTopicOptions(type))
        const options = variants.get(type)!
        if (options.length > 1) {
          const variant = options.find(([, settings]) => Object.entries(settings).every(
            ([key, value]) => block[key as keyof ExerciseBlock] === value))
          if (variant) {
            title = label
            label = variant[0]
          }
        }
      }
      if (isTheoryMenuType(type) && !label.startsWith('Théorie')) label = 'Théorie · ' + label
      // Conserver l’ordre de la fiche, y compris les théories intercalées.
      if (groups.at(-1)?.title !== title) groups.push({ title, choices: [] })
      groups.at(-1)!.choices.push({ id, label })
    }
  })
  return groups
}

export function selectWorksheet(plan: WorksheetPlan, omitted: ReadonlySet<string>): WorksheetPlan | undefined {
  if (!omitted.size) return plan.pages.length ? plan : undefined
  const pages = plan.pages.flatMap((page, index) => {
    if (index === 0 && isTestPlan(plan)) return [page]
    const all = entries(plan, index)
    const kept = all.filter(entry => !omitted.has(entry.id))
    if (!kept.length) return []
    if (kept.length === all.length) return [page]
    return [replacePageBlocks(page, kept.flatMap(entry => entry.blocks))]
  })
  if (pages.length <= (isTestPlan(plan) ? 1 : 0)) return
  // Les barèmes des évaluations personnalisées sont recalculés sur les activités restantes.
  if (plan.kind === 'math-test') return { ...plan, pages: markMathAssessmentCopy(renumberMathAssessment(pages)) }
  if (plan.kind === 'french-test') return { ...plan, pages: markFrenchAssessmentCopy(pages) }
  return { ...plan, pages }
}
