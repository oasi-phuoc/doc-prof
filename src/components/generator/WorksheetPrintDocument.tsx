import { productionAssessment, ProductionAssessment, type Assessment } from '@/fle/ProductionAssessment'
import { isFleGuide } from '@/fle/folio'
import { Fragment, memo } from 'react'
import { WorksheetPrintImages } from '@/components/WorksheetImage'
import { DualA5Sheet, WorksheetSheet } from '@/components/generator/WorksheetSheet'
import type { InstitutionalHeader } from '@/components/math/PrintDocumentChrome'
import { InteractionCorrigeSheet, OralDescriptionCorrigeSheet } from '@/components/tcf/InteractionCorrigeSheet'
import { PeEvaluationSheet } from '@/components/tcf/PeEvaluationSheet'
import { TranscriptionAppendixSheet } from '@/components/tcf/TranscriptionAppendixSheet'
import { LOGISTIQUE_PQ_DOMAIN } from '@/logistique/domains'
import type { WorksheetPage } from '@/math/types'
import { interactionCorrectionPages, isOralOnlyWorksheet, oralInteractionsOf, oralRepliesOf, type InteractionTurn, type OralCorrectionExercise } from '@/tcf/interaction-lines'
import { peEvaluationsOf, type PeEvaluation } from '@/tcf/pe-evaluation'
import { collectWorksheetTranscriptions, paginateTranscriptions, type TranscriptionEntry } from '@/tcf/transcriptions'
import type { TcfRepliqueLocuteur } from '@/tcf/types'
import type { A5WorksheetPair } from './sheet-format'

export type WorksheetPrintChrome = {
  institutional: InstitutionalHeader
  evalMode: boolean
  documentTotalPoints: number
  pointsPerQuestion: number
  hideChrome?: boolean
}

type OralCorrectionAppendix = { exercise: OralCorrectionExercise; domain: string; afterSheet: number; activityKey: string } & (
  { kind: 'po-description' } | { kind: 'po'; speaker: TcfRepliqueLocuteur; turns: InteractionTurn[]; part: number }
)

type FleAppendix = { kind:'fle'; assessment:Assessment; afterSheet:number; id:string }
export type CorrectionAppendix = FleAppendix | { kind: 'pe'; evaluation: PeEvaluation; afterSheet: number } | OralCorrectionAppendix

type CorrectionData = {
  correctionFollow: CorrectionAppendix[]
  transcriptionPacks: TranscriptionEntry[][]
}

export type WorksheetPrintRevision = {
  worksheets: WorksheetPage[]
  pairs: A5WorksheetPair[] | null
  chromeProps: WorksheetPrintChrome
  imageSources: Record<string, string>
  fontScale: number
  correctionsOnly?: boolean
  withCorrections: boolean
  seed: number
  issue?: string
}

const correctionsByDocument = new WeakMap<WorksheetPage[] | A5WorksheetPair[], { fontScale: number; data: CorrectionData }>()

export function worksheetCorrectionAppendices(
  worksheets: WorksheetPage[], pairs: A5WorksheetPair[] | null, correctionFontScale: number,
): CorrectionData {
  const key = pairs ?? worksheets
  const previous = correctionsByDocument.get(key)
  if (previous?.fontScale === correctionFontScale) return previous.data
  const physicalSheets = pairs
    ? pairs.map(({ left, right }) => [left, right].filter(sheet => sheet !== undefined))
    : worksheets.map(sheet => [sheet])
  const pages = new Map<string, CorrectionAppendix>()
  physicalSheets.forEach((sheets, afterSheet) => {
    for (const sheet of sheets) {
      const assessment=productionAssessment(sheet)
      if (assessment) {
        const id='fle:'+afterSheet+':'+sheets.indexOf(sheet)
        pages.set(id,{kind:'fle',id,assessment,afterSheet})
      }
      for (const evaluation of peEvaluationsOf(sheet)) {
        pages.set(`pe:${evaluation.id}:${evaluation.title}`, { kind: 'pe', evaluation, afterSheet })
      }
      for (const { key: activityKey, exercise } of oralInteractionsOf(sheet)) {
        const descriptionKey = `po-description:${activityKey}`
        if (pages.has(descriptionKey)) continue
        const common = { exercise, domain: sheet.domain, afterSheet, activityKey }
        pages.set(descriptionKey, { ...common, kind: 'po-description' })
        const roles = [...new Set(oralRepliesOf(exercise).map(({ locuteur }) => locuteur))]
        for (const speaker of roles) {
          const key = `po:${activityKey}:${speaker}`
          interactionCorrectionPages(exercise, speaker, true, correctionFontScale).forEach((turns, part) =>
            pages.set(`${key}:${part}`, { ...common, kind: 'po', speaker, turns, part }))
        }
      }
    }
  })
  const data = {
    correctionFollow: [...pages.values()],
    transcriptionPacks: paginateTranscriptions(collectWorksheetTranscriptions(physicalSheets.flat())),
  }
  correctionsByDocument.set(key, { fontScale: correctionFontScale, data })
  return data
}

