import { fitFleContent } from '@/fle/fit-content'
import { fitCorrectionNotes } from '@/components/generator/correction-layout'
/**
 * Photo d’une feuille déjà rendue, avec les mêmes règles que l’impression
 * (marges miroir, pas de réduction d’aperçu).
 */
import { waitForWorksheetDiagrams } from '@/components/math/diagram-print'

function printOverridesCss(): string {
  const parts: string[] = []
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSMediaRule && /\bprint\b/.test(rule.media.mediaText)) {
        for (const inner of rule.cssRules) parts.push(inner.cssText)
      } else if (rule instanceof CSSImportRule && rule.styleSheet) {
        try {
          visit(rule.styleSheet.cssRules)
        } catch {
          /* feuille distante */
        }
      }
    }
  }
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules)
    } catch {
      /* feuille distante */
    }
  }
  return parts.join('\n')
}

function copyDocumentStyles(doc: Document) {
  for (const node of document.querySelectorAll('link[rel="stylesheet"], style')) {
    doc.head.appendChild(node.cloneNode(true))
  }
  for (const sheet of document.adoptedStyleSheets ?? []) {
    const style = doc.createElement('style')
    style.textContent = [...sheet.cssRules].map((rule) => rule.cssText).join('\n')
    doc.head.appendChild(style)
  }
  const print = doc.createElement('style')
  print.textContent = `${printOverridesCss()}
html,body{margin:0;background:#fff}
.print-only-sheets{display:block!important}
`
  doc.head.appendChild(print)
}

async function waitAssets(doc: Document, root: ParentNode) {
  const links = [...doc.querySelectorAll('link[rel="stylesheet"]')]
  await Promise.all(
    links.map(
      (link) =>
        new Promise<void>((resolve) => {
          const el = link as HTMLLinkElement
          if (el.sheet) {
            resolve()
            return
          }
          el.addEventListener('load', () => resolve(), { once: true })
          el.addEventListener('error', () => resolve(), { once: true })
        }),
    ),
  )
  const images = [...root.querySelectorAll('img')]
  await Promise.all(
    images.map(async (img) => {
      img.loading = 'eager'
      if (img.getAttribute('src')) await img.decode()
    }),
  )
  if (doc.fonts?.ready) await doc.fonts.ready
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve())
    })
  })
}

function openFrame() {
  const iframe = document.createElement('iframe')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.tabIndex = -1
  iframe.style.cssText =
    'position:fixed;left:-2000px;top:0;width:297mm;height:297mm;border:0;pointer-events:none'
  document.body.appendChild(iframe)
  const doc = iframe.contentDocument
  if (!doc) {
    iframe.remove()
    throw new Error('La fiche n’a pas pu être préparée.')
  }
  doc.open()
  doc.write('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>')
  doc.close()
  const base = doc.createElement('base')
  base.href = document.baseURI
  doc.head.appendChild(base)
  doc.documentElement.className = document.documentElement.className
  doc.documentElement.lang = document.documentElement.lang
  doc.documentElement.style.cssText = document.documentElement.style.cssText
  copyDocumentStyles(doc)
  return { iframe, doc, ready: waitAssets(doc, doc) }
}

export function createWorksheetRasterizer() {
  let frame: ReturnType<typeof openFrame> | undefined
  async function prepare(sheets: readonly HTMLElement[]) {
    frame ??= openFrame()
    const { doc, ready } = frame
    await ready
    const stage = doc.createElement('div')
    stage.className = 'sheet-stage print-only-sheets'
    stage.style.cssText = sheets[0]?.closest<HTMLElement>('.print-only-sheets')?.style.cssText ?? ''
    stage.append(...sheets.map(sheet => doc.importNode(sheet, true)))
    doc.body.replaceChildren(stage)
    await waitAssets(doc, stage)
    stage.querySelectorAll<HTMLElement>('.fle-sheet-content').forEach(fitFleContent)
    stage.querySelectorAll<HTMLElement>('[data-worksheet-domain]:has(.tcm-marking-rule)').forEach(fitCorrectionNotes)
    return stage
  }
  return {
    async measure<T>(sheets: readonly HTMLElement[], read: (stage: HTMLElement) => T) {
      return read(await prepare(sheets))
    },
    async capture(sheet: HTMLElement, validate?: (stage: HTMLElement) => void) {
      await waitForWorksheetDiagrams(sheet)
      const stage = await prepare([sheet])
      const node = stage.firstElementChild as HTMLElement
      validate?.(stage)
      const { domToCanvas } = await import('modern-screenshot')
      return domToCanvas(node, { scale: 2, backgroundColor: '#ffffff' })
    },
    close() {
      frame?.iframe.remove()
      frame = undefined
    },
  }
}

const bookRasterizer = createWorksheetRasterizer()
export const rasterWorksheet = bookRasterizer.capture
export const closePrintFrame = bookRasterizer.close
