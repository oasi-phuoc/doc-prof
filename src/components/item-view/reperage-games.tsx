import { renderSheetCopy } from '@/components/sheet-copy'
import { useMemo, type CSSProperties } from 'react'
import type { PreviewMode } from '@/math/types'
import type { SnackTable, Trail } from '@/math/reperage-games'
import './reperage-games.css'

const art = '/lib/images/maths/collections/'

function gridImage(exercise: Trail, solved: boolean) {
  if (typeof document === 'undefined') return undefined
  const canvas = document.createElement('canvas')
  const board = exercise.variant === 'damier'
  const { width,height,start,cells } = exercise
  const square = 46
  const inset = board ? 2 : 11
  canvas.width = width * square + inset * 2
  canvas.height = height * square + inset * 2
  const ctx = canvas.getContext('2d')
  if (!ctx) return undefined
  const position = ([x,y]:readonly [number,number]) => [inset+square*(x+(board ? .5 : 0)),inset+square*(y+(board ? .5 : 0))] as const
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    ctx.fillStyle = board && (x+y)%2 ? '#25333e' : '#fff'
    if (board) ctx.fillRect(inset+x*square,inset+y*square,square,square)
    ctx.lineWidth = 1.5
    ctx.strokeStyle = '#4f5962'
    ctx.strokeRect(inset+x*square,inset+y*square,square,square)
  }
  const line = (points: readonly (readonly [number,number])[],color:string) => {
    ctx.beginPath()
    points.forEach((p,i) => i ? ctx.lineTo(...position(p)) : ctx.moveTo(...position(p)))
    ctx.strokeStyle = color
    ctx.lineWidth = 6
    ctx.stroke()
  }
  const dot = (point: readonly [number,number],color:string) => {
    ctx.beginPath()
    ctx.arc(...position(point),board ? 14 : 9,0,Math.PI*2)
    ctx.fillStyle=color
    ctx.fill()
  }
  const end = cells.at(-1)!
  if (solved) {
    line(cells,'#1b6caf')
    if (!board && exercise.back.length) line([end,[start[0],end[1]],start],'#bd2838')
  }
  if (board) {
    dot(end,'#d82b42')
    if (solved) dot(start,'#4cb981')
  } else {
    dot(start,'#606f7b')
    if (solved) dot(end,'#c89012')
  }
  return canvas.toDataURL()
}

const example: Trail = {
  variant: 'pirate', width:4,height:4,start:[0,1],steps:['↓','→','↑','→','→','↓','↓','←'],back:[],
  cells:[[0,1],[0,2],[1,2],[1,1],[2,1],[3,1],[3,2],[3,3],[2,3]],
}

export function GridTrailView({ exercise, mode }: { exercise: Trail; mode: PreviewMode }) {
  const solved = mode==='answers'
  const src = useMemo(() => gridImage(exercise,solved),[exercise,solved])
  const demo = useMemo(() => exercise.variant === 'pirate' ? gridImage(example,true) : undefined,[exercise.variant])
  const pirate = exercise.variant === 'pirate'
  return <div className="reperage-game" data-game={exercise.variant}>
    {pirate && <div className="trail-example">
      <img src={art+'pirate-du-quadrillage.webp'} alt="Le pirate" />
      <div><p>Suis les flèches sur les lignes du quadrillage.</p>
        <strong>{example.steps.join(' ')}</strong></div>
      {demo && <img src={demo} alt="Exemple de trajet sur les lignes" />}
    </div>}
    {pirate && <p className="trail-prompt">{renderSheetCopy('**Partez** du point gris. **Tracez** en bleu le chemin jusqu’au trésor en suivant les flèches.', true)}</p>}
    <p className="trail-arrows"><b>Départ</b>{exercise.steps.map((step, index) => <span key={index}>{step}</span>)}{pirate
      ? <img src={art+'coffre-du-quadrillage.webp'} alt="Trésor" /> : <b>Arrivée</b>}</p>
    {src && <img className="trail-board" src={src} alt={pirate ? (solved ? 'Quadrillage avec le départ en gris et le trésor en doré' : 'Quadrillage avec le départ en gris') : 'Damier avec le jeton rouge à l’arrivée'} />}
    {pirate && <p className="trail-return"><strong>Tracez</strong> en rouge un chemin de retour le plus court possible.<br />
      <strong>Écrivez</strong> les flèches pour coder le retour vers le point de départ.</p>}
    {pirate && <div className="answer-line-field">{solved ? exercise.back.join(' ') : ' '}</div>}
  </div>
}

const seats: readonly (readonly [number,number])[] = [[50,2],[82,15],[94,49],[76,91],[29,94],[7,59],[10,24]]

export function SnackTableView({ snack, mode }: { snack: SnackTable; mode: PreviewMode }) {
  const solved = mode === 'answers'
  const visible = snack.visible === snack.goal ? 0 : snack.visible
  const names = snack.seats.toSorted((a,b) => a.localeCompare(b,'fr'))
  return <div className="reperage-game snack-game">
    <p>{names.slice(0,-1).join(', ')} et {names.at(-1)} prennent le goûter autour d’une table.</p>
    <p><strong>Lisez</strong> les indices. <strong>Écrivez</strong> un prénom à chaque place.</p>
    <div className="snack-illustration-area"><figure className="snack-seats">
      <img src={art+`gouter-${snack.group}.webp`} alt={`Sept ${snack.group === 'filles' ? 'filles' : 'garçons'} autour de la table. La personne en haut à gauche prend un biscuit.`} />
      {seats.map(([x,y],i) => <span key={i} style={{ '--seat-x': x+'%','--seat-y': y+'%' } as CSSProperties}
        data-seat-answer={solved && i===snack.goal || undefined}>{solved || i === visible ? snack.seats[i] : ' '}</span>)}
    </figure></div>
    <ul className="snack-clues">
      {snack.clues.map(clue => <li key={clue}>{clue}</li>)}
    </ul>
    <div className="snack-question">
      <p>Qui prend un biscuit dans le plat ?</p>
      <span className="answer-line-field">{solved ? snack.seats[snack.goal] : ' '}</span>
    </div>
  </div>
}
