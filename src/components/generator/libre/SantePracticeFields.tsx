import { AudioField, ImageField, LinesField, NumberField, TextField } from '@/tcf/fields'
import type { SanteChoice, SanteGap, SanteImage, SantePracticeItem } from '@/sante/pratique-types'
import { SelectBox } from '../SelectBox'

function PictureField({ image, label = 'Image', onChange }: {
  image: SanteImage; label?: string; onChange: (image: SanteImage) => void
}) {
  return <>
    <ImageField durable label={label} value={image.src} onChange={(src) => onChange({ ...image, src })} />
    <TextField label={`Description · ${label}`} value={image.alt} onChange={(alt) => onChange({ ...image, alt })} />
  </>
}

function ChoiceFields({ choices, onChange }: {
  choices: readonly SanteChoice[]; onChange: (choices: readonly SanteChoice[]) => void
}) {
  return <>
    {choices.map((choice, index) => <div className="libre-pair" key={index}>
      <TextField label={`Choix ${index + 1}`} value={choice.value}
        onChange={(value) => onChange(choices.with(index, { ...choice, value }))} />
      {choice.image && <PictureField label={`Image du choix ${index + 1}`} image={choice.image}
        onChange={(image) => onChange(choices.with(index, { ...choice, image }))} />}
    </div>)}
    <SelectBox label="Bonne réponse" value={String(choices.findIndex(({ correct }) => correct))}
      onChange={(value) => onChange(choices.map((choice, index) => ({ ...choice, correct: index === Number(value) })))}>
      {choices.map(({ value }, index) => <option key={index} value={String(index)}>{value || `Choix ${index + 1}`}</option>)}
    </SelectBox>
  </>
}

const choiceAnswer = (choices: readonly SanteChoice[]) => choices.find(({ correct }) => correct)?.value ?? ''
const gapAnswers = (parts: readonly SanteGap[]) => parts.flatMap(({ blank }) => blank === undefined ? [] : [blank])

function GapFields({ parts, onChange }: {
  parts: readonly SanteGap[]; onChange: (parts: readonly SanteGap[]) => void
}) {
  return <>{parts.map((part, index) => <div className="libre-pair" key={index}>
    <TextField label={`Texte ${index + 1}`} value={part.text}
      onChange={(text) => onChange(parts.with(index, { ...part, text }))} />
    {part.choices ? <ChoiceFields choices={part.choices}
      onChange={(choices) => onChange(parts.with(index, { ...part, choices, blank: choiceAnswer(choices) }))} />
      : part.blank !== undefined && <TextField label={`Mot à trouver ${index + 1}`} value={part.blank}
        onChange={(blank) => onChange(parts.with(index, { ...part, blank }))} />}
    {part.clue?.letters !== undefined && <TextField label="Lettres données" value={part.clue.letters}
      onChange={(letters) => onChange(parts.with(index, { ...part, clue: { ...part.clue, letters } }))} />}
    {part.clue?.image && <PictureField label="Image de l’indice" image={part.clue.image}
      onChange={(image) => onChange(parts.with(index, { ...part, clue: { ...part.clue, image } }))} />}
  </div>)}</>
}

export function santePracticeAnswer(task: SantePracticeItem): string {
  switch (task.kind) {
    case 'choice': return choiceAnswer(task.choices)
    case 'line': case 'alternatives': return task.answer
    case 'draw': return task.label
    case 'gaps': case 'image-phrase': return gapAnswers(task.parts).join(' · ')
    case 'number-table': return task.rows.map(({ answer }) => answer).join(' · ')
    case 'reading-table': return task.rows.flatMap(({ parts }) => gapAnswers(parts)).join(' · ')
    case 'listening-table': return task.rows.map(({ choices }) => choiceAnswer(choices)).join(' · ')
    case 'diagram': return task.markers.map(({ label }) => label).join(' · ')
    case 'match': return task.links.map((link) => task.right[link]).join(' · ')
    case 'gender': return task.entries.map(({ label, gender }) => `${label} (${gender})`).join(' · ')
    case 'classification': return task.groups.map(({ label, words }) => `${label} : ${words.join(', ')}`).join(' · ')
  }
}

