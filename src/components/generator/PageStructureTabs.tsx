import { hasLockedItems } from '@/components/generator/libre/flat-items'
import { TabRemoveButton } from '@/components/generator/TabRemoveButton'
import { isGrammaireTheoryType } from '@/grammaire/types'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { exerciseTypeById } from '@/math/catalog'
import { removePageBlock } from '@/math/page-model'
import { mathTheoryTopic } from '@/math/theory-lessons'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import type { Dispatch, SetStateAction } from 'react'
import type { ExerciseBlock, PageConfig, WorksheetPage } from '@/math/types'

export type PageStructureTabsProps = {
  worksheets: WorksheetPage[]
  pages: PageConfig[]
  safeSheetIndex: number
  setSheetIndex: Dispatch<SetStateAction<number>>
  setBlockIndex: Dispatch<SetStateAction<number>>
  setPages: Dispatch<SetStateAction<PageConfig[]>>
  pageIndex: number
  pageExerciseBlocks: ExerciseBlock[]
  safeBlockIndex: number
  activeSheet: WorksheetPage | undefined
  firstExerciseNo: number
  isTpmLike: boolean
  fixedAssessmentStructure?: boolean
  libreMode: boolean
  addPage: () => void
  addExerciseOnPage: () => void
  removePage: (configIdx: number) => void
}

export function PageStructureTabs({
  worksheets,
  pages,
  safeSheetIndex,
  setSheetIndex,
  setBlockIndex,
  setPages,
  pageIndex,
  pageExerciseBlocks,
  safeBlockIndex,
  activeSheet,
  firstExerciseNo,
  isTpmLike,
  fixedAssessmentStructure = false,
  libreMode,
  addPage,
  addExerciseOnPage,
  removePage,
}: PageStructureTabsProps) {
  const placement = pages[pageIndex]?.domain === 'tpf' && pages.some((page) => tpfPlacementTask(page.exerciseType))
  const fixedStructure = isTpmLike || placement || fixedAssessmentStructure
  const activeConfig = activeSheet?.configIndex ?? safeSheetIndex
  const renderedBlocks = new Map(worksheets
    .filter((sheet, index) => (sheet.configIndex ?? index) === activeConfig)
    .flatMap((sheet) => sheet.blocks.map((block, index) => [block.sourceBlockIndex ?? index, block] as const)))

  function removeExercise() {
    const block = pageExerciseBlocks[safeBlockIndex]
    if (block && hasLockedItems(block) &&
      !window.confirm('Retirer cet exercice et ses questions verrouillées ?')) return
    const numbers = pageExerciseBlocks.map((entry, index) =>
      renderedBlocks.get(index)?.exerciseIndex ?? entry.exerciseNo ?? firstExerciseNo + index)
    setPages((current) => current.map((page, index) =>
      index === pageIndex ? removePageBlock(page, safeBlockIndex, numbers) : page))
    setBlockIndex(Math.max(0, safeBlockIndex - 1))
  }

  return (
    <>
      {!libreMode && <div className="panel-title"><h3>Paramètres de l’activité</h3></div>}
      <div className="page-navigation-controls">
        <div className={`mode-toggle is-tabs page-tabs${activeSheet?.domain === 'jeux' ? ' is-card-tabs' : ''}`}
          role="group" aria-label="Feuilles">
          {worksheets.map((sheet, index) => {
            if (sheet.isContinuation) return null
            const config = sheet.configIndex ?? index
            const isJeux = sheet.domain === 'jeux'
            const sideLabel = sheet.title?.includes('—') ? sheet.title.split('—').pop()?.trim() : undefined
            const lotoGrid = sheet.items[0]?.gameBoard?.panels?.[0]?.title
            const lotoPage = lotoGrid ? Math.ceil(Number(lotoGrid.match(/\d+$/)?.[0]) / 3) : 0
            const cue = lotoPage > 0 && sideLabel ? `${sideLabel} ${lotoPage}` : sideLabel
            const tabLabel = isJeux ? cue ?? String(index + 1) : String(config + 1)
            const active = isJeux ? safeSheetIndex === index : config === activeConfig
            return (
              <button key={`${config}-main-${index}`} type="button" className={active ? 'active' : ''}
                aria-pressed={active} aria-label={isJeux && cue ? cue : `Page ${config + 1}`}
                title={sheet.domain === LOGISTIQUE_PQ_DOMAIN ? sheet.blocks[0]?.title : undefined}
                onClick={() => {
                  setSheetIndex(index)
                  setBlockIndex(0)
                }}>
                <span className="tab-number">{tabLabel}</span>
              </button>
            )
          })}
          {!fixedStructure && pages.length > 1 && (
            <TabRemoveButton label="Retirer cette page" onRemove={() => removePage(pageIndex)} />
          )}
        </div>
        {!fixedStructure && (
          <div className="page-structure-actions">
            <button className="button secondary" type="button" onClick={addPage}>+ Page</button>
            {pages[pageIndex]?.domain !== 'acm' && pages[pageIndex]?.domain !== 'société' && pages[pageIndex]?.domain !== LOGISTIQUE_PQ_DOMAIN && (
              <button className="button secondary" type="button" onClick={addExerciseOnPage}>+ Exercice</button>
            )}
          </div>
        )}
      </div>
      {pageExerciseBlocks.length > 1 && (
        <div className="mode-toggle is-tabs page-tabs exercise-tabs" role="group" aria-label="Exercices de la page">
          {pageExerciseBlocks.map((block, index) => {
            const number = renderedBlocks.get(index)?.exerciseIndex ?? firstExerciseNo + index
            const active = safeBlockIndex === index
            const grammarTheory = isGrammaireTheoryType(block.exerciseType)
            const title = exerciseTypeById[block.exerciseType]?.label
            const mathTitle = mathTheoryTopic(block.exerciseType) ? title : undefined
            const label = mathTitle ?? (grammarTheory ? `Théorie · ${title ?? 'Grammaire'}` : `Exercice ${number}`)
            return (
              <button key={index} type="button" className={active ? 'active' : ''} onClick={() => setBlockIndex(index)}
                aria-pressed={active} aria-label={label}>
                <span className="tab-number">{mathTitle ?? (grammarTheory ? 'Théorie' : number)}</span>
              </button>
            )
          })}
          {!isTpmLike && !fixedAssessmentStructure && (
            <TabRemoveButton label="Retirer cet exercice" onRemove={removeExercise} />
          )}
        </div>
      )}
    </>
  )
}
