import type { ReactElement } from 'react'
import { TCF_FORME_LABELS } from '@/tcf/formes'
import type { TcfTypeReponse } from '@/tcf/types'

function IconTexte() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
      <path
        d="M3 4h10M3 8h10M3 12h7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconImage() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
      <rect
        x="2.5"
        y="3.5"
        width="11"
        height="9"
        rx="1.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="6" cy="7" r="1.1" fill="currentColor" />
      <path
        d="M3.5 11.2 6.2 8.8l2.2 2 2-2.4 2.1 2.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconPhrase() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
      <path
        d="M3 12.5 4.2 9.2 11.8 2.8a1.2 1.2 0 0 1 1.7 1.7L6 11l-3 1.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M10.6 4.2 12.2 5.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

const FORM_ICONS: Record<TcfTypeReponse, () => ReactElement> = {
  qcm_texte: IconTexte,
  qcm_image: IconImage,
  lignes: IconPhrase,
}

const ALL_FORMS = ['qcm_texte', 'qcm_image', 'lignes'] as const

/**
 * Icônes Texte / Image / Phrase — marge gauche, colonne verticale (aperçu),
 * ou rangée horizontale (titre d’exercice).
 * Par défaut les 3 sont visibles ; `forms` peut restreindre (ex. sans image).
 * Seules les formes remplies sont cliquables.
 */
export function TcfFormMarginIcons({
  filled,
  active,
  imagePossible,
  onSelect,
  forms = ALL_FORMS,
  layout = 'margin',
}: {
  filled: readonly TcfTypeReponse[]
  active: TcfTypeReponse
  imagePossible?: boolean
  onSelect: (form: TcfTypeReponse) => void
  forms?: readonly TcfTypeReponse[]
  /** `cadre` : à gauche de chaque question d’un bandeau Audio N. */
  layout?: 'margin' | 'inline' | 'cadre'
}) {
  const className =
    layout === 'inline'
      ? 'no-print tcf-inline-form-icons'
      : `no-print draft-grid-chip-margin tcf-margin-form-icons${layout === 'cadre' ? ' is-cadre-q' : ''}`
  return (
    <div className={className} role="group" aria-label="Forme de réponse">
      {forms.map((form) => {
        const available = filled.includes(form)
        const on = active === form
        const Icon = FORM_ICONS[form]
        const unavailable = form === 'qcm_image' && imagePossible !== undefined
          ? imagePossible ? 'Illustration possible, images à ajouter' : 'Réponses à garder en texte'
          : 'Non remplie (mode libre)'
        return (
          <button
            key={form}
            type="button"
            className={`draft-grid-chip tcf-form-icon-btn ${on ? 'on' : 'off'}${
              available ? '' : ' is-empty'
            }`}
            aria-pressed={on}
            aria-label={`Forme ${TCF_FORME_LABELS[form]}${
              available ? '' : ' (non remplie)'
            }`}
            title={
              available
                ? TCF_FORME_LABELS[form]
                : `${TCF_FORME_LABELS[form]} — ${unavailable}`
            }
            disabled={!available}
            onClick={() => {
              if (available) onSelect(form)
            }}
          >
            <Icon />
          </button>
        )
      })}
    </div>
  )
}
