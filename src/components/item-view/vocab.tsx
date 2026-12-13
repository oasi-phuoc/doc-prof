import { renderActivityPrompt } from '@/components/sheet-copy'
import { WorksheetImage } from '@/components/WorksheetImage'
import { type CSSProperties } from 'react'
import { AudioQr } from './AudioQr'
import type { MathItem, PreviewMode } from '@/math/types'
import { displayVocabLabel } from '@/francais/display-vocab-label'
import { syllableMatchOrder } from '@/francais/soutien/syllable-match'
import { highlightReadingSyllable, highlightThemeLetters, highlightThemeParts } from './highlights'
import { LogistiqueIllustratedPrompt } from './problems'

export function VocabTable({ item, santeVocabulary = false }: { item: MathItem; santeVocabulary?: boolean }) {
  const rows = Math.max(1, item.vocabRows ?? 4)
  const cols = Math.max(1, item.vocabCols ?? 4)
  const entries = item.vocabEntries ?? []
  const cells = Array.from({ length: rows * cols }, (_, index) => entries[index] ?? null)
  const themeLetters = item.labels ?? []
  const highlight = themeLetters.length > 0

  return (
    <div
      className={`vocab-table${highlight ? ' vocab-table--theme-letters' : ''}${santeVocabulary ? '' : ' vocab-table--qr'}`}
      style={{ '--vocab-cols': cols, '--vocab-rows': rows } as CSSProperties}
      aria-label="Mots à apprendre"
    >
      {cells.map((entry, index) => (
        <div className="vocab-card" key={`card-${index}`}>
          {!santeVocabulary && <div className="vocab-card-top">
            <div className="vocab-card-qr">
              <AudioQr src={entry?.audioSrc} label={`Audio ${entry?.label ?? index + 1}`} placeholder="vocab-card-qr-ph" />
            </div>
          </div>}
          <div className="vocab-card-image">
            {entry?.imageSrc ? (
              <WorksheetImage src={entry.imageSrc} alt="" />
            ) : (
              <span className="vocab-card-empty" aria-hidden />
            )}
          </div>
          <div className="vocab-card-word">
            {entry?.label
              ? (() => {
                  const label = santeVocabulary ? entry.label : displayVocabLabel(entry.label)
                  return highlight
                    ? highlightThemeLetters(label, themeLetters, item.themeSound)
                    : label
                })()
              : ''}
          </div>
        </div>
      ))}
    </div>
  )
}

