import { stepTitle } from '@/fle/dossier/parcours'
import { memo, startTransition, useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { isTheoryMenuType, typeMenuChoicesForBlock } from './generator-derived'
import { worksheetSheetsAtConfig } from './sheet-items'
import { TabRemoveButton } from '@/components/generator/TabRemoveButton'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import { tpfPlacementTask } from '@/tcf/tpf-placement'
import type { Dispatch, SetStateAction } from 'react'
import type { ExerciseBlock, PageConfig, WorksheetPage } from '@/math/types'

export type PageStructureTabsProps = {
  worksheets: WorksheetPage[]
  pages: PageConfig[]
  safeSheetIndex: number
  setSheetIndex: (index: number) => void
  setBlockIndex: Dispatch<SetStateAction<number>>
  pageIndex: number
  pageExerciseBlocks: readonly ExerciseBlock[]
  safeBlockIndex: number
  activeSheet: WorksheetPage | undefined
  firstExerciseNo: number
  isTpmLike: boolean
  fixedAssessmentStructure?: boolean
  libreMode: boolean
  addPage: () => void
  addExerciseOnPage: () => void
  removePage: (configIdx: number) => void
  removeExercise: (blockIndex: number) => void
  mobileStructureTarget?: HTMLDivElement | null
}

type WorksheetPageEntry = {
  index: number
  config: number
  isJeux: boolean
  label: string
  short: string
  title?: string
}

const pageEntriesByWorksheet = new WeakMap<readonly WorksheetPage[], WorksheetPageEntry[]>()

export function worksheetPageEntries(worksheets: readonly WorksheetPage[]): readonly WorksheetPageEntry[] {
  const existing = pageEntriesByWorksheet.get(worksheets)
  if (existing) return existing
  const entries = worksheets.flatMap((sheet, index) => {
    if (sheet.isContinuation) return []
    const config = sheet.configIndex ?? index
    const isJeux = sheet.domain === 'jeux'
    const dossier = sheet.items[0]?.flePage?.dossier
    const sideLabel = isJeux && sheet.title?.includes('—') ? sheet.title.split('—').pop()?.trim() : undefined
    const lotoGrid = isJeux ? sheet.items[0]?.gameBoard?.panels?.[0]?.title : undefined
    const lotoPage = lotoGrid ? Math.ceil(Number(lotoGrid.match(/\d+$/)?.[0]) / 3) : 0
    const cue = lotoPage > 0 && sideLabel ? `${sideLabel} ${lotoPage}` : sideLabel
    return [{
      index, config, isJeux,
      label: isJeux && cue ? cue : `Page ${config + 1}`,
      short: isJeux ? cue ?? String(index + 1) : String(config + 1),
      title: dossier ? sheet.items.flatMap(item=>{
        const face=item.flePage?.dossier
        return face ? [stepTitle(face.options.step ? face : {...face,count:1})] : []
      }).join(' · ')
        : sheet.domain === LOGISTIQUE_PQ_DOMAIN ? sheet.blocks[0]?.title : undefined,
    }]
  })
  pageEntriesByWorksheet.set(worksheets, entries)
  return entries
}

export function isWorksheetPageEntryActive(entry: WorksheetPageEntry, activeIndex: number, activeConfig: number) {
  return entry.isJeux ? entry.index === activeIndex : entry.config === activeConfig
}

const PageTab = memo(function PageTab({ index, label, short, title, active, onSelect }: {
  index: number
  label: string
  short: string
  title?: string
  active: boolean
  onSelect: (index: number) => void
}) {
  return <button type="button" className={active ? 'active' : ''}
    aria-pressed={active} aria-label={label} title={title} onClick={() => onSelect(index)}>
    <span className="tab-number">{short}</span>
  </button>
})

export function PageStructureTabs({
  worksheets,
  pages,
  safeSheetIndex,
  setSheetIndex,
  setBlockIndex,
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
  removeExercise,
  mobileStructureTarget,
}: PageStructureTabsProps) {
  const navigation = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const controls = navigation.current
    if (!controls) return
    const revealActive = () => {
      for (const button of controls.querySelectorAll<HTMLElement>('.tab-strip button.active')) {
        const row = button.parentElement!
        if (row.scrollWidth <= row.clientWidth) continue
        const left = button.getBoundingClientRect().left - row.getBoundingClientRect().left
        if (left < 0 || left + button.offsetWidth > row.clientWidth) {
          row.scrollLeft += left - (row.clientWidth - button.offsetWidth) / 2
        }
      }
    }
    revealActive()
    const observer = new ResizeObserver(revealActive)
    controls.querySelectorAll('.tab-strip').forEach(row => observer.observe(row))
    return () => observer.disconnect()
  }, [safeSheetIndex, safeBlockIndex, mobileStructureTarget, pageExerciseBlocks.length, pages.length])

  const placement = pages[pageIndex]?.domain === 'tpf' && pages.some((page) => tpfPlacementTask(page.exerciseType))
  const fixedStructure = isTpmLike || placement || fixedAssessmentStructure
  const activeConfig = activeSheet?.configIndex ?? safeSheetIndex
  const physicalSheets = useMemo(() => worksheetSheetsAtConfig(worksheets, activeConfig), [worksheets, activeConfig])
  const renderedBlocks = useMemo(() => {
    const firstBlocks = new Map<number, WorksheetPage['blocks'][number]>()
    for (const { sheet } of physicalSheets) {
      sheet.blocks.forEach((block, index) => {
        const sourceIndex = block.sourceBlockIndex ?? index
        if (!firstBlocks.has(sourceIndex)) firstBlocks.set(sourceIndex, block)
      })
    }
    return firstBlocks
  }, [physicalSheets])
  const selectPage = useCallback((index: number) => startTransition(() => {
    setSheetIndex(index)
    setBlockIndex(0)
  }), [setSheetIndex, setBlockIndex])

  const entries = worksheetPageEntries(worksheets)
  const exercises = pageExerciseBlocks.map((block, index) => {
    const number = renderedBlocks.get(index)?.exerciseIndex || firstExerciseNo + index
    const domain = pages[pageIndex]?.domain
    const theory = domain && isTheoryMenuType(block.exerciseType)
      ? typeMenuChoicesForBlock(domain, block).find(type => type.id === block.exerciseType)?.label ?? 'Théorie I' : undefined
    return { index, label: theory ?? `Exercice ${number}`, short: theory ?? number }
  })
  const canRemoveExercise = exercises.length > 1 && !fixedStructure
  const canAddExercise = !fixedStructure && pages[pageIndex]?.domain !== 'acm' && pages[pageIndex]?.domain !== 'société' &&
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
              {canRemoveExercise && <button type="button" onClick={() => removeExercise(safeBlockIndex)}>Retirer cet exercice</button>}
              {pages.length > 1 && <button type="button" onClick={() => removePage(pageIndex)}>Retirer cette page</button>}
            </div>,
            mobileStructureTarget,
          )}
        </>
      ) : (
        <div className="page-navigation-controls" ref={navigation}>
          {!fixedStructure && <button className="button secondary" type="button" onClick={addPage}>+ Page</button>}
          <div className={`mode-toggle is-tabs page-tabs${activeSheet?.domain === 'jeux' ? ' is-card-tabs' : ''}`}
            role="group" aria-label="Feuilles">
            <div className="tab-strip">
              {entries.map(entry => (
                <PageTab key={entry.index} index={entry.index} label={entry.label} short={entry.short} title={entry.title}
                  active={isWorksheetPageEntryActive(entry, safeSheetIndex, activeConfig)} onSelect={selectPage} />
              ))}
            </div>
            {!fixedStructure && pages.length > 1 && (
              <TabRemoveButton label="Retirer cette page" onRemove={() => removePage(pageIndex)} />
            )}
          </div>
          {canAddExercise && (
            <button className="button secondary" type="button" onClick={addExerciseOnPage}>+ Exercice</button>
          )}
          {(canAddExercise || exercises.length > 1) && (
            <div className="mode-toggle is-tabs page-tabs exercise-tabs" role="group" aria-label="Exercices de la page">
              <div className="tab-strip">
                {exercises.map(({ index, label, short }) => (
                  <button key={index} type="button" className={safeBlockIndex === index ? 'active' : ''} onClick={() => setBlockIndex(index)}
                    aria-pressed={safeBlockIndex === index} aria-label={label}>
                    <span className="tab-number">{short}</span>
                  </button>
                ))}
              </div>
              {canRemoveExercise && <TabRemoveButton label="Retirer cet exercice" onRemove={() => removeExercise(safeBlockIndex)} />}
            </div>
          )}
        </div>
      )}
    </>
  )
}
