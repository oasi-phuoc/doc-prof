import { FrameNumber } from './math-frame-number'
import { DraftCorrection } from './draft-correction'
import { renderMathInstruction, renderActivityPrompt, renderWorksheetNumerals } from '@/components/sheet-copy'
import { WorksheetImage } from '@/components/WorksheetImage'
import { renderEnonceText } from '@/components/tcf/TcfQuestions'
import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { PICTURE_ADDITION_MAX_TOTAL } from '@/math/illustrated-arithmetic'
import { DIGIT_PLACE_LABELS } from '@/math/digit-positions'
import { logistiqueVisualPath } from '@/logistique/catalog'
import { validLibreRaster } from '@/fiches/libre-metadata'
import { logistiqueQuestionImages, logistiqueQuestionImageUrl } from '@/logistique/question-images'
import { theoryImageRows, theorySpacerDivisor, type GrammarTheoryBlock } from '@/francais/grammar-theory'
import { genericStudyLabel } from '@/francais/theory-study'
import {
  TheoryFlow,
  TheoryInlineContent,
  TheoryLigne,
  TheoryRichText,
  TheoryTabs,
  TheoryTabBlock,
  theoryHasLigne,
  theorySegments,
  theoryTabRows,
  theoryTableColumns,
} from './theory-marks'
import { problemAid } from '@/math/problem-help'
import { COMMON_NUMBER_EQUATION } from '@/math/common-number-lists'
import { withoutWrittenProblemTitle } from '@/math/falc-problems'
import { ShortProblemDiagram } from './short-problems'
import { GeometryStoryPlan } from './geometry-story-plan'
import { AREA_STORIES, geometryStoryNumberSource } from '@/math/geometry-story-problems'
import { GroupedProblemActionSequence, GroupedProblemIllustrations, GroupedProblemPrompt } from './grouped-problem-illustrations'
import { problemActionSequence } from '@/math/problem-action-sequences'
import { problemReadingText } from '@/math/problem-statement'
import { MoneyChangeBoard } from './money-change'
import { LogistiqueTableView } from './logistique-table'
import { LogistiqueVisualExerciseView } from './logistique-visual'
import { AdditionGroups } from './addition-theory-visuals'
import { PictureCalculationLines } from './picture-elements'
import { PictureSubtractionEquation, SubtractionObjectRow } from './subtraction'
import { formatPointsLabel } from '@/tpm/test'
import type { LogistiqueResponseLines, MathItem, PreviewMode } from '@/math/types'
import {
  computeScale,
  FractionShape,
  preColorFlat,
  ShapesRow,
} from '../math/FractionShape'
import { FractionView, looksLikeFraction, renderMathText } from '../math/FractionView'
import {
  AlgebraToken,
  EquationRow,
  FractionResultSlot,
  ParsedEquationRow,
  parseBinaryEquation,
  tokenizeAlgebra,
  tokenIsFrac,
} from './algebra'

export function LogistiqueIllustratedPrompt({ item, mode, children }: { item: MathItem; mode: PreviewMode; children: ReactNode }) {
  const images = logistiqueQuestionImages(item).filter(({ visibility, src }) =>
    (visibility === 'both' || mode === 'answers') && (logistiqueVisualPath(src) || validLibreRaster(src)))
  if (!images.length) return children
  const figure = (image: (typeof images)[number], index: number) => (
    <figure key={index} className="logistique-question-image" style={{ width: image.width }}>
      <WorksheetImage editable={false} applyOverrides={false} src={logistiqueQuestionImageUrl(image.src, import.meta.env.BASE_URL)} alt={image.alt} />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  )
  if (images.length === 1) {
    const image = images[0]!
    return <div className={`logistique-illustrated-prompt is-${image.placement}`}>
      {image.placement !== 'apres' && figure(image, 0)}
      {children}
      {image.placement === 'apres' && figure(image, 0)}
    </div>
  }
  const gallery = (placement: (typeof images)[number]['placement']) => {
    const group = images.filter((image) => image.placement === placement)
    return group.length > 0 && <div className={`logistique-question-gallery is-${placement}`}>{group.map(figure)}</div>
  }
  return (
    <div className="logistique-illustrated-prompt">
      {gallery('avant')}
      {gallery('droite')}
      {children}
      {gallery('apres')}
    </div>
  )
}

