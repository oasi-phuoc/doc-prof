import recordings from './recordings.json'
import { useEffect, useRef, useState } from 'react'
import { SelectBox } from '@/components/generator/SelectBox'
import { FleWordAudio } from '@/grammaire/theory/fle/FleWordAudio'
import { randomSeed } from '@/math/rng'
import { bankOf, sample, type Draw, type Selection } from './bank'
import { isPilotPage, nextPerson, personFor, spellingScript } from './inscription'
import { Dialogue } from './Dialogue'
import './fields.css'

const transcripts: Record<string, string> = recordings

function Listen({ text, dialogue, onStart }: { text: string; dialogue?: 'model' | 'practice'; onStart?: () => void }) {
  const voice = useRef<SpeechSynthesisUtterance | undefined>(undefined)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => () => {
    if (voice.current) {
      voice.current = undefined
      window.speechSynthesis.cancel()
    }
  }, [])
  function play() {
    if (voice.current) {
      voice.current = undefined
      window.speechSynthesis.cancel()
      setPlaying(false)
      return
    }
    onStart?.()
    const synth = window.speechSynthesis
    const voices = synth.getVoices().filter(v => /^fr(-|$)/i.test(v.lang))
    const lines = text.split(' — ')
    function speak(index: number) {
      const clip = new SpeechSynthesisUtterance(lines[index]!)
      clip.lang = 'fr-FR'
      clip.rate = 0.78
      const speaker = voices[index % 2] ?? voices[0]
      if (speaker) clip.voice = speaker
      function finish(failed: boolean) {
        if (voice.current !== clip) return
        if (!failed && index + 1 < lines.length) return speak(index + 1)
        voice.current = undefined
        setPlaying(false)
        setError(failed)
      }
      clip.onend = () => finish(false)
      clip.onerror = () => finish(true)
      voice.current = clip
      synth.speak(clip)
    }
    setError(false)
    setPlaying(true)
    speak(0)
  }
  const model = dialogue === 'model'
  const title = model ? 'le dialogue complet' : dialogue ? 'le dialogue' : 'le message'
  return <>
    {typeof window !== 'undefined' && window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined' &&
      <button type="button" className="button secondary" onClick={play}>{playing ? 'Arrêter la lecture' : `Écouter ${title}${dialogue ? ' · voix de l’appareil' : ''}`}</button>}
    {error && <p role="status">Lecture vocale indisponible. Vous pouvez lire le message à voix haute.</p>}
    <details>
      <summary>{dialogue ? `Lire ${title}` : 'Message à lire par l’enseignant'}</summary>
      {model ? <Dialogue text={text}/> : <p>{text}</p>}
    </details>
  </>
}

type Option = { value: string; label: string; disabled?: boolean }
type Props = {
  draw: Draw
  other?: Option[]
  otherKey?: string
  onOther?: (key: string) => void
  onChange: (selection: Selection, renew?: boolean) => void
  compact?: boolean
}

function choose(title: string, value: string, options: Option[], update: (key: string) => void, compact?: boolean) {
  const items = options.map(o => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)
  return compact ? <label>{title}<select value={value} onChange={e => update(e.target.value)}>{items}</select></label>
    : <SelectBox label={title} value={value} onChange={update}>{items}</SelectBox>
}

export function RowFields({ rows, prompts, label = 'Question', compact, onChange }: {
  rows: number[]; prompts: string[]; label?: string; compact?: boolean; onChange: (rows: number[]) => void
}) {
  return <>
    <span>{prompts.length} choix. Changez une ligne ou renouvelez toute la fiche.</span>
    {rows.map((index, n) => {
      const replace = (i: number) => onChange(rows.map((v, k) => k === n ? i : v))
      return <div key={n} className="fle-draw-row">
        {choose(`${label} ${n + 1}`, String(index), prompts.map((prompt, i) => ({
          value: String(i), label: prompt, disabled: index !== i && rows.includes(i),
        })), value => replace(Number(value)), compact)}
        <button type="button" className="button secondary" aria-label={`Changer ${label === 'Mot' ? 'le mot' : 'la question'} ${n + 1}`}
          disabled={rows.length >= prompts.length} onClick={() => replace(sample(prompts.length, 1, randomSeed(), rows)[0]!)}>↻</button>
      </div>
    })}
  </>
}