export function isPqReferenceSheet(page: WorksheetPage): boolean {
  return page.domain === LOGISTIQUE_PQ_DOMAIN && page.blocks.length > 0 &&
    page.blocks.every(block => Boolean(block.document) && block.items.length === 0)
}

function hasRegularCorrection(page: WorksheetPage): boolean {
  if (isFleGuide(page)) return false
  return page.items[0]?.logistiqueWorkshopPage?.face !== 'recto' && !isPqReferenceSheet(page) && !isOralOnlyWorksheet(page)
}

export function renderCorrectionAppendix(
  appendix: OralCorrectionAppendix | FleAppendix, pageNumber: number, total: number, chromeProps: WorksheetPrintChrome,
) {
  if (appendix.kind==='fle') return <ProductionAssessment key={appendix.id} assessment={appendix.assessment}
    pageNumber={pageNumber} total={total} reference={chromeProps.institutional.reference} hideChrome={chromeProps.hideChrome}/>
  const props = { exercise: appendix.exercise, domain: appendix.domain, pageNumber, totalPages: total,
    reference: chromeProps.institutional.reference, hideChrome: chromeProps.hideChrome }
  if (appendix.kind === 'po-description') return <OralDescriptionCorrigeSheet key={`${appendix.activityKey}:description`} {...props} />
  return <InteractionCorrigeSheet
    key={`${appendix.activityKey}:${appendix.speaker}:${appendix.part}`}
    {...props}
    speaker={appendix.speaker}
    turns={appendix.turns}
    continuation={appendix.part > 0}
  />
}

