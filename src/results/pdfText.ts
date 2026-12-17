import type { jsPDF } from 'jspdf'

// Les polices intégrées de jsPDF ne couvrent pas tous les alphabets des noms d’élèves.
export function pdfText(doc: jsPDF, ink: string) {
  const latin = /^[\u0020-\u00ff\u0152\u0153\u2013\u2014\u2018-\u201d\u2022\u2026\u20ac\u202f]*$/u
  const canvas = typeof document === 'undefined' ? null : document.createElement('canvas')
  const context = canvas?.getContext('2d')
  const pixelsPerMillimetre = 96 / 25.4
  const font = (size: number, bold: boolean) => (bold ? 'bold ' : '') + (size * 96 / 72) + 'px Arial, sans-serif'

  function split(value: string, available: number, size: number, bold = false) {
    if (!context || latin.test(value)) {
      doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size)
      return doc.splitTextToSize(value, available) as string[]
    }
    context.font = font(size, bold)
    const lines: string[] = []
    let line = ''
    for (const character of value) {
      if (line && context.measureText(line + character).width > available * pixelsPerMillimetre) {
        lines.push(line.trimEnd())
        line = character.trimStart()
      } else line += character
    }
    if (line) lines.push(line)
    return lines
  }

  function text(value: string, x: number, at: number, size = 9, bold = false, color = ink) {
    if (canvas && context && !latin.test(value)) {
      const resolution = 2
      context.font = font(size, bold)
      const glyph = context.measureText(value)
      const height = size * 96 / 72 * 1.55
      const ascent = size * 96 / 72 * 1.12
      canvas.width = Math.ceil((glyph.width + 3) * resolution)
      canvas.height = Math.ceil(height * resolution)
      context.scale(resolution, resolution)
      context.font = font(size, bold)
      context.textAlign = 'left'
      context.fillStyle = color
      context.fillText(value, 1, ascent)
      doc.addImage(canvas, 'PNG', x, at - ascent / pixelsPerMillimetre,
        canvas.width / resolution / pixelsPerMillimetre, canvas.height / resolution / pixelsPerMillimetre)
    } else {
      doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(color)
        .text(value.replace(/\u202f/g, ' '), x, at)
    }
  }

  return { split, text }
}