export function EncounterFields({ draw, other = [], otherKey, onOther, onChange, compact }: Props) {
  const player = useRef<HTMLAudioElement>(null)
  const [stopMessage, setStopMessage] = useState(0)
  const [stopModel, setStopModel] = useState(0)
  const { drawSelection, images, message, practiceRows, reading, supports, situation, questionRow } = bankOf(draw)
  const { exercise, selection, avoir } = draw
  const { rows, id } = selection
  const profile = personFor(id)
  const sources = supports(exercise)
  const model = (exercise === 'PO' || exercise === 'task') && id ? situation(id).oralModel : ''
  const recorded = draw.topic === 'fle-a1-l01' && id ? transcripts[id] : undefined
  const fullRecording = recorded === model
  const exchanges = exercise === 'dialogue' && rows
    ? rows.map(i => questionRow(draw, i).slice(0, 2).join(' — ')).join(' — ')
    : ''
  const prompts = rows ? practiceRows(exercise, avoir) : []
  const label = exercise === 'words' ? 'Mot' : exercise === 'write' && !draw.accord ? 'Phrase' : 'Question'
  function renew() {
    const next = drawSelection(exercise, randomSeed(), {}, selection)
    if ((exercise === 'PO' || exercise === 'PE') && other.length && !profile) {
      const pool = [...sources.map(s => s.id), ...other.map(o => o.value)].filter(key => key !== (otherKey ?? id))
      const key = pool[randomSeed() % pool.length]!
      if (other.some(o => o.value === key)) return onOther?.(key)
      next.id = key
    }
    onChange(next, true)
  }
  return <div className="fle-draw">
    <button type="button" className="button secondary" onClick={renew}>Renouveler la fiche</button>
    {!!sources.length && choose(isPilotPage(exercise) ? 'Lieu du cours' : exercise === 'task' ? 'Situation de départ' : exercise === 'CE' ? 'Texte' : 'Support',
      otherKey ?? id!, [...sources.map((s, i) => ({
        value: s.id, label: `${i + 1}. ${s.title}${exercise === 'CE' ? ' · ' + s.genre : ''}`,
      })), ...other], key => {
        if (other.some(o => o.value === key)) onOther?.(key)
        else onChange(drawSelection(exercise, randomSeed(), { id: key }))
      }, compact)}
    {!otherKey && <>
      {rows && <RowFields rows={rows} prompts={prompts} label={label} compact={compact} onChange={next => onChange({ rows: next })}/>}
      {exercise === 'words' && rows && <FleWordAudio key={rows.join('-')} words={rows.map(i => {
        const item = images[i]!
        return [item.word, item.image, item.audio]
      })}/>}
      {exercise === 'spelling' && profile && <Listen key={id} text={spellingScript(nextPerson(profile))}/>}
      {selection.CO && <Listen key={id + '-' + stopMessage} text={message(id).text} onStart={() => {
        player.current?.pause()
        setStopModel(n => n + 1)
      }}/>}
      {model && !fullRecording && <Listen key={'model-' + id + '-' + stopModel} text={model}
        dialogue={draw.topic === 'fle-a1-l01' ? 'model' : 'practice'} onStart={() => {
          player.current?.pause()
          setStopMessage(n => n + 1)
        }}/>}
      {model && recorded && <div key={id}>
        <strong>{fullRecording ? 'Dialogue complet' : 'Version courte'} · ElevenLabs V4</strong>
        <audio controls preload="none" aria-label={fullRecording ? 'Écouter le dialogue complet' : 'Écouter la version courte'}
          ref={player} onPlay={() => {
            setStopMessage(n => n + 1)
            setStopModel(n => n + 1)
          }}
          src={`/lib/audio/fle/a1/enchante/${id}.mp3`} />
        <details>
          <summary>{fullRecording ? 'Lire le dialogue complet' : 'Lire la version courte'}</summary>
          <Dialogue text={recorded}/>
        </details>
      </div>}
      {exchanges && <details key={exchanges}>
        <summary>Écouter les échanges avec les bonnes réponses</summary>
        <Listen text={exchanges} dialogue="practice" />
      </details>}
      {(['CO', 'CE'] as const).map(skill => {
        const picked = selection[skill]
        if (!picked) return null
        const source = skill === 'CO' ? message(id) : reading(id)
        return <fieldset key={skill}>
          <legend>{skill === 'CO' ? 'Questions d’écoute' : 'Questions de lecture'} · {picked.length}/{source.questions.length}</legend>
          {source.questions.map(([q], i) => <label key={i}>
            <input type="checkbox" checked={picked.includes(i)} disabled={picked.length === 1 && picked.includes(i)}
              onChange={() => onChange({ ...selection, [skill]: picked.includes(i) ? picked.filter(n => n !== i) : [...picked, i] })}/>
            <span>{picked.includes(i) && <b>{picked.indexOf(i) + 1}. </b>}{q}</span>
          </label>)}
          <button type="button" className="button secondary" onClick={() => onChange({
            ...selection, [skill]: sample(source.questions.length, picked.length, randomSeed(), picked),
          })}>Mélanger les questions {skill === 'CO' ? 'd’écoute' : 'de lecture'}</button>
        </fieldset>
      })}
    </>}
  </div>
}
