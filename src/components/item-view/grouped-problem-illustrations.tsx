import { Fragment, type CSSProperties } from 'react'
import { mathInstructionLines } from '@/math/instructions'
import { animalLegPicture, problemIllustrations } from '@/math/problem-illustrations'
import type { MathItem } from '@/math/types'
import { renderMathInstructionWords } from '@/components/sheet-copy'
import './grouped-problem-illustrations.css'

export function GroupedProblemPrompt({ text }: { text: string }) {
  let legShown = false
  return mathInstructionLines(text).map((line, index) => <Fragment key={index}>
    {index > 0 && <br />}
    {line.split(/(\bpattes?\b)/giu).map((part, partIndex) => {
      if (legShown || !/^pattes?$/iu.test(part)) return <Fragment key={partIndex}>{renderMathInstructionWords(part)}</Fragment>
      legShown = true
      return <span className="problem-word-picture" key={partIndex}>
        {part}<img src={animalLegPicture} alt="" />
      </span>
    })}
  </Fragment>)
}

const repeatLimit = 6

export function GroupedProblemIllustrations({ item }: { item: MathItem }) {
  const choices = problemIllustrations(item)
  if (!choices.length) return null
  const scenes = choices.every(choice => choice.scene)
  return <div className={`grouped-problem-illustrations${scenes ? ' has-scenes' : ''}`} role="group" aria-label="Illustrations du problème">
    {choices.map(({ image, label, count, clock, group }, index) => {
      const repeat = !group && count !== undefined && Number.isInteger(count) && count > 0 && count <= repeatLimit
      const absent = count === 0
      return <figure key={`${index}:${image}`} className={absent ? 'is-absent' : undefined}>
        <div className={`grouped-problem-pictures${repeat ? ' has-multiple' : ''}`} aria-hidden="true"
          style={clock ? { '--hour-hand': `${clock.hour * 30 + clock.minute * .5}deg`,
            '--minute-hand': `${clock.minute * 6}deg` } as CSSProperties : undefined}>
          {Array.from({ length: repeat ? count! : 1 }, (_, index) => <img src={image} alt="" key={index} />)}
          {absent && <span className="grouped-problem-absence">×</span>}
          {clock && <span className="grouped-problem-clock-hands" />}
        </div>
        <figcaption>{count === undefined ? label : `${count} ${label}`}</figcaption>
      </figure>
    })}
  </div>
}
