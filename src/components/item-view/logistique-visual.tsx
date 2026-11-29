import { WorksheetImage } from '@/components/WorksheetImage'
import { LOGISTIQUE_CORRECT_PHOTO, type LogistiqueVisualExercise } from '@/logistique/visual-exercises'
import type { PreviewMode } from '@/math/types'

export function LogistiqueVisualExerciseView({ exercise, mode }: {
  exercise: LogistiqueVisualExercise
  mode: PreviewMode
}) {
  const classification = exercise.presentation === 'classer-photos'
  const letters = 'ABC'
  if (exercise.presentation === 'qcm-photos') {
    return (
      <ol className="logistique-photo-choices" aria-label="Choix illustrés">
        {exercise.photos.map(({ src, alt, target }, index) => {
          const correct = mode === 'answers' && target === LOGISTIQUE_CORRECT_PHOTO
          return (
            <li key={src}>
              <WorksheetImage src={import.meta.env.BASE_URL + src.slice(1)} alt={alt} editable={false} applyOverrides={false} />
              <span className="logistique-photo-choice-label">
                <strong>{letters[index]}.</strong>
                <span className={`oral-qcm-box${correct ? ' checked' : ''}`} aria-label={correct ? 'Bonne réponse' : undefined}>
                  {correct ? '✓' : null}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    )
  }
  return (
    <div className={`logistique-visual-grid${classification ? ' is-classification' : ''}`}>
      <ol className="logistique-visual-photos" aria-label="Photos numérotées">
        {exercise.photos.map(({ src, alt, target }, index) => (
          <li key={src}>
            <strong>{index + 1}.</strong>
            <WorksheetImage src={import.meta.env.BASE_URL + src.slice(1)} alt={alt} editable={false} applyOverrides={false} />
            <span className={`answer-line-field logistique-visual-letter${mode === 'answers' ? ' filled' : ''}`}
              aria-label={`Lettre pour la photo ${index + 1}`}>
              {mode === 'answers' ? letters[exercise.targets.findIndex(({ id }) => id === target)] : '\u00a0'}
            </span>
          </li>
        ))}
      </ol>
      <ol className="logistique-visual-targets" aria-label={classification ? 'Catégories proposées' : 'Réponses à relier'}>
        {exercise.targets.map(({ id, text }, index) => (
          <li key={id}><strong>{letters[index]}.</strong><span>{text}</span></li>
        ))}
      </ol>
    </div>
  )
}
