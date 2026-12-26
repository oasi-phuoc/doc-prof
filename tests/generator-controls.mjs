/** SelectBox announces the field label followed by the selected value. */
export function generatorButton(scope, name) {
  const button = scope.getByRole('button', { name, exact: typeof name === 'string' })
  if (typeof name !== 'string') return button
  const label = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const field = scope.getByRole('button', { name: new RegExp('^' + label + ' · ') })
  return button.or(field.and(scope.locator('button.select-control')))
}

export function observeWorksheetPdfDownload(page) {
  return page.evaluate(() => {
    const click = HTMLAnchorElement.prototype.click
    window.__worksheetPdfExports = 0
    HTMLAnchorElement.prototype.click = function () {
      if (this.download.endsWith('.pdf') && this.href.startsWith('blob:')) {
        const sheet = document.querySelector('.print-only-sheets')
        if (!this.download.endsWith('_CORRIGE.pdf')) window.__worksheetPdfExports++
        document.documentElement.dataset.printCalled = 'true'
        document.documentElement.dataset.printedSheets = String(sheet.querySelectorAll('.worksheet-sheet').length)
        document.documentElement.dataset.printedText = sheet.textContent
        return
      }
      return click.call(this)
    }
  })
}

export function seedAdditionSheet(page) {
  return page.addInitScript(() => {
    if (location.pathname !== '/generateur') return
    history.replaceState({ ...history.state, clairfleFiche: {
      id: null, name: 'Additions témoins', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true,
        pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne',
          difficulty: 'moyen', count: 8, columns: 2 }],
      },
    } }, '')
  })
}

export async function exportDefaultPdf(page) {
  const trigger = generatorButton(page, 'Exporter en PDF')
  const choose = await trigger.getAttribute('aria-haspopup') === 'dialog'
  await trigger.click()
  if (choose) await page.getByRole('dialog', { name: 'Exporter en PDF' }).getByRole('button', { name: 'Exporter', exact: true }).click()
}
