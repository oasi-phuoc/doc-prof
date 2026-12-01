import { useState } from 'react'
import { SelectBox } from '@/components/generator/SelectBox'
import { getAcmActivity } from './catalog'
import { AcmTutorialButton } from './AcmTutorialButton'
import type { AcmLevel } from './types'

const labels: Record<AcmLevel, string> = { simple: 'Simple', avance: 'Avancé' }

export function AcmActivityPicker({ exerciseType, choices, onChange, showTutorial = true }: {
  exerciseType: string
  choices: ReadonlyArray<{ id: string; label: string }>
  onChange: (typeId: string) => void
  showTutorial?: boolean
}) {
  const current = getAcmActivity(exerciseType)
  const [filter, setFilter] = useState<{ exerciseType: string; level: AcmLevel }>()
  const level = filter?.exerciseType === exerciseType ? filter.level : current?.level ?? 'simple'
  const activities = choices.filter(({ id }) => (getAcmActivity(id)?.level ?? 'simple') === level)
  const selected = activities.some(({ id }) => id === exerciseType)

  return (
    <>
      <div className="mode-toggle-block">
        <b>Niveau</b>
        <div className="mode-toggle is-2" role="group" aria-label="Niveau de l’activité ACM">
          {(['simple', 'avance'] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={option === level ? 'active' : ''}
              aria-pressed={option === level}
              onClick={() => setFilter({ exerciseType, level: option })}
            >
              {labels[option]}
            </button>
          ))}
        </div>
        {!selected && current && <small className="muted">Fiche affichée · {current.title}</small>}
      </div>
      {activities.length > 0 ? (
        <SelectBox
          label="Activité"
          value={selected ? exerciseType : ''}
          onChange={(typeId) => {
            setFilter(undefined)
            onChange(typeId)
          }}
        >
          {!selected && <option value="" disabled>Choisir une activité</option>}
          {activities.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </SelectBox>
      ) : (
        <p className="muted" role="status">Aucune activité {level === 'avance' ? 'avancée' : 'simple'} pour ce thème.</p>
      )}
      {current?.studentModelPdf && (
        <a className="button small secondary" href={current.studentModelPdf} download={`${current.title}.pdf`}>
          Télécharger le modèle élève (PDF)
        </a>
      )}
      {current?.tutorialVideo && showTutorial && (
        <AcmTutorialButton key={current.id} title={current.title} {...current.tutorialVideo} />
      )}
    </>
  )
}
