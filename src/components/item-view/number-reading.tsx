import { useMemo, type CSSProperties } from 'react'
import { numberToFrench } from '@/francais/french-numbers'
import { numberDrawingTemplates } from '@/math/number-drawing-templates'
import type { NumberDrawing } from '@/math/number-reading'
import type { PreviewMode } from '@/math/types'
import { StudyTheorySheet } from '@/components/generator/StudyTheorySheet'
import { WorksheetImage } from '@/components/WorksheetImage'
import numberWritingTable from '@/math/media/theory/falc/nombres-ecrire.png'
import { AudioQr } from './AudioQr'
import { MathTheoryPanel } from './math-theory-panel'
import './number-reading.css'

const chart = [
  [1, 11, 21], [2, 12, 22], [3, 13, 30], [4, 14, 40], [5, 15, 50],
  [6, 16, 60], [7, 17, 70], [8, 18, 80], [9, 19, 90], [10, 20, 100],
]

const chartAudio = 'https://raw.githubusercontent.com/oasi-phuoc/doc-prof/main/public/lib/audio/nombre/nombre-en-francais-denise-25.mp3'

const markedWords: Record<number, string> = {
  1: '[un]', 2: 'd[eu](x)', 3: 'tr[oi](s)', 4: 'q(u)atr(e)', 8: '(h)uit',
  9: 'n[eu]f', 11: '[on]z(e)', 12: 'd[ou]z(e)', 13: 'tr[ei]z(e)',
  14: 'q(u)atorz(e)', 15: 'qu[in]z(e)', 16: 's[ei]z(e)',
  18: 'dix-(h)uit', 19: 'dix-n[eu]f', 20: 'v[in](gt)',
  21: 'v[in](g)t et [un]', 22: 'v[in](g)t-d[eu](x)', 30: 'tr[en]t(e)',
  40: 'q(u)ar[an]t(e)', 50: 'c[in]q(u)[an]t(e)', 60: 's[oi]x[an]t(e)',
  70: 'sept[an]t(e)', 80: '(h)uit[an]t(e)', 90: 'non[an]t(e)', 100: 'c[en](t)',
}

export function FrenchNumberTable() {
  return (
    <table className="theory-table has-col-head" aria-label="Les nombres en chiffres et en lettres">
      <thead><tr><th scope="col">1 à 10</th><th scope="col">11 à 20</th><th scope="col">Après 20</th></tr></thead>
      <tbody>
        {chart.map((row, index) => <tr key={index}>{row.map(number => (
          <td key={number}>
            <span className="french-number-digit">{number}</span>
            <span>{(markedWords[number] ?? numberToFrench(number)).split(/(\[[^\]]+\]|\([^)]+\))/u).map((part, i) =>
              part.startsWith('[') ? <span key={i} className="french-number-sound">{part.slice(1, -1)}</span>
                : part.startsWith('(') ? <span key={i} className="french-number-silent">{part.slice(1, -1)}</span>
                  : part)}</span>
          </td>
        ))}</tr>)}
      </tbody>
    </table>
  )
}

export function FrenchNumberChart({ title, withSummary }: { title: string; withSummary: boolean }) {
  return (
    <StudyTheorySheet className="french-number-chart" data-math-model>
      <h2>{title}</h2>
      <MathTheoryPanel title="Objectif" accent="goal">
        <p>Je lis un nombre en chiffres et je le dis en français.</p>
        <p>Je passe de l’écriture en chiffres à l’écriture en lettres.</p>
      </MathTheoryPanel>
      <MathTheoryPanel title="Je découvre">
        <FrenchNumberTable />
        <WorksheetImage className="french-number-writing-table" src={numberWritingTable} width={920} height={258}
          alt="Centaines, 2 → deux cent. Dizaines et unités, 43 → quarante-trois. Nombre entier, 243 → deux cent quarante-trois." />
      </MathTheoryPanel>
      {withSummary && <MathTheoryPanel title="Je retiens" accent="summary"><FrenchNumberListening /></MathTheoryPanel>}
    </StudyTheorySheet>
  )
}

export function FrenchNumberListening({ takeaway }: { takeaway?: string }) {
  return (
    <div className="french-number-listening">
      <div>
        {takeaway && <p>{takeaway}</p>}
        <p>On dit « vingt <strong className="theory-mark-theme">et</strong> un », puis « vingt-deux ».</p>
        <p><strong>Écoutez</strong> les nombres de haut en bas, une colonne à la fois.</p>
      </div>
      <a href={chartAudio} target="_blank" rel="noreferrer" aria-label="Écouter les nombres de la fiche">
        <AudioQr src={chartAudio} label="Écouter les nombres de la fiche" placeholder="french-number-qr-placeholder" />
      </a>
    </div>
  )
}

const WIDTH = 760
const HEIGHT = 510
const artDirectory = `${import.meta.env.BASE_URL}lib/images/maths/numeration/`
type Point = { x: number; y: number }

