import { jsPDF } from 'jspdf'
import { waitForGrammarPrintImages } from '@/components/grammar/print-media'
import { waitForTcfPrintImages } from '@/tcf/object-transparency'
import { waitForWorksheetDiagrams } from '@/components/math/diagram-print'
import { createWorksheetRasterizer } from '@/livres/raster-sheet'
import { usesMathAutoPagination } from '@/math/worksheet-math-pagination'
import { mathOverflowLimit, worksheetExceedsPageLimit, worksheetPanelOverflows } from './worksheet-overflow'
import { waitForExport } from './abortable-export'

export class MathPdfPagination extends Error {
  readonly limits: Record<number, number>

  constructor(limits: Record<number, number>) {
    super('La fiche de mathématiques nécessite des pages de suite.')
    this.limits = limits
  }
}

function mathLimits(stage: HTMLElement): Record<number, number> {
  const limits: Record<number, number> = {}
  for (const panel of stage.querySelectorAll<HTMLElement>('[data-worksheet-config]')) {
    const limit = mathOverflowLimit(panel)
    if (limit === undefined || !worksheetPanelOverflows(panel)) continue
    const index = Number(panel.dataset.worksheetConfig)
    limits[index] = Math.min(limits[index] ?? Infinity, limit)
  }
  return limits
}

export function worksheetPdfBaseName(...titles: Array<string | undefined>) {
  for (const title of titles) {
    const name = title?.normalize('NFC')
      .replace(/[<>:"/\\|?*\u0000-\u001F]/g, ' ')
      .replace(/\s+/g, ' ').trim()
      .replace(/(?:_CORRIGE|\.pdf)+$/iu, '')
      .replace(/^[. ]+|[. ]+$/g, '')
      .slice(0, 100).trimEnd()
    if (name) return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name) ? `Fiche ${name}` : name
  }
  return 'Ma fiche'
}

// Éviter l’encodage JPEG synchrone et la copie de chaque page en base64.
async function jpegBytes(canvas: HTMLCanvasElement) {
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.94))
  if (!blob) throw new Error('La page n’a pas pu être convertie en image.')
  return new Uint8Array(await blob.arrayBuffer())
}

export async function createWorksheetPdfs(
  root: HTMLElement,
  studentPageCount: number,
  title: string,
  signal: AbortSignal,
  onProgress: (page: number, total: number) => void,
) {
  await waitForExport(Promise.all([
    document.fonts.ready, waitForGrammarPrintImages(root), waitForWorksheetDiagrams(root), waitForTcfPrintImages(root),
  ]), signal)
  signal.throwIfAborted()
  const pages = Array.from(root.querySelectorAll<HTMLElement>(':scope > .worksheet-sheet'))
  if (!pages.length || studentPageCount < 0 || pages.length < studentPageCount) throw new Error('Les pages de la fiche sont indisponibles.')
  onProgress(0, pages.length)
  const documents = [
    { name: title, sheets: pages.slice(0, studentPageCount) },
    { name: `${title}_CORRIGE`, sheets: pages.slice(studentPageCount) },
  ]
  const rasterizer = createWorksheetRasterizer()
  const files: Array<{ name: string; blob: Blob }> = []
  let rendered = 0
  try {
    const mathPages = pages.filter(sheet => usesMathAutoPagination(sheet.dataset.worksheetDomain) ||
      Array.from(sheet.querySelectorAll<HTMLElement>('[data-worksheet-domain]')).some(panel => usesMathAutoPagination(panel.dataset.worksheetDomain)))
    if (mathPages.length) {
      const limits = await waitForExport(rasterizer.measure(mathPages, mathLimits), signal)
      signal.throwIfAborted()
      if (Object.keys(limits).length) throw new MathPdfPagination(limits)
    }
    for (const { name, sheets } of documents) {
      let pdf: jsPDF | undefined
      for (const sheet of sheets) {
        signal.throwIfAborted()
        const orientation = sheet.matches('.is-a5-double, .is-ce-poster-landscape') ? 'landscape' : 'portrait'
        if (pdf) pdf.addPage('a4', orientation)
        else pdf = new jsPDF({ format: 'a4', orientation, unit: 'mm', compress: true })
        const number = pdf.getNumberOfPages()
        // Le rendu de la feuille est une image. Reporter les zones d’écoute
        // sur la page PDF à partir de la mise en page réelle d’impression.
        const links: { url: string; x: number; y: number; width: number; height: number }[] = []
        const drawing = rasterizer.capture(sheet, stage => {
          const bounds = stage.firstElementChild!.getBoundingClientRect()
          for (const qr of stage.querySelectorAll<SVGElement>('.fle-activity [data-audio-url]')) {
            const url = qr.dataset.audioUrl
            const box = qr.getBoundingClientRect()
            if (!url || !/^https?:\/\//i.test(url) || !box.width || !box.height) continue
            links.push({ url, x: (box.left - bounds.left) / bounds.width, y: (box.top - bounds.top) / bounds.height,
              width: box.width / bounds.width, height: box.height / bounds.height })
          }
          signal.throwIfAborted()
          if (worksheetExceedsPageLimit(stage)) throw new Error(
            `La page ${number} de « ${name} » dépasse la place disponible. Réduisez le nombre de questions ou ajoutez un saut de page.`,
          )
        }).then(canvas => {
          if (signal.aborted) {
            canvas.width = 0
            canvas.height = 0
            signal.throwIfAborted()
          }
          return canvas
        })
        const canvas = await waitForExport(drawing, signal)
        try {
          const jpeg = await waitForExport(jpegBytes(canvas), signal)
          signal.throwIfAborted()
          pdf.addImage(jpeg, 'JPEG', 0, 0,
            pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight())
          const w = pdf.internal.pageSize.getWidth()
          const h = pdf.internal.pageSize.getHeight()
          for (const link of links) pdf.link(link.x * w, link.y * h, link.width * w, link.height * h, { url: link.url })
        } finally {
          canvas.width = 0
          canvas.height = 0
        }
        onProgress(++rendered, pages.length)
      }
      if (pdf) {
        pdf.setProperties({ title: name })
        files.push({ name: `${name}.pdf`, blob: pdf.output('blob') })
      }
    }
    return files
  } finally {
    rasterizer.close()
  }
}