export function SelectPillsRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const options = item.options ?? []
  const isLogistique = Boolean(item.logistiqueSource || item.logistiqueLocalModule)
  const choice = item.logistiqueChoice
  const selectedSet = new Set(
    choice?.kind === 'multiple' ? choice.correct : isLogistique ? [item.answer] :
      (item.labels?.length ? item.labels : item.answer.split(/\s*·\s*|\s*,\s*/)).map((s) => s.trim()).filter(Boolean),
  )
  const answerMode = item.answerMode ?? 'qcm'
  const isOral = item.selectVariant === 'oral'

  if (isOral && answerMode === 'text') {
    return (
      <div className="oral-answer-stack" aria-label="Réponse libre">
        <p className="oral-qcm-prompt">{renderActivityPrompt(item.prompt)}</p>
        <span className={`answer-line-field ${mode === 'answers' ? 'filled' : ''}`}>
          {mode === 'answers' ? item.answer : '\u00a0'}
        </span>
      </div>
    )
  }

  if (isOral && answerMode === 'images' && item.optionImages?.length === options.length) {
    const letters = ['A', 'B', 'C']
    return (
      <div className="oral-answer-stack oral-qcm-images" aria-label="Choix images">
        <p className="oral-qcm-prompt">{renderActivityPrompt(item.prompt)}</p>
        <div className="oral-qcm-options images" role="group">
          {options.map((option, index) => {
            const selected = mode === 'answers' && selectedSet.has(option)
            const src = item.optionImages?.[index]
            return (
              <div key={`${option}-${index}`} className={`oral-qcm-option ${selected ? 'selected' : ''}`}>
                {src ? <WorksheetImage className="oral-qcm-img" src={src} alt={option} /> : null}
                <span className="oral-qcm-option-label">{option}</span>
                <span className="oral-qcm-check">
                  {letters[index] ?? String(index + 1)}{' '}
                  <span className={`oral-qcm-box ${selected ? 'checked' : ''}`} aria-hidden />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (isOral || isLogistique) {
    const letters = ['A', 'B', 'C']
    const justification = choice?.kind === 'true-false' ? choice.justification : undefined
    return (
      <div className={`oral-answer-stack${choice ? ` logistique-choices is-${choice.kind}` : ''}`} aria-label="Choix">
        <LogistiqueIllustratedPrompt item={item} mode={mode}>
          <p className="oral-qcm-prompt">{renderActivityPrompt(item.prompt)}</p>
        </LogistiqueIllustratedPrompt>
        {choice?.kind === 'multiple' && <span className="logistique-choice-instruction">{renderActivityPrompt(choice.scoreEachOption
          ? 'Cochez les bonnes réponses. 0,5 pt par option bien traitée.'
          : 'Cochez toutes les bonnes réponses.')}</span>}
        <div className="oral-qcm-options" role="group">
          {options.map((option, index) => {
            const selected = mode === 'answers' && selectedSet.has(option)
            return (
              <div key={`${option}-${index}`} className={`oral-qcm-option ${selected ? 'selected' : ''}`}>
                <span className="oral-qcm-option-text">{option}</span>
                <span className="oral-qcm-check">
                  {choice?.kind === 'true-false' ? null
                    : isLogistique ? String.fromCharCode(65 + index) : letters[index] ?? String(index + 1)}{' '}
                  <span className={`oral-qcm-box ${selected ? 'checked' : ''}`} aria-hidden />
                </span>
              </div>
            )
          })}
        </div>
        {justification !== undefined && <div className="logistique-choice-justification">
          <span>{mode === 'answers' ? 'Justification' : 'Justifiez votre réponse.'}</span>
          {mode === 'answers' ? <p>{justification}</p> : <>
            <span className="answer-line-field" aria-hidden="true">&nbsp;</span>
            <span className="answer-line-field" aria-hidden="true">&nbsp;</span>
          </>}
        </div>}
      </div>
    )
  }

  if (item.selectVariant === 'cards') {
    const letters = ['A', 'B', 'C']
    return (
      <div className="voc-qcm-stack" aria-label="Choix">
        {item.prompt ? <p className="voc-qcm-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
        <div className="voc-qcm-cards" role="group">
          {options.slice(0, 3).map((option, index) => {
            const selected = mode === 'answers' && selectedSet.has(option)
            return (
              <div key={`${option}-${index}`} className={`voc-qcm-card${selected ? ' selected' : ''}`}>
                <span className="voc-qcm-card-text">{option}</span>
                <span className="voc-qcm-card-check">
                  {letters[index] ?? String(index + 1)}{' '}
                  <span className={`oral-qcm-box ${selected ? 'checked' : ''}`} aria-hidden />
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const stacked = Boolean(item.logistiqueImage) || (item.prompt?.length ?? 0) > 28
  return (
    <div className={`select-pills-row${stacked ? ' stacked' : ''}`} aria-label="Choix">
      <LogistiqueIllustratedPrompt item={item} mode={mode}>
        <span className="select-pills-prompt">{renderActivityPrompt(item.prompt)}</span>
      </LogistiqueIllustratedPrompt>
      <div className="select-pills" role="group">
        {options.map((option, index) => {
          const selected = mode === 'answers' && selectedSet.has(option)
          return (
            <span key={`${option}-${index}`} className={`select-pill ${selected ? 'selected' : ''}`}>
              {option}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function theoryExampleEntries(
  items?: Array<string | { text: string; wrong?: string }>,
  examples?: Array<{ correct: string; wrong?: string }>,
): Array<{ text: string; wrong?: string }> {
  if (items?.length) {
    return items.map((item) => (typeof item === 'string' ? { text: item } : item))
  }
  return (examples ?? []).map((ex) => ({ text: ex.correct, wrong: ex.wrong }))
}

function TheoryExamplesView({
  label,
  marker,
  columns,
  border,
  feedback,
  entries,
}: {
  label: string
  marker: 'border' | 'puces' | 'trait' | 'numeros'
  columns?: 2
  border?: boolean
  feedback?: 'badges'
  entries: Array<{ text: string; wrong?: string }>
}) {
  if (entries.length === 0) return null
  if (feedback === 'badges') return (
    <div className="theory-feedback">
      {entries.map(({ text, wrong }, index) => (
        <div className="theory-feedback-pair" key={index}>
          {wrong && <div className="theory-feedback-example">
            <span className="theory-feedback-badge is-wrong" role="img" aria-label="Faux">✗</span>
            <TheoryRichText text={wrong} />
          </div>}
          <div className="theory-feedback-example">
            <span className="theory-feedback-badge is-right" role="img" aria-label="Correct">✓</span>
            <TheoryRichText text={text} />
          </div>
        </div>
      ))}
    </div>
  )
  const ListTag = marker === 'numeros' ? 'ol' : 'ul'
  const className = `theory-examples-block is-${marker}${border ? ' has-border' : ''}`
  const tabularRows = entries.map((entry) => theoryTabRows(entry.text))
  if (entries.every((entry) => !entry.wrong) && tabularRows.every((rows) => rows !== null)) {
    return (
      <div className={className}>
        {label === 'Exemples' ? null : <p className="theory-examples-label">{label}</p>}
        <div className="theory-examples">
          <TheoryTabs
            rows={tabularRows.flatMap((rows) => rows ?? [])}
            marker={marker === 'border' ? undefined : marker}
          />
        </div>
      </div>
    )
  }
  return (
    <div className={className}>
      {label === 'Exemples' ? null : <p className="theory-examples-label">{label}</p>}
      <ListTag className={`theory-examples${columns ? ' is-two-columns' : ''}`}
        style={columns ? { gridTemplateRows: `repeat(${Math.ceil(entries.length / columns)}, auto)` } : undefined}>
        {entries.map((ex, index) => {
          const segments = theorySegments(ex.text)
          if (!ex.wrong && theoryHasLigne(ex.text) && segments.every((segment) => segment.gap)) {
            return (
              <li key={`ligne-${index}`} className="is-ligne" aria-hidden="true">
                {segments.map((segment, n) =>
                  segment.gap ? <TheoryLigne key={n} divisor={segment.divisor} /> : null,
                )}
              </li>
            )
          }
          return (
            <li key={`${ex.text}-${index}`}>
              <div className="theory-ex-ok">
                <TheoryInlineContent text={ex.text} />
              </div>
              {ex.wrong ? (
                <>
                  {' '}
                  <span className="theory-ex-bad" aria-label="à éviter">
                    <span className="theory-ex-bad-icon" aria-hidden="true">⚠</span>
                    Faux <TheoryRichText text={ex.wrong} />
                  </span>
                </>
              ) : null}
            </li>
          )
        })}
      </ListTag>
    </div>
  )
}

export function TheoryBlockView({ item, study = false }: { item: MathItem; study?: boolean }) {
  const block = item.theoryBlock
  if (!block) return null
  if (study) return <TheoryBlockContent block={block} study />
  const figure = item.logistiqueGlossaryFigure
  if (item.grammarTheoryPart) return (
    <div className="grammar-falc-step" data-falc-part={item.grammarTheoryPart}>
      <TheoryBlockContent block={block} />
    </div>
  )
  if (figure) {
    const diagram = figure.src.includes('-schema-')
    return (
      <div className={`logistique-glossary-entry${diagram ? ' is-diagram' : ''}`}>
        <figure>
          <WorksheetImage src={figure.src} alt={figure.alt} />
        </figure>
        <TheoryBlockContent block={block} />
      </div>
    )
  }
  return <TheoryBlockContent block={block} />
}

function InfoNoticeIcon() {
  return (
    <svg className="theory-notice-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 11v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="7.6" r="1.15" fill="currentColor" />
    </svg>
  )
}

function AttentionNoticeIcon() {
  return (
    <svg className="theory-notice-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3.4 2.9 20.4h18.2L12 3.4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 9.4v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="17.2" r="1.05" fill="currentColor" />
    </svg>
  )
}

function TheoryBlockContent({ block, study = false }: { block: GrammarTheoryBlock; study?: boolean }) {
  if (block.kind === 'section') {
    if (study) return <div className="theory-section-content">
      {block.blocks.map((child, index) => <TheoryBlockContent key={index} block={child} study />)}
    </div>
    const sectionLabels = {
      regarder: 'Je regarde',
      expliquer: 'J’explique',
      retenir: 'Je retiens',
    } as const
    const iconFiles = {
      regarder: 'je-regarde.svg',
      expliquer: 'j-explique.svg',
      retenir: 'je-retiens.svg',
    } as const
    const iconViewBoxes = {
      regarder: '54 40 404 432',
      expliquer: '74 68 364 346',
      retenir: '48 40 416 456',
    } as const
    return (
      <section className={`theory-section is-${block.role}`}>
        <svg className="theory-section-icon" viewBox={iconViewBoxes[block.role]} aria-hidden="true">
          <use href={`/lib/images/competences/${iconFiles[block.role]}#icon`} />
        </svg>
        <div className="theory-section-content">
          <h4 className="theory-heading is-sub">{sectionLabels[block.role]}</h4>
          {block.blocks.map((child, index) => (
            <TheoryBlockContent key={`${child.kind}-${index}`} block={child} />
          ))}
        </div>
      </section>
    )
  }
  if (block.kind === 'page') return null
  if (block.kind === 'image') {
    if (block.speech) {
      return (
        <figure className="theory-dialogue-image">
          <WorksheetImage src={block.src} alt={block.alt} width={640} height={480} />
          <figcaption>
            {block.speech.map((text, index) => <span className="theory-dialogue-bubble" key={index}>
              <TheoryInlineContent text={text} />
            </span>)}
          </figcaption>
        </figure>
      )
    }
    return (
      <figure className="grammar-support-image">
        <WorksheetImage src={block.src} alt={block.alt} />
        {block.dialogue ? (
          <figcaption className="theory-comic-dialogue">
            {block.dialogue.map((exchange, index) => (
              <div className="theory-comic-exchange" key={index}>
                {exchange.map(({ speaker, text, side }, line) => (
                  <p key={line} data-speaker-side={side}>
                    {side ? <span className="visually-hidden">{speaker} </span> : <><strong>{speaker}</strong>{' '}</>}
                    <TheoryInlineContent text={text} />
                  </p>
                ))}
              </div>
            ))}
          </figcaption>
        ) : <figcaption>{block.caption}</figcaption>}
      </figure>
    )
  }
  if (block.kind === 'image-row') {
    return (
      <table className={`theory-image-table${block.headers?.length ? ' has-column-headings' : ''}`} aria-label={block.label}>
        {block.caption && <caption><TheoryInlineContent text={block.caption} /></caption>}
        {!!block.headers?.length && <thead><tr>{block.headers.map((heading, index) =>
          <th key={index} scope="col"><TheoryInlineContent text={heading} /></th>)}</tr></thead>}
        <tbody>
          {theoryImageRows(block).map((row, index) => <tr key={index}>
            {row.map(({ src, alt, caption, description, example, turns }) => (
              <td key={caption}>
                {block.captionBeforeImage && <p className="theory-scene-question"><TheoryInlineContent text={caption} /></p>}
                <figure>
                  {src ? <WorksheetImage src={src} alt={alt} /> : (
                    <div className="theory-image-placeholder" aria-label={`Image à ajouter. ${alt}`} role="img">
                      <span>Image à ajouter</span>
                    </div>
                  )}
                  <figcaption>
                    {!block.captionBeforeImage && <strong>{caption}</strong>}
                    {description && <span>{description}</span>}
                    {study && turns ? <div className="theory-comic-exchange">
                      <p data-speaker-side="left"><TheoryRichText text={turns[0]} /></p>
                      <p data-speaker-side="right"><TheoryRichText text={turns[1]} /></p>
                    </div> : example && <span className="theory-scene-example"><TheoryRichText text={example} /></span>}
                  </figcaption>
                </figure>
              </td>
            ))}
          </tr>)}
        </tbody>
      </table>
    )
  }
  if (block.kind === 'practice') {
    return (
      <div className="theory-worked-examples">
        {block.items.map(({ prompt, answer, explanation }, index) => {
          const parts = prompt.split(/_{3,}/u)
          return (
            <div key={index}>
              {parts.length === 2 ? (
                <p><TheoryRichText text={parts[0]!} /><strong><TheoryRichText text={answer} /></strong><TheoryRichText text={parts[1]!} /></p>
              ) : (
                <>
                  {parts.length === 1 && prompt && <p><TheoryRichText text={prompt} /></p>}
                  <p><strong><TheoryRichText text={answer} /></strong></p>
                </>
              )}
              {explanation && <p><TheoryRichText text={explanation} /></p>}
            </div>
          )
        })}
      </div>
    )
  }
  if (block.kind === 'heading') {
    const Tag = block.sub ? 'h4' : 'h3'
    return <Tag className={`theory-heading${block.sub ? ' is-sub' : ''}`} data-logistique-falc={block.logistiqueFalcTone}>{block.text}</Tag>
  }
  if (block.kind === 'tab') {
    if (block.layout === 'paired-cards') return (
      <div className="theory-form-comparison">
        {block.label && <p>{block.label}</p>}
        <div className="theory-form-pairs">
          {block.rows.map(([first, second], index) => (
            <div className="theory-form-pair" key={index}>
              <span><TheoryInlineContent text={first ?? ''} /></span>
              <span>–</span>
              <span><TheoryInlineContent text={second ?? ''} /></span>
            </div>
          ))}
        </div>
      </div>
    )
    return (
      <TheoryTabBlock rows={block.rows ?? []} tab={block.tab} fleche={block.fleche} puce={block.puce} />
    )
  }
  if (block.kind === 'paragraph') {
    const spacer = theorySpacerDivisor(block.text ?? '')
    if (spacer) {
      return (
        <div className="theory-kind-gap">
          <TheoryLigne divisor={spacer} />
        </div>
      )
    }
    return (
      <div className="theory-text">
        <TheoryFlow text={block.text ?? ''} className="theory-paragraph" />
      </div>
    )
  }
  if (block.kind === 'attention') {
    return (
      <aside className="theory-attention">
        <p className="theory-attention-label">Attention</p>
        <div className="theory-attention-box">
          <TheoryFlow text={block.text ?? ''} className="theory-paragraph" />
        </div>
      </aside>
    )
  }
  if (block.kind === 'astuce') {
    return (
      <aside className="theory-astuce" aria-label="Astuce">
        <span className="theory-astuce-icon" aria-hidden="true">
          i
        </span>
        <div className="theory-astuce-body">
          <TheoryFlow text={block.text ?? ''} className="theory-astuce-text" />
        </div>
      </aside>
    )
  }
  if (block.kind === 'notice') {
    const attention = block.tone === 'attention'
    return (
      <p className={`theory-notice is-${block.tone}`} aria-label={attention ? 'Attention' : 'Information'}>
        {!study && (attention ? <AttentionNoticeIcon /> : <InfoNoticeIcon />)}
        <span className="theory-notice-text">{block.text}</span>
      </p>
    )
  }
  if (block.kind === 'note') {
    if (/^attention\b/i.test(block.text ?? '')) {
      const text = (block.text ?? '').replace(/^attention\s*[!.]?\s*/i, '')
      return (
        <aside className="theory-attention">
          <p className="theory-attention-label">Attention</p>
          <div className="theory-attention-box">
            <TheoryFlow text={text} className="theory-paragraph" />
          </div>
        </aside>
      )
    }
    if (/^astuce\b/i.test(block.text ?? '')) {
      const text = (block.text ?? '').replace(/^astuce\s*[!.:]?\s*/i, '')
      return (
        <aside className="theory-astuce" aria-label="Astuce">
          <span className="theory-astuce-icon" aria-hidden="true">
            i
          </span>
          <div className="theory-astuce-body">
            <TheoryFlow text={text} className="theory-astuce-text" />
          </div>
        </aside>
      )
    }
    return (
      <div className="theory-text">
        <TheoryFlow text={block.text ?? ''} className="theory-paragraph" />
      </div>
    )
  }
  if (block.kind === 'examples') {
    return (
      <TheoryExamplesView
        label={study && genericStudyLabel(block.label ?? '') ? 'Exemples' : block.label?.trim() || 'Exemples'}
        marker={block.marker ?? 'puces'}
        columns={block.columns}
        border={block.border}
        feedback={block.feedback}
        entries={theoryExampleEntries(block.items)}
      />
    )
  }
  if (block.kind === 'rule') {
    return (
      <TheoryExamplesView
        label="Exemples"
        marker="puces"
        entries={theoryExampleEntries(
          undefined,
          block.examples?.length
            ? block.examples
            : block.text.trim() && !/^exemples?$/i.test(block.text.trim())
              ? [{ correct: block.text.trim() }]
              : [],
        )}
      />
    )
  }
  if (block.kind === 'list') {
    if (block.logistiqueGuide) return (
      <div className="logistique-study" data-step={block.logistiqueGuide}>
        {block.items.map((text, index) => {
          const word = block.logistiqueGuide === 'words' && /^\{g\}(.+?)\{\/g\} (.+)$/u.exec(text)
          if (word) return <div key={index} className="logistique-study-word"><strong>{word[1]}</strong><span>{word[2]}</span></div>
          return <div key={index}>{block.logistiqueGuide === 'trial' || block.logistiqueGuide === 'discovery'
            ? renderActivityPrompt(text) : <TheoryRichText text={text} />}</div>
        })}
        {block.logistiqueGuide === 'trial' && <div className="logistique-study-line" aria-hidden="true" />}
      </div>
    )
    return (
      <TheoryExamplesView
        label={block.title?.trim() || 'Exemples'}
        marker="puces"
        entries={block.items.map((text) => ({ text }))}
      />
    )
  }
  if (block.kind === 'table') {
    const headers = block.headers ?? []
    const rows = block.rows ?? []
    const colHeader = block.colHeader !== false && headers.some(Boolean)
    const rowHeader = block.rowHeader !== false
    const { widths, illustrated, custom } = theoryTableColumns(block)
    return (
      <table className={`theory-table${colHeader ? ' has-col-head' : ''}${rowHeader ? ' has-row-head' : ''}`}
        data-column-widths={custom || undefined} style={custom ? { tableLayout: 'fixed' } : undefined}>
        {block.caption && <caption><TheoryInlineContent text={block.caption} /></caption>}
        <colgroup>
          {widths.map((width, index) => (
            <col key={index} className="theory-col" style={{ width }} />
          ))}
        </colgroup>
        {colHeader ? (
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={`${header}-${index}`} scope="col">
                  <TheoryInlineContent text={header} />
                </th>
              ))}
              {illustrated && <th scope="col" className="theory-table-illustration">{block.illustrationLabel ?? 'Illustration'}</th>}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) =>
                rowHeader && cellIndex === 0 ? (
                  <th key={`${rowIndex}-${cellIndex}`} scope="row">
                    <TheoryInlineContent text={cell} />
                  </th>
                ) : (
                  <td key={`${rowIndex}-${cellIndex}`}>
                    <TheoryInlineContent text={cell} />
                  </td>
                ),
              )}
              {illustrated && <td className="theory-table-illustration">
                {block.illustrations?.[rowIndex] && <WorksheetImage {...block.illustrations[rowIndex]} />}
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }
  return null
}

/** TPM ex. 21/22 — formes fractionnaires (port soutien-scolaire). */
export function FractionShapeBlock({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const fs = item.fracShape
  if (!fs) return null
  const show = mode === 'answers'
  const colored =
    fs.mode === 'read' || show
      ? fs.multi
        ? preColorFlat(fs.n, fs.d)
        : new Set(Array.from({ length: fs.n }, (_, k) => k))
      : new Set<number>()
  // Colorier (ex. 12) : pas de remplissage pour l’élève ; corrigé clair (comme lire).
  // Lire (ex. 13) : remplissage clair (pas aussi foncé que la bordure).
  const fillVariant =
    fs.mode === 'color' ? (show ? 'light' : 'none') : 'light'
  const scale = fs.multi ? computeScale(fs.kind, fs.copies) * 0.85 : 0.85
  return (
    <div className="frac-shape-card" aria-label={`Fraction ${fs.n}/${fs.d}`}>
      <div className="frac-shape-inner">
        <div className="frac-shape-frac">
          {fs.mode === 'color' ? (
            <span className="frac-shape-display">
              <span className="frac-shape-num">{fs.n}</span>
              <span className="frac-shape-bar" aria-hidden />
              <span className="frac-shape-den">{fs.d}</span>
            </span>
          ) : (
            <span className="frac-shape-display">
              <span className="frac-shape-slot">{show ? fs.n : '\u00a0'}</span>
              <span className="frac-shape-bar" aria-hidden />
              <span className="frac-shape-slot">{show ? fs.d : '\u00a0'}</span>
            </span>
          )}
        </div>
        <div className="frac-shape-figure">
          {fs.multi ? (
            <ShapesRow
              kind={fs.kind}
              d={fs.d}
              copies={fs.copies}
              colored={colored}
              scale={scale}
              fillVariant={fillVariant}
            />
          ) : (
            <FractionShape
              kind={fs.kind}
              d={fs.d}
              colored={colored}
              scale={scale}
              fillVariant={fillVariant}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function PlaceValueRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const show = mode === 'answers'
  const labels = item.labels ?? []
  const parts = item.placeParts ?? []
  if (item.digitPlaces) {
    return (
      <div className="digit-position-question">
        <p>Dans <strong>{item.prompt}</strong></p>
        <dl>
          {item.digitPlaces.map((place, index) => (
            <div key={place}>
              <dt>{DIGIT_PLACE_LABELS[place]} :</dt>
              <dd>{show ? parts[index] : null}</dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }
  if (item.cscTask?.kind === 'place-plain') {
    return (
      <div className="place-value-row is-plain" aria-label="Décomposition">
        <span className="place-value-num">{item.prompt}</span>
        <span className="place-value-eq">=</span>
        <span className={`answer-line-field place-value-line ${show ? 'filled' : ''}`}>{show ? item.answer : '\u00a0'}</span>
      </div>
    )
  }
  const slots = labels.length > 0 ? labels.length : Math.max(parts.length, 3)
  return (
    <div className="place-value-row" aria-label="Décomposition">
      <span className="place-value-num">{item.prompt}</span>
      <span className="place-value-eq">=</span>
      <div className="place-value-slots">
        {Array.from({ length: slots }, (_, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="place-value-plus">+</span>}
            <div className="place-value-slot">
              <span className={`answer-line-field place-value-line ${show ? 'filled' : ''}`}>
                {show ? (parts[i] ?? '\u00a0') : '\u00a0'}
              </span>
              {labels[i] ? <span className="place-value-label">{labels[i]}</span> : null}
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

/** Texte de correction sur la ligne : développement (étapes) ou réponse seule. */
function stackedLineAnswer(item: MathItem): string {
  const steps = item.development?.filter(Boolean) ?? []
  if (steps.length > 0) return steps.join(' = ')
  return item.answer ?? ''
}

function LogistiqueResponseFields({ response, answer, show }: { response: LogistiqueResponseLines; answer: string; show: boolean }) {
  const line = (value: string, index: number) => (
    <span key={index} className={`answer-line-field${show ? ' filled' : ''}`}>{show ? value : '\u00a0'}</span>
  )
  if (response.kind === 'simple') {
    const fields = show ? [answer] : Array.from({ length: response.count }, () => '')
    return <div className="logistique-response-fields">{fields.map(line)}</div>
  }
  return <ol className={`logistique-numbered-lines${response.columns === 2 ? ' is-two-columns' : ''}`}>
    {response.answers.map((value, index) => <li key={index} value={response.markers?.[index]}>
      {show ? line(value, 0) : Array.from({ length: response.linesPerAnswer ?? 1 }, (_, lineIndex) => line('', lineIndex))}
    </li>)}
  </ol>
}

export function StackedPrompt({ item, mode, showHelp = false, mathInstructions = false }: { item: MathItem; mode: PreviewMode; showHelp?: boolean; mathInstructions?: boolean }) {
  const show = mode === 'answers'
  const prompt = item.prompt ?? ''
  if (item.labels?.includes('logistique-pq-oral')) return show
    ? <p className="logistique-pq-answer">{item.answer}</p>
    : <p className="prompt-stack-text logistique-pq-question">{renderActivityPrompt(prompt)}</p>
  if (item.readingText) return <p className="prompt-stack-text">{renderActivityPrompt(prompt)}</p>
  if (item.logistiqueVisualExercise) return (
    <div className="prompt-stack logistique-visual-prompt">
      <LogistiqueIllustratedPrompt item={item} mode={mode}><p className="prompt-stack-text">{renderActivityPrompt(prompt)}</p></LogistiqueIllustratedPrompt>
      <LogistiqueVisualExerciseView exercise={item.logistiqueVisualExercise} mode={mode} />
    </div>
  )
  if (item.logistiqueGaps) {
    const { answers, words } = item.logistiqueGaps
    return (
      <div className="prompt-stack logistique-gaps">
        <LogistiqueIllustratedPrompt item={item} mode={mode}>
          <p className="prompt-stack-text">{renderEnonceText(prompt, show ? answers : [], 'line', true)}</p>
        </LogistiqueIllustratedPrompt>
        {words?.length ? (
          <p className="logistique-words">
            <strong>Mots proposés</strong> {words.join(' · ')}
            <small>Utilisez chaque proposition au plus une fois.</small>
          </p>
        ) : null}
      </div>
    )
  }
  if (item.logistiqueTable) {
    const questions = item.logistiqueTable.questions
    const offset = item.logistiqueSubquestionOffset ?? 0
    const continuation = item.logistiqueTable.supportOnce && (offset > 0 || !item.logistiqueTable.rows.length)
    return (
      <div className={`prompt-stack${questions ? ' logistique-document-exercise' : ''}${item.logistiqueTable.presentation === 'cas-mixte' ? ' logistique-mixed-case' : ''}`}
        data-logistique-presentation={item.logistiqueTable.presentation}>
        {continuation ? <p className="prompt-stack-text">{item.logistiqueTable.title}</p> : <>
          <LogistiqueIllustratedPrompt item={item} mode={mode}>
            <p className="prompt-stack-text">{renderActivityPrompt(prompt)}</p>
          </LogistiqueIllustratedPrompt>
          <LogistiqueTableView table={item.logistiqueTable} mode={mode} offset={offset} />
        </>}
        {questions && questions.length > 0 ? <ol type="a" start={offset + 1} className="logistique-document-questions">
          {questions.map((question, index) => {
            const part: MathItem = { layout: 'text', prompt: question.prompt, answer: question.answer,
              logistiqueSource: item.logistiqueSource, logistiqueLocalModule: item.logistiqueLocalModule,
              logistiqueImage: question.images?.[0], logistiqueAdditionalImages: question.images?.slice(1) }
            const correctionFigure = show ? question.figure?.correctionSrc : undefined
            const figure = question.figure && <figure className="logistique-question-image logistique-document-figure"
              data-logistique-compact={question.figure.compact}
              data-logistique-correction={correctionFigure ? true : undefined}>
              <WorksheetImage editable={false} applyOverrides={false}
                src={import.meta.env.BASE_URL + (correctionFigure ?? question.figure.src).slice(1)}
                alt={correctionFigure ? question.answer : question.figure.alt} />
              {question.figure.caption && <figcaption>{question.figure.caption}</figcaption>}
            </figure>
            return <li key={index}>
              {question.points !== undefined && <small className="logistique-subquestion-points">{formatPointsLabel(question.points)}</small>}
              {question.kind === 'choix' ? <>{figure}<SelectPillsRow item={{ ...part, layout: 'select', options: question.options }} mode={mode} /></>
                : question.kind === 'calcul' ? <>{figure}<ProblemBlock item={{ ...part, calcAnswer: question.calculation }} mode={mode} /></>
                : <>
                  <LogistiqueIllustratedPrompt item={part} mode={mode}><p>{renderActivityPrompt(question.prompt)}</p></LogistiqueIllustratedPrompt>
                  {figure}
                  {question.responseLines
                    ? <LogistiqueResponseFields response={question.responseLines} answer={question.answer} show={show} />
                    : !question.figure?.correctionSrc && <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? question.answer : '\u00a0'}</span>}
                </>}
              {show && question.assessment && <p className="logistique-subquestion-criteria">
                {question.assessment.criteria.map(({ label, points }, criterionIndex) => <Fragment key={criterionIndex}>
                  {criterionIndex > 0 && ' · '}<strong>{formatPointsLabel(points)}</strong>{' '}{label}
                </Fragment>)}
              </p>}
            </li>
          })}
        </ol> : !questions && show && item.answer ? <strong className="filled-answer logistique-table-note">{item.answer}</strong> : null}
      </div>
    )
  }
  const response = item.logistiqueResponseLines
  if (response) {
    return (
      <div className="prompt-stack logistique-response-lines">
        <LogistiqueIllustratedPrompt item={item} mode={mode}>
          <p className="prompt-stack-text">{renderActivityPrompt(prompt)}</p>
        </LogistiqueIllustratedPrompt>
        <LogistiqueResponseFields response={response} answer={item.answer} show={show} />
      </div>
    )
  }
  const lines = prompt.split('\n')
  const lineAnswer = stackedLineAnswer(item)
  // Style rule de trois kg : « n kg … → p francs » puis « m kg … → ____ ».
  const lastTrim = lines.length >= 2 ? lines[lines.length - 1]!.trimEnd() : ''
  const isProportionArrow =
    lastTrim.endsWith('=') || lastTrim.endsWith('→') || lastTrim.endsWith('->')
  if (lines.length >= 2 && isProportionArrow) {
    const head = lines.slice(0, -1)
    const last = lastTrim
    const answer = item.answer ?? ''
    const unitMatch = answer.match(/^(.*?)\s+(francs?|CHF)\s*$/i)
    const unitLabel = unitMatch ? unitMatch[2] : null
    // Développement sur la ligne (ex. « (28 × 30) ÷ 15 = 56 ») ; sinon valeur seule.
    const shown = lineAnswer.replace(/\s+francs?\s*$/i, '').trim()
    return (
      <div className="prompt-stack proportion-kg-stack">
        {head.map((line, i) => (
          <p className="prompt-stack-text" key={`pkg-h-${i}`}>
            {line}
          </p>
        ))}
        {showHelp && <ProblemHelp item={item} />}
        <div className="proportion-kg-question" aria-label="Question">
          <span className="prompt-stack-text">{renderActivityPrompt(last)}</span>
          <span className={`answer-line-field ${show ? 'filled' : ''}`}>
            {show ? shown : '\u00a0'}
          </span>
          {unitLabel ? <span className="proportion-kg-unit">{unitLabel}</span> : null}
        </div>
      </div>
    )
  }
  const line = item.labels?.includes('societe-line')
  return (
    <div className={`prompt-stack${line ? ' societe-line' : ''}`}>
      <LogistiqueIllustratedPrompt item={item} mode={mode}>
        <p className="prompt-stack-text">{mathInstructions ? renderMathInstruction(prompt) : renderActivityPrompt(prompt)}</p>
      </LogistiqueIllustratedPrompt>
      {showHelp && <ProblemHelp item={item} />}
      {item.areaFigures && !show && <span className="answer-line-field">{'\u00a0'}</span>}
      <span className={`answer-line-field ${show ? 'filled' : ''}`}>
        {show ? lineAnswer : '\u00a0'}
      </span>
    </div>
  )
}

export function ConvertRow({ item, mode, aligned = false }: { item: MathItem; mode: PreviewMode; aligned?: boolean }) {
  const show = mode === 'answers'
  const convert = item.convert!
  const answer = item.answer.replace(new RegExp(`\\s*${convert.to.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`), '')
  return (
    <div className={`convert-row${aligned ? ' is-aligned' : ''}`} aria-label="Conversion">
      {aligned
        ? <span className="convert-given">{convert.value}{'\u00a0'}{convert.from}</span>
        : <>
          <span className="convert-value">{convert.value}</span>
          <span className="convert-unit">{convert.from}</span>
        </>}
      <span className="convert-eq">=</span>
      <span className={`answer-line-field ${show ? 'filled' : ''}`}>{show ? answer : '\u00a0'}</span>
      <span className="convert-unit">{convert.to}</span>
    </div>
  )
}

const OP_NAME_SYMBOLS = new Set(['+', '−', '-', '×', '÷', '*', '/', '='])

export function InlinePrompt({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const prompt = item.prompt ?? ''
  const show = mode === 'answers'

  if (item.repeatedAdditionCards) {
    const terms = prompt.replace(/\s*=\s*$/u, '').split(' + ')
    const [calculation, total] = item.answer.split(/\s*=\s*/u)
    return <div className="repeated-addition-exercise">
      <div className="repeated-addition">
        {terms.map((term, index) => <Fragment key={index}>
          {index > 0 && <span className="repeated-addition-plus">+</span>}
          <span className="repeated-addition-card"
            style={{ '--repeated-term-length': Math.max(1, term.length) } as CSSProperties}>{renderMathText(term)}</span>
        </Fragment>)}
      </div>
      <PictureCalculationLines calculation={show ? total === undefined ? `${terms.length} × ${terms[0]}` : calculation : undefined}
        result={show ? total ?? calculation : undefined} />
    </div>
  }

  if (item.lineOperands) {
    const expression = prompt.replace(/\s*=\s*□\s*$/u, '')
    const operator = item.op === '−' ? '−' : '+'
    return <div className="inline-prompt equation aligned-eq is-multi-arithmetic">
      <span className="eq-text">{expression.split(` ${operator} `).map((term, index) => (
        <span className="arithmetic-line-term" key={index}>{index > 0 ? `${operator} ` : ''}{renderMathText(term)}</span>
      ))}</span>
      <span className="eq-sign">=</span>
      <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? item.answer : ' '}</span>
    </div>
  }

  const subtraction = item.subtractionObjects
  const addition = item.additionObject && item.a != null && item.b != null &&
    Number.isInteger(item.a) && Number.isInteger(item.b) && item.a > 0 && item.b > 0 && item.a + item.b <= PICTURE_ADDITION_MAX_TOTAL
    ? { object: item.additionObject, left: item.a, right: item.b } : undefined
  if (subtraction) {
    const { start, removed } = subtraction
    return <div className="addition-picture-exercise is-subtraction">
      <div className="addition-theory-group"><SubtractionObjectRow {...subtraction} transparent /></div>
      <PictureSubtractionEquation values={[start, removed, start - removed]} show={show} />
    </div>
  }
  if (addition) {
    return (
      <div className="addition-picture-exercise" data-addition-object={addition.object}>
        <AdditionGroups {...addition} />
        <span className="addition-picture-equals">=</span>
        <span className={`answer-line-field compact inline-answer-line${show ? ' filled' : ''}`}>
          {show ? item.answer : '\u00a0'}
        </span>
      </div>
    )
  }

  // Fractions (TPM ex. 30) : ne pas passer par EquationRow (qui n’affiche que a op b).
  const isFracItem =
    item.labels?.some((l) => l.startsWith('frac-')) ||
    /[-−]?\d+\s*\/\s*[-−]?\d+/.test(prompt)
  const isRelatif = item.labels?.includes('relatif')
  if (item.op && item.a != null && item.b != null && !isFracItem && (!isRelatif || item.missing === 'b')) {
    return <EquationRow item={item} mode={mode} />
  }

  // Nommer l’opération : [+] ________ (signe encadré, trait sur la même ligne).
  const opSymbol = (item.op ?? prompt.trim()).replace(/-/g, '−').replace(/\*/g, '×').replace(/\//g, '÷')
  if (
    (item.op && item.a == null && item.b == null) ||
    OP_NAME_SYMBOLS.has(prompt.trim())
  ) {
    return (
      <div className="op-name-row" aria-label="Nommer l’opération">
        <span className="op-name-box">{opSymbol}</span>
        <span className={`answer-line-field ${show ? 'filled' : ''}`}>
          {show ? item.answer : '\u00a0'}
        </span>
      </div>
    )
  }

  const common = COMMON_NUMBER_EQUATION.exec(prompt)
  if (common) return <div className="common-number-equation">
    <strong>{common[1]}</strong>
    <span className="common-number-arguments">{renderWorksheetNumerals(common[2]!)}</span>
    <span className="common-number-equals">=</span>
    <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? item.answer : '\u00a0'}</span>
  </div>

  const modernReading = /^Le (numérateur|dénominateur) de (.+) est$/u.exec(prompt)
  const savedReading = /^Dans (.+), le (numérateur|dénominateur) est$/u.exec(prompt)
  const reading = modernReading ?? (savedReading && [savedReading[0], savedReading[2]!, savedReading[1]!])
  if (reading) return <div className="fraction-read-equation">
    <span>Le {reading[1]} de</span><FractionView value={reading[2]!} /><span>est</span>
    <span className="inline-blank fraction-read-answer">{show ? item.answer : '\u00a0'}</span>
  </div>

  const parsed = parseBinaryEquation(prompt)
  if (parsed) {
    return (
      <ParsedEquationRow a={parsed.a} op={parsed.op} b={parsed.b} answer={item.answer} mode={mode} />
    )
  }

  const trailingSymbol = prompt.trimEnd().match(/[=≈]$/u)?.[0]
  const hasEq = trailingSymbol || prompt.includes('=')
  // Fraction dans l’énoncé sans « = » final (ou avec □) : rendu empilé + éventuel trou.
  // « n/d = » (réponse décimale ou fraction) passe par le bloc aligned-eq plus bas.
  if (prompt.includes('□') || (/[-−]?\d+\/[-−]?\d+/.test(prompt) && !trailingSymbol)) {
    const filledFrac = show ? (
      <span className="filled-answer">
        <FractionView value={item.answer} />
      </span>
    ) : (
      '\u00a0'
    )
    return (
      <div className="inline-prompt equation">
        {renderMathText(prompt, filledFrac)}
        {!prompt.includes('□') && (
          <>
            <span className="eq-space" />
            <FractionResultSlot answer={item.answer} show={show} />
          </>
        )}
      </div>
    )
  }
  // Phrase / consigne sans « = » : énoncé au-dessus, trait pleine largeur dessous.
  if (!hasEq) {
    return (
      <div className="prompt-stack">
        <p className="prompt-stack-text">{renderMathText(prompt)}</p>
        <span className={`answer-line-field ${show ? 'filled' : ''}`}>
          {show ? <FractionView value={item.answer} /> : '\u00a0'}
        </span>
      </div>
    )
  }

  // « expr = » : expression à droite d’une colonne commune → = et traits alignés entre questions.
  if (trailingSymbol) {
    const expr = prompt.trimEnd().slice(0, -1).trimEnd()
    const approximation = trailingSymbol === '≈'
    const estimatedTerms = approximation ? /^([−-]?\d+(?:[.,]\d+)?)\s*([+−-])\s*([−-]?\d+(?:[.,]\d+)?)$/u.exec(expr) : null
    // Sans opérateur binaire (ex. 2³, √144) : même largeur de trait que eq-row (× / ÷).
    const unaryEq = !/[+\-−×÷]/.test(expr)
    const fracAnswer = looksLikeFraction(item.answer)
    const lhsIsFrac = looksLikeFraction(expr)
    // « n/d = ____ » (ex. fractions → décimal) : fraction empilée + trait sur la même ligne.
    if (lhsIsFrac && !fracAnswer) {
      return (
        <div className="inline-prompt equation frac-eq-decimal" aria-label="Fraction et réponse">
          <span className="frac-eq-lhs">
            <FractionView value={expr.trim()} />
          </span>
          <span className="eq-sign">{trailingSymbol}</span>
          <span className={`answer-line-field ${show ? 'filled' : ''}`}>
            {show ? item.answer : '\u00a0'}
          </span>
        </div>
      )
    }
    return (
      <div
        className={`inline-prompt equation aligned-eq${approximation ? ' is-approximation' : unaryEq ? ' fixed-ans' : ''}${estimatedTerms ? ' is-binary' : ''}${fracAnswer ? ' frac-ans' : ''}`}
      >
        {estimatedTerms ? <>
          <span className="eq-text">{renderMathText(estimatedTerms[1]!)}</span>
          <span className="eq-sign">{estimatedTerms[2] === '-' ? '−' : estimatedTerms[2]}</span>
          <span className="eq-text">{renderMathText(estimatedTerms[3]!)}</span>
        </> : <span className="eq-text">{renderMathText(expr)}</span>}
        <span className="eq-sign">{trailingSymbol}</span>
        {fracAnswer ? (
          <FractionResultSlot answer={item.answer} show={show} />
        ) : (
          <span className={`answer-line-field ${show ? 'filled' : ''}`}>
            {show ? <FractionView value={item.answer} /> : '\u00a0'}
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="inline-prompt equation">
      <span className="eq-text">{renderMathText(prompt)}</span>
      {show && <span className="filled-answer">{item.answer}</span>}
    </div>
  )
}

function ProblemHelp({ item }: { item: MathItem }) {
  const { pictures, facts } = problemAid(item)
  if (!pictures.length && !facts.length) return null
  return (
    <aside className="math-problem-help" aria-label="Aide illustrée">
      {pictures.length > 0 && (
        <div className="math-problem-pictures">
          {pictures.map(({ image, label, quantity }, index) => (
            <figure key={`${image}-${index}`}>
              <img src={image} alt="" />
              <figcaption>{quantity ? `${quantity} ${label.toLocaleLowerCase('fr-CH')}` : label}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {facts.length > 0 && (
        <dl className="math-problem-facts">
          {facts.map(({ label, value }, index) => (
            <div key={index}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
    </aside>
  )
}

export function ProblemResponseFields({ item, show, draftGrid = true, overlay = false }: {
  item: Pick<MathItem, 'calcAnswer' | 'responseAnswer' | 'answer' | 'shortProblem'>
  show: boolean
  draftGrid?: boolean
  overlay?: boolean
}) {
  return <>
    <ProblemCalculationField draftGrid={draftGrid} overlay={overlay} solution={show ? item.calcAnswer : undefined} />
    <ProblemReplyField short={Boolean(item.shortProblem)} solution={show ? item.responseAnswer ?? item.answer : undefined} />
  </>
}

function ProblemCalculationField({ draftGrid, overlay, solution }: { draftGrid: boolean; overlay: boolean; solution?: string }) {
  const calculation = solution ? <strong className="filled-answer draft-pad-answer">{solution}</strong> : null
  return <div className="problem-field">
    <span className="field-label">Calcul</span>
    <div className={`draft-pad ${draftGrid ? 'with-grid' : 'plain'}`} aria-label="Zone de calcul">
      <FrameNumber />
      {calculation && (overlay ? <DraftCorrection>{calculation}</DraftCorrection> : calculation)}
    </div>
  </div>
}

function ProblemReplyField({ short, solution }: { short: boolean; solution?: string }) {
  return <div className="problem-response-line">
    <span className="response-label">{short ? 'Réponse' : 'Phrase réponse :'}</span>
    {solution !== undefined ? <strong className="filled-answer response-value">{solution}</strong>
      : <span className="answer-line-field">{'\u00a0'}</span>}
  </div>
}

export function ProblemBlock({
  item,
  mode,
  draftGrid = true,
  showHelp = false,
  grouped = false,
  mathInstructions = false,
  textLevel = 'a1',
}: {
  item: MathItem
  mode: PreviewMode
  draftGrid?: boolean
  showHelp?: boolean
  grouped?: boolean
  mathInstructions?: boolean
  textLevel?: import('@/math/types').ProblemTextLevel
}) {
  const show = mode === 'answers'
  const paragraph = textLevel === 'a2'
  if (item.geometryStory) {
    const story = item.geometryStory
    const area = story.source.type === AREA_STORIES
    const volume = 'volumePlan' in story
    const hasDimensions = volume || (area ? story.plan.dimensions : story.plan.measurements)
    const savedNumbers = showHelp && !hasDimensions && geometryStoryNumberSource(item)
    const illustratedStory = savedNumbers ? savedNumbers.build(savedNumbers.values)?.geometryStory ?? story : story
    const multiple = story.parts.length > 1
    return <div className="problem-block geometry-story" data-math-problem data-story-multiple={multiple || undefined}
      data-area-story={area || undefined} data-story-perimeter={!area && !volume || undefined}>
      <div className="geometry-story-intro" data-with-plan={showHelp || undefined}>
        <p className="problem-prompt" data-problem-presentation={textLevel}>
          {paragraph ? <GroupedProblemPrompt text={story.a2} paragraph /> : story.falc.map((line, index) => (
            <Fragment key={index}>{index > 0 && <br />}{renderMathInstruction(line)}</Fragment>
          ))}
        </p>
        {showHelp && <GeometryStoryPlan story={illustratedStory} mode={mode} />}
      </div>
      <div className="geometry-story-work">
        {multiple && <ProblemCalculationField draftGrid={draftGrid} overlay
          solution={show ? story.parts.map((part, i) => `${i + 1}. ${part.calcAnswer}`).join('\n') : undefined} />}
        <div className="geometry-story-parts">
          {story.parts.map((part, index) => <section className="geometry-story-part" key={index}>
            <p className="problem-prompt"><strong className="problem-question">
              {multiple && `${index + 1}. `}{renderMathInstruction(part.question)}
            </strong></p>
            {multiple ? <ProblemReplyField short solution={show ? part.responseAnswer : undefined} />
              : <ProblemResponseFields item={part} show={show} draftGrid={draftGrid} overlay />}
          </section>)}
        </div>
      </div>
    </div>
  }
  if (item.complexProblem) {
    const { title, image, cards, question, crateLabels } = item.complexProblem
    return <div className="problem-block complex-problem" data-math-problem>
      <div className="complex-problem-intro">
        <img src={image} alt="" />
        <div>
          <b>{title}</b>
          <p className="problem-prompt" data-problem-presentation={textLevel}>
            <GroupedProblemPrompt text={item.prompt ?? ''} paragraph={paragraph} />
          </p>
        </div>
      </div>
      <div className={crateLabels ? 'mental-crates' : 'complex-problem-data'}>
        {cards.map(({ label, lines }) => crateLabels
          ? <figure className="mental-crate" key={label}>
            <img src="/lib/images/maths/parcours/caisse.webp" alt="" />
            <figcaption><strong>{label}</strong> · {renderWorksheetNumerals(lines[0] ?? '')}</figcaption>
          </figure>
          : <div key={label} className="complex-problem-card">
            <strong>{label}</strong>
            {lines.map((line, index) => <span key={index}>{renderWorksheetNumerals(line)}</span>)}
          </div>)}
      </div>
      <p className="problem-prompt"><strong className="problem-question">{renderActivityPrompt(question)}</strong></p>
      <ProblemResponseFields item={item} show={show} draftGrid={draftGrid} overlay />
    </div>
  }
  const originalPrompt = item.prompt ?? ''
  const prompt = mathInstructions ? withoutWrittenProblemTitle(originalPrompt).trim() : originalPrompt
  const parts = /^(.*[.!?]\s+)([^.!?]+\?)$/s.exec(prompt.trim())
  const questionOffset = prompt.endsWith('?') ? /^(.*(?:\n|[.!]\s+))\S.*\?$/s.exec(prompt)?.[1]?.length ?? 0
    : prompt !== originalPrompt.trim() ? prompt.lastIndexOf('\n') + 1 : prompt.length
  const statement = prompt.slice(0, questionOffset).trimEnd()
  const question = prompt.slice(questionOffset)
  const sequence = grouped && showHelp ? problemActionSequence(item) : undefined
  const reading = (grouped && (paragraph || !sequence) || paragraph && item.shortProblem) ? problemReadingText(item, textLevel) : undefined
  return (
    <div className={`problem-block${item.logistiqueTable ? ' has-logistique-table' : ''}${item.shortProblem ? ' short-problem' : ''}`}
      data-math-problem={mathInstructions || undefined}>
      {grouped && showHelp && !sequence && <GroupedProblemIllustrations item={item} />}
      <LogistiqueIllustratedPrompt item={item} mode={mode}>
        {sequence ? <GroupedProblemActionSequence sequence={sequence} normalReading={paragraph ? reading : undefined} /> : <p className="problem-prompt"
          data-problem-presentation={grouped || paragraph ? textLevel : undefined}>
          {reading ? <GroupedProblemPrompt {...reading} paragraph={paragraph} illustrated={showHelp} />
            : mathInstructions ? <GroupedProblemPrompt text={statement} question={question} paragraph={paragraph} />
              : parts ? <>{parts[1]}<strong>{parts[2]}</strong></> : prompt}
        </p>}
      </LogistiqueIllustratedPrompt>
      {item.logistiqueTable ? <LogistiqueTableView table={item.logistiqueTable} mode={mode} /> : null}
      {!grouped && item.shortProblem?.guided && (
        <aside className="short-problem-guide" aria-label="Données utiles">
          <ShortProblemDiagram diagram={item.shortProblem.diagram} />
        </aside>
      )}
      {showHelp && !grouped && <ProblemHelp item={item} />}
      {!grouped && showHelp && item.labels?.includes('sketch-change') ? (
        <MoneyChangeBoard parts={item.changeParts ?? []} mode={mode} />
      ) : null}
      <ProblemResponseFields item={item} show={show} draftGrid={draftGrid} overlay={mathInstructions} />
    </div>
  )
}

function EquationCorrectionLines({
  lines,
  operations = [],
}: {
  lines: string[]
  operations?: string[]
}) {
  const PHASES = new Set([
    'Isoler une inconnue',
    'Substituer sa valeur',
    "Chercher l'autre inconnue",
  ])
  const rows = lines.map((line, i) => ({
    line,
    op: (operations[i] ?? '').trim(),
  }))

  const parsed = rows.map(({ line, op }) => {
    const equalIndex = line.indexOf('=')
    const hasEquation = equalIndex > 0
    const isPhase = PHASES.has(line) || /^(I|II|dans I|dans II)$/i.test(line.trim())
    return {
      op,
      hasEquation,
      isPhase: isPhase && !hasEquation,
      lhs: hasEquation ? line.slice(0, equalIndex).trim() : '',
      rhs: hasEquation ? line.slice(equalIndex + 1).trim() : '',
      full: line,
    }
  })

  const maxLhsLen = parsed.reduce(
    (max, r) => (r.hasEquation ? Math.max(max, r.lhs.length) : max),
    0,
  )
  const lhsWidthCh = Math.max(maxLhsLen + 0.5, 2)
  const maxOpLen = parsed.reduce((max, r) => Math.max(max, r.op.length), 0)
  const opWidthCh = Math.max(maxOpLen + 0.5, 3)

  return (
    <table className="equation-correction" aria-label="Correction du développement">
      <tbody>
        {parsed.map(({ hasEquation, isPhase, lhs, rhs, full, op }, i) => (
          <tr key={`${full}-${i}`}>
            <td className="eq-corr-op" style={{ width: `${opWidthCh}ch` }}>
              {op || '\u00a0'}
            </td>
            <td className="eq-corr-body">
              {hasEquation ? (
                <span className="eq-corr-eq">
                  <span className="eq-corr-lhs" style={{ width: `${lhsWidthCh}ch` }}>
                    {renderMathText(lhs)}
                  </span>
                  <span className="eq-corr-eq-sign">=</span>
                  <span className="eq-corr-rhs">{renderMathText(rhs)}</span>
                </span>
              ) : (
                <span className={isPhase ? 'eq-corr-phase' : 'eq-corr-note'}>
                  {renderMathText(full)}
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function EquationBlock({
  item,
  mode,
  draftGrid = true,
  number,
}: {
  item: MathItem
  mode: PreviewMode
  draftGrid?: boolean
  number?: ReactNode
}) {
  const show = mode === 'answers'
  const unknowns = item.unknowns ?? ['x']
  const values = new Map<string, string>()
  const raw = item.responseAnswer ?? item.answer ?? ''
  for (const part of raw.split(';')) {
    const m = part.trim().match(/^(\p{L})\s*=\s*(.+)$/u)
    if (m) values.set(m[1]!, m[2]!.trim())
  }

  const promptLines = (item.prompt ?? '').split('\n').filter(Boolean)
  const development = item.development ?? (item.calcAnswer ? item.calcAnswer.split('\n') : [])
  const operations = item.operations ?? []

  return (
    <div className={`equation-block${number ? ' has-expression-number' : ''}${item.equationIsolate ? ' is-isolation' : ''}`}>
      {number}
      {item.systemBrace && promptLines.length >= 2 ? (
        <div className="equation-system" aria-label="Système d’équations">
          <div className="equation-system-labels">
            <span>I</span>
            <span>II</span>
          </div>
          <span className="equation-system-brace" aria-hidden>
            {'{'}
          </span>
          <div className="equation-system-eqs">
            {promptLines.map((line, i) => {
              const tokens = tokenizeAlgebra(line)
              const hasFrac = tokens.some(tokenIsFrac)
              return (
                <div
                  className={`algebra-expr equation-line${hasFrac ? ' has-frac' : ''}`}
                  key={`sys-${i}`}
                  style={{
                    gridTemplateColumns: `repeat(${tokens.length}, minmax(1.1ch, max-content))`,
                  }}
                >
                  {tokens.map((token, ti) => (
                    <AlgebraToken key={`${token}-${ti}`} token={token} />
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="equation-prompt" aria-label={item.equationIsolate ? 'Formule' : 'Équation'}>
          {item.equationIsolate && <p className="equation-isolate-instruction">Isolez {unknowns[0]}.</p>}
          {promptLines.map((line, i) => {
            const tokens = tokenizeAlgebra(line)
            const hasFrac = tokens.some(tokenIsFrac)
            return (
              <div
                className={`algebra-expr equation-line${hasFrac ? ' has-frac' : ''}`}
                key={`eq-${i}`}
                style={{
                  gridTemplateColumns: `repeat(${tokens.length}, minmax(1.1ch, max-content))`,
                }}
              >
                {tokens.map((token, ti) => (
                  <AlgebraToken key={`${token}-${ti}`} token={token} />
                ))}
              </div>
            )
          })}
        </div>
      )}
      {item.equationPositiveOnly && <p className="equation-positive-only">Cherchez la solution positive.</p>}
      <div
        className={`draft-pad${item.equationIsolate ? ' draft-pad-short' : ''} ${draftGrid ? 'with-grid' : 'plain'}`}
        aria-label="Zone de développement"
      >
        <FrameNumber />
        {show && development.length > 0 ? (
          <DraftCorrection><EquationCorrectionLines lines={development} operations={operations} /></DraftCorrection>
        ) : null}
      </div>
      <div className="equation-answer-lines">
        {unknowns.map((u) => (
          <div className="equation-answer-line" key={u}>
            <span className="response-label"><span className="alg-letter">{u}</span> =</span>
            {show ? (
              <strong className="filled-answer response-value">{renderMathText(values.get(u) ?? '\u00a0')}</strong>
            ) : (
              <span className="answer-line-field" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
