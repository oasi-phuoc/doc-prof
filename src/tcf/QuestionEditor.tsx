import { TCF_REPONSES } from './catalog'
import { ImageField, NumberField, TextField } from './fields'
import { filledForms, switchQuestionForm, TCF_FORME_LABELS } from './formes'
import { hasInlineBlank } from './inline-blank'
import { TCF_LETTRES, TCF_QCM_MAX, TCF_QCM_MIN } from './templates'
import { editTcfQuestion, isTcfCorrectionComplete } from './libre-questions'
import type { TcfQuestion, TcfTypeReponse } from './types'

const CHOICE_IDS = ['a', 'b', 'c', 'd'] as const

/**
 * Édition d’une question CE / CO : type de réponse, énoncé (au-dessus),
 * puis réponse (QCM texte / images : 3 choix, 4e optionnel ; ou lignes).
 * Chaque question peut avoir jusqu’à 3 formes (Texte / Image / Phrase) ;
 * le basculement préserve les formes déjà saisies.
 */
export function QuestionEditor({
  index,
  question: q,
  reponses,
  audioCount,
  hideQuestionImage = false,
  hideFormsHint = false,
  hideQuestionRemove = false,
  fixedStructure = false,
  exactPoints = false,
  moveQuestion,
  live = false,
  scored = true,
  onChange: updateQuestion,
  onRemove,
}: {
  index: number
  question: TcfQuestion
  reponses: readonly TcfTypeReponse[]
  /** CO 6 / 3 audios : choix du n° d’audio. */
  audioCount?: number
  /** Exclure l’image commune au format six audios courts. */
  hideQuestionImage?: boolean
  /** Masquer l’aide sur les formes de réponse dans les blocs CO. */
  hideFormsHint?: boolean
  /** Pour garder une question obligatoire par audio. */
  hideQuestionRemove?: boolean
  fixedStructure?: boolean
  exactPoints?: boolean
  moveQuestion?: { up?: () => void; down?: () => void }
  live?: boolean
  scored?: boolean
  onChange: (next: TcfQuestion) => void
  onRemove: () => void
}) {
  const onChange = (next: TcfQuestion) => updateQuestion(live ? editTcfQuestion(q, next) : next)
  function changeType(type: TcfTypeReponse) {
    if (type === q.type_reponse) return
    onChange(switchQuestionForm(q, type))
  }
  const filled = filledForms(q)

  return (
    <fieldset className="tcf-question-editor">
      <legend>
        <span className="tcf-q-legend-title">
          Question {index + 1}
          {!hideQuestionRemove && !q.libreLocked ? (
            <button
              type="button"
              className="calli-field-remove"
              aria-label={`Supprimer la question ${index + 1}`}
              onClick={onRemove}
            >
              ×
            </button>
          ) : null}
        </span>
        {moveQuestion && <span className="libre-unit-actions">
          <button type="button" className="tcf-btn" disabled={!moveQuestion.up} onClick={moveQuestion.up} aria-label={`Monter la question ${index + 1}`}>↑</button>
          <button type="button" className="tcf-btn" disabled={!moveQuestion.down} onClick={moveQuestion.down} aria-label={`Descendre la question ${index + 1}`}>↓</button>
        </span>}
        {live && (
          <button
            type="button"
            className="tcf-btn"
            aria-pressed={Boolean(q.libreLocked)}
            onClick={() => updateQuestion({ ...q, libreLocked: !q.libreLocked })}
          >
            {q.libreLocked ? 'Question verrouillée' : 'Verrouiller la question'}
          </button>
        )}
        {!fixedStructure && <div className="mode-toggle is-3" role="group" aria-label="Type de réponse">
          {TCF_REPONSES.filter((r) => reponses.includes(r.id)).map((r) => (
            <button
              key={r.id}
              type="button"
              className={q.type_reponse === r.id ? 'active' : ''}
              onClick={() => changeType(r.id)}
              title={
                filled.includes(r.id) || r.id === q.type_reponse
                  ? `Forme ${TCF_FORME_LABELS[r.id]}`
                  : `Créer la forme ${TCF_FORME_LABELS[r.id]} (vide pour l’instant)`
              }
            >
              {TCF_FORME_LABELS[r.id]}
              {filled.includes(r.id) && r.id !== q.type_reponse ? ' ·' : ''}
            </button>
          ))}
        </div>}
      </legend>
      {!hideFormsHint && !live ? (
        <p className="muted" style={{ margin: 0, fontSize: 'calc(11px * var(--app-font-scale, 1))' }}>
          Trois formes (Texte / Image / Phrase) : basculez pour les remplir. Sur la fiche, les
          icônes sont en colonne dans la marge gauche ; seules les formes remplies sont actives.
        </p>
      ) : null}
      {live && (q.correctionARevoir || !isTcfCorrectionComplete(q)) && (
        <div className="tcf-row">
          <span role="status">Corrigé à vérifier</span>
          <button type="button" className="tcf-btn" disabled={!isTcfCorrectionComplete(q)}
            onClick={() => updateQuestion({ ...q, correctionARevoir: undefined })}>
            Confirmer le corrigé
          </button>
        </div>
      )}
      {audioCount ? (
        <label className="tcf-field is-number">
          <span>Audio n°</span>
          <select
            className="pill-input"
            value={q.audio ?? 1}
            onChange={(event) => onChange({ ...q, audio: Number(event.target.value) })}
          >
            {Array.from({ length: audioCount }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <TextField label="Énoncé" value={q.enonce} multiline rows={2} onChange={(enonce) => onChange({ ...q, enonce })} />
      <div className="tcf-row">
        {(!live || scored) && !fixedStructure && <NumberField
          label={exactPoints ? 'Points de la question' : 'Points (0 = page)'}
          value={q.points ?? 0}
          min={0}
          max={20}
          step={0.5}
          onChange={(points) => onChange({ ...q, points: exactPoints || points > 0 ? points : undefined })}
        />}
        {!hideQuestionImage && live && q.images?.length ? (
          q.images.map((image, position) => (
            <ImageField key={`${q.images!.length}:${position}`} label={`Image sous l’énoncé ${position + 1}`}
              durable removable value={image}
              onChange={(value) => {
                const images = (q.images ?? []).flatMap((source, index) =>
                  index !== position ? [source] : value ? [value] : [])
                onChange({ ...q, images: images.length ? images : undefined, image: undefined })
              }} />
          ))
        ) : !hideQuestionImage ? (
          <ImageField
            label="Image sous l’énoncé (optionnelle)"
            durable={live}
            removable
            value={q.image ?? ''}
            onChange={(image) => onChange({ ...q, image: image || undefined })}
          />
        ) : null}
      </div>

      {q.type_reponse === 'lignes' ? (
        <>
          <NumberField
            label="Nombre de lignes"
            value={q.nb_lignes ?? 2}
            min={q.image || q.tableau?.length || hasInlineBlank(q.enonce) ? 0 : 1}
            max={12}
            onChange={(nb_lignes) => onChange({ ...q, nb_lignes })}
          />
          <TextField
            label="Tableau à compléter (une ligne par case : libellé | réponse)"
            value={(q.tableau ?? []).map((row) => `${row.label} | ${row.reponse}`).join('\n')}
            multiline
            rows={Math.max(2, (q.tableau?.length ?? 0) + 1)}
            onChange={(text) => {
              const tableau = text.trim()
                ? text.split('\n').map((line) => {
                    const [label = '', ...rest] = line.split('|')
                    return { label: label.trim(), reponse: rest.join('|').trim() }
                  })
                : undefined
              onChange({ ...q, tableau })
            }}
          />
          <TextField
            label="Réponse modèle (corrigé)"
            value={q.reponse_modele ?? ''}
            multiline
            rows={2}
            onChange={(reponse_modele) => onChange({ ...q, reponse_modele })}
          />
        </>
      ) : (
        <>
          <ul className="tcf-choix-list">
            {q.choix.map((c, i) => {
              const setChoice = (patch: { texte?: string; image?: string; correct?: boolean; fixe?: boolean }) => {
                if (q.type_reponse === 'qcm_texte') {
                  onChange({
                    ...q,
                    choix: q.choix.map((x, k) =>
                      k === i ? { ...x, ...patch } : patch.correct ? { ...x, correct: false } : x,
                    ),
                  })
                } else {
                  onChange({
                    ...q,
                    choix: q.choix.map((x, k) =>
                      k === i ? { ...x, ...patch } : patch.correct ? { ...x, correct: false } : x,
                    ),
                  })
                }
              }
              const moveChoice = (direction: -1 | 1) => {
                if (q.type_reponse !== 'qcm_image') return
                const destination = i + direction
                if (destination < 0 || destination >= q.choix.length) return
                const choix = [...q.choix]
                const [choice] = choix.splice(i, 1)
                choix.splice(destination, 0, choice!)
                onChange({ ...q, choix })
              }
              return (
                <li key={c.id} className="tcf-choix-row">
                  <label className="tcf-choix-correct" title="Bonne réponse">
                    <input
                      type="radio"
                      name={`tcf-q${index}-correct`}
                      checked={c.correct === true}
                      onChange={() => setChoice({ correct: true })}
                    />
                    <span>{TCF_LETTRES[i]}</span>
                  </label>
                  {'texte' in c ? (
                    <input
                      className="pill-input"
                      type="text"
                      value={c.texte}
                      placeholder={`Choix ${TCF_LETTRES[i]}`}
                      aria-label={`Choix ${TCF_LETTRES[i]}`}
                      onChange={(event) => setChoice({ texte: event.target.value })}
                    />
                  ) : (
                    <ImageField
                      label={`Image ${TCF_LETTRES[i]}`}
                      durable={live}
                      value={c.image}
                      onChange={(image) => setChoice({ image })}
                    />
                  )}
                  <label className="tcf-choix-fixe" title="Garde sa place lors du mélange">
                    <input
                      type="checkbox"
                      checked={c.fixe === true}
                      onChange={(event) => setChoice({ fixe: event.target.checked || undefined })}
                    />
                    fixe
                  </label>
                  {live && q.type_reponse === 'qcm_image' && q.choix.length > 1 && (
                    <div className="libre-unit-actions">
                      <button type="button" className="tcf-btn" disabled={i === 0}
                        aria-label={`Monter le choix ${TCF_LETTRES[i]}`} onClick={() => moveChoice(-1)}>↑</button>
                      <button type="button" className="tcf-btn" disabled={i === q.choix.length - 1}
                        aria-label={`Descendre le choix ${TCF_LETTRES[i]}`} onClick={() => moveChoice(1)}>↓</button>
                    </div>
                  )}
                  {(live ? q.choix.length > TCF_QCM_MIN : i >= TCF_QCM_MIN) ? (
                    <button
                      type="button"
                      className="calli-field-remove"
                      aria-label={`Supprimer le choix ${TCF_LETTRES[i]}`}
                      onClick={(event) => {
                        const row = event.currentTarget.closest('li')
                        const adjacent = row?.nextElementSibling ?? row?.previousElementSibling
                        if (q.type_reponse === 'qcm_texte') {
                          const choix = q.choix.filter((_, k) => k !== i)
                          if (c.correct === true && !live) choix[0] = { ...choix[0]!, correct: true }
                          onChange({ ...q, choix })
                        } else {
                          const choix = q.choix.filter((_, k) => k !== i)
                          if (c.correct === true && !live) choix[0] = { ...choix[0]!, correct: true }
                          onChange({ ...q, choix })
                        }
                        if (live) adjacent?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus({ preventScroll: true })
                      }}
                    >
                      ×
                    </button>
                  ) : null}
                </li>
              )
            })}
          </ul>
          <div className="tcf-row">
            <button
              type="button"
              className="tcf-btn"
              disabled={q.choix.length >= TCF_QCM_MAX}
              onClick={() => {
                const used = new Set(q.choix.map((c) => c.id))
                const id = live ? crypto.randomUUID() : CHOICE_IDS.find((x) => !used.has(x)) ?? `c${q.choix.length + 1}`
                if (q.type_reponse === 'qcm_texte') onChange({ ...q, choix: [...q.choix, { id, texte: '' }] })
                else onChange({ ...q, choix: [...q.choix, { id, image: '' }] })
              }}
            >
              + ajouter un choix
            </button>
            <label className="tcf-choix-fixe">
              <input
                type="checkbox"
                checked={q.melanger !== false}
                onChange={(event) => onChange({ ...q, melanger: event.target.checked })}
              />
              Mélanger les choix
            </label>
          </div>
        </>
      )}
    </fieldset>
  )
}
