import { jsPDF } from 'jspdf'
import { DEFAULT_INSTITUTIONAL_LOGO } from '@/components/math/PrintDocumentChrome'
import { coverDrawing, type Cover } from './cover'
import { pdfText } from './pdfText'

export function createCoverPdf(covers: Cover[], logo: string) {
  if (!covers.length) throw Error('Choisissez au moins un élève.')
  const doc = new jsPDF({ format: 'a3', orientation: 'landscape', unit: 'mm', compress: true })
  const { text, split } = pdfText(doc, '#17171a')
  covers.forEach((cover, i) => {
    if (i) doc.addPage('a3', 'landscape')
    for (const item of coverDrawing(cover)) {
      if (item.type === 'logo') doc.addImage(logo, 'PNG', item.x, item.y, item.width, item.height, 'valais')
      else if (item.type === 'line') doc.setDrawColor('#242429').setLineWidth(item.stroke).line(item.x, item.y, item.x2, item.y2)
      else {
        let size = item.size * 72 / 25.4
        while (size > 4 && split(item.value, item.width, size, item.bold).length > 1) size -= .25
        text(item.value, item.x, item.y, size, item.bold)
      }
    }
  })
  return doc
}

export async function downloadCovers(covers: Cover[]) {
  const logo = new Image()
  logo.src = DEFAULT_INSTITUTIONAL_LOGO
  await logo.decode()
  const canvas = document.createElement('canvas')
  canvas.width = logo.naturalWidth
  canvas.height = logo.naturalHeight
  const context = canvas.getContext('2d')
  if (!context) throw Error('Blason indisponible.')
  context.drawImage(logo, 0, 0)
  createCoverPdf(covers, canvas.toDataURL('image/png')).save('pages-de-garde-A3.pdf')
}
