import { LOGISTIQUE_CORRECT_PHOTO, LOGISTIQUE_DISTRACTOR_PHOTO, type LogistiqueVisualExercise } from '@/logistique/visual-exercises'
import type { LogistiquePhotoChoice } from './LogistiqueImageFields'
import { SelectBox } from './SelectBox'

export function LogistiqueVisualEditor({ exercise, library, onChange }: {
  exercise: LogistiqueVisualExercise
  library: readonly LogistiquePhotoChoice[]
  onChange: (exercise: LogistiqueVisualExercise) => void
}) {
  const photoChoice = exercise.presentation === 'qcm-photos'
  return (
    <details className="logistique-image-fields">
      <summary>{photoChoice ? 'Choix illustrés' : 'Photos et correspondances'}</summary>
      {photoChoice ? (
        <SelectBox label="Bonne photo" value={String(exercise.photos.findIndex(({ target }) => target === LOGISTIQUE_CORRECT_PHOTO))}
          onChange={(value) => onChange({ ...exercise, photos: exercise.photos.map((photo, index) => ({
            ...photo, target: index === Number(value) ? LOGISTIQUE_CORRECT_PHOTO : LOGISTIQUE_DISTRACTOR_PHOTO,
          })) })}>
          {exercise.photos.map(({ src }, index) => (
            <option key={src} value={String(index)}>Photo {String.fromCharCode(65 + index)}</option>
          ))}
        </SelectBox>
      ) : exercise.targets.map((target, index) => (
        <label key={target.id} className="libre-field is-line">
          <span>Proposition {String.fromCharCode(65 + index)}</span>
          <input className="libre-line-input" maxLength={110} value={target.text} onChange={(event) =>
            onChange({ ...exercise, targets: exercise.targets.with(index, { ...target, text: event.target.value }) })} />
        </label>
      ))}
      {exercise.photos.map((photo, index) => {
        const choices = library.filter(({ src }) => src === photo.src || !exercise.photos.some((item) => item.src === src))
        return (
          <fieldset key={index}>
            <legend>Photo {photoChoice ? String.fromCharCode(65 + index) : index + 1}</legend>
            <SelectBox label={`Image de la photo ${index + 1}`} value={photo.src} onChange={(src) => {
              const selected = choices.find((choice) => choice.src === src)
              if (selected && src !== photo.src) {
                onChange({ ...exercise, photos: exercise.photos.with(index, { ...photo, src, alt: selected.alt.slice(0, 180) }) })
              }
            }}>
              {!choices.some(({ src }) => src === photo.src) && <option value={photo.src}>Photo de la question</option>}
              {choices.map(({ src, caption, alt }) => <option key={src} value={src}>{caption || alt}</option>)}
            </SelectBox>
            <img className="logistique-image-thumbnail" src={import.meta.env.BASE_URL + photo.src.slice(1)} alt={photo.alt} />
            <label className="libre-field is-line">
              <span>Description alternative</span>
              <input className="libre-line-input" maxLength={180} value={photo.alt} onChange={(event) =>
                onChange({ ...exercise, photos: exercise.photos.with(index, { ...photo, alt: event.target.value }) })} />
            </label>
            {!photoChoice && <SelectBox label={`Correspondance de la photo ${index + 1}`} value={photo.target} onChange={(target) => {
              const photos = exercise.photos.map((entry, position) => {
                if (position === index) return { ...entry, target }
                if (exercise.presentation !== 'classer-photos' && entry.target === target) return { ...entry, target: photo.target }
                return entry
              })
              onChange({ ...exercise, photos })
            }}>
              {exercise.targets.map(({ id, text }, position) =>
                <option key={id} value={id}>{String.fromCharCode(65 + position)}. {text}</option>)}
            </SelectBox>}
          </fieldset>
        )
      })}
    </details>
  )
}
