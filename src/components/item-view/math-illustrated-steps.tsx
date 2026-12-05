import type { ReactNode } from 'react'
import { WorksheetImage } from '@/components/WorksheetImage'
import stepImages from '@/math/geometry-theory-step-images.json'

type StepImage = { step: string; alt: string; file: string }

const imagesByLesson: Record<string, StepImage[]> = stepImages
const assets = import.meta.glob<string>('../../math/media/theory/steps/*.png', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
})

export function MathIllustratedSteps({ steps, lessonKey, plain, renderText }: {
  steps: readonly string[]
  lessonKey?: string
  plain?: boolean
  renderText?: (step: string) => ReactNode
}) {
  // A customised or reordered step only receives the diagram for its exact wording.
  const images = new Map((lessonKey ? imagesByLesson[lessonKey] ?? [] : []).map((image) => [image.step, image]))
  const illustrated = steps.some((step) => images.has(step))

  return <ol className={`math-study-steps${illustrated ? ' is-illustrated' : ''}`} role="list">
    {steps.map((step, index) => {
      const image = images.get(step)
      const src = image && assets[`../../math/media/theory/steps/${image.file}`]
      return <li key={index}>
        <span className={`addition-theory-number${plain ? ' is-plain' : ''}`} aria-hidden="true">{index + 1}{plain ? '.' : ''}</span>
        <span>{renderText ? renderText(step) : step}</span>
        {src && <WorksheetImage src={src} alt={image.alt} className="math-study-step-image" />}
      </li>
    })}
  </ol>
}