export function SantePracticeFields({ task, onChange }: {
  task: SantePracticeItem; onChange: (task: SantePracticeItem) => void
}) {
  switch (task.kind) {
    case 'choice':
      return <>
        <TextField label="Énoncé" value={task.prompt} onChange={(prompt) => onChange({ ...task, prompt })} />
        {task.passage !== undefined && <TextField multiline label="Texte à lire" value={task.passage}
          onChange={(passage) => onChange({ ...task, passage })} />}
        {task.audio !== undefined && <AudioField label="Piste" value={task.audio} onChange={(audio) => onChange({ ...task, audio })} />}
        {task.transcript !== undefined && <TextField multiline label="Transcription" value={task.transcript}
          onChange={(transcript) => onChange({ ...task, transcript })} />}
        <ChoiceFields choices={task.choices} onChange={(choices) => onChange({ ...task, choices })} />
      </>
    case 'gaps': case 'image-phrase':
      return <>
        {task.image && <PictureField image={task.image} onChange={(image) => onChange({ ...task, image })} />}
        {task.kind === 'image-phrase' && <TextField label="Verbe" value={task.verb} onChange={(verb) => onChange({ ...task, verb })} />}
        {task.kind === 'gaps' && task.wordBank && <LinesField label="Mots proposés" values={[...task.wordBank]}
          onChange={(wordBank) => onChange({ ...task, wordBank })} />}
        <GapFields parts={task.parts} onChange={(parts) => onChange({ ...task, parts })} />
      </>
    case 'line':
      return <>
        <TextField label="Énoncé" value={task.prompt ?? ''} onChange={(prompt) => onChange({ ...task, prompt })} />
        {task.image && <PictureField image={task.image} onChange={(image) => onChange({ ...task, image })} />}
        <TextField label="Début de la réponse" value={task.prefix ?? ''} onChange={(prefix) => onChange({ ...task, prefix })} />
        <TextField label="Réponse" value={task.answer} onChange={(answer) => onChange({ ...task, answer })} />
      </>
    case 'draw':
      return <>
        <TextField label="Ce qu’il faut dessiner" value={task.label} onChange={(label) => onChange({ ...task, label })} />
        <PictureField label="Dessin du corrigé" image={task.image} onChange={(image) => onChange({ ...task, image })} />
      </>
    case 'alternatives':
      return <>
        <TextField label="Texte avant les choix" value={task.before} onChange={(before) => onChange({ ...task, before })} />
        <ChoiceFields choices={task.options.map((value) => ({ value, correct: value === task.answer }))}
          onChange={(choices) => onChange({ ...task, options: choices.map(({ value }) => value), answer: choiceAnswer(choices) })} />
        <TextField label="Texte après les choix" value={task.after} onChange={(after) => onChange({ ...task, after })} />
      </>
    case 'number-table':
      return <>{task.rows.map((row, index) => <div className="libre-pair" key={index}>
        <TextField label={`Mot donné ${index + 1}`} value={row.source}
          onChange={(source) => onChange({ ...task, rows: task.rows.with(index, { ...row, source }) })} />
        <TextField label={`Réponse ${index + 1}`} value={row.answer}
          onChange={(answer) => onChange({ ...task, rows: task.rows.with(index, { ...row, answer }) })} />
      </div>)}</>
    case 'listening-table':
      return <>{task.rows.map((row, index) => <fieldset className="libre-theory-block" key={index}>
        <legend>Piste {(task.offset ?? 0) + index + 1}</legend>
        <AudioField label="Piste" value={row.audio}
          onChange={(audio) => onChange({ ...task, rows: task.rows.with(index, { ...row, audio }) })} />
        <TextField multiline label="Transcription" value={row.transcript}
          onChange={(transcript) => onChange({ ...task, rows: task.rows.with(index, { ...row, transcript }) })} />
        <ChoiceFields choices={row.choices}
          onChange={(choices) => onChange({ ...task, rows: task.rows.with(index, { ...row, choices }) })} />
      </fieldset>)}</>
    case 'diagram':
      return <>
        <PictureField image={task.image} onChange={(image) => onChange({ ...task, image })} />
        {task.markers.map((marker, index) => <fieldset className="libre-theory-block" key={index}>
          <legend>Repère {(task.offset ?? 0) + index + 1}</legend>
          <NumberField label="Position horizontale (%)" value={marker.x} max={100}
            onChange={(x) => onChange({ ...task, markers: task.markers.with(index, { ...marker, x }) })} />
          <NumberField label="Position verticale (%)" value={marker.y} max={100}
            onChange={(y) => onChange({ ...task, markers: task.markers.with(index, { ...marker, y }) })} />
          {marker.choices ? <ChoiceFields choices={marker.choices}
            onChange={(choices) => onChange({ ...task, markers: task.markers.with(index, { ...marker, choices, label: choiceAnswer(choices) }) })} />
            : <TextField label="Réponse" value={marker.label}
              onChange={(label) => onChange({ ...task, markers: task.markers.with(index, { ...marker, label }) })} />}
        </fieldset>)}
      </>
    case 'reading-table':
      return <>
        <LinesField label="Mots proposés" values={[...task.wordBank]} onChange={(wordBank) => onChange({ ...task, wordBank })} />
        {task.rows.map((row, index) => <fieldset className="libre-theory-block" key={index}>
          <legend>Phrase {(task.offset ?? 0) + index + 1}</legend>
          <PictureField image={row.image} onChange={(image) => onChange({ ...task, rows: task.rows.with(index, { ...row, image }) })} />
          <GapFields parts={row.parts} onChange={(parts) => onChange({ ...task, rows: task.rows.with(index, { ...row, parts }) })} />
        </fieldset>)}
      </>
    case 'match':
      return <>
        {task.right.map((value, index) => <TextField key={index} label={`Étiquette ${index + 1}`} value={value}
          onChange={(text) => onChange({ ...task, right: task.right.with(index, text) })} />)}
        {task.left.map((entry, index) => <fieldset className="libre-theory-block" key={index}>
          <legend>Élément {(task.offset ?? 0) + index + 1}</legend>
          {entry.image ? <PictureField image={entry.image}
            onChange={(image) => onChange({ ...task, left: task.left.with(index, { ...entry, image }) })} />
            : <TextField label="Énoncé" value={entry.text ?? ''}
              onChange={(text) => onChange({ ...task, left: task.left.with(index, { ...entry, text }) })} />}
          <SelectBox label="Étiquette à relier" value={String(task.links[index])} onChange={(value) => {
            const link = Number(value)
            const previous = task.links[index]!
            const links = task.links.map((current, position) => position === index ? link : current === link ? previous : current)
            onChange({ ...task, links })
          }}>
            {task.right.map((value, i) => <option key={i} value={String(i)}>{value || `Étiquette ${i + 1}`}</option>)}
          </SelectBox>
        </fieldset>)}
      </>
    case 'gender':
      return <>{task.entries.map((entry, index) => <div className="libre-pair" key={index}>
        <TextField label={`Mot ${index + 1}`} value={entry.label}
          onChange={(label) => onChange({ ...task, entries: task.entries.with(index, { ...entry, label }) })} />
        <SelectBox label="Genre" value={entry.gender} onChange={(gender) =>
          onChange({ ...task, entries: task.entries.with(index, { ...entry, gender: gender === 'm' ? 'm' : 'f' }) })}>
          <option value="m">Masculin</option><option value="f">Féminin</option>
        </SelectBox>
      </div>)}</>
    case 'classification':
      return <>
        {task.groups.map((group, index) => <TextField label={`Groupe ${index + 1}`} key={index} value={group.label}
          onChange={(label) => onChange({ ...task, groups: task.groups.with(index, { ...group, label }) })} />)}
        {task.words.map((word, index) => <div className="libre-pair" key={index}>
          <TextField label={`Mot ${index + 1}`} value={word} onChange={(value) => onChange({
            ...task, words: task.words.with(index, value),
            groups: task.groups.map((group) => ({ ...group, words: group.words.map((entry) => entry === word ? value : entry) })),
          })} />
          <SelectBox label="Groupe du mot" value={String(task.groups.findIndex(({ words }) => words.includes(word)))}
            onChange={(value) => onChange({ ...task, groups: task.groups.map((group, i) => ({
              ...group, words: i === Number(value) ? [...new Set([...group.words, word])] : group.words.filter((entry) => entry !== word),
            })) })}>
            {task.groups.map(({ label }, i) => <option key={i} value={String(i)}>{label || `Groupe ${i + 1}`}</option>)}
          </SelectBox>
        </div>)}
      </>
  }
}
