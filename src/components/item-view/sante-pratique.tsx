import { WorksheetImage } from '@/components/WorksheetImage'
import { renderSheetCopy } from '@/components/sheet-copy'
import type { PreviewMode } from '@/math/types'
import type { SanteChoice, SanteGap, SantePracticeItem } from '@/sante/pratique-types'
import { SANTE_PAIN_ARTICLES } from '@/sante/pratique-catalogue'
import { AudioQr } from './AudioQr'
import './sante-pratique.css'

function Choice({ choice: { value, image, correct }, show, index, stacked = false }: {
  choice: SanteChoice; show: boolean; index: number; stacked?: boolean
}) {
  const checkbox = <span aria-hidden className={`oral-qcm-box${show && correct ? ' checked' : ''}`} />
  return <span className={`sante-choice${stacked ? ' is-stacked' : ''}`}>
    {!stacked && checkbox}
    {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${String.fromCharCode(65 + index)}`} /> : <span>{value}</span>}
    {stacked && checkbox}
  </span>
}

function Choices({ choices, show, stacked = false }: { choices: readonly SanteChoice[]; show: boolean; stacked?: boolean }) {
  const images = choices.some(({ image }) => image)
  return <span className={`sante-choices${images ? ' sante-choices-images' : ''}${stacked ? ' is-stacked' : ''}`}>
    {choices.map((choice, index) => <Choice key={choice.value} choice={choice} show={show} index={index} stacked={stacked} />)}
  </span>
}

function Answer({ text, show, inline = false }: { text: string; show: boolean; inline?: boolean }) {
  return <span className={`answer-line-field${inline ? ' inline-answer-line' : ''}${show ? ' filled' : ''}`}>{show ? text : '\u00a0'}</span>
}

function Gaps({ parts, show, inlineChoices = true }: { parts: readonly SanteGap[]; show: boolean; inlineChoices?: boolean }) {
  return <>{parts.map(({ text, blank, choices, clue }, index) => {
    const image = clue?.image && <WorksheetImage {...clue.image} />
    return <span key={index}>{text}{choices && inlineChoices ? <Choices show={show} choices={choices} /> : blank ? (
      clue && !show ? (
        <span className={`sante-gap-clue${clue.letters ? ' is-scrambled' : ''}`}>
          <Answer text={blank} show={show} inline />
          {clue.letters ? <small><strong>({clue.letters})</strong>{image}</small> : image}
        </span>
      ) : <Answer text={blank} show={show} inline />
    ) : null}</span>
  })}</>
}

function WordBank({ words, emphasized = false }: { words: readonly string[]; emphasized?: boolean }) {
  const rows = Array.from({ length: Math.ceil(words.length / 5) }, (_, index) => words.slice(index * 5, index * 5 + 5))
  return <table className={`sante-word-grid${emphasized ? ' is-emphasized' : ''}`} aria-label="Mots proposés">
    <tbody>{rows.map((row, index) => <tr key={index}>
      {row.map((word) => <td key={word}>{word}</td>)}
    </tr>)}</tbody>
  </table>
}

function ClassificationTable({ words, groups, show }: {
  words: readonly string[]
  groups: readonly { label: string; words: readonly string[] }[]
  show: boolean
}) {
  return <div className="sante-gender">
    <WordBank words={words} emphasized />
    <table className="sante-classification-table">
      <thead><tr>{groups.map(({ label }) => <th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{Array.from({ length: Math.max(...groups.map((group) => group.words.length)) }, (_, index) =>
        <tr key={index}>{groups.map((group) => (
          <td key={group.label}>{show ? group.words[index] : '\u00a0'}</td>
        ))}</tr>)}</tbody>
    </table>
  </div>
}

export function SantePracticeView({ task, mode, number }: {
  task: SantePracticeItem; mode: PreviewMode; number: string | number
}) {
  const show = mode === 'answers'
  switch (task.kind) {
    case 'match':
      return <div className={`sante-match${task.left.some(({ image }) => image) ? ' has-images' : ''}`} aria-label="Éléments à relier">
        {task.left.map(({ text, image }, index) => (
          <div className="sante-match-row" key={index}>
            <div className="sante-match-left">
              <strong className="sante-match-number">{(task.offset ?? 0) + index + 1}.</strong>
              {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${index + 1}`} /> : text}
            </div>
            <span className="sante-match-dot sante-match-dot-left" aria-hidden />
            <span className="sante-match-dot sante-match-dot-right" aria-hidden />
            <div className="sante-match-right">
              <span>{task.right[index]}</span>
              {show && <strong className="sante-match-number">← {(task.offset ?? 0) + task.links.indexOf(index) + 1}</strong>}
            </div>
          </div>
        ))}
      </div>
    case 'gender': {
      const groups = [
        { label: 'Masculin', words: task.entries.filter(({ gender }) => gender === 'm').map(({ label }) => label) },
        { label: 'Féminin', words: task.entries.filter(({ gender }) => gender === 'f').map(({ label }) => label) },
      ]
      return <ClassificationTable words={task.entries.map(({ label }) => label)} groups={groups} show={show} />
    }
    case 'classification':
      return <ClassificationTable words={task.words} groups={task.groups} show={show} />
    case 'number-table':
      return <table className="sante-classification-table sante-number-table">
        <thead><tr>
          <th scope="col">{task.plural ? 'Singulier' : 'Pluriel'}</th>
          <th scope="col">{task.plural ? 'Pluriel' : 'Singulier'}</th>
        </tr></thead>
        <tbody>{task.rows.map(({ source, answer }, index) => <tr key={source}>
          <td><strong className="sante-match-number">{(task.offset ?? 0) + index + 1}.</strong> {source}</td>
          <td><Answer text={answer} show={show} /></td>
        </tr>)}</tbody>
      </table>
    case 'listening-table':
      return <div className="sante-listening-tables">
        {task.rows.map(({ audio, choices, transcript }, index) => {
          const rowNumber = (task.offset ?? 0) + index + 1
          return <div key={audio}>
            <table className="sante-listening-table sante-listening-question" aria-label={`Question ${rowNumber}`}>
              <colgroup><col className="sante-listening-number-col" /><col className="sante-listening-qr-col" /><col span={choices.length} /></colgroup>
              <tbody><tr>
                <th scope="row" className="sante-listening-number">{rowNumber}.</th>
                <td><AudioQr src={audio} label={`Piste ${rowNumber} · QR audio`} placeholder="sante-audio-empty" /></td>
                {choices.map(({ image, value, correct }, choice) => <td key={value}>
                  <span className="sante-listening-choice">
                    {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${String.fromCharCode(65 + choice)}`} /> : value}
                    <span aria-hidden className={`oral-qcm-box${show && correct ? ' checked' : ''}`} />
                  </span>
                </td>)}
              </tr></tbody>
            </table>
            {show && <><audio className="sante-listening-player no-print" controls preload="none" src={audio} aria-label={`Écouter la piste ${rowNumber}`} />
              <small>{transcript}</small></>}
          </div>
        })}
      </div>
    case 'diagram': {
      const offset = task.offset ?? 0
      return <table className="sante-anatomy" role="presentation">
        <tbody><tr>
          <td className="sante-anatomy-picture">
            <div className="sante-anatomy-figure">
              <WorksheetImage {...task.image} />
              {task.markers.map(({ x, y }, index) =>
                <span key={index} className="sante-anatomy-marker" style={{ left: `${x}%`, top: `${y}%` }}>{offset + index + 1}</span>)}
            </div>
          </td>
          <td>
            <table className="sante-anatomy-answers" aria-label="Réponses par numéro">
              <colgroup><col className="sante-anatomy-index" />
                {task.markers[0]?.choices ? <col span={3} /> : <col />}
              </colgroup>
              <tbody>{task.markers.map(({ label, choices }, index) => <tr key={index}>
                <th scope="row" className="sante-match-number">{offset + index + 1}.</th>
                {choices ? choices.map((choice, option) => <td key={choice.value}>
                  <Choice choice={choice} index={option} show={show} stacked />
                </td>) : <td><Answer text={label} show={show} /></td>}
              </tr>)}</tbody>
            </table>
          </td>
        </tr></tbody>
      </table>
    }
    case 'reading-table':
      return <div className="sante-reading">
        <WordBank words={task.wordBank} emphasized />
        <table className="sante-reading-table" aria-label="Scènes et phrases à compléter">
          <tbody>{task.rows.map(({ image, parts }, index) => <tr key={image.src}>
            <td><div className="sante-reading-scene">
              <strong className="sante-match-number">{(task.offset ?? 0) + index + 1}.</strong>
              <WorksheetImage {...image} />
            </div></td>
            <td className="sante-gaps"><Gaps parts={parts} show={show} /></td>
          </tr>)}</tbody>
        </table>
      </div>
    case 'gaps': {
      const blank = task.answerFormat === 'qcm' && task.parts.find(part => part.blank)
      const choices = blank ? blank.choices ?? SANTE_PAIN_ARTICLES.map(value => ({ value, correct: value === blank.blank })) : undefined
      return <div className="sante-gaps">
        {task.wordBank && <WordBank words={task.wordBank} emphasized />}
        {task.image && <figure className="sante-reading-picture"><WorksheetImage {...task.image} /></figure>}
        <p className={task.wordBank ? 'sante-reading-text' : undefined}>
          <Gaps parts={task.parts} show={show} inlineChoices={task.answerFormat == null} />
        </p>
        {choices && <Choices choices={choices} show={show} stacked />}
      </div>
    }
    case 'line':
      return <div className={`sante-line${task.image ? ' sante-line-image' : ''}`}>
        {task.image && <WorksheetImage {...task.image} />}
        <div>
          {task.prompt && <p>{renderSheetCopy(task.prompt)}</p>}
          <div className="sante-line-response">
            {task.image && <span className="item-number">{number}.</span>}
            {task.prefix && !show && <span>{task.prefix}</span>}
            <Answer text={task.answer} show={show} />
          </div>
        </div>
      </div>
    case 'image-phrase':
      return <div className="sante-line-image sante-image-phrase">
        <figure><WorksheetImage {...task.image} /><figcaption>{task.verb}</figcaption></figure>
        <div className="sante-gaps">
          <span className="item-number">{number}.</span>{' '}
          {task.parts.map(({ text, blank }, index) =>
            <span key={index}>{text}{blank && <Answer text={blank} show={show} inline />}</span>)}
        </div>
      </div>
    case 'alternatives':
      return <p>{task.before}[ {task.options.map((option, index) => <span key={option}>
        {index > 0 && ' / '}{show && option !== task.answer ? <del>{option}</del> : <strong>{option}</strong>}
      </span>)} ]{task.after}</p>
    case 'draw':
      return <div className="sante-draw">
        <div className="sante-draw-label"><span className="item-number">{number}.</span> {task.label}</div>
        <div className="sante-draw-box">{show && <WorksheetImage {...task.image} />}</div>
      </div>
    case 'choice': {
      const choices = task.display === 'texte' ? task.choices.map(choice => ({ ...choice, image: undefined })) : task.choices
      if (task.audio && !task.transcript) {
        return <div>
          <table className="sante-listening-table sante-pain-listening" aria-label={`Question ${number}`}>
            <colgroup><col className="sante-pain-listening-track" /><col span={choices.length} /></colgroup>
            <tbody><tr>
              <th scope="row">
                <div className="sante-pain-listening-label">
                  <strong className="sante-match-number">{number}.</strong>
                  <AudioQr src={task.audio} label={`Piste ${number} · QR audio`} placeholder="sante-audio-empty" />
                </div>
              </th>
              {choices.map((choice, index) => <td key={choice.value}>
                <Choice choice={choice} index={index} show={show} stacked />
              </td>)}
            </tr></tbody>
          </table>
          {show && <audio className="sante-listening-player no-print" controls preload="none" src={task.audio}
            aria-label={`Écouter la piste ${number}`} />}
        </div>
      }
      return <div className="sante-choice-question">
        {task.audio && <div className="sante-listen">
          {(show || task.display == null || task.transcript) &&
            <audio className="no-print" aria-label="Écouter la question" controls preload="none" src={task.audio} />}
          <AudioQr src={task.audio} label="QR de la question audio" placeholder="sante-audio-empty" />
        </div>}
        {(task.passage || (show && task.transcript)) &&
          <p className="sante-passage">{task.passage ?? task.transcript}</p>}
        {task.prompt && <span>{task.prompt} </span>}
        <Choices choices={choices} show={show} stacked={task.stacked} />
      </div>
    }
  }
}