export function VocabMatch({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const left = item.labels ?? []
  const right = item.options ?? []
  const pairs = item.vocabPairs ?? []
  const byLeft = new Map(pairs.map((pair) => [pair.left, pair.right]))
  const imageMode = item.vocabMatchMode === 'image'
  const syllableMode = item.vocabMatchMode === 'syllables'
  const graphemes = item.themeGraphemes ?? []

  if (item.logistiqueMatching) {
    const correct = mode === 'answers'
    const letter = (index: number) => String.fromCharCode(65 + index)
    return <div className="vocab-match logistique-match" aria-label="Association de textes">
      <LogistiqueIllustratedPrompt item={item} mode={mode}>
        <p className="prompt-stack-text">{renderActivityPrompt(item.prompt)}</p>
      </LogistiqueIllustratedPrompt>
      <div className="logistique-match-grid" style={{ '--match-rows': left.length } as CSSProperties}>
        {left.map((term, index) => {
          const destination = right.indexOf(byLeft.get(term) ?? '')
          return <div className="logistique-match-term" key={term} style={{ gridRow: index + 1 }}>
            <b>{index + 1 + (item.logistiqueSubquestionOffset ?? 0)}.</b> {term}
            {correct && destination >= 0 && <strong className="logistique-match-key"> → {letter(destination)}</strong>}
          </div>
        })}
        <div className="logistique-match-links" aria-hidden="true">
          {correct && left.map((term, index) => {
            const destination = right.indexOf(byLeft.get(term) ?? '')
            if (destination < 0) return null
            return <span key={term} className="logistique-match-link" style={{
              '--match-start': (index + 0.5) / left.length,
              '--match-change': (destination - index) / left.length,
            } as CSSProperties} />
          })}
        </div>
        {right.map((definition, index) => <div className="logistique-match-definition" key={definition} style={{ gridRow: index + 1 }}>
          <b>{letter(index)}.</b> {definition}
        </div>)}
      </div>
    </div>
  }

  if (syllableMode) {
    const matchOrder = syllableMatchOrder(item)
    const colCount = Math.max(1, Math.min(2, item.letterGridCols ?? 1))
    const mid = colCount === 2 ? Math.ceil(left.length / 2) : left.length
    const columns =
      colCount === 2
        ? [
            { left: left.slice(0, mid), right: right.slice(0, mid), offset: 0 },
            { left: left.slice(mid), right: right.slice(mid), offset: mid },
          ]
        : [{ left, right, offset: 0 }]

    const renderTable = (
      colLeft: string[],
      colRight: string[],
      offset: number,
      key: string,
    ) => (
      <table className="syllable-match-table" key={key}>
        <tbody>
          {colLeft.map((leftPart, index) => {
            const rightPart = colRight[index] ?? ''
            const globalIndex = offset + index
            const matchNum = (matchOrder[globalIndex] ?? -1) + 1
            const leftPair = pairs[globalIndex]
            const rightPair = pairs[matchNum - 1]
            const leftLabel = leftPair
              ? highlightThemeParts([leftPart, leftPair.right], graphemes, item.themeSound)[0]
              : highlightThemeLetters(leftPart, graphemes, item.themeSound)
            const rightLabel = rightPair
              ? highlightThemeParts([rightPair.left, rightPart], graphemes, item.themeSound)[1]
              : highlightThemeLetters(rightPart, graphemes, item.themeSound)
            return (
              <tr key={`sm-${key}-${index}`}>
                <td className="syllable-match-num">{globalIndex + 1}.</td>
                <td className="syllable-match-left">
                  {leftLabel}
                </td>
                <td className="syllable-match-dot-cell syllable-match-dot-cell--left" aria-hidden>
                  <span className="syllable-match-dot">●</span>
                </td>
                <td className="syllable-match-gap" aria-hidden />
                <td className="syllable-match-dot-cell syllable-match-dot-cell--right" aria-hidden>
                  <span className="syllable-match-dot">●</span>
                </td>
                <td className="syllable-match-right">
                  {rightLabel}
                  {mode === 'answers' && matchNum > 0 ? (
                    <span className="syllable-match-key"> ← {matchNum}</span>
                  ) : null}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    )

    return (
      <div
        className={`vocab-match vocab-match--syllables${colCount === 2 ? ' is-2col' : ''}`}
        aria-label="Relier les syllabes"
      >
        {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
        <div className={`syllable-match-columns${colCount === 2 ? ' is-2' : ''}`}>
          {columns.map((col, i) =>
            col.left.length
              ? renderTable(col.left, col.right, col.offset, `c${i}`)
              : null,
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="vocab-match" aria-label="Association">
      {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
      <div className="vocab-match-grid">
        <div className="vocab-match-col">
          {left.map((value, index) => (
            <div className="vocab-match-item" key={`L-${index}`}>
              <span className="vocab-match-num">{index + 1}.</span>
              {imageMode ? (
                <WorksheetImage className="vocab-match-img" src={value} alt="" />
              ) : (
                <span className="vocab-match-text">{value}</span>
              )}
            </div>
          ))}
        </div>
        <div className="vocab-match-col">
          {right.map((value, index) => (
            <div className="vocab-match-item" key={`R-${index}`}>
              <span className="vocab-match-num">{String.fromCharCode(65 + index)}.</span>
              <span className="vocab-match-text">
                {mode === 'answers'
                  ? `${value}${
                      [...byLeft.entries()].find(([, rightLabel]) => rightLabel === value)
                        ? ` ← ${
                            left.findIndex(
                              (leftValue) => byLeft.get(leftValue) === value,
                            ) + 1
                          }`
                        : ''
                    }`
                  : value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function VocabWrite({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const show = mode === 'answers'
  const ch = Math.max(4, item.vocabLineCh ?? 12)
  return (
    <div className="vocab-write prompt-stack">
      {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
      {item.vocabDictee && show ? <p className="vocab-dictee-answer">{item.vocabDictee}</p> : null}
      <span
        className={`answer-line-field vocab-answer-line${show ? ' filled' : ''}`}
        style={{ width: `${ch}ch`, maxWidth: '100%' }}
      >
        {show ? item.answer : '\u00a0'}
      </span>
    </div>
  )
}

export function WordSearchBlock({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const puzzle = item.wordSearch
  if (!puzzle) return null
  const show = mode === 'answers'
  const hits = new Set(puzzle.hitCells ?? [])
  const graphemes = item.themeGraphemes ?? []
  const words = puzzle.words
  const cols = 4
  const wordRows: string[][] = []
  for (let i = 0; i < words.length; i += cols) {
    wordRows.push(words.slice(i, i + cols))
  }
  return (
    <div className="word-search-block" aria-label="Mots mêlés">
      {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
      <table className="word-search-list">
        <tbody>
          {wordRows.map((row, ri) => (
            <tr key={`wsl-${ri}`}>
              {Array.from({ length: cols }, (_, ci) => {
                const w = row[ci]
                return (
                  <td key={`wsl-${ri}-${ci}`} className="word-search-list-cell">
                    {w ? (
                      <span className="word-search-list-word">
                        {graphemes.length ? highlightThemeLetters(w, graphemes, item.themeSound) : w}
                      </span>
                    ) : null}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <table className="word-search-grid" aria-label="Grille">
        <tbody>
          {puzzle.grid.map((line, r) => (
            <tr key={`wsg-${r}`}>
              {line.map((letter, c) => {
                const hit = show && hits.has(`${r},${c}`)
                return (
                  <td
                    key={`wsg-${r}-${c}`}
                    className={`word-search-cell${hit ? ' is-hit' : ''}`}
                  >
                    {letter}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function AudioMatchBlock({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const rows = item.audioMatchRows ?? []
  const graphemes = item.themeGraphemes ?? []
  const show = mode === 'answers'

  return (
    <div className="audio-match-block" aria-label="Écouter et relier">
      {item.prompt ? <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p> : null}
      <table className="audio-match-table">
        <tbody>
          {rows.map((row, index) => {
            const matchNum =
              show
                ? rows.findIndex((r) => r.listenWord === row.showWord) + 1
                : 0
            return (
              <tr key={`am-${index}-${row.listenWord}`}>
                <td className="audio-match-num">{index + 1}.</td>
                <td className="audio-match-qr">
                  <AudioQr src={row.audioSrc} label={`Audio ${index + 1}`} placeholder="audio-match-qr-ph" />
                </td>
                <td className="audio-match-dot" aria-hidden>
                  ●
                </td>
                <td className="audio-match-gap" aria-hidden />
                <td className="audio-match-dot" aria-hidden>
                  ●
                </td>
                <td className="audio-match-word">
                  <span className="audio-match-word-text">
                    {highlightThemeLetters(row.showWord, graphemes, item.themeSound)}
                  </span>
                  {show && matchNum > 0 ? (
                    <span className="audio-match-key"> ← {matchNum}</span>
                  ) : null}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function LetterGridRow({ item, mode }: { item: MathItem; mode: PreviewMode }) {
  const options = item.options ?? []
  const reading = item.letterGridPurpose === 'reading'
  const targets = new Set(
    (reading ? [] : item.labels ?? []).map((s) => s.normalize('NFC').toLowerCase()).filter(Boolean),
  )
  if (!reading && targets.size === 0 && item.answer) {
    for (const ch of item.answer) {
      if (/[A-Za-zÀ-ÿ]/.test(ch)) targets.add(ch.toLowerCase())
    }
  }
  const isTable = item.letterGridVariant === 'table'
  const cols = Math.max(1, item.letterGridCols ?? 8)

  if (isTable) {
    const rows: string[][] = []
    for (let i = 0; i < options.length; i += cols) {
      rows.push(options.slice(i, i + cols))
    }
    return (
      <div className="letter-grid-block letter-grid-block--table" aria-label="Grille de lettres">
        {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
        <table className="letter-table">
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={`r-${rIdx}`}>
                {row.map((letter, cIdx) => {
                  const isLower =
                    letter.length === 1 &&
                    letter === letter.toLowerCase() &&
                    letter !== letter.toUpperCase()
                  const hit = mode === 'answers' && targets.has(letter.toLowerCase())
                  return (
                    <td key={`${rIdx}-${cIdx}-${letter}`}>
                      <span
                        className={[
                          'letter-table-cell',
                          isLower ? 'letter-table-cell--lower' : 'letter-table-cell--upper',
                          hit ? 'selected' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {letter}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className={`letter-grid-block${item.letterGridPurpose ? ' is-word-grid' : ''}${item.letterGridFont === 'cursive' ? ' is-cursive' : ''}`}
      aria-label={reading ? 'Grille de lecture' : item.letterGridPurpose === 'circle' ? 'Grille de mots à entourer' : 'Grille de lettres'}>
      {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      <div className="letter-grid" role="group" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {options.map((letter, index) => {
          const hit = mode === 'answers' && targets.has(letter.normalize('NFC').toLowerCase())
          return (
            <span key={`${letter}-${index}`} className={`letter-cell ${hit ? 'selected' : ''}`}>
              {letter}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function SyllableTableBlock({ item }: { item: MathItem }) {
  const options = item.options ?? []
  const graphemes = item.labels ?? []
  const cols = Math.max(1, item.letterGridCols ?? 5)
  const cellFrames = Boolean(item.syllableTableCellFrames)
  const rows: string[][] = []
  for (let i = 0; i < options.length; i += cols) {
    rows.push(options.slice(i, i + cols))
  }

  const renderTable = (variant: 'script' | 'playwrite') => (
    <div className={cellFrames ? 'syllable-table-cells' : 'syllable-table-frame'}>
      <table
        className={`syllable-table syllable-table--${variant}${cellFrames ? ' syllable-table--cell-frames' : ''}`}
        aria-label={variant === 'script' ? 'Syllabes en script' : 'Syllabes en écriture Playwrite'}
      >
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={`${variant}-r-${rIdx}`}>
              {row.map((syllable, cIdx) => (
                <td key={`${variant}-${rIdx}-${cIdx}-${syllable}`}>
                  <span className={`syllable-table-cell${cellFrames ? ' is-framed' : ''}`}>
                    {highlightReadingSyllable(syllable, graphemes, item.themeSound)}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const scriptOnly = Boolean(item.syllableTableScriptOnly)
  return (
    <div
      className={`syllable-table-block${cellFrames ? ' syllable-table-block--cell-frames' : ''}`}
      aria-label="Lecture de syllabes"
    >
      {item.prompt && <p className="column-prompt">{renderActivityPrompt(item.prompt)}</p>}
      {renderTable('script')}
      {!scriptOnly ? renderTable('playwrite') : null}
    </div>
  )
}
