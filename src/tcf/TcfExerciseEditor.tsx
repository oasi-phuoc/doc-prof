import { createRng, randomSeed } from '@/math/rng'
import { drawTpfPlacementExercise, tpfPlacementExercises } from './tpf-content'
import { tpfPlacementTask } from './tpf-placement'
import { markMotATrouver, resetMotsATrouver } from './texte-images-editing'
import { useMemo, useRef, useState } from 'react'
import { SelectBox } from '@/components/generator/SelectBox'
import { RefreshIcon } from '@/components/generator/WorksheetSheet'
import type { ExerciseBlock } from '@/math/types'
import { keepTcfQuestionSettings, moveSixCourtsAudio, moveTcfQuestion, standardTcfStructure } from './assessment'
import { tcfCoConsigneForExercise, tcfCoConsigneForType } from './consignes'
import { isAssociationAnnonce } from './association-documents'
import { tcfCoQuestionBank } from './co-questions'
import { canRerollTcfExercise, isGroupedTcfAudio } from './co-regeneration'
import {
  applyAssociationDialogueSlot,
  applyAudioSlotFromEntry,
  applyExerciseFromAudioBank,
  TCF_AUDIO_TAG_SCENARIO,
  tcfAudioEntries,
  tcfAudioHasTag,
  type TcfAudioEntry,
} from './audio-bank'
import {
  TCF_TYPES,
  tcfDefaultTypeReponse,
  tcfSlotByTypeId,
  tcfTypeByTypeId,
  tcfTypeMeta,
  tcfTypeReponses,
} from './catalog'
import { AudioField, ImageField, LinesField, NumberField, TextField } from './fields'
import {
  limitTcfCeQuestions,
  tcfFreeQuestions,
  tcfQuestionKey,
  tcfSelectedBankQuestions,
  toggleTcfBankQuestion,
} from './ce-questions'
import { drawTcfSeries } from './draw-series'
import { tcfBank, tcfBankAllLevels, tcfExerciseById, tcfSlotBank } from './loader'
import { checkTcfSupport, hasTcfLockedQuestions, identifyTcfQuestions, isTcfStructuredCorrectionComplete, usesTcfStructuredCorrection } from './libre-questions'
import { QuestionEditor } from './QuestionEditor'
import { tcfScenarioGroups, type TcfScenarioGroup } from './sources'
import { emptyTcfExercise, emptyTcfQuestion, tcfExerciseId } from './templates'
import { checkTcfMedia, validateTcfExercise } from './validate'
import { TCF_PE_TEXTE_IMAGES_CONSIGNE } from './pe-defaults'
import type {
  TcfChampFormulaire,
  TcfChampType,
  TcfExercise,
  TcfMotImage,
  TcfNbMots,
  TcfNiveau,
  TcfPoTheme,
  TcfReplique,
  TcfTypeExercice,
} from './types'

type EditorPatch = Pick<ExerciseBlock, 'tcfExercise' | 'tcfBankId' | 'tcfScenario' | 'tcfAudioPickMode' | 'tcfFormModes' |
  'tcfPageBreakAfter' | 'tcfQuestionPageBreakBefore' | 'tcfQuestionPoints'>

/** Remplace le support en gardant le type exact de l’exercice. */
function withSupport<E extends TcfExercise>(ex: E, patch: Partial<E['support']>): E {
  return { ...ex, support: { ...ex.support, ...patch } }
}

const CHAMP_TYPES: ReadonlyArray<{ id: TcfChampType; label: string }> = [
  { id: 'texte', label: 'Texte' },
  { id: 'date', label: 'Date' },
  { id: 'choix', label: 'Choix' },
  { id: 'case', label: 'Case' },
]

function NbMotsFields({ value, onChange }: { value: TcfNbMots; onChange: (next: TcfNbMots) => void }) {
  return (
    <div className="tcf-row">
      <NumberField label="Mots min." value={value.min} onChange={(min) => onChange({ ...value, min })} />
      <NumberField label="Mots max." value={value.max} onChange={(max) => onChange({ ...value, max })} />
    </div>
  )
}

export function TexteImagesEditor({
  ex,
  set,
  live = false,
}: {
  ex: Extract<TcfExercise, { type_exercice: 'texte_images' }>
  set: (next: TcfExercise) => void
  live?: boolean
}) {
  const areaRef = useRef<HTMLTextAreaElement>(null)
  const selection = useRef<{ start: number; end: number } | null>(null)
  const [markError, setMarkError] = useState('')
  const mots = ex.support.mots.length === 5
    ? ex.support.mots
    : Array.from({ length: 5 }, (_, i) => ex.support.mots[i] ?? { mot: '', image: '' })

  const setSupport = (texte: string, nextMots: TcfMotImage[]) =>
    set(withSupport(ex, { texte, mots: nextMots }))

  const onMark = () => {
    const el = areaRef.current
    if (!el) return
    const selected = el.selectionEnd > el.selectionStart
      ? { start: el.selectionStart, end: el.selectionEnd } : selection.current
    if (!selected || selected.start === selected.end) {
      setMarkError('Sélectionnez d’abord un mot dans le texte.')
      return
    }
    const next = markMotATrouver(ex.support.texte, selected.start, selected.end, mots)
    if (!next) {
      setMarkError('Sélectionnez un mot sans blanc existant. Si les 5 mots sont déjà définis, réinitialisez-les pour recommencer.')
      return
    }
    setMarkError('')
    selection.current = null
    setSupport(next.texte, next.mots)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(next.caret, next.caret)
    })
  }

  return (
    <>
      <small className="muted">{TCF_PE_TEXTE_IMAGES_CONSIGNE}</small>
      <label className="tcf-field">
        <span>Texte (histoire à trous)</span>
        <textarea
          ref={areaRef}
          className="pill-input tcf-textarea"
          rows={8}
          value={ex.support.texte}
          onSelect={(event) => {
            const el = event.currentTarget
            if (el.selectionEnd > el.selectionStart) selection.current = { start: el.selectionStart, end: el.selectionEnd }
          }}
          onChange={(event) => { selection.current = null; setMarkError(''); setSupport(event.target.value, mots) }}
        />
      </label>
      <div className="tcf-row">
        <button type="button" className="tcf-btn" onMouseDown={(event) => event.preventDefault()} onClick={onMark}>
          Mot à trouver
        </button>
        <button type="button" className="tcf-btn" onClick={() => {
          const reset = resetMotsATrouver(ex.support.texte, mots)
          selection.current = null; setMarkError(''); setSupport(reset.texte, reset.mots)
        }}>Réinitialiser les mots à trouver</button>
        <small className="muted">Sélectionnez jusqu’à 5 mots. Les numéros suivent leur position dans le texte.</small>
      </div>
      {markError ? <p role="alert">{markError}</p> : null}
      {mots.map((m, i) => (
        <fieldset className="tcf-question-editor" key={i}>
          <legend>Mot {i + 1}</legend>
          <TextField
            label="Mot (corrigé)"
            value={m.mot}
            onChange={(mot) =>
              setSupport(
                ex.support.texte,
                mots.map((row, k) => (k === i ? { ...row, mot } : row)),
              )
            }
          />
          <ImageField
            durable={live}
            label="Image"
            value={m.image}
            onChange={(image) =>
              setSupport(
                ex.support.texte,
                mots.map((row, k) => (k === i ? { ...row, image } : row)),
              )
            }
          />
        </fieldset>
      ))}
    </>
  )
}

