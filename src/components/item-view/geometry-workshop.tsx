import { useMemo, type CSSProperties } from 'react'
import type { Workshop, WorkshopPanel, WorkshopPath, WorkshopPoint } from '@/math/geometry-workshop'
import type { PreviewMode } from '@/math/types'
import './geometry-workshop.css'

const solutions = ['#188052','#7651a4','#b65c1c','#12758f','#b83f68']

function plot(panel: WorkshopPanel, solved: boolean, answerColor: string | undefined, superpositionSize: number | undefined, angleCard: boolean) {
  if (typeof document === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 600
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  ctx.scale(6,6)
  if (superpositionSize) {
    const scale = 100 / superpositionSize
    ctx.translate(50, 50)
    ctx.scale(scale, scale)
    ctx.translate(-50, -50)
  }
  ctx.lineJoin = 'round'
  const path = (points: WorkshopPath, closed = false) => {
    ctx.beginPath()
    points.forEach(([x,y], i) => i === 0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y))
    if (closed) ctx.closePath()
  }
  const line = (points: WorkshopPath, color: string, closed = false, width = .65) => {
    path(points,closed)
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  const fillCircle = ([x,y]: WorkshopPoint, radius: number, color: string) => {
    ctx.beginPath()
    ctx.arc(x,y,radius,0,Math.PI*2)
    ctx.fillStyle = color
    ctx.fill()
  }
  const polygons = panel.paths ?? []
  polygons.forEach((points,i) => {
    const solutionFill = solved ? panel.solutionFill?.[i] : undefined
    const fill = solutionFill ? answerColor ?? solutionFill : panel.fill
    if (!fill) return
    path(points,panel.closed)
    ctx.fillStyle = fill
    ctx.globalAlpha = solutionFill && answerColor ? .23 : 1
    ctx.fill()
    ctx.globalAlpha = 1
  })
  if (panel.grid && !(superpositionSize && panel.label === 'Modèle')) {
    ctx.save()
    if (panel.fill && polygons[0]) {
      path(polygons[0],true)
      ctx.clip()
    }
    for (let i = 1; i < panel.grid; i++) {
      const v = i * 100 / panel.grid
      line([[v,4],[v,96]],'#8799a7',false,.26)
      line([[4,v],[96,v]],'#8799a7',false,.26)
    }
    ctx.restore()
  }
  polygons.forEach(points => line(points,panel.color ?? '#252f39',panel.closed, angleCard ? 1.35 : .65))
  if (panel.target) fillCircle(panel.target,4.8,(panel.color ?? '#828c93')+'68')
  if (solved) {
    panel.solution?.forEach((points,i) => line(points,answerColor ?? solutions[i % solutions.length]!,points.length > 2 && panel.closed,.9))
    panel.mark?.indices.forEach(i => {
      const { path: points, kind } = panel.mark!
      const p = points[i]!
      if (kind === 'turn') {
        ctx.beginPath()
        ctx.arc(p[0],p[1],4.6,0,Math.PI*2)
        ctx.strokeStyle = answerColor ?? '#a62133'
        ctx.lineWidth = 1.1
        ctx.stroke()
        return
      }
      const a = points[(i + points.length - 1) % points.length]!
      const b = points[(i + 1) % points.length]!
      const leg = ([x,y]: WorkshopPoint) => {
        const distance = Math.hypot(x-p[0],y-p[1])
        return [(x-p[0]) * 5 / distance,(y-p[1]) * 5 / distance] as const
      }
      const [ux,uy] = leg(a)
      const [vx,vy] = leg(b)
      line([[p[0]+ux,p[1]+uy],[p[0]+ux+vx,p[1]+uy+vy],[p[0]+vx,p[1]+vy]],answerColor ?? '#148058',false,.95)
    })
  }
  panel.points?.forEach((point,i) => {
    if (superpositionSize) {
      const [x, y] = point
      const color = '#21364e'
      const radius = 1.8
      if (i % 2 === 0) {
        line([[x-radius,y],[x+radius,y]],color,false,1)
        line([[x,y-radius],[x,y+radius]],color,false,1)
      } else {
        line([[x-radius,y-radius],[x+radius,y+radius]],color,false,1)
        line([[x-radius,y+radius],[x+radius,y-radius]],color,false,1)
      }
      return
    }
    const label = panel.pointLabels?.[i] ?? (panel.letterPoints ? String.fromCharCode(65 + i) : undefined)
    fillCircle(point,label ? .95 : 1.35,panel.color ?? '#243044')
    if (label) {
      ctx.font = 'bold 4.1px sans-serif'
      ctx.fillStyle = '#21364e'
      ctx.fillText(label,point[0]+1.8,point[1]-1.6)
    }
  })
  return canvas.toDataURL()
}

function SymmetryGridPanel({ panel, solved, answerColor, questionNumber }: {
  panel: WorkshopPanel; solved: boolean; answerColor?: string; questionNumber?: number
}) {
  const size = panel.grid!
  const grid = Array.from({ length: size - 1 }, (_, i) => {
    const v = (i + 1) * 100 / size
    return `M${v} 0V100M0 ${v}H100`
  }).join('')
  const color = answerColor ?? 'var(--math-answer-color, #176649)'
  const number = questionNumber ?? panel.label
  return <figure className="symmetry-grid">
    <figcaption>
      <span>{number}</span>
      {solved && <strong style={{ color }}>{panel.solutionLabel}</strong>}
    </figcaption>
    <svg viewBox="-1 -1 102 102" role="img" aria-label={`Figure ${number} sur un quadrillage de ${size} cases sur ${size}`}>
      <path d={grid} fill="none" stroke="#b5b4bf" strokeWidth=".25" />
      <rect width="100" height="100" fill="none" stroke="#868492" strokeWidth=".38" />
      <polygon points={panel.paths![0]!.join(' ')} fill="none" stroke="var(--ink, #20232b)" strokeWidth=".95" strokeLinejoin="round" />
      {solved && panel.solution?.map((axis, i) => <polyline key={i} points={axis.join(' ')}
        fill="none" stroke={color} strokeWidth="1.12" strokeDasharray="3.2 1.6" />)}
    </svg>
  </figure>
}

function GeometryPanel({ panel, solved, answerColor, superpositionSize, angleCard = false, questionNumber, objectIndex }: {
  objectIndex?: number
  panel: WorkshopPanel; solved: boolean; answerColor?: string; superpositionSize?: number; angleCard?: boolean; questionNumber?: number
}) {
  const src = useMemo(() => plot(panel,solved,answerColor,superpositionSize,angleCard), [panel,solved,answerColor,superpositionSize,angleCard])
  const candidate = superpositionSize !== undefined && panel.selected !== undefined
  const caption = questionNumber ?? panel.label
  return <figure data-edit-object={objectIndex} data-selected={solved && panel.selected || undefined} data-square-cloud={panel.background ? true : undefined}
    style={panel.background ? { backgroundColor: panel.background } : undefined}>
    {caption && !candidate && <figcaption>{caption}</figcaption>}
    {src && <img src={src} alt={panel.points
      ? superpositionSize ? 'Figure avec deux croix' : 'Points à relier ou à suivre'
      : 'Figure à observer'} />}
    {candidate && <figcaption className="workshop-superposition-option">
      <span>{panel.label}</span>
      <span className="practice-place-check" aria-hidden data-worksheet-checked={solved && panel.selected || undefined} />
    </figcaption>}
    {panel.choice !== undefined && <div className="workshop-choices">
      {[true,false].map(choice => <span key={String(choice)}><i aria-hidden data-worksheet-checked={solved && choice === panel.choice || undefined} />{choice ? 'oui' : 'non'}</span>)}
    </div>}
    {solved && panel.solutionLabel && <strong className="geometry-workshop-answer">{panel.solutionLabel}</strong>}
  </figure>
}

export function GeometryWorkshopView({ workshop, mode, part, answerColor, questionNumber }: {
  workshop: Workshop; mode: PreviewMode; answerColor?: string; part?: 'figures' | 'clues'; questionNumber?: number
}) {
  const solved = mode === 'answers'
  const superposition = workshop.superposition || workshop.panels[0]?.label === 'Modèle' && workshop.panels[1]?.selected !== undefined
  const superpositionSize = superposition ? Math.max(70, ...workshop.panels.flatMap(({ paths }) =>
    (paths ?? []).flatMap(path => path.map(([x, y]) => 2 * Math.max(Math.abs(x - 50), Math.abs(y - 50)) + 6)),
  )) : undefined
  if (workshop.copyGrid) {
    return <div className="copy-grid-workshop">
      {workshop.panels.map(({ label, paths, solution, pathColors }, panel) => <figure key={panel}>
        <figcaption>{label}</figcaption>
        <svg viewBox="0 0 100 60" role="img" aria-label={label}>
          <rect x=".3" y=".3" width="99.4" height="59.4" />
          {Array.from({ length: 19 }, (_, i) => <line key={i} x1={5 * (i + 1)} y1="0" x2={5 * (i + 1)} y2="60" />)}
          {Array.from({ length: 11 }, (_, i) => <line key={i} x1="0" y1={5 * (i + 1)} x2="100" y2={5 * (i + 1)} />)}
          {(paths ?? (solved ? solution : undefined))?.map((path, index) => <polygon key={index} data-edit-object={index} pointerEvents="all"
            points={path.map(([x, y]) => `${x},${y}`).join(' ')} stroke={(solved && !paths ? answerColor : undefined) ?? pathColors?.[index] ?? 'currentColor'} />)}
        </svg>
      </figure>)}
    </div>
  }
  if (workshop.scattered) {
    const columns = workshop.columns
    const rows = workshop.scattered.rows
    return <div className="outline-search" role="group" aria-label="Figures à entourer">
      {workshop.panels.map(({ position, paths, closed, color, fill, outline, selected }, index) => {
        const [x, y] = position!
        const style = { left: `${x}%`, top: `${y}%`, width: `${88 / columns}%`, height: `${88 / rows}%` }
        return <svg key={index} data-edit-object={index} className="outline-search-figure" style={style}
          viewBox="0 0 100 100" role="img" aria-label={solved && selected ? 'Figure à entourer' : 'Figure à observer'}>
          {paths?.map((path, pathIndex) => {
            const Tag = closed ? 'polygon' : 'polyline'
            return <Tag key={pathIndex} points={path.map(([x, y]) => `${x},${y}`).join(' ')}
              stroke={outline === false ? 'none' : color} fill={closed ? fill ?? 'none' : 'none'} fillOpacity={outline !== false && fill ? .23 : undefined} />
          })}
          {solved && selected && <circle className="outline-search-answer" cx="50" cy="50" r="47" />}
        </svg>
      })}
    </div>
  }
  return <div className="geometry-workshop" data-size={workshop.plotSize}
    data-angle-cards={workshop.angleCards || undefined}
    data-symmetry-card={workshop.symmetryCard || undefined}
    data-robot-routes={workshop.angleCards && workshop.panels.some(panel => panel.mark?.kind === 'turn') || undefined}
    data-fill-page={workshop.fillPage || undefined}
    data-superposition={superposition || undefined}
    style={{ '--workshop-columns': workshop.columns,
      '--workshop-rows': Math.ceil(workshop.panels.length / workshop.columns) } as CSSProperties}>
    {part !== 'clues' && <div className="geometry-workshop-panels">
      {workshop.panels.map((panel,i) => workshop.symmetryCard && panel.grid && panel.shape != null
        ? <SymmetryGridPanel key={i} panel={panel} solved={solved} questionNumber={questionNumber} answerColor={answerColor} />
        : <GeometryPanel key={i} panel={panel} solved={solved} objectIndex={workshop.angleCards || panel.points ? i : undefined} angleCard={workshop.angleCards}
          superpositionSize={superpositionSize} questionNumber={questionNumber}
          answerColor={workshop.mosaic ? undefined : answerColor} />)}
    </div>}
    {part !== 'figures' && workshop.clues && <table>
      <thead><tr><th scope="col">Description</th><th scope="col">Lettre</th></tr></thead>
      <tbody>{workshop.clues.map(({ text, answer }) => <tr key={text}><td>{text}</td><td className={solved ? 'geometry-workshop-answer' : undefined}>{solved ? answer : ''}</td></tr>)}</tbody>
    </table>}
  </div>
}
