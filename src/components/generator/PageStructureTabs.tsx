import { createPortal } from 'react-dom'
import { isTheoryMenuType, typeMenuChoicesForBlock } from './generator-derived'
import { hasLockedItems } from '@/components/generator/libre/flat-items'
import { TabRemoveButton } from '@/components/generator/TabRemoveButton'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { removePageBlock } from '@/math/page-model'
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
  mobileStructureTarget?: HTMLDivElement | null
}

export function worksheetPageEntries(worksheets: WorksheetPage[], activeIndex: number) {
  const activeConfig = worksheets[activeIndex]?.configIndex ?? activeIndex
  return worksheets.flatMap((sheet, index) => {
    if (sheet.isContinuation) return []
    const config = sheet.configIndex ?? index
    const isJeux = sheet.domain === 'jeux'
    const sideLabel = sheet.title?.includes('—') ? sheet.title.split('—').pop()?.trim() : undefined
    const lotoGrid = sheet.items[0]?.gameBoard?.panels?.[0]?.title
    const lotoPage = lotoGrid ? Math.ceil(Number(lotoGrid.match(/\d+$/)?.[0]) / 3) : 0
    const cue = lotoPage > 0 && sideLabel ? `${sideLabel} ${lotoPage}` : sideLabel
    return [{
      index,
      label: isJeux && cue ? cue : `Page ${config + 1}`,
      short: isJeux ? cue ?? String(index + 1) : String(config + 1),
      title: sheet.domain === LOGISTIQUE_PQ_DOMAIN ? sheet.blocks[0]?.title : undefined,
      active: isJeux ? activeIndex === index : config === activeConfig,
    }]
  })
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
  mobileStructureTarget,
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

  const entries = worksheetPageEntries(worksheets, safeSheetIndex)
  const exercises = pageExerciseBlocks.map((block, index) => {
    const number = renderedBlocks.get(index)?.exerciseIndex ?? firstExerciseNo + index
    const domain = pages[pageIndex]?.domain
    const theory = domain && isTheoryMenuType(block.exerciseType)
      ? typeMenuChoicesForBlock(domain, block).find(type => type.id === block.exerciseType)?.label ?? 'Théorie I' : undefined
    return { index, label: theory ?? `Exercice ${number}`, short: theory ?? number }
  })
  const canRemoveExercise = exercises.length > 1 && !fixedStructure
  const canAddExercise = pages[pageIndex]?.domain !== 'acm' && pages[pageIndex]?.domain !== 'société' &&
    pages[pageIndex]?.domain !== LOGISTIQUE_PQ_DOMAIN

  return (
    <>
      {!libreMode && <div className="panel-title"><h3>Paramètres de l’activité</h3></div>}
      {mobileStructureTarget ? (
        <>
          {exercises.length > 1 && <label className="generator-mobile-exercise">
            <span>Exercice de la page</span>
            <select value={safeBlockIndex} onChange={(event) => setBlockIndex(Number(event.target.value))}>
              {exercises.map(({ index, label }) => <option value={index} key={index}>{label}</option>)}
            </select>
          </label>}
          {!fixedStructure && createPortal(
            <div className="generator-mobile-structure" role="group" aria-label="Structure de la fiche">
              <button type="button" onClick={addPage}>Ajouter une page</button>
              {canAddExercise && <button type="button" onClick={addExerciseOnPage}>Ajouter un exercice</button>}
              {canRemoveExercise && <button type="button" onClick={removeExercise}>Retirer cet exercice</button>}
              {pages.length > 1 && <button type="button" onClick={() => removePage(pageIndex)}>Retirer cette page</button>}
            </div>,
            mobileStructureTarget,
          )}
        </>
      ) : (
        <>
          <div className="page-navigation-controls">
            <div className={`mode-toggle is-tabs page-tabs${activeSheet?.domain === 'jeux' ? ' is-card-tabs' : ''}`}
              role="group" aria-label="Feuilles">
              {entries.map(({ index, label, short, title, active }) => (
                <button key={index} type="button" className={active ? 'active' : ''}
                  aria-pressed={active} aria-label={label} title={title}
                  onClick={() => { setSheetIndex(index); setBlockIndex(0) }}>
                  <span className="tab-number">{short}</span>
                </button>
              ))}
              {!fixedStructure && pages.length > 1 && (
                <TabRemoveButton label="Retirer cette page" onRemove={() => removePage(pageIndex)} />
              )}
            </div>
            {!fixedStructure && (
              <div className="page-structure-actions">
                <button className="button secondary" type="button" onClick={addPage}>+ Page</button>
                {canAddExercise && <button className="button secondary" type="button" onClick={addExerciseOnPage}>+ Exercice</button>}
              </div>
            )}
          </div>
          {exercises.length > 1 && (
            <div className="mode-toggle is-tabs page-tabs exercise-tabs" role="group" aria-label="Exercices de la page">
              {exercises.map(({ index, label, short }) => (
                <button key={index} type="button" className={safeBlockIndex === index ? 'active' : ''} onClick={() => setBlockIndex(index)}
                  aria-pressed={safeBlockIndex === index} aria-label={label}>
                  <span className="tab-number">{short}</span>
                </button>
              ))}
              {canRemoveExercise && <TabRemoveButton label="Retirer cet exercice" onRemove={removeExercise} />}
            </div>
          )}
        </>
      )}
    </>
  )
}
