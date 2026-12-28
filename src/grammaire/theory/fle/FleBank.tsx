import { useMemo, useState } from 'react'
import { communicationChoices, grammarChoices, listeningTracks, skills, type FleChoice } from './banks'
import type { GrammarSkill } from '../../exercises/skill-banks'
import type { Course, Sheet } from './course'

type Props = {
  lesson: Course | 'B1'
  sheet?: Sheet
  skill: GrammarSkill
  onSkill: (skill: GrammarSkill) => void
  initialSelection?: string
  initialWholeLevel?: boolean
  onUse: (choice: FleChoice, wholeLevel: boolean) => void
}

function label(item: FleChoice) {
  return item.kind === 'grammar' ? item.bank.label : item.support.label
}

function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, ' ').toLowerCase().trim()
}

function Preview({ item }: { item: FleChoice }) {
  if (item.kind === 'grammar') return <>
    <p>{item.bank.objective}</p>
    <p>{item.bank.instructions[item.bank.presentations[0]!]}</p>
    <p><strong>Exemple</strong> · {item.bank.units[0]?.prompt}</p>
  </>
  const { support } = item
  if (support.kind === 'audio') {
    const tracks = listeningTracks(support)
    const { questions } = support.entry.exercise
    return <>
      {tracks.map((src, i) => <div key={src}>
        {tracks.length > 1 && <strong>Écoutez {i + 1}</strong>}
        <audio controls preload="none" src={src} aria-label={`Écoute ${i + 1}`}
          onPlay={e => {
            const current = e.currentTarget
            current.closest('section')?.querySelectorAll('audio').forEach(other => {
              if (other !== current) other.pause()
            })
          }} />
      </div>)}
      {questions.length ? <ol>{questions.map((q, i) => <li key={i}>{q.enonce}</li>)}</ol> : <p>Écoutez libre, sans questions.</p>}
    </>
  }
  if (support.kind !== 'graded') return null
  const unit = support.bank.units.find(u => u.id === support.id)
  if (!unit) return null
  return <>
    <p>{unit.prompt}</p>
    {unit.imageSupports?.length ? <div className="fle-bank-images">{unit.imageSupports.map(img =>
      <img key={img.id} src={img.src} alt={img.alt} />)}</div> : null}
    {unit.kind === 'reading' && <>
      <p className="fle-bank-document">{unit.text}</p>
      <ol>{unit.questions.map(q => <li key={q.id}>{q.prompt}</li>)}</ol>
    </>}
    {unit.kind === 'production' && <p>{unit.task}</p>}
    {unit.kind === 'scenario' && <p>{unit.situation}</p>}
  </>
}

export function FleBank({ lesson, sheet, skill, onSkill, onUse, initialSelection, initialWholeLevel }: Props) {
  const [all, setAll] = useState(initialWholeLevel ?? false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(initialSelection ?? '')
  const choices = useMemo(() => sheet ? grammarChoices(sheet) : communicationChoices(lesson, skill, all),
    [lesson, sheet, skill, all])
  const terms = normalize(query).split(/\s+/)
  const matches = !query ? choices : choices.filter(item => {
    const text = normalize(label(item) + ' ' + (item.kind === 'communication' ? item.source.label : ''))
    return terms.every(term => text.includes(term))
  })
  const current = matches.find(item => item.key === selected) ?? matches[0]
  const level = lesson === 'B1' ? 'B1' : lesson.level
  return <section className="fle-bank">
    <h2>{sheet ? sheet.titre : lesson === 'B1' ? 'Communication · B1' : lesson.title}</h2>
    {!sheet && <>
      <label>Compétence de la banque
        <select value={skill} onChange={e => { setQuery(''); onSkill(e.target.value as GrammarSkill) }}>
          {Object.entries(skills).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
      {lesson !== 'B1' && <label className="fle-all-topics">
        <input type="checkbox" checked={all} onChange={e => { setAll(e.target.checked); setQuery('') }} />
        Tous les thèmes du niveau {level}
      </label>}
      {(all || lesson === 'B1') && <label>Rechercher un support
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Titre ou thème" />
      </label>}
    </>}
    {current ? <>
      <label>{sheet ? 'Exercice' : 'Support'} · {matches.length}
        <select aria-label={sheet ? 'Exercice de grammaire' : 'Support de communication'} value={current.key}
          onChange={e => setSelected(e.target.value)}>
          {matches.map((item, i) => <option key={item.key} value={item.key}>{i + 1}. {label(item)}</option>)}
        </select>
      </label>
      <div className="fle-bank-action">
        <button type="button" onClick={() => onUse(current, all)}>Utiliser dans la fiche</button>
        <span>Remplacez l’activité sélectionnée dans le générateur.</span>
      </div>
      <hr />
      <strong>{level} · {current.kind === 'grammar' ? current.bank.label : current.source.label}</strong>
      {current.kind === 'communication' && current.support.kind === 'audio' && <p>{current.support.label}</p>}
      <Preview key={current.key} item={current} />
    </> : <p role="status">Aucun support trouvé.</p>}
  </section>
}
