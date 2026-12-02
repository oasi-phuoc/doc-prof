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

export function SantePracticeView({ task, mode, number }: {
  task: SantePracticeItem; mode: PreviewMode; number: string | number
}) {
  const show = mode === 'answers'
  switch (task.kind) {
    case 'match':
      return <div className="sante-match" aria-label="Éléments à relier">
        {task.left.map(({ text, image }, index) => (
          <div className="sante-match-row" key={index}>
            <div className="sante-match-left">
              <span>{index + 1}.</span>
              {image ? <WorksheetImage src={image.src} alt={show ? image.alt : `Image ${index + 1}`} /> : text}
              <span className="sante-match-dot" aria-hidden />
            </div>
            <div className="sante-match-right">
              <span className="sante-match-dot" aria-hidden />
              <span>{task.right[index]}</span>
              {show && <strong>← {task.links.indexOf(index) + 1}</strong>}
            </div>
          </div>
        ))}
      </div>
    case 'gender': {
      const masculine = task.entries.filter(({ gender }) => gender === 'm')
      const feminine = task.entries.filter(({ gender }) => gender === 'f')
      return <div className="sante-gender">
        <p className="sante-word-bank">{task.entries.map(({ label }) => label).join(' · ')}</p>
        <table>
          <thead><tr><th scope="col">Masculin</th><th scope="col">Féminin</th></tr></thead>
          <tbody>{Array.from({ length: Math.max(masculine.length, feminine.length) }, (_, index) =>
            <tr key={index}><td>{show ? masculine[index]?.label : '\u00a0'}</td>
              <td>{show ? feminine[index]?.label : '\u00a0'}</td></tr>)}</tbody>
        </table>
      </div>
    }
    case 'diagram':
      return <div className="sante-anatomy">
        <div className="sante-anatomy-figure">
          <WorksheetImage {...task.image} />
          {task.markers.map(({ x, y }, index) =>
            <span key={index} className="sante-anatomy-marker" style={{ left: `${x}%`, top: `${y}%` }}>{index + 1}</span>)}
        </div>
        <ol>{task.markers.map(({ label, choices }, index) =>
          <li key={index}>{choices ? <Choices choices={choices} show={show} /> : <Answer text={label} show={show} />}</li>)}</ol>
      </div>
    case 'gaps':
      return <div className="sante-gaps">
        {task.wordBank && <p className="sante-word-bank">{task.wordBank.join(' · ')}</p>}
        <p>{task.parts.map(({ text, blank, choices }, index) =>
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
    case 'draw':
      return <div className="sante-draw">
        <p>{task.label}</p>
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
