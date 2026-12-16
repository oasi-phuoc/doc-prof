import { Fragment, useId, type CSSProperties } from 'react'
import { mathInstructionLines } from '@/math/instructions'
import { animalLegPicture, problemIllustrations, problemNetDimensions } from '@/math/problem-illustrations'
import { fmt } from '@/math/column-arith'
import type { ProblemActionSequence } from '@/math/problem-action-sequences'
import type { MathItem } from '@/math/types'
import { renderMathInstructionWords, renderMathInstruction } from '@/components/sheet-copy'
import './grouped-problem-illustrations.css'

export function GroupedProblemPrompt({ text, question, paragraph = false, illustrated = false }: {
  text: string
  question?: string
  paragraph?: boolean
  illustrated?: boolean
}) {
  let legShown = false
  const render = (content: string) => {
    const lines = mathInstructionLines(content)
    if (paragraph) return renderMathInstructionWords(lines.join(' '))
    return lines.map((line, index) => <Fragment key={index}>
      {index > 0 && <br />}
      {line.split(/(\bpattes?\b)/giu).map((part, partIndex) => {
        if (!illustrated || legShown || !/^pattes?$/iu.test(part)) return <Fragment key={partIndex}>{renderMathInstructionWords(part)}</Fragment>
        legShown = true
        return <span className="problem-word-picture" key={partIndex}>
          {part}<img src={animalLegPicture} alt="" />
        </span>
      })}
    </Fragment>)
  }
  return <>
    {text && render(text)}
    {text && question && !paragraph && <br />}
    {question && <strong className="problem-question">{renderMathInstruction(question)}</strong>}
  </>
}

const repeatLimit = 6

export function GroupedProblemActionSequence({ sequence, normalReading }: {
  sequence: ProblemActionSequence
  normalReading?: { text: string; question: string }
}) {
  const { scenes, statement, question } = sequence
  return <>
    <div className="problem-action-sequence" role="group" aria-label="Étapes du problème"
      style={{ '--problem-action-columns': scenes.length } as CSSProperties}>
      {scenes.map(({ image, label }) => <figure key={image}>
        <img src={image} alt="" width={480} height={360} />
        {!normalReading && label && <figcaption>{label}</figcaption>}
      </figure>)}
    </div>
    {normalReading ? <p className="problem-prompt" data-problem-presentation="a2">
      <GroupedProblemPrompt {...normalReading} paragraph />
    </p> : <>
      {statement && <p className="problem-prompt problem-action-statement" data-problem-presentation="images">{renderMathInstructionWords(statement)}</p>}
      <p className="problem-prompt problem-action-question" data-problem-presentation="images">
        <strong className="problem-question">{renderMathInstruction(question)}</strong>
      </p>
    </>}
  </>
}

function NetDiagram({ rows, columns }: { rows: number; columns: number }) {
  const pattern = useId()
  const holes = `${fmt(columns)} ${columns === 1 ? 'trou' : 'trous'} par rangée`
  const lines = `${fmt(rows)} ${rows === 1 ? 'rangée' : 'rangées'}`
  const cellWidth = 316 / columns
  const cellHeight = 70 / rows
  return <svg className="problem-net-diagram" viewBox="0 0 436 112" role="img" aria-label={`Filet avec ${lines} et ${holes}`}>
    <defs><pattern id={pattern} x={110} y={34} width={cellWidth} height={cellHeight} patternUnits="userSpaceOnUse">
      <path d={`M ${cellWidth} 0 H 0 V ${cellHeight}`} fill="none" stroke="var(--ink)"
        strokeWidth={Math.min(1.7, cellWidth * .4, cellHeight * .4)} />
    </pattern></defs>
    <rect x="110" y="34" width="316" height="70" fill={`url(#${pattern})`} stroke="var(--ink)" strokeWidth="2" />
    <g fill="none" stroke="var(--purple)" strokeWidth="1.5">
      <path d="M110 24H426 M116 20l-6 4 6 4 M420 20l6 4-6 4" />
      <path d="M100 34V104 M96 40l4-6 4 6 M96 98l4 6 4-6" />
    </g>
    <text textAnchor="middle" x="268" y="16">{holes}</text>
    <text textAnchor="end" x="90" y="74">{lines}</text>
  </svg>
}

export function GroupedProblemIllustrations({ item }: { item: MathItem }) {
  const net = problemNetDimensions(item.prompt)
  if (net) return <NetDiagram {...net} />
  const choices = problemIllustrations(item)
  if (!choices.length) return null
  const scenes = choices.every(choice => choice.scene)
  const mixedScenes = !scenes && choices.some(choice => choice.scene)
  return <div className={`grouped-problem-illustrations${scenes ? ' has-scenes' : mixedScenes ? ' has-mixed-scenes' : ''}`} role="group" aria-label="Illustrations du problème"
    style={scenes ? { '--problem-scene-columns': Math.min(choices.length, 3) } as CSSProperties : undefined}>
    {choices.map(({ image, count, clock, group, scene }, index) => {
      const repeat = !group && count !== undefined && Number.isInteger(count) && count > 0 && count <= repeatLimit
      const absent = count === 0
      return <figure key={`${index}:${image}`} className={absent ? 'is-absent' : undefined} data-scene={scene || undefined}>
        <div className={`grouped-problem-pictures${repeat ? ' has-multiple' : ''}`} aria-hidden="true"
          style={clock ? { '--hour-hand': `${clock.hour * 30 + clock.minute * .5}deg`,
            '--minute-hand': `${clock.minute * 6}deg` } as CSSProperties : undefined}>
          {Array.from({ length: repeat ? count! : 1 }, (_, index) => <img src={image} alt="" key={index} />)}
          {absent && <span className="grouped-problem-absence">×</span>}
          {clock && <span className="grouped-problem-clock-hands" />}
        </div>
      </figure>
    })}
  </div>
}
