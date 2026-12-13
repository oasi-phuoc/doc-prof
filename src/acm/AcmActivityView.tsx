import { renderSheetCopy } from '@/components/sheet-copy'
import type { AcmActivity, AcmFoldArrow } from './types'
import './activity.css'

function StepPhoto({ src, alt, nextFold }: { src: string; alt: string; nextFold?: AcmFoldArrow }) {
  const photo = <img className="acm-step-photo" src={src} alt={alt} />
  if (!nextFold) return photo

  const { from, to, ratio } = nextFold
  // The coordinates are percentages of the photo, so angle and length use its aspect ratio.
  const dx = to[0] - from[0]
  const dy = (to[1] - from[1]) / ratio
  return (
    <div className="acm-fold-photo" style={{ maxWidth: `calc(var(--acm-photo-height) * ${ratio})`, aspectRatio: ratio }}>
      {photo}
      <span className="acm-fold-label" aria-hidden="true">Pli suivant</span>
      <span
        aria-hidden="true"
        className="acm-fold-arrow"
        style={{
          left: `${from[0]}%`,
          top: `${from[1]}%`,
          width: `${Math.hypot(dx, dy)}%`,
          transform: `rotate(${Math.atan2(dy, dx)}rad)`,
        }}
      />
    </div>
  )
}

export function AcmActivityView({ activity, stepOffset = 0 }: { activity: AcmActivity; stepOffset?: number }) {
  const illustrations = activity.stepImages?.length === activity.steps.length ? activity.stepImages : undefined

  return (
    <div className={`acm-activity acm-${activity.theme}`}>
      {stepOffset === 0 && (
        <div className="acm-materials">
          <h3>Matériel</h3>
          <span className="acm-duration">Environ {activity.minutes} min{activity.drying && ' de travail'}</span>
          {activity.drying && <p className="acm-drying"><strong>Séchage</strong> · {activity.drying}</p>}
          <ul>
            {activity.materials.map((material, index) => <li key={index}>{material}</li>)}
          </ul>
        </div>
      )}
      <ol className="acm-steps" role="list" aria-label="Étapes" start={stepOffset + 1}>
        {activity.steps.map((step, index) => {
          const visual = illustrations?.[index]
          return (
            <li key={stepOffset + index}>
              <span className="acm-step-number">{stepOffset + index + 1}</span>
              {visual && (
                <div className="acm-step-visual">
                  {'brief' in visual ? (
                    <div className="acm-photo-placeholder">
                      <strong>Photo à générer</strong>
                      <span>{visual.brief}</span>
                    </div>
                  ) : <StepPhoto {...visual} />}
                </div>
              )}
              <p className="acm-step-text">{renderSheetCopy(step, true)}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
