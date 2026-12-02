import { WorksheetImage } from '@/components/WorksheetImage'
import type { PreviewMode } from '@/math/types'
import type { SanteChoice, SantePracticeItem } from '@/sante/pratique-types'
import { AudioQr } from './AudioQr'
import './sante-pratique.css'

function Choices({ choices, show }: { choices: readonly SanteChoice[]; show: boolean }) {
  const images = choices.some(({ image }) => image)
  return <span className={`sante-choices${images ? ' sante-choices-images' : ''}`}>
    {choices.map(({ value, image, correct }, index) => (
      <span className="sante-choice" key={value}>
        <span aria-hidden className={`oral-qcm-box${show && correct ? ' checked' : ''}`} />
        {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${String.fromCharCode(65 + index)}`} /> : value}
      </span>
    ))}
  </span>
}

function Answer({ text, show }: { text: string; show: boolean }) {
  return <span className={`answer-line-field${show ? ' filled' : ''}`}>{show ? text : '\u00a0'}</span>
}

function WordBank({ words, emphasized = false }: { words: readonly string[]; emphasized?: boolean }) {
  const rows = Array.from({ length: Math.ceil(words.length / 5) }, (_, index) => words.slice(index * 5, index * 5 + 5))
  return <table className={`sante-word-grid${emphasized ? ' is-emphasized' : ''}`} aria-label="Mots proposés">
    <tbody>{rows.map((row, index) => <tr key={index}>
      {row.map((word) => <td key={word}>{word}</td>)}
    </tr>)}</tbody>
  </table>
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
              <span className="sante-match-dot" aria-hidden />
            </div>
            <div className="sante-match-right">
              <span className="sante-match-dot" aria-hidden />
              <span>{task.right[index]}</span>
              {show && <strong className="sante-match-number">← {(task.offset ?? 0) + task.links.indexOf(index) + 1}</strong>}
            </div>
          </div>
        ))}
      </div>
    case 'gender': {
      const masculine = task.entries.filter(({ gender }) => gender === 'm')
      const feminine = task.entries.filter(({ gender }) => gender === 'f')
      return <div className="sante-gender">
        <WordBank words={task.entries.map(({ label }) => label)} />
        <table className="sante-classification-table">
          <thead><tr><th scope="col">Masculin</th><th scope="col">Féminin</th></tr></thead>
          <tbody>{Array.from({ length: Math.max(masculine.length, feminine.length) }, (_, index) =>
            <tr key={index}><td>{show ? masculine[index]?.label : '\u00a0'}</td>
              <td>{show ? feminine[index]?.label : '\u00a0'}</td></tr>)}</tbody>
        </table>
      </div>
    }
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
      return <table className="sante-listening-table" aria-label="Pistes et réponses">
        <thead><tr><th scope="col">N°</th><th scope="col">Audio</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th></tr></thead>
        <tbody>{task.rows.map(({ audio, choices, transcript }, index) => {
          const rowNumber = (task.offset ?? 0) + index + 1
          return <tr key={audio}>
            <th scope="row" className="sante-match-number">{rowNumber}.</th>
            <td><div className="sante-listening-audio">
              <AudioQr src={audio} label={`Piste ${rowNumber} · QR audio`} placeholder="sante-audio-empty" />
              <audio className="no-print" controls preload="none" src={audio} aria-label={`Écouter la piste ${rowNumber}`} />
            </div>{show && <small>{transcript}</small>}</td>
            {choices.map(({ image, value, correct }, choice) => <td key={value}>
              <span className="sante-listening-choice">
                {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${String.fromCharCode(65 + choice)}`} /> : value}
                <span aria-hidden className={`oral-qcm-box${show && correct ? ' checked' : ''}`} />
              </span>
            </td>)}
          </tr>
        })}</tbody>
      </table>
    case 'diagram':
      return <table className="sante-anatomy" role="presentation">
        <tbody><tr>
          <td className="sante-anatomy-picture">
            <div className="sante-anatomy-figure">
              <WorksheetImage {...task.image} />
              {task.markers.map(({ x, y }, index) =>
                <span key={index} className="sante-anatomy-marker" style={{ left: `${x}%`, top: `${y}%` }}>{index + 1}</span>)}
            </div>
          </td>
          <td>
            <ol>{task.markers.map(({ label, choices }, index) =>
              <li key={index}>{choices ? <Choices choices={choices} show={show} /> : <Answer text={label} show={show} />}</li>)}</ol>
          </td>
        </tr></tbody>
      </table>
    case 'gaps':
      return <div className="sante-gaps">
        {task.wordBank && <WordBank words={task.wordBank} emphasized />}
        {task.image && <figure className="sante-reading-picture"><WorksheetImage {...task.image} /></figure>}
        <p className={task.wordBank ? 'sante-reading-text' : undefined}>{task.parts.map(({ text, blank, choices }, index) =>
          <span key={index}>{text}{choices ? <Choices show={show} choices={choices} /> : blank ? <Answer text={blank} show={show} /> : null}</span>)}</p>
      </div>
    case 'line':
      return <div className={`sante-line${task.image ? ' sante-line-image' : ''}`}>
        {task.image && <WorksheetImage {...task.image} />}
        <div>
          {task.prompt && <p>{task.prompt}</p>}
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
            <span key={index}>{text}{blank && <Answer text={blank} show={show} />}</span>)}
        </div>
      </div>
    case 'draw':
      return <div className="sante-draw">
        <div className="sante-draw-label"><span className="item-number">{number}.</span> {task.label}</div>
        <div className="sante-draw-box">{show && <WorksheetImage {...task.image} />}</div>
      </div>
    case 'choice':
      return <div className="sante-choice-question">
        {task.audio && <div className="sante-listen">
          <audio className="no-print" aria-label="Écouter la question" controls preload="none" src={task.audio} />
          <AudioQr src={task.audio} label="QR de la question audio" placeholder="sante-audio-empty" />
        </div>}
        {task.passage && <p className="sante-passage">{task.passage}</p>}
        <span>{task.prompt} </span><Choices choices={task.choices} show={show} />
      </div>
  }
}