function RepliquesFields({
  repliques,
  autreLabel,
  onChange,
}: {
  repliques: TcfReplique[]
  autreLabel: string
  onChange: (next: TcfReplique[]) => void
}) {
  return (
    <>
      {repliques.map((r, i) => (
        <fieldset className="tcf-question-editor" key={i}>
          <legend>
            Réplique {i + 1}
            <button
              type="button"
              className="calli-field-remove"
              aria-label={`Supprimer la réplique ${i + 1}`}
              disabled={repliques.length <= 1}
              onClick={() => onChange(repliques.filter((_, k) => k !== i))}
            >
              ×
            </button>
          </legend>
          <div className="mode-toggle" role="group" aria-label="Locuteur">
            {(['examinateur', 'eleve'] as const).map((loc) => (
              <button
                key={loc}
                type="button"
                className={r.locuteur === loc ? 'active' : ''}
                onClick={() => onChange(repliques.map((x, k) => (k === i ? { ...x, locuteur: loc } : x)))}
              >
                {loc === 'examinateur' ? autreLabel : 'Élève'}
              </button>
            ))}
          </div>
          <TextField
            label="Texte"
            value={r.texte}
            multiline
            rows={2}
            onChange={(texte) => onChange(repliques.map((x, k) => (k === i ? { ...x, texte } : x)))}
          />
          {r.locuteur === 'eleve' ? (
            <LinesField
              label="Autres réponses possibles (une par ligne)"
              values={r.variantes ?? []}
              onChange={(variantes) => onChange(repliques.map((x, k) => (k === i ? { ...x, variantes } : x)))}
            />
          ) : null}
        </fieldset>
      ))}
      <div className="tcf-row">
        <button type="button" className="tcf-btn" onClick={() => onChange([...repliques, { locuteur: 'examinateur', texte: '' }])}>
          + réplique {autreLabel.toLowerCase()}
        </button>
        <button type="button" className="tcf-btn" onClick={() => onChange([...repliques, { locuteur: 'eleve', texte: '', variantes: [] }])}>
          + réplique élève
        </button>
      </div>
    </>
  )
}