function legacyDrawingPoints(drawing: NumberDrawing): Point[] {
  const anchors = drawing.outline.map(([x, y]) => ({ x: 48 + x! * 6.64, y: 38 + y! * 4.32 }))
  const edges = anchors.map((from, index) => {
    const to = anchors[(index + 1) % anchors.length]!
    return { from, to, length: Math.hypot(to.x - from.x, to.y - from.y), divisions: 1 }
  })
  const pointCount = drawing.numbers?.length ?? drawing.last - drawing.first + 1
  for (let i = edges.length; i < pointCount; i++) {
    const longest = edges.reduce((best, edge) => edge.length / edge.divisions > best.length / best.divisions ? edge : best)
    longest.divisions++
  }
  return edges.flatMap(({ from, to, divisions }) =>
    Array.from({ length: divisions }, (_, index) => ({
      x: from.x + (to.x - from.x) * index / divisions,
      y: from.y + (to.y - from.y) * index / divisions,
    })))
}

function numberDrawingImage(drawing: NumberDrawing, solved: boolean, themeColor: string) {
  if (typeof document === 'undefined') return undefined
  const template = numberDrawingTemplates.find(({ id }) => id === drawing.id)
  const height = template ? Math.round(WIDTH * template.height / template.width) : HEIGHT
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * 2
  canvas.height = height * 2
  const context = canvas.getContext('2d')
  if (!context) return undefined
  context.scale(2, 2)
  const points = template
    ? drawing.outline.map(([x, y]) => ({ x: x! * WIDTH / 100, y: y! * height / 100 }))
    : legacyDrawingPoints(drawing)
  const center = points.reduce((mean, { x, y }) => ({ x: mean.x + x / points.length, y: mean.y + y / points.length }), { x: 0, y: 0 })

  if (solved) {
    context.beginPath()
    points.forEach(({ x, y }, index) => index === 0 ? context.moveTo(x, y) : context.lineTo(x, y))
    context.closePath()
    context.lineWidth = 3
    context.strokeStyle = '#246447'
    context.stroke()
  }

  const labels: { point: Point; halfWidth: number }[] = []
  const labelHeight = template && height > WIDTH ? 24 : 19
  context.font = `bold ${labelHeight}px Arial, sans-serif`
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = themeColor
  context.lineWidth = 3
  context.lineJoin = 'round'
  context.strokeStyle = '#fff'
  points.forEach(({ x, y }, index) => {
    const number = String(drawing.numbers?.[index] ?? (drawing.first + index))
    const halfWidth = context.measureText(number).width / 2
    const angle = Math.atan2(y - center.y, x - center.x)
    const candidates = [21, 29, 38, 47].flatMap(radius => [0, .55, -.55, 1.05, -1.05, Math.PI].map(delta => ({
      x: Math.max(halfWidth + 2, Math.min(WIDTH - halfWidth - 2, x + Math.cos(angle + delta) * radius)),
      y: Math.max(labelHeight / 2, Math.min(height - labelHeight / 2, y + Math.sin(angle + delta) * radius)),
    })))
    const label = candidates.find(candidate =>
      labels.every(other => Math.abs(candidate.x - other.point.x) > halfWidth + other.halfWidth + 4 || Math.abs(candidate.y - other.point.y) > labelHeight + 2) &&
      points.every(other => Math.abs(candidate.x - other.x) > halfWidth + 6 || Math.abs(candidate.y - other.y) > labelHeight / 2 + 5),
    ) ?? candidates[0]!
    labels.push({ point: label, halfWidth })
    if (template) context.strokeText(number, label.x, label.y)
    context.fillText(number, label.x, label.y)
    if (index > 0) {
      context.beginPath()
      context.arc(x, y, 3.6, 0, Math.PI * 2)
      context.fill()
    }
  })
  return { src: canvas.toDataURL(), start: points[0]!, height, art: template && `${artDirectory}${template.id}.webp` }
}

export function ConnectNumberDrawing({ drawing, mode, themeColor = '#22242a' }: {
  drawing: NumberDrawing; mode: PreviewMode; themeColor?: string
}) {
  const solved = mode === 'answers'
  const image = useMemo(() => numberDrawingImage(drawing, solved, themeColor), [drawing, solved, themeColor])
  return (
    <figure className="connect-number-drawing" style={image ? { '--connect-number-ratio': WIDTH / image.height } as CSSProperties : undefined}>
      {solved && <figcaption>{drawing.name}</figcaption>}
      {image && (
        <div className="connect-number-frame">
          {image.art && <img className="connect-number-art" src={image.art} alt="" width={WIDTH} height={image.height} />}
          <img className="connect-number-image" src={image.src} width={WIDTH} height={image.height}
            alt={solved ? `Dessin terminé : ${drawing.name.toLowerCase()}.` : 'Points numérotés à relier.'} />
          <span className="connect-number-start" aria-hidden="true"
            style={{ left: `${image.start.x / WIDTH * 100}%`, top: `${image.start.y / image.height * 100}%` }} />
        </div>
      )}
    </figure>
  )
}