export const WorksheetPrintDocument = memo(function WorksheetPrintDocument({
  revision, exporting,
}: { revision: WorksheetPrintRevision; exporting: boolean }) {
  const { pairs, withCorrections, fontScale, chromeProps, imageSources, seed, issue } = revision
  const guides = revision.worksheets.filter(isFleGuide)
  const plans = guides.filter(page=>page.items[0]?.flePage?.dossier?.options.fide)
  const worksheets = guides.length ? revision.worksheets.filter(p=>!isFleGuide(p)) : revision.worksheets
  if (issue) return <section className="worksheet-sheet sheet-odd"><p>{issue}</p></section>
  const total = pairs?.length ?? worksheets.length
  const correctionData = withCorrections ? worksheetCorrectionAppendices(worksheets, pairs, fontScale) : undefined
  const correctionFollow = correctionData?.correctionFollow ?? []
  const transcriptionPacks = correctionData?.transcriptionPacks ?? []
  const regularCorrectionCount = !withCorrections ? 0 : pairs
    ? pairs.filter(({ left, right }) => [left, right].some(page => page && hasRegularCorrection(page))).length
    : worksheets.filter(hasRegularCorrection).length
  const correctionTotal = regularCorrectionCount + correctionFollow.length + transcriptionPacks.length
  const correctionByExercise = new Map<string, OralCorrectionAppendix[]>()
  for (const appendix of correctionFollow) {
    if (appendix.kind === 'pe' || appendix.kind==='fle') continue
    const existing = correctionByExercise.get(appendix.activityKey) ?? []
    existing.push(appendix)
    correctionByExercise.set(appendix.activityKey, existing)
  }
  let answerPageNumber = 0
  const printFleAssessments = (index:number) => correctionFollow.flatMap(appendix=>
    appendix.kind==='fle' && appendix.afterSheet===index
      ? [renderCorrectionAppendix(appendix,++answerPageNumber,correctionTotal,chromeProps)] : [])
  const printOralAppendices = (sheets: (WorksheetPage | undefined)[]) => sheets.flatMap((sheet) => {
    if (!sheet || !correctionByExercise.size) return []
    return oralInteractionsOf(sheet).flatMap(({ key }) => {
      const appendices = correctionByExercise.get(key) ?? []
      correctionByExercise.delete(key)
      return appendices.map(appendix => renderCorrectionAppendix(appendix, ++answerPageNumber, correctionTotal, chromeProps))
    })
  })
  return (
    <WorksheetPrintImages sources={imageSources}>
      {revision.correctionsOnly ? null : pairs
        ? pairs.map(({ left, right }, index) => (
            <DualA5Sheet
              key={`print-student-a5-${seed}-${index}`}
              leftPage={left}
              rightPage={right}
              pageNumber={index + 1}
              sheetIndex={index + 1}
              total={total}
              {...chromeProps}
              mode="student"
            />
          ))
        : worksheets.map((page, index) => (
            <WorksheetSheet
              key={`print-student-${page.exerciseType}-${seed}-${index}`}
              page={page}
              pageNumber={index + 1}
              sheetIndex={index + 1}
              total={total}
              {...chromeProps}
              mode="student"
            />
          ))}
      {(withCorrections || !worksheets.length) && guides.filter(page=>!page.items[0]?.flePage?.dossier?.options.fide).map((page,index)=>(
        <WorksheetSheet key={'print-guide-'+index} page={page} pageNumber={0} total={0}
          sheetIndex={index+1} {...chromeProps} mode="student"/>
      ))}
      {withCorrections ? (
        <>
          {pairs
            ? pairs.map(({ left, right }, index) => {
                const regularCorrection = [left, right].some(page => page && hasRegularCorrection(page))
                const pageNumber = regularCorrection ? ++answerPageNumber : 0
                return <Fragment key={`print-answers-a5-${seed}-${index}`}>
                  {regularCorrection && <DualA5Sheet leftPage={left} rightPage={right} pageNumber={pageNumber}
                    sheetIndex={exporting ? pageNumber : total + pageNumber} total={correctionTotal}
                    {...chromeProps} mode="answers" />}
                  {printOralAppendices([left, right])}
                  {printFleAssessments(index)}
                </Fragment>
              })
            : worksheets.map((page, index) => {
                const regularCorrection = hasRegularCorrection(page)
                const pageNumber = regularCorrection ? ++answerPageNumber : 0
                return <Fragment key={`print-answers-${page.exerciseType}-${seed}-${index}`}>
                  {regularCorrection && <WorksheetSheet page={page} pageNumber={pageNumber}
                    sheetIndex={exporting ? pageNumber : total + pageNumber} total={correctionTotal}
                    {...chromeProps} mode="answers" />}
                  {printOralAppendices([page])}
                  {printFleAssessments(index)}
                </Fragment>
              })}
          {correctionFollow.flatMap((page, i) => page.kind === 'pe'
            ? [<PeEvaluationSheet key={`print-pe-${page.evaluation.id}-${i}`} evaluation={page.evaluation} />]
            : [])}
          {transcriptionPacks.map((entries, i) => (
            <TranscriptionAppendixSheet
              key={`print-transcription-${i}`}
              entries={entries}
              pageNumber={regularCorrectionCount + correctionFollow.length + i + 1}
              totalPages={correctionTotal}
              institutional={chromeProps.institutional}
              appendixIndex={i + 1}
              appendixTotal={transcriptionPacks.length}
            />
          ))}
        </>
      ) : null}
      {withCorrections && plans.map((page,index)=>(
        <WorksheetSheet key={'print-plan-'+index} page={page} pageNumber={0} total={0}
          sheetIndex={index+1} {...chromeProps} mode="student"/>
      ))}
    </WorksheetPrintImages>
  )
})