/** Champs spécifiques au type d’exercice (support). */
function SupportEditor({
  ex,
  set,
  audioEntries,
  live = false,
  scored = true,
  assessment,
}: {
  ex: TcfExercise
  set: (next: TcfExercise) => void
  live?: boolean
  scored?: boolean
  assessment?: 'standard' | 'custom'
  /** Audios CO de la banque : choix → recharge questions + transcription. */
  audioEntries?: readonly TcfAudioEntry[]
}) {
  const pickAudio = (entry: TcfAudioEntry) => set(applyExerciseFromAudioBank(ex, entry.exercise))
  const pickSlot = (slotIndex: number) => (entry: TcfAudioEntry) =>
    set(applyAudioSlotFromEntry(ex, entry, slotIndex))
  const fixedStructure = assessment === 'standard'
  const audioBank = !fixedStructure && audioEntries?.length ? audioEntries : undefined

  switch (ex.type_exercice) {
    case 'sms':
      return (
        <>
          <TextField label="Expéditeur" value={ex.support.expediteur} onChange={(expediteur) => set(withSupport(ex, { expediteur }))} />
          <TextField label="Texte du SMS" value={ex.support.texte} multiline onChange={(texte) => set(withSupport(ex, { texte }))} />
        </>
      )
    case 'email':
      return (
        <>
          <TextField label="De" value={ex.support.de} onChange={(de) => set(withSupport(ex, { de }))} />
          <TextField label="À" value={ex.support.a} onChange={(a) => set(withSupport(ex, { a }))} />
          <TextField label="Objet" value={ex.support.objet} onChange={(objet) => set(withSupport(ex, { objet }))} />
          <TextField label="Texte" value={ex.support.texte} multiline rows={6} onChange={(texte) => set(withSupport(ex, { texte }))} />
        </>
      )
    case 'annonce':
      return (
        <>
          <TextField label="Titre" value={ex.support.titre} onChange={(titre) => set(withSupport(ex, { titre }))} />
          <TextField label="Texte" value={ex.support.texte} multiline rows={5} onChange={(texte) => set(withSupport(ex, { texte }))} />
          <ImageField
            label="Image (optionnelle)"
            durable={live}
            value={ex.support.image ?? ''}
            onChange={(image) => set(withSupport(ex, { image: image || null }))}
          />
        </>
      )
    case 'images_a_reconnaitre':
      return (
        <>
          <AudioField
            label="Audio"
            value={ex.support.audio}
            onChange={(audio) => set(withSupport(ex, { audio }))}
            bankEntries={audioBank}
            onPickFromBank={pickAudio}
          />
          <TextField
            label="Consigne"
            value={ex.consigne ?? ''}
            placeholder="Écoutez et cochez les images qui correspondent."
            onChange={(consigne) => set({ ...ex, consigne })}
          />
          <b>Images (exactement 5)</b>
          <ul className="tcf-choix-list">
            {ex.images.map((img, i) => (
              <li key={img.id} className="tcf-choix-row">
                <ImageField
                  durable={live}
                  label={`Image ${i + 1}`}
                  value={img.image}
                  onChange={(image) =>
                    set({ ...ex, images: ex.images.map((x, k) => (k === i ? { ...x, image } : x)) })
                  }
                />
                <label className="tcf-choix-fixe">
                  <input
                    type="checkbox"
                    checked={img.correct}
                    onChange={(event) =>
                      set({
                        ...ex,
                        images: ex.images.map((x, k) => (k === i ? { ...x, correct: event.target.checked } : x)),
                      })
                    }
                  />
                  à cocher
                </label>
                <label className="tcf-choix-fixe">
                  <input
                    type="checkbox"
                    checked={img.fixe === true}
                    onChange={(event) =>
                      set({
                        ...ex,
                        images: ex.images.map((x, k) =>
                          k === i ? { ...x, fixe: event.target.checked || undefined } : x,
                        ),
                      })
                    }
                  />
                  fixe
                </label>
              </li>
            ))}
          </ul>
          <div className="tcf-row">
            <label className="tcf-choix-fixe">
              <input
                type="checkbox"
                checked={ex.melanger !== false}
                onChange={(event) => set({ ...ex, melanger: event.target.checked })}
              />
              Mélanger les images
            </label>
            {!fixedStructure && <label className="tcf-field is-number">
              <span>Notation</span>
              <select
                className="pill-input"
                value={ex.score ?? 'par_image'}
                onChange={(event) =>
                  set({ ...ex, score: event.target.value === 'tout_ou_rien' ? 'tout_ou_rien' : 'par_image' })
                }
              >
                <option value="par_image">Par image (sur 5)</option>
                <option value="tout_ou_rien">Tout ou rien</option>
              </select>
            </label>}
          </div>
        </>
      )
    case 'six_courts': {
      const questions = ex.questions.map((question, index) => ({
        ...question,
        audio: question.audio ?? Math.min(index + 1, ex.support.audios.length),
      }))
      const reponses = tcfTypeReponses(ex.competence, ex.type_exercice)
      const setQuestions = (next: typeof questions) =>
        set({
          ...ex,
          questions: [...next].sort((a, b) => (a.audio ?? 1) - (b.audio ?? 1)),
        })
      const addAudio = () => {
        const audioNumber = ex.support.audios.length + 1
        set({
          ...ex,
          support: { ...ex.support, audios: [...ex.support.audios, ''] },
          questions: [
            ...questions,
            { ...emptyTcfQuestion(tcfDefaultTypeReponse(ex.competence)), audio: audioNumber },
          ],
        })
      }
      const removeAudio = (audioIndex: number) => {
        const audioNumber = audioIndex + 1
        const audios = ex.support.audios.filter((_, index) => index !== audioIndex)
        const remainingQuestions = questions.flatMap((question) => {
          if (question.audio === audioNumber) return []
          return [{
            ...question,
            audio: question.audio != null && question.audio > audioNumber
              ? question.audio - 1
              : question.audio,
          }]
        })
        set({ ...ex, support: { ...ex.support, audios }, questions: remainingQuestions })
      }

      return (
        <div className="tcf-six-courts-audios">
          {ex.support.audios.map((audio, audioIndex) => {
            const audioNumber = audioIndex + 1
            const group = questions.flatMap((question, questionIndex) =>
              question.audio === audioNumber ? [{ question, questionIndex }] : [],
            )
            return (
              <fieldset className="tcf-six-courts-audio" key={audioIndex}>
                <legend>Audio {audioNumber}</legend>
                <AudioField
                  label={`Piste audio ${audioNumber}`}
                  value={audio}
                  onChange={(next) =>
                    set(withSupport(ex, { audios: ex.support.audios.map((source, index) => (index === audioIndex ? next : source)) }))
                  }
                  bankEntries={audioBank}
                  onPickFromBank={(entry) =>
                    set(applyAudioSlotFromEntry({ ...ex, questions }, entry, audioIndex))
                  }
                />
                {assessment === 'custom' && <div className="libre-unit-actions">
                  <button type="button" className="tcf-btn" disabled={audioIndex === 0}
                    onClick={() => set(moveSixCourtsAudio(ex, audioIndex, -1))} aria-label={`Monter l’audio ${audioNumber}`}>↑</button>
                  <button type="button" className="tcf-btn" disabled={audioIndex === ex.support.audios.length - 1}
                    onClick={() => set(moveSixCourtsAudio(ex, audioIndex, 1))} aria-label={`Descendre l’audio ${audioNumber}`}>↓</button>
                </div>}
                {!fixedStructure && ex.support.audios.length > 1 ? (
                  <button
                    type="button"
                    className="tcf-six-courts-remove"
                    aria-label={`Supprimer l’audio ${audioNumber} et ses questions`}
                    onClick={() => removeAudio(audioIndex)}
                  >
                    Supprimer cet audio
                  </button>
                ) : null}
                {group.map(({ question, questionIndex }) => (
                  <QuestionEditor
                    key={question.libreId ?? questionIndex}
                    live={live}
                    scored={scored}
                    fixedStructure={fixedStructure}
                    exactPoints={assessment === 'custom'}
                    index={questionIndex}
                    question={question}
                    reponses={reponses}
                    hideQuestionImage={!live}
                    hideFormsHint
                    hideQuestionRemove
                    onChange={(next) => setQuestions(
                      questions.map((current, index) =>
                        index === questionIndex ? { ...next, audio: audioNumber } : current,
                      ),
                    )}
                    onRemove={() => setQuestions(questions.filter((_, index) => index !== questionIndex))}
                  />
                ))}
              </fieldset>
            )
          })}
          {!fixedStructure && <button type="button" className="tcf-btn tcf-six-courts-add" onClick={addAudio}>
            + ajouter un audio et sa question
          </button>}
        </div>
      )
    }
    case 'trois_moyens':
      return (
        <>
          {ex.support.audios.map((audio, i) => (
            <AudioField
              key={i}
              label={`Audio ${i + 1}`}
              value={audio}
              onChange={(next) =>
                set(withSupport(ex, { audios: ex.support.audios.map((a, k) => (k === i ? next : a)) }))
              }
              bankEntries={audioBank}
              onPickFromBank={pickSlot(i)}
            />
          ))}
        </>
      )
    case 'complet': {
      const multi = (ex.support.audios?.length ?? 0) > 0
      if (multi) {
        const sceneImages = ex.support.images ?? ex.support.audios!.map(() => '')
        return (
          <>
            {ex.support.audios!.map((audio, i) => (
              <AudioField
                key={i}
                label={`Audio ${i + 1}`}
                value={audio}
                onChange={(next) =>
                  set(withSupport(ex, { audios: ex.support.audios!.map((a, k) => (k === i ? next : a)), audio: undefined }))
                }
                bankEntries={audioBank}
                onPickFromBank={pickSlot(i)}
              />
            ))}
            {ex.support.audios!.map((_, i) => (
              <ImageField
                key={`scene-${i}`}
                label={`Scène audio ${i + 1}`}
                value={sceneImages[i] ?? ''}
                onChange={(next) => {
                  const images = ex.support.audios!.map((__, k) =>
                    k === i ? next : (ex.support.images?.[k] ?? ''),
                  )
                  set(withSupport(ex, { images, image: undefined }))
                }}
              />
            ))}
            {ex.support.audios!.map((_, i) => {
              const trs = Array.isArray(ex.support.transcription)
                ? ex.support.transcription
                : [typeof ex.support.transcription === 'string' ? ex.support.transcription : '']
              return (
                <TextField
                  key={`tr-${i}`}
                  label={`Transcription ${i + 1} (corrigé)`}
                  value={trs[i] ?? ''}
                  multiline
                  rows={3}
                  onChange={(next) => {
                    const current = Array.isArray(ex.support.transcription)
                      ? [...ex.support.transcription]
                      : ex.support.audios!.map((__, k) => (k === 0 ? String(ex.support.transcription ?? '') : ''))
                    while (current.length < ex.support.audios!.length) current.push('')
                    current[i] = next
                    set(withSupport(ex, { transcription: current }))
                  }}
                />
              )
            })}
          </>
        )
      }
      return (
        <>
          <AudioField
            label="Audio"
            value={ex.support.audio ?? ''}
            onChange={(audio) => set(withSupport(ex, { audio, audios: undefined }))}
            bankEntries={audioBank}
            onPickFromBank={pickAudio}
          />
          <ImageField
            label="Scène de l’audio"
            value={ex.support.image ?? ''}
            onChange={(image) => set(withSupport(ex, { image, images: undefined }))}
          />
          <TextField
            label="Transcription (corrigé)"
            value={typeof ex.support.transcription === 'string' ? ex.support.transcription : ex.support.transcription?.[0] ?? ''}
            multiline
            rows={5}
            onChange={(transcription) => set(withSupport(ex, { transcription }))}
          />
        </>
      )
    }
    case 'association_images': {
      const n = Math.max(ex.support.nb_dialogues, 1)
      const scenarioBank =
        audioEntries && audioEntries.length > 0
          ? audioEntries.filter((e) => tcfAudioHasTag(e.tags, TCF_AUDIO_TAG_SCENARIO))
          : undefined
      const slotAudios = Array.from({ length: n }, (_, i) => ex.support.audios?.[i] ?? '')
      const continuous = live && !ex.support.audios?.length && Boolean(ex.support.audio)
      const pickScenarioSlot = (slotIndex: number) => (entry: TcfAudioEntry) => {
        const next = applyAssociationDialogueSlot(ex, entry, slotIndex)
        if (next === ex) {
          window.alert('Cette piste est incompatible avec les situations actuelles.')
          return
        }
        set(next)
      }
      return (
        <>
          {!live && <p className="tcf-vocab-picker-theme" style={{ margin: 0 }}>
            Audios tagués « scénario » (une piste = une situation). Un même audio peut aussi
            porter « court » / « moyen » / « long » s’il a des questions, et rester sélectionnable
            dans les autres exercices CO.
          </p>}
          {continuous && <AudioField label="Audio des dialogues" value={ex.support.audio!}
            onChange={(audio) => set(withSupport(ex, { audio }))} />}
          {!continuous && slotAudios.map((audio, i) => (
            <AudioField
              key={i}
              label={`Dialogue / audio ${i + 1}`}
              value={audio}
              onChange={(next) => {
                const audios = Array.from({ length: n }, (_, k) =>
                  k === i ? next : (ex.support.audios?.[k] ?? ''),
                )
                set(withSupport(ex, { audios, audio: undefined, nb_dialogues: n }))
              }}
              bankEntries={scenarioBank?.filter((candidate) => !slotAudios.some((path, slot) => {
                if (slot === i || !path) return false
                const other = scenarioBank.find((item) => item.audio === path)?.scenarioScene
                return !!other && (other.image === candidate.scenarioScene?.image || other.sceneKey === candidate.scenarioScene?.sceneKey)
              }))}
              onPickFromBank={pickScenarioSlot(i)}
            />
          ))}
          {!fixedStructure && <NumberField
            label="Nombre de dialogues"
            value={n}
            min={1}
            max={8}
            onChange={(nb_dialogues) => {
              const nextN = nb_dialogues ?? 1
              if (live && nextN < n && !window.confirm('Retirer les derniers dialogues et leurs associations ?')) return
              const audios = continuous ? undefined : Array.from({ length: nextN }, (_, i) => ex.support.audios?.[i] ?? '')
              set({
                ...withSupport(ex, { nb_dialogues: nextN, audios, audio: continuous ? ex.support.audio : undefined }),
                situations: ex.situations.map((s) => s.dialogue != null && s.dialogue > nextN ? { ...s, dialogue: null } : s),
              })
            }}
          />}
          {slotAudios.map((_, i) => {
            const trs = Array.isArray(ex.support.transcription)
              ? ex.support.transcription
              : [typeof ex.support.transcription === 'string' ? ex.support.transcription : '']
            return (
              <TextField
                key={`atr-${i}`}
                label={`Transcription ${i + 1}`}
                value={trs[i] ?? ''}
                multiline
                rows={3}
                onChange={(next) => {
                  const current = Array.isArray(ex.support.transcription)
                    ? [...ex.support.transcription]
                    : slotAudios.map((__, k) =>
                        k === 0 ? String(ex.support.transcription ?? '') : '',
                      )
                  while (current.length < n) current.push('')
                  current[i] = next
                  set(withSupport(ex, { transcription: current }))
                }}
              />
            )
          })}
          <b>Situations ({ex.situations.length})</b>
          <ul className="tcf-choix-list">
            {ex.situations.map((s, i) => (
              <li key={s.id} className="tcf-choix-row">
                <ImageField
                  durable={live}
                  label={`Situation ${i + 1}`}
                  value={s.image}
                  onChange={(image) =>
                    set({ ...ex, situations: ex.situations.map((x, k) => (k === i ? { ...x, image, image_pending: false } : x)) })
                  }
                />
                <label className="tcf-field is-number">
                  <span>Audio n°</span>
                  <select
                    className="pill-input"
                    value={s.dialogue ?? ''}
                    onChange={(event) => {
                      const dialogue = event.target.value ? Number(event.target.value) : null
                      set({ ...ex, situations: ex.situations.map((x, k) => (k === i ? { ...x, dialogue } : x)) })
                    }}
                  >
                    <option value="">Aucun</option>
                    {Array.from({ length: n }, (_, k) => (
                      <option key={k} value={k + 1} disabled={live && ex.situations.some((other) => other.id !== s.id && other.dialogue === k + 1)}>
                        {k + 1}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="calli-field-remove"
                  aria-label={`Supprimer la situation ${i + 1}`}
                  disabled={fixedStructure || ex.situations.length <= 2}
                  onClick={() => set({ ...ex, situations: ex.situations.filter((_, k) => k !== i) })}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="tcf-btn"
            disabled={fixedStructure}
            onClick={() =>
              set({
                ...ex,
                situations: [
                  ...ex.situations,
                  {
                    id: `s${Math.max(0, ...ex.situations.map((s) => Number(s.id.replace(/\D/g, '')) || 0)) + 1}`,
                    image: '',
                    dialogue: null,
                  },
                ],
              })
            }
          >
            + ajouter une situation
          </button>
        </>
      )
    }
    case 'formulaire': {
      const champs = ex.support.champs
      const setChamps = (next: TcfChampFormulaire[]) => set(withSupport(ex, { champs: next }))
      return (
        <>
          <TextField label="Titre du formulaire" value={ex.support.titre ?? ''} onChange={(titre) => set(withSupport(ex, { titre }))} />
          {champs.map((champ, i) => (
            <fieldset className="tcf-question-editor" key={i}>
              <legend>
                Champ {i + 1}
                <button
                  type="button"
                  className="calli-field-remove"
                  aria-label={`Supprimer le champ ${i + 1}`}
                  disabled={fixedStructure || champs.length <= 1}
                  onClick={() => setChamps(champs.filter((_, k) => k !== i))}
                >
                  ×
                </button>
              </legend>
              <TextField
                label="Libellé"
                value={champ.label}
                onChange={(label) => setChamps(champs.map((c, k) => (k === i ? { ...c, label } : c)))}
              />
              <div className="mode-toggle is-4" role="group" aria-label="Type de champ">
                {CHAMP_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={champ.type === t.id ? 'active' : ''}
                    onClick={() => setChamps(champs.map((c, k) => (k === i ? { ...c, type: t.id } : c)))}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {champ.type === 'choix' ? (
                <LinesField
                  label="Options (une par ligne)"
                  values={champ.options ?? []}
                  onChange={(options) => setChamps(champs.map((c, k) => (k === i ? { ...c, options } : c)))}
                />
              ) : null}
              <TextField
                label={champ.type === 'case' ? 'Corrigé (oui / non)' : 'Corrigé'}
                value={champ.corrige}
                onChange={(corrige) => setChamps(champs.map((c, k) => (k === i ? { ...c, corrige } : c)))}
              />
            </fieldset>
          ))}
          {!fixedStructure && <button type="button" className="tcf-btn" onClick={() => setChamps([...champs, { label: '', type: 'texte', corrige: '' }])}>
            + ajouter un champ
          </button>}
        </>
      )
    }
    case 'texte_images':
      return <TexteImagesEditor ex={ex} set={set} live={live} />
    case 'image_question':
      return (
        <>
          <ImageField durable={live} label="Image" value={ex.support.image} onChange={(image) => set(withSupport(ex, { image }))} />
          <TextField label="Question / consigne" value={ex.support.consigne} multiline rows={2} onChange={(consigne) => set(withSupport(ex, { consigne }))} />
          <NbMotsFields value={ex.support.nb_mots} onChange={(nb_mots) => set(withSupport(ex, { nb_mots }))} />
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele ?? ''} multiline rows={2} onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    case 'sms_reponse':
      return (
        <>
          <TextField label="Expéditeur" value={ex.support.expediteur ?? ''} onChange={(expediteur) => set(withSupport(ex, { expediteur }))} />
          <TextField label="SMS reçu" value={ex.support.sms_recu} multiline onChange={(sms_recu) => set(withSupport(ex, { sms_recu }))} />
          <TextField label="Consigne" value={ex.support.consigne} multiline rows={2} onChange={(consigne) => set(withSupport(ex, { consigne }))} />
          <NbMotsFields value={ex.support.nb_mots} onChange={(nb_mots) => set(withSupport(ex, { nb_mots }))} />
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele ?? ''} multiline onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    case 'email_reponse': {
      const recu = ex.support.email_recu
      return (
        <>
          <TextField label="De" value={recu.de} onChange={(de) => set(withSupport(ex, { email_recu: { ...recu, de } }))} />
          <TextField label="Objet" value={recu.objet} onChange={(objet) => set(withSupport(ex, { email_recu: { ...recu, objet } }))} />
          <TextField label="E-mail reçu" value={recu.texte} multiline rows={5} onChange={(texte) => set(withSupport(ex, { email_recu: { ...recu, texte } }))} />
          <TextField label="Consigne" value={ex.support.consigne} multiline rows={2} onChange={(consigne) => set(withSupport(ex, { consigne }))} />
          <NbMotsFields value={ex.support.nb_mots} onChange={(nb_mots) => set(withSupport(ex, { nb_mots }))} />
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele ?? ''} multiline rows={4} onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    }
    case 'question_texte':
      return (
        <>
          <TextField label="Question / texte" value={ex.support.consigne} multiline rows={3} onChange={(consigne) => set(withSupport(ex, { consigne }))} />
          <div className="tcf-row">
            <TextField
              label="E-mail : destinataire (optionnel)"
              value={ex.support.email?.a ?? ''}
              onChange={(a) => set(withSupport(ex, { email: a || ex.support.email?.objet ? { a, objet: ex.support.email?.objet ?? '' } : undefined }))}
            />
            <TextField
              label="E-mail : objet"
              value={ex.support.email?.objet ?? ''}
              onChange={(objet) => set(withSupport(ex, { email: objet || ex.support.email?.a ? { a: ex.support.email?.a ?? '', objet } : undefined }))}
            />
          </div>
          <NbMotsFields value={ex.support.nb_mots} onChange={(nb_mots) => set(withSupport(ex, { nb_mots }))} />
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele ?? ''} multiline rows={4} onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    case 'mots_theme':
      return (
        <>
          <AudioField label="Audio (optionnel)" value={ex.support.audio ?? ''} onChange={(audio) => set(withSupport(ex, { audio: audio || undefined }))} />
          <TextField label="Thème" value={ex.support.theme} onChange={(theme) => set(withSupport(ex, { theme }))} />
          <LinesField label="Mots (un par ligne)" values={ex.support.mots} onChange={(mots) => set(withSupport(ex, { mots }))} />
          <LinesField
            label="Exemples de questions (corrigé, une par ligne)"
            values={ex.support.exemples_questions}
            onChange={(exemples_questions) => set(withSupport(ex, { exemples_questions }))}
          />
        </>
      )
    case 'entretien':
      return (
        <LinesField
          label="Questions de l’examinateur (corrigé, une par ligne)"
          values={ex.support.questions}
          onChange={(questions) => set(withSupport(ex, { questions }))}
        />
      )
    case 'lecture_progressive':
      return (
        <>
          <TextField label="Titre" value={ex.support.titre} onChange={(titre) => set(withSupport(ex, { titre }))} />
          <TextField label="Texte à lire" value={ex.support.texte} multiline rows={7} onChange={(texte) => set(withSupport(ex, { texte }))} />
        </>
      )
    case 'trois_themes': {
      const themes = ex.support.themes
      const setTheme = (i: number, patch: Partial<TcfPoTheme>) =>
        set(withSupport(ex, { themes: themes.map((t, k) => (k === i ? { ...t, ...patch } : t)) }))
      return (
        <>
          <small className="muted">3 thèmes et 4 images par thème sont tirés au hasard.</small>
          {themes.map((t, i) => (
            <div className="tcf-question-editor" key={i}>
              <div className="tcf-row">
                <TextField label={`Thème ${i + 1}`} value={t.theme} onChange={(theme) => setTheme(i, { theme })} />
                <button
                  type="button"
                  className="tcf-btn"
                  onClick={() => set(withSupport(ex, { themes: themes.filter((_, k) => k !== i) }))}
                >
                  Retirer
                </button>
              </div>
              <LinesField label="Images (chemins, une par ligne)" values={t.images} onChange={(images) => setTheme(i, { images })} />
              <LinesField
                label="Exemples de questions (corrigé)"
                values={t.exemples_questions}
                onChange={(exemples_questions) => setTheme(i, { exemples_questions })}
              />
            </div>
          ))}
          <button
            type="button"
            className="tcf-btn"
            onClick={() => set(withSupport(ex, { themes: [...themes, { theme: '', images: [''], exemples_questions: [''] }] }))}
          >
            + ajouter un thème
          </button>
        </>
      )
    }
    case 'image_interaction':
      return (
        <>
          {ex.support.images.map((img, i) => (
            <ImageField
              durable={live}
              key={i}
              label={ex.support.images.length > 1 ? `Image ${i + 1}` : 'Image'}
              value={img}
              onChange={(next) => set(withSupport(ex, { images: ex.support.images.map((x, k) => (k === i ? next : x)) }))}
            />
          ))}
          <LinesField label="Questions de description (une par ligne)" values={ex.support.questions} onChange={(questions) => set(withSupport(ex, { questions }))} />
          <TextField
            label="Description modèle (corrigé)"
            value={ex.support.description_modele}
            multiline
            rows={3}
            onChange={(description_modele) => set(withSupport(ex, { description_modele }))}
          />
          <div className="tcf-row">
            <TextField label="Je suis (examinateur)" value={ex.support.je_suis} onChange={(je_suis) => set(withSupport(ex, { je_suis }))} />
            <TextField label="Vous êtes (candidat)" value={ex.support.vous_etes} onChange={(vous_etes) => set(withSupport(ex, { vous_etes }))} />
          </div>
          <div className="tcf-row">
            <TextField label="Nous sommes (lieu)" value={ex.support.lieu} onChange={(lieu) => set(withSupport(ex, { lieu }))} />
            <TextField label="Vous voulez" value={ex.support.vous_voulez} onChange={(vous_voulez) => set(withSupport(ex, { vous_voulez }))} />
          </div>
          <RepliquesFields
            repliques={ex.support.repliques}
            autreLabel="Examinateur·trice"
            onChange={(repliques) => set(withSupport(ex, { repliques }))}
          />
        </>
      )
    case 'sequence_4_images':
      return (
        <>
          {ex.support.images.map((img, i) => (
            <ImageField
              durable={live}
              key={i}
              label={`Image ${i + 1}`}
              value={img}
              onChange={(next) => set(withSupport(ex, { images: ex.support.images.map((x, k) => (k === i ? next : x)) }))}
            />
          ))}
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele} multiline rows={4} onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    case 'image_unique':
      return (
        <>
          <ImageField durable={live} label="Image" value={ex.support.image} onChange={(image) => set(withSupport(ex, { image }))} />
          <LinesField
            label="Questions guides (une par ligne, optionnel)"
            values={ex.support.questions ?? []}
            onChange={(questions) => set(withSupport(ex, { questions }))}
          />
          <TextField label="Réponse modèle (corrigé)" value={ex.support.reponse_modele} multiline rows={4} onChange={(reponse_modele) => set(withSupport(ex, { reponse_modele }))} />
        </>
      )
    case 'dialogue': {
      const repliques = ex.support.repliques
      const setRepliques = (next: TcfReplique[]) => set(withSupport(ex, { repliques: next }))
      const grille = ex.support.grille
      return (
        <>
          <TextField label="Situation" value={ex.support.situation} multiline rows={2} onChange={(situation) => set(withSupport(ex, { situation }))} />
          <AudioField label="Audio (optionnel)" value={ex.support.audio ?? ''} onChange={(audio) => set(withSupport(ex, { audio: audio || undefined }))} />
          <label className="tcf-choix-fixe">
            <input
              type="checkbox"
              checked={ex.support.repliques_au_corrige === true}
              onChange={(event) => set(withSupport(ex, { repliques_au_corrige: event.target.checked || undefined }))}
            />
            Répliques au corrigé seulement (dialogue simulé)
          </label>
          <LinesField
            label="Images (chemins, une par ligne, optionnel)"
            values={ex.support.images ?? []}
            onChange={(images) => set(withSupport(ex, { images }))}
          />
          <div className="tcf-row">
            <LinesField
              label="Grille de l’oral : critères (un par ligne)"
              values={grille?.criteres ?? []}
              onChange={(criteres) =>
                set(withSupport(ex, { grille: criteres.some((c) => c.trim()) ? { points: grille?.points ?? 1, criteres } : undefined }))
              }
            />
            {!fixedStructure && <NumberField
              label="Points de la grille"
              value={grille?.points}
              min={0}
              max={50}
              onChange={(points) => (grille ? set(withSupport(ex, { grille: { ...grille, points: points ?? 0 } })) : undefined)}
            />}
          </div>
          <RepliquesFields repliques={repliques} autreLabel="Examinateur·trice" onChange={setRepliques} />
        </>
      )
    }
    case 'dialogue_a_completer':
      return (
        <>
          <TextField
            label="Situation (optionnel)"
            value={ex.support.situation ?? ''}
            multiline
            rows={2}
            onChange={(situation) => set(withSupport(ex, { situation: situation || undefined }))}
          />
          <TextField
            label="Nom de l’interlocuteur (ex. : Votre ami)"
            value={ex.support.interlocuteur ?? ''}
            onChange={(interlocuteur) => set(withSupport(ex, { interlocuteur: interlocuteur || undefined }))}
          />
          <RepliquesFields
            repliques={ex.support.repliques}
            autreLabel="Interlocuteur"
            onChange={(repliques) => set(withSupport(ex, { repliques }))}
          />
        </>
      )
  }
}

/** Nettoie les listes « une par ligne » avant export (lignes vides retirées). */
function cleanForExport(raw: TcfExercise): TcfExercise {
  const ex: TcfExercise = {
    ...raw,
    questions: raw.questions.map((q) =>
      q.type_reponse === 'lignes' && q.tableau
        ? { ...q, tableau: q.tableau.filter((row) => row.label.trim()) }
        : q,
    ),
  }
  switch (ex.type_exercice) {
    case 'image_unique':
      return withSupport(ex, { questions: (ex.support.questions ?? []).filter((q) => q.trim()) })
    case 'entretien':
      return withSupport(ex, { questions: ex.support.questions.filter((q) => q.trim()) })
    case 'trois_themes':
      return withSupport(ex, {
        themes: ex.support.themes
          .filter((t) => t.theme.trim())
          .map((t) => ({
            ...t,
            images: t.images.filter((src) => src.trim()),
            exemples_questions: t.exemples_questions.filter((q) => q.trim()),
          })),
      })
    case 'image_interaction':
      return withSupport(ex, {
        images: ex.support.images.filter((src) => src.trim()),
        questions: ex.support.questions.filter((q) => q.trim()),
      })
    case 'mots_theme':
      return withSupport(ex, {
        mots: ex.support.mots.filter((m) => m.trim()),
        exemples_questions: ex.support.exemples_questions.filter((q) => q.trim()),
      })
    case 'dialogue':
      return withSupport(ex, {
        repliques: ex.support.repliques.map((r) =>
          r.locuteur === 'eleve' ? { ...r, variantes: (r.variantes ?? []).filter((v) => v.trim()) } : r,
        ),
        images: (ex.support.images ?? []).filter((src) => src.trim()),
        grille: ex.support.grille
          ? { ...ex.support.grille, criteres: ex.support.grille.criteres.filter((c) => c.trim()) }
          : undefined,
      })
    case 'dialogue_a_completer':
      return withSupport(ex, {
        repliques: ex.support.repliques.map((r) =>
          r.locuteur === 'eleve' ? { ...r, variantes: (r.variantes ?? []).filter((v) => v.trim()) } : r,
        ),
      })
    case 'formulaire':
      return withSupport(ex, {
        champs: ex.support.champs.map((c) =>
          c.type === 'choix' ? { ...c, options: (c.options ?? []).filter((o) => o.trim()) } : c,
        ),
      })
    default:
      return ex
  }
}

/**
 * Choix de l’exercice dans la banque (panneau de gauche).
 * CE : uniquement « Exercice » (tous les items, regroupés par scénario).
 * PE / PO / CO restants : filtre Thème / Scénario + Exercice.
 */
export function TcfBankPicker({
  niveau,
  typeId,
  scenario,
  bankId,
  edited,
  manual = false,
  onChange,
}: {
  niveau: TcfNiveau
  typeId: string
  scenario?: string
  bankId?: string
  edited: boolean
  manual?: boolean
  onChange: (patch: EditorPatch) => void
}) {
  const slot = tcfSlotByTypeId[typeId]
  const sourceLabel = !manual ? 'Exercice' : slot?.competence === 'PO' ? 'Sujet de production orale'
    : slot?.competence === 'PE' ? 'Sujet de production écrite'
    : slot?.competence === 'CE' ? 'Texte de la banque' : 'Exercice'
  const bank = useMemo(() => (slot ? tcfSlotBank(niveau, slot) : []), [slot, niveau])
  const groups = useMemo(() => tcfScenarioGroups(bank), [bank])
  if (!slot || bank.length === 0) return null

  /** CE : pas de filtre Scénario — la liste Exercice montre toute la banque. */
  const hideScenarioFilter = slot.competence === 'CE'
  const shown = hideScenarioFilter ? groups : scenario ? groups.filter((g) => g.id === scenario) : groups
  const options = (group: TcfScenarioGroup) =>
    group.items.map(({ exercise, label }) => (
      <option key={exercise.id} value={exercise.id}>
        {label}
      </option>
    ))

  const byTheme = slot.competence === 'PE' || slot.competence === 'PO'

  return (
    <div className="quad-libre-block tcf-editor">
      {hideScenarioFilter ? null : (
        <label className="tcf-field">
          <span>{byTheme ? 'Thème' : 'Scénario'}</span>
          <select
            className="pill-input"
            value={scenario ?? ''}
            onChange={(event) =>
              onChange({
                tcfScenario: event.target.value || undefined,
                tcfBankId: undefined,
                tcfExercise: undefined,
              })
            }
          >
            <option value="">
              {byTheme ? 'Tous les thèmes' : 'Tous les scénarios'} ({bank.length})
            </option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label} ({g.items.length})
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="tcf-field">
        <span>{sourceLabel}</span>
        <select
          className="pill-input"
          aria-label={sourceLabel}
          value={bankId ?? ''}
          onChange={(event) => onChange({
            tcfBankId: event.target.value || undefined,
            tcfExercise: undefined,
            ...(manual && slot.competence === 'CE' ? { tcfAudioPickMode: 'libre' as const } : {}),
          })}
        >
          <option value="">Tout</option>
          {shown.length === 1
            ? options(shown[0]!)
            : shown.map((g) => (
                <optgroup key={g.id} label={g.label}>
                  {options(g)}
                </optgroup>
              ))}
        </select>
      </label>
      {edited ? (
        <small className="muted">
          Exercice modifié en mode libre : choisir un exercice ici remet celui de la banque.
        </small>
      ) : null}
    </div>
  )
}

/**
 * Mode libre : l’exercice affiché est modifiable directement.
 * Sans modification, on part d’une copie de l’exercice de la banque affiché.
 */
export function TcfExerciseEditor({
  niveau,
  typeId,
  exercise: edits,
  bankId,
  shownId,
  questionCount,
  fallbackExercise,
  questionBank,
  fixedSource = false,
  hideQuestions = false,
  variant = 'tcf',
  live = false,
  scored = true,
  assessment,
  assessmentFormModes,
  assessmentPageBreakAfter,
  assessmentQuestionPageBreakBefore,
  questionPoints,
  onChange,
  onReroll,
}: {
  niveau: TcfNiveau
  typeId: string
  exercise?: TcfExercise
  bankId?: string
  /** Exercice de banque affiché sur la fiche (tirage selon la graine). */
  shownId?: string
  /** CE : nombre de questions choisi dans le panneau (si pas encore édité). */
  questionCount?: number
  /** Grammaire : exercice généré (support TCF) si le panneau n’a pas encore d’édition. */
  fallbackExercise?: TcfExercise
  questionBank?: TcfExercise
  fixedSource?: boolean
  hideQuestions?: boolean
  variant?: 'tcf' | 'grammaire' | 'activité'
  live?: boolean
  scored?: boolean
  assessment?: 'standard' | 'custom'
  assessmentFormModes?: ExerciseBlock['tcfFormModes']
  assessmentPageBreakAfter?: ExerciseBlock['tcfPageBreakAfter']
  questionPoints?: ExerciseBlock['tcfQuestionPoints']
  assessmentQuestionPageBreakBefore?: ExerciseBlock['tcfQuestionPageBreakBefore']
  onChange: (patch: EditorPatch) => void
  onReroll?: () => void
}) {
  const isGrammaire = variant === 'grammaire'
  const isActivity = variant === 'activité'
  const hasNativeSource = isGrammaire || isActivity
  const fixedStructure = assessment === 'standard'
  const restrictSource = isActivity || fixedSource || Boolean(assessment)
  const slot = tcfSlotByTypeId[typeId]
  const legacy = tcfTypeByTypeId[typeId]
  const competence = (slot ?? legacy)?.competence
  const placement = Boolean(tpfPlacementTask(typeId))
  const bank = useMemo(
    () => placement ? tpfPlacementExercises(typeId) : slot ? tcfSlotBank(niveau, slot)
      : legacy ? tcfBank(niveau, legacy.competence, legacy.typeExercice) : [],
    [placement, typeId, slot, legacy, niveau],
  )
  const types = useMemo(
    () =>
      isGrammaire
        ? TCF_TYPES.filter((t) => t.competence === 'CE' || t.competence === 'CO' || t.competence === 'PE')
        : TCF_TYPES.filter((t) => t.competence === competence),
    [competence, isGrammaire],
  )
  const edited = edits != null && (isGrammaire || (isActivity
    ? edits.id === fallbackExercise?.id && edits.competence === fallbackExercise.competence &&
      edits.type_exercice === fallbackExercise.type_exercice
    : edits.competence === competence))
  const fallback = useMemo(() => {
    if (hasNativeSource) return fallbackExercise ? structuredClone(fallbackExercise) : undefined
    if (placement) {
      return fallbackExercise ? structuredClone(fallbackExercise)
        : drawTpfPlacementExercise(typeId, createRng(0), bankId ?? shownId)
    }
    if (!competence) return undefined
    const source = [fallbackExercise, tcfExerciseById(bankId), tcfExerciseById(shownId), bank[0]].find(
      (ex) => ex != null && ex.competence === competence,
    )
    if (source) {
      const clone = structuredClone(source)
      return competence === 'CE' ? limitTcfCeQuestions(clone, questionCount) : clone
    }
    const first = legacy ?? TCF_TYPES.find((t) => t.competence === competence)!
    return emptyTcfExercise(niveau, competence, first.typeExercice, tcfExerciseId(niveau, competence, 1))
  }, [placement, typeId, competence, legacy, bankId, shownId, bank, niveau, hasNativeSource, fallbackExercise, questionCount])
  const selected = assessment ? fallbackExercise : edited ? edits : fallback
  /** Tous les audios CO, tous niveaux : choisir un audio recharge questions + transcription. */
  const coAudioEntries = useMemo(
    () =>
      competence === 'CO' || (isGrammaire && !live) ? tcfAudioEntries(placement ? bank : tcfBankAllLevels('CO')) : [],
    [placement, bank, competence, isGrammaire, live],
  )
  const bankSource = useMemo(() => {
    if (!selected || fixedStructure || (selected.competence !== 'CE' && selected.competence !== 'CO')) return undefined
    if (hasNativeSource) {
      const source = questionBank ?? fallbackExercise
      return source?.id === selected.id && source.type_exercice === selected.type_exercice ? source : undefined
    }
    if (selected.competence === 'CO') return tcfCoQuestionBank(selected, coAudioEntries) ?? bank.find(({ id }) => id === selected.id)
    const source = tcfExerciseById(selected.id) ?? bank.find(({ id }) => id === selected.id)
    return source?.competence === 'CE' ? source : undefined
  }, [selected, fixedStructure, hasNativeSource, questionBank, fallbackExercise, coAudioEntries, bank])
  const current = useMemo(
    () => live && selected ? identifyTcfQuestions(selected, bankSource) : selected,
    [selected, live, bankSource],
  )
  const isCeBankPicker = !live && !assessment && !isGrammaire && !placement && competence === 'CE' && Boolean(bankSource)
  const scenarioAudioPaths = useMemo(
    () =>
      new Set(
        coAudioEntries
          .filter((e) => tcfAudioHasTag(e.tags, TCF_AUDIO_TAG_SCENARIO))
          .map((e) => e.audio),
      ),
    [coAudioEntries],
  )
  // Résultats rattachés à la version de l’exercice : toute modification les efface.
  const [mediaCheck, setMediaCheck] = useState<{ for: TcfExercise; errors: string[] } | null>(null)
  const [copiedFor, setCopiedFor] = useState<TcfExercise | null>(null)
  const mediaErrors = mediaCheck && mediaCheck.for === current ? mediaCheck.errors : null
  const copied = copiedFor != null && copiedFor === current
  const meta = current ? tcfTypeMeta(current.competence, current.type_exercice) : undefined
  const questionReponses = current
    ? tcfTypeReponses(current.competence, current.type_exercice)
    : []
  const validation = useMemo(
    () =>
      current
        ? validateTcfExercise(current, {
            allowVariableAudioCount: current.type_exercice === 'six_courts' && (edited || isActivity),
            scenarioAudioPaths:
              current.type_exercice === 'association_images' ? scenarioAudioPaths : undefined,
          })
        : null,
    [current, scenarioAudioPaths, edited, isActivity],
  )

  if (!current || (!hasNativeSource && !competence && !assessment)) return null

  function set(next: TcfExercise) {
    if (live) {
      const remaining = new Set(next.questions.map(({ libreId }) => libreId))
      if (current?.questions.some(({ libreId, libreLocked }) => libreLocked && !remaining.has(libreId)) &&
        !window.confirm('Remplacer les questions verrouillées liées à ce support ?')) return
      const identified = identifyTcfQuestions(next, bankSource)
      if (fixedStructure && current && standardTcfStructure(current) !== standardTcfStructure(identified)) {
        window.alert('Pour modifier la structure ou le barème, créez une copie personnalisée.')
        return
      }
      const metadata = current ? keepTcfQuestionSettings(current, identified, {
        tcfFormModes: assessmentFormModes,
        tcfPageBreakAfter: assessmentPageBreakAfter,
        tcfQuestionPageBreakBefore: assessmentQuestionPageBreakBefore,
        tcfQuestionPoints: questionPoints,
      }) : {}
      onChange({ ...metadata, tcfExercise: current ? checkTcfSupport(current, identified) : identified })
      return
    }
    onChange({ tcfExercise: { ...next, niveau: next.niveau ?? niveau } })
  }

  function startBlank(typeExercice: TcfTypeExercice = types[0]!.typeExercice) {
    const meta = TCF_TYPES.find((t) => t.typeExercice === typeExercice)
    if (isGrammaire && meta) {
      onChange({
        tcfExercise: emptyTcfExercise(
          niveau,
          meta.competence,
          typeExercice,
          current?.id ?? `gram-${meta.competence.toLowerCase()}-libre`,
        ),
      })
      return
    }
    if (!competence) return
    if (live && hasTcfLockedQuestions(current) &&
      !window.confirm('Remplacer ce support et ses questions verrouillées ?')) return
    const total = tcfBank(niveau, competence).length
    const blank = emptyTcfExercise(niveau, competence, typeExercice, tcfExerciseId(niveau, competence, total + 1))
    onChange({ tcfExercise: live && usesTcfStructuredCorrection(blank)
      ? { ...blank, libreSupportEdited: true, libreSupportReview: true } : blank })
  }

  async function exportJson(kind: 'copy' | 'download') {
    const exercise = current
    if (!exercise) return
    const json = JSON.stringify(cleanForExport(exercise), null, 2)
    if (kind === 'copy') {
      await navigator.clipboard.writeText(json)
      setCopiedFor(exercise)
      return
    }
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${exercise.id || 'tcf-exercice'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exercise = current
  const defaultCoConsigne = assessment && exercise.competence === 'CO' ? tcfCoConsigneForType(exercise.type_exercice) : undefined
  const savedConsigne = exercise.consigne?.trim() === defaultCoConsigne ? '' : exercise.consigne ?? ''
  const consignePlaceholder = (defaultCoConsigne ? tcfCoConsigneForExercise(exercise) : undefined) ??
    meta?.instruction ?? slot?.instruction ?? legacy?.instruction ?? 'Consigne liée au type d’exercice'
  const selectableTypes = live && isGrammaire ? types.filter(({ typeExercice }) => exercise.type_exercice === typeExercice)
    : live && bank.length
    ? types.filter((type) => type.typeExercice === exercise.type_exercice || bank.some((entry) => entry.type_exercice === type.typeExercice))
    : types
  const usesQuestions = (meta?.reponses.length ?? 0) > 0
  const scoresAssociation = assessment === 'custom' && exercise.type_exercice === 'annonce' && isAssociationAnnonce(exercise)
  const isSixCourts = exercise.type_exercice === 'six_courts'
  const canDrawTracks = live && !hasNativeSource && !placement && !fixedStructure && isGroupedTcfAudio(exercise)
  const audioCount =
    exercise.type_exercice === 'six_courts' || exercise.type_exercice === 'trois_moyens'
      ? exercise.support.audios.length
      : exercise.type_exercice === 'complet' && (exercise.support.audios?.length ?? 0) > 0
        ? exercise.support.audios!.length
        : undefined
  const hasConsigneSupp =
    exercise.type_exercice === 'sms_reponse' ||
    exercise.type_exercice === 'email_reponse' ||
    exercise.type_exercice === 'question_texte'

  return (
    <div className={`quad-libre-block tcf-editor${isSixCourts ? ' is-six-courts' : ''}`}>
      <div className="libre-item-num-col" style={{ alignItems: 'flex-start', marginBottom: 8 }}>
        <b>{restrictSource ? 'Contenu de l’activité' : isGrammaire ? 'Mode libre' : placement ? 'Exercice TPF' : 'Exercice TCF'}</b>
        {(!restrictSource || (assessment === 'custom' && canDrawTracks)) && <button
          type="button"
          className="libre-item-reroll no-print"
          aria-label="Autre série au hasard"
          title="Autre série au hasard"
          disabled={live && !canRerollTcfExercise(exercise, canDrawTracks)}
          onClick={() => {
            if (live && onReroll) {
              onReroll()
              return
            }
            if (isGrammaire) {
              onChange({ tcfExercise: undefined })
              onReroll?.()
              return
            }
            if (placement) {
              const next = drawTpfPlacementExercise(typeId, createRng(randomSeed()))
              if (next) set(next)
              return
            }
            if (competence) set(drawTcfSeries(niveau, competence, exercise.type_exercice))
          }}
        >
          <RefreshIcon />
        </button>}
      </div>
      {!assessment && (!isSixCourts || restrictSource) ? (
        <>
          <div className="tcf-row">
            <button type="button" className="tcf-btn" disabled={!edited || (live && hasTcfLockedQuestions(exercise))} onClick={() => onChange({ tcfExercise: undefined })}>
              Revenir à la banque
            </button>
            {!placement && !restrictSource ? (
              <button type="button" className="tcf-btn" onClick={() => startBlank(exercise.type_exercice)}>
                Nouvel exercice vide
              </button>
            ) : null}
          </div>
          {!live && <small className="muted">
            {edited
              ? 'Exercice modifié : la fiche affiche cette version.'
              : isGrammaire
                ? 'Exercice de la banque Grammaire : toute modification crée une version libre.'
                : 'Exercice de la banque : toute modification crée une version libre.'}
          </small>}
        </>
      ) : null}
      <>
          {!placement && !restrictSource ? (<>
          {(!live || selectableTypes.length > 1) && <SelectBox
            label="Type d’exercice"
            value={exercise.type_exercice}
            onChange={(value) => {
              const nextType = value as TcfTypeExercice
              if (isGrammaire) {
                const meta = TCF_TYPES.find((t) => t.typeExercice === nextType)
                if (!meta) return
                const blank = emptyTcfExercise(niveau, meta.competence, nextType, exercise.id)
                set({ ...blank, consigne: exercise.consigne, questions: exercise.questions })
                return
              }
              if (competence) set(drawTcfSeries(niveau, competence, nextType))
            }}
          >
            {selectableTypes.map((t) => (
              <option key={t.typeId} value={t.typeExercice}>
                {t.label}
              </option>
            ))}
          </SelectBox>}
          {!isSixCourts && !live ? (
            <small className="muted">Choisissez un type : un audio est tiré au hasard, avec ses questions.</small>
          ) : null}
          </>) : null}
          {exercise.type_exercice !== 'images_a_reconnaitre' ? (
            isSixCourts ? (
              <div className="tcf-six-courts-consigne">
                <TextField
                  label="Consigne (sinon consigne du type)"
                  value={savedConsigne}
                  multiline
                  rows={2}
                  placeholder={consignePlaceholder}
                  onChange={(consigne) => set({ ...exercise, consigne: consigne || undefined })}
                />
              </div>
            ) : (
              <TextField
                label="Consigne (sinon consigne du type)"
                value={savedConsigne}
                placeholder={consignePlaceholder}
                onChange={(consigne) => set({ ...exercise, consigne: consigne || undefined })}
              />
            )
          ) : null}

          {(!usesQuestions || scoresAssociation) && (!live || scored) && !fixedStructure ? (
            <NumberField
              label={assessment ? 'Points de l’exercice' : 'Points de l’exercice (0 = page)'}
              value={exercise.points ?? 0}
              min={0}
              max={50}
              step={0.5}
              onChange={(points) => set({ ...exercise, points: assessment || points > 0 ? points : undefined })}
            />
          ) : null}

          <SupportEditor ex={exercise} set={set} audioEntries={coAudioEntries} live={live} scored={scored && !fixedStructure} assessment={assessment} />
          {live && exercise.libreSupportReview && (
            <div className="libre-unit-actions">
              <span>Corrigé du support à vérifier</span>
              <button type="button" className="tcf-btn"
                disabled={(validation?.errors.length ?? 0) > 0 || !isTcfStructuredCorrectionComplete(exercise)}
                onClick={() => set({ ...exercise, libreSupportReview: false })}>Confirmer le corrigé du support</button>
            </div>
          )}

          {hasConsigneSupp ? (
            <TextField
              label="Consigne supplémentaire (sous le texte)"
              value={exercise.consigne_supplementaire ?? ''}
              multiline
              rows={2}
              onChange={(consigne_supplementaire) => set({ ...exercise, consigne_supplementaire })}
            />
          ) : null}

          {usesQuestions && !hideQuestions && (live || isCeBankPicker) && bankSource && bankSource.questions.length > 0 && !scoresAssociation ? (
            <>
              <details className="libre-theory-block">
                <summary>
                  Questions de la banque ({tcfSelectedBankQuestions(exercise, bankSource).length} / {bankSource.questions.length})
                </summary>
                <ul className="tcf-bank-question-list" aria-label="Questions de la banque">
                  {bankSource.questions.map((q, i) => {
                    const key = tcfQuestionKey(q)
                    const selected = exercise.questions.find((eq) => tcfQuestionKey(eq) === key)
                    const checked = selected != null
                    const lastInTrack = checked && !exercise.questions.some((eq) => eq !== selected && eq.audio === selected.audio)
                    const preview = q.enonce.trim() || `Question ${i + 1}`
                    return (
                      <li key={`${key}-${i}`}>
                        <label className="tcf-bank-question-toggle">
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={checked && (Boolean(selected.libreLocked) || lastInTrack)}
                            onChange={() => set({
                              ...exercise,
                              questions: toggleTcfBankQuestion(exercise, bankSource, q, !checked),
                            })}
                          />
                          <span>{q.audio && (audioCount ?? 0) > 1 ? `Audio ${q.audio} · ` : ''}{preview}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </details>
              {!live && <>
              <b>Questions libres ({tcfFreeQuestions(exercise, bankSource).length})</b>
              {tcfFreeQuestions(exercise, bankSource).map((q, freeIndex) => {
                const absoluteIndex = exercise.questions.findIndex(
                  (eq) => eq === q || tcfQuestionKey(eq) === tcfQuestionKey(q),
                )
                const index = absoluteIndex >= 0 ? absoluteIndex : freeIndex
                return (
                  <QuestionEditor
                    key={`free-${index}-${tcfQuestionKey(q)}`}
                    index={index}
                    question={q}
                    reponses={meta?.reponses ?? []}
                    audioCount={audioCount}
                    onChange={(next) =>
                      set({
                        ...exercise,
                        questions: exercise.questions.map((x, k) => (k === index ? next : x)),
                      })
                    }
                    onRemove={() =>
                      set({
                        ...exercise,
                        questions: exercise.questions.filter((_, k) => k !== index),
                      })
                    }
                  />
                )
              })}
              <button
                type="button"
                className="tcf-btn"
                onClick={() => {
                  const next = emptyTcfQuestion(
                    meta ? tcfDefaultTypeReponse(meta.competence) : 'qcm_texte',
                  )
                  set({ ...exercise, questions: [...exercise.questions, next] })
                }}
              >
                + ajouter une question libre
              </button>
              </>}
            </>
          ) : null}
          {!hideQuestions && usesQuestions && (live || !isCeBankPicker) && !isSixCourts ? (
            <>
              <b>Questions ({exercise.questions.length})</b>
              {exercise.questions.map((q, i) => {
                const move = (direction: -1 | 1) => {
                  const reordered = moveTcfQuestion(exercise.questions, i, direction)
                  return reordered === exercise.questions ? undefined : () => set({ ...exercise, questions: reordered })
                }
                const lastInGroup = assessment === 'custom' && !exercise.questions.some((question, index) => index !== i && question.audio === q.audio)
                return (
                  <QuestionEditor
                    key={q.libreId ?? i}
                    live={live}
                    scored={scored && !scoresAssociation}
                    index={i}
                    question={q}
                    reponses={questionReponses}
                    audioCount={assessment ? undefined : audioCount}
                    fixedStructure={fixedStructure}
                    exactPoints={assessment === 'custom'}
                    hideQuestionRemove={fixedStructure || lastInGroup || scoresAssociation}
                    moveQuestion={assessment === 'custom' && !scoresAssociation ? { up: move(-1), down: move(1) } : undefined}
                    onChange={(next) => set({ ...exercise, questions: exercise.questions.map((x, k) => (k === i ? next : x)) })}
                    onRemove={() => set({ ...exercise, questions: exercise.questions.filter((_, k) => k !== i) })}
                  />
                )
              })}
              {!fixedStructure && !scoresAssociation && <button
                type="button"
                className="tcf-btn"
                onClick={() => {
                  const last = exercise.questions[exercise.questions.length - 1]
                  const next = emptyTcfQuestion(
                    last?.type_reponse ??
                      (meta ? tcfDefaultTypeReponse(meta.competence) : 'qcm_texte'),
                  )
                  set({ ...exercise, questions: [...exercise.questions, {
                    ...next,
                    ...(audioCount ? { audio: last?.audio ?? 1 } : {}),
                    ...(assessment === 'custom' ? { points: 1 } : {}),
                  }] })
                }}
              >
                + ajouter une question
              </button>}
            </>
          ) : null}

          {!isSixCourts ? (
            <>
              {validation && validation.errors.length > 0 ? (
                <ul className="tcf-errors" role="alert">
                  {validation.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              ) : (
                <p className="tcf-ok">Exercice valide.</p>
              )}
              {validation && validation.warnings.length > 0 ? (
                <ul className="tcf-warnings">
                  {validation.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              ) : null}
              {mediaErrors ? (
                mediaErrors.length > 0 ? (
                  <ul className="tcf-errors" role="alert">
                    {mediaErrors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="tcf-ok">Tous les fichiers référencés existent.</p>
                )
              ) : null}
              <div className="tcf-row">
                <button type="button" className="tcf-btn" onClick={() => void checkTcfMedia(exercise).then((errors) => setMediaCheck({ for: exercise, errors }))}>
                  Vérifier les fichiers
                </button>
                <button
                  type="button"
                  className="tcf-btn"
                  disabled={(validation?.errors.length ?? 0) > 0}
                  onClick={() => void exportJson('copy')}
                >
                  {copied ? 'JSON copié' : 'Copier le JSON'}
                </button>
                <button
                  type="button"
                  className="tcf-btn"
                  disabled={(validation?.errors.length ?? 0) > 0}
                  onClick={() => void exportJson('download')}
                >
                  Télécharger
                </button>
              </div>
              <small className="muted">
                {isGrammaire
                  ? 'L’export est bloqué tant qu’il reste des erreurs.'
                  : `L’export est bloqué tant qu’il reste des erreurs. Collez le JSON dans src/tcf/content/${niveau.toLowerCase()}/${competence?.toLowerCase()}.json.`}
              </small>
            </>
          ) : null}
      </>
    </div>
  )
}
