import { illustratedLessons, shapeIllustrationKey } from '@/math/illustrated-theory'
import { shapeStudyById } from '@/math/shape-properties'
import { shape } from './figures'
import { space } from './space'
import './theory.css'

export function ShapeIllustration({ id }: { id: string }) {
  const study = shapeStudyById.get(id)
  if (!study) return null
  const solid = illustratedLessons[shapeIllustrationKey(id)]?.diagram === 'solid'
  return (
    <svg viewBox="125 0 350 210" role="img" aria-label={study.name}>
      {solid ? space('solid', id) : shape(id, false)}
    </svg>
  )
}

export function ShapeSummary({ ids, hideVisual }: { ids: string[]; hideVisual?: boolean }) {
  const entries = ids.flatMap((id) => {
    const study = shapeStudyById.get(id)
    const content = illustratedLessons[shapeIllustrationKey(id)]
    return study && content ? [{ study, content }] : []
  })
  return (
    <section className="illustrated-math im-shape-summary">
      <header>
        <span>Propriétés des formes</span>
        <h2>{entries[0]?.content.diagram === 'solid' ? 'Les solides' : 'Les figures planes'}</h2>
      </header>
      {entries.map(({ study, content }) => (
        <section key={study.id}>
          <h3>{study.name}</h3>
          <p>{content.explanation}</p>
          <div className="im-shape-facts">
            {!hideVisual && <ShapeIllustration id={study.id} />}
            <dl>
              {study.facts.map(([term, answer]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="im-shape-example">
            <b>Exemple</b> {study.application.join(' ')}
          </p>
        </section>
      ))}
      {entries.length === 1 && (
        <div className="im-quiz">
          <h3>À toi de jouer</h3>
          <p>{entries[0].content.question}</p>
          <div>
            <b>Vérifie ta réponse</b> {entries[0].content.solution}
          </div>
        </div>
      )}
    </section>
  )
}
