import { isGrammarTheoryType, type GrammarTheoryBlock, type TheoryImageCell } from '@/francais/grammar-theory'
import { TheoryInlineContent, theoryTableColumns } from '@/components/item-view/theory-marks'
import { logistiqueType } from '@/logistique/catalog'
import { mathGlossaryBank } from '@/math/glossary-banks'
import { mathTheoryTopic } from '@/math/theory-lessons'
import type { MathItem } from '@/math/types'
import { isSanteTheoryType } from '@/sante/catalog'
import { isTpmFamilyConsignesType } from '@/tpm/informations'
import { isVieScolaireTheoryType } from '@/vie-scolaire/types'
import { isSocieteTheoryType } from '@/societe/types'
import { ImageField } from '@/tcf/fields'
import { SelectBox } from '../SelectBox'

const labels: Record<GrammarTheoryBlock['kind'], string> = {
  section: 'Section', image: 'Image', 'image-row': 'Images', practice: 'Phrases à compléter', heading: 'Titre',
  paragraph: 'Paragraphe', note: 'Note', rule: 'Règle', examples: 'Exemples',
  tab: 'Colonnes de texte', list: 'Liste', table: 'Tableau', attention: 'Attention',
  astuce: 'Astuce', notice: 'Consigne', page: 'Saut de page',
}

function TextField({ label, value, onChange, multiline = false }: {
  label: string
  value: string
  onChange: (text: string) => void
  multiline?: boolean
}) {
  return (
    <label className="libre-field is-line">
      <span>{label}</span>
      {multiline ? (
        <textarea className="libre-line-input is-textarea" rows={3} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className="libre-line-input" type="text" value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  )
}

function replaceAt<T>(items: T[], index: number, item: T): T[] {
  return items.map((current, position) => position === index ? item : current)
}

function withoutAt<T>(items: T[], index: number): T[] {
  return items.filter((_, position) => position !== index)
}

function RemovePart({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="button small secondary" onClick={onClick}>{label}</button>
  )
}

function ImageFields({ image, onChange, description }: {
  image: TheoryImageCell
  onChange: (patch: Partial<TheoryImageCell>) => void
  description?: boolean
}) {
  return (
    <>
      <ImageField durable label="Illustration" value={image.src} onChange={(src) => onChange({ src })} />
      <TextField label="Texte alternatif" value={image.alt} onChange={(alt) => onChange({ alt })} />
      <TextField label="Légende" value={image.caption} onChange={(caption) => onChange({ caption })} />
      {description && <TextField label="Description" value={image.description ?? ''} onChange={(text) => onChange({ description: text })} />}
      {description && <TextField label="Phrase de la scène" value={image.example ?? ''} onChange={(example) => onChange({ example })} />}
    </>
  )
}

type BlockEditing = {
  block: GrammarTheoryBlock
  update: (next: GrammarTheoryBlock) => void
  removable: boolean
  remove?: () => void
}

function TableWidthFields({ block, update }: {
  block: Extract<GrammarTheoryBlock, { kind: 'table' }>
  update: BlockEditing['update']
}) {
  const { widths, illustrated } = theoryTableColumns(block)
  if (widths.length < 2) return null

  const weights = widths.map(width => width.endsWith('%') && Number.parseFloat(width) > 0
    ? Number.parseFloat(width) : 100 / widths.length)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const percentages = weights.map(weight => 100 * weight / total)
  return (
    <fieldset>
      <legend>Largeur des colonnes (%)</legend>
      {percentages.map((percentage, index) => {
        const label = illustrated && index === widths.length - 1
          ? block.illustrationLabel || 'Illustration'
          : block.headers[index] || `Colonne ${index + 1}`
        const rounded = Number(percentage.toFixed(2))
        return (
          <label key={`${index}:${rounded}`} className="libre-field is-line">
            <span><TheoryInlineContent text={label} /></span>
            <input className="libre-line-input" type="number" step="any" defaultValue={rounded}
              onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur() }}
              onBlur={event => {
                const value = event.currentTarget.valueAsNumber
                if (!(value > 0 && value < 100)) {
                  event.currentTarget.value = String(rounded)
                  return
                }
                if (value === rounded) return
                const remaining = (100 - value) / (100 - percentage)
                const columnWidths = percentages.map((current, position) => position === index ? value : current * remaining)
                update({ ...block, columnWidths })
              }} />
          </label>
        )
      })}
    </fieldset>
  )
}

function BlockFields({ block, update, removable, remove }: BlockEditing) {
  switch (block.kind) {
    case 'section':
      return block.blocks.map((child, index) => (
        <BlockEditor key={index} block={child} index={index} removable={removable}
          update={(next) => update({ ...block, blocks: replaceAt(block.blocks, index, next) })}
          remove={removable && block.blocks.length > 1
            ? () => update({ ...block, blocks: withoutAt(block.blocks, index) })
            : remove} />
      ))
    case 'image': {
      const speech = block.speech
      return <>
        <ImageFields image={block} onChange={(patch) => update({ ...block, ...patch })} />
        {speech && <>
          <TextField label="Bulle de gauche" value={speech[0]} onChange={(text) => update({ ...block, speech: [text, speech[1]] })} multiline />
          <TextField label="Bulle de droite" value={speech[1]} onChange={(text) => update({ ...block, speech: [speech[0], text] })} multiline />
        </>}
      </>
    }
    case 'image-row':
      return (
        <>
          <TextField label="Titre des illustrations" value={block.label} onChange={(label) => update({ ...block, label })} />
          {block.headers?.map((header, index, headers) => (
            <TextField key={index} label={`En-tête ${index + 1}`} value={header} onChange={(text) => update({ ...block, headers: replaceAt(headers, index, text) })} />
          ))}
          {block.cells.map((cell, index) => (
            <fieldset key={index}>
              <legend>Illustration {index + 1}</legend>
              <ImageFields image={cell} description onChange={(patch) => update({ ...block, cells: replaceAt(block.cells, index, { ...cell, ...patch }) })} />
            </fieldset>
          ))}
        </>
      )
    case 'table':
    case 'tab':
      return (
        <>
          {block.kind === 'table' && <TableWidthFields block={block} update={update} />}
          {block.kind === 'table' && block.headers.map((header, index) => (
            <TextField key={index} label={`En-tête ${index + 1}`} value={header} onChange={(text) => update({ ...block, headers: replaceAt(block.headers, index, text) })} />
          ))}
          {block.rows.map((row, index) => (
            <fieldset key={index}>
              <legend>Ligne {index + 1}</legend>
              {row.map((cell, column) => (
                <TextField key={column} label={`Colonne ${column + 1}`} value={cell} onChange={(text) => update({ ...block, rows: replaceAt(block.rows, index, replaceAt(row, column, text)) })} />
              ))}
            </fieldset>
          ))}
        </>
      )
    case 'practice':
      return (
        <>
          <TextField label="Consigne" value={block.instruction} onChange={instruction => update({ ...block, instruction })} />
          {block.items.map((item, index) => {
            const edit = (patch: Partial<typeof item>) => update({ ...block, items: replaceAt(block.items, index, { ...item, ...patch }) })
            return <fieldset key={index}>
              <legend>Phrase {index + 1}</legend>
              <TextField label="Phrase avec ___" value={item.prompt} onChange={prompt => edit({ prompt })} />
              <TextField label="Mot attendu" value={item.answer} onChange={answer => edit({ answer })} />
              <TextField label="Explication du corrigé" value={item.explanation} onChange={explanation => edit({ explanation })} />
            </fieldset>
          })}
        </>
      )
    case 'list':
      return (
        <>
          <TextField label="Titre de la liste" value={block.title ?? ''} onChange={(title) => update({ ...block, title })} />
          {block.items.map((item, index) => (
            <TextField key={index} label={`Élément ${index + 1}`} value={item} onChange={(text) => update({ ...block, items: replaceAt(block.items, index, text) })} />
          ))}
        </>
      )
    case 'examples':
      return block.items.map((item, index) => (
        <TextField key={index} label={`Exemple ${index + 1}`} value={typeof item === 'string' ? item : item.text}
          onChange={(text) => update({ ...block, items: replaceAt(block.items, index, typeof item === 'string' ? text : { ...item, text }) })} />
      ))
    case 'rule':
      return (
        <>
          <TextField label="Règle" value={block.text} onChange={(text) => update({ ...block, text })} multiline />
          {block.examples?.map((example, index) => (
            <TextField key={index} label={`Exemple ${index + 1}`} value={example.correct}
              onChange={(correct) => update({ ...block, examples: replaceAt(block.examples ?? [], index, { ...example, correct }) })} />
          ))}
        </>
      )
    case 'page':
      return null
    default:
      return <TextField label={labels[block.kind]} value={block.text} onChange={(text) => update({ ...block, text })} multiline={block.kind !== 'heading'} />
  }
}

function BlockEditor({ index, ...editing }: BlockEditing & { index: number }) {
  const name = `${labels[editing.block.kind]} ${index + 1}`
  const removeLabel = editing.block.kind === 'section' ? 'Retirer la section'
    : editing.block.kind === 'paragraph' ? 'Retirer le paragraphe' : 'Retirer cette partie'
  return (
    <details className="libre-theory-block" open={index === 0}>
      <summary>{name}</summary>
      <BlockFields {...editing} />
      {editing.remove && <RemovePart label={removeLabel} onClick={editing.remove} />}
    </details>
  )
}

type MathLesson = NonNullable<MathItem['mathTheory']>
type MathGlossary = NonNullable<MathItem['glossary']>

function MathTheoryFields({ lesson, update, removable }: {
  lesson: MathLesson
  update: (patch: Partial<MathLesson>) => void
  removable: boolean
}) {
  const { guide } = lesson
  const geometry = guide?.geometry
  return (
    <>
      {guide && geometry ? (
        <>
          <TextField label="Texte d’introduction" value={geometry.context}
            onChange={(context) => update({ guide: { ...guide, geometry: { ...geometry, context } } })} />
          <TextField label="Objectifs" value={geometry.objectives.join('\n')}
            onChange={(text) => update({ guide: { ...guide, geometry: { ...geometry, objectives: text.split('\n') } } })} multiline />
          <TextField label="Je me souviens" value={geometry.recall}
            onChange={(recall) => update({ guide: { ...guide, geometry: { ...geometry, recall } } })} multiline />
        </>
      ) : (
        <>
          <TextField label="Texte d’introduction" value={lesson.heading ?? lesson.title} onChange={(heading) => update({ heading })} />
          <TextField label="Objectif" value={lesson.goal} onChange={(goal) => update({ goal })} multiline />
          {removable && lesson.goal && <RemovePart label="Retirer l’objectif" onClick={() => update({ goal: '' })} />}
        </>
      )}
      <TextField label="Exemple" value={lesson.example} onChange={(example) => update({ example })} multiline />
      {removable && lesson.example && <RemovePart label="Retirer l’exemple" onClick={() => update({ example: '' })} />}
      <label>
        <input type="checkbox" checked={!lesson.hideVisual} onChange={(event) => update({ hideVisual: !event.target.checked })} />
        Afficher le schéma
      </label>
      {!lesson.hideVisual && (
        <>
          <ImageField durable label="Schéma personnalisé" value={lesson.visualSrc ?? ''} onChange={(visualSrc) => update({ visualSrc })} />
          {lesson.visualSrc && (
            <button type="button" onClick={() => update({ visualSrc: undefined })}>Rétablir le schéma d’origine</button>
          )}
          <TextField label="Texte alternatif du schéma" value={lesson.visualAlt} onChange={(visualAlt) => update({ visualAlt })} />
        </>
      )}
      {lesson.words.length > 0 && <fieldset>
        <legend>Les mots</legend>
        {lesson.words.map(([word, definition, role, image], index) => (
          <div key={index}>
            <TextField label={`Mot ${index + 1}`} value={word} onChange={(text) => update({ words: replaceAt(lesson.words, index, [text, definition, role, image]) })} />
            <TextField label={`Définition ${index + 1}`} value={definition} onChange={(text) => update({ words: replaceAt(lesson.words, index, [word, text, role, image]) })} multiline />
            {removable && lesson.words.length > 1 && <RemovePart label={`Retirer le mot ${index + 1}`} onClick={() => update({ words: withoutAt(lesson.words, index) })} />}
          </div>
        ))}
        {removable && <RemovePart label="Retirer le vocabulaire" onClick={() => update({ words: [] })} />}
      </fieldset>}
      {lesson.steps.length > 0 && <fieldset>
        <legend>Les étapes</legend>
        {lesson.steps.map((step, index) => (
          <div key={index}>
            <TextField label={`Étape ${index + 1}`} value={step} onChange={(text) => update({ steps: replaceAt(lesson.steps, index, text) })} multiline />
            {removable && lesson.steps.length > 1 && <RemovePart label={`Retirer l’étape ${index + 1}`} onClick={() => update({ steps: withoutAt(lesson.steps, index) })} />}
          </div>
        ))}
        {removable && <RemovePart label="Retirer les étapes" onClick={() => update({ steps: [] })} />}
      </fieldset>}
      {guide && <>
        {geometry?.examples.map((example, index) => {
          const updateExample = (patch: Partial<typeof example>) => update({
            guide: { ...guide, geometry: { ...geometry, examples: replaceAt([...geometry.examples], index, { ...example, ...patch }) } },
          })
          return <fieldset key={index}>
            <legend>Application {index + 1}</legend>
            <TextField label="Titre" value={example.label} onChange={(label) => updateExample({ label })} />
            <TextField label="Situation" value={example.text} onChange={(text) => updateExample({ text })} multiline />
            <TextField label="Résultat" value={example.calculation} onChange={(calculation) => updateExample({ calculation })} />
          </fieldset>
        })}
        <TextField label="Attention !" value={guide.warning} onChange={(warning) => update({ guide: { ...guide, warning } })} multiline />
        <TextField label="Je retiens" value={guide.takeaway} onChange={(takeaway) => update({ guide: { ...guide, takeaway } })} multiline />
      </>}
    </>
  )
}

export function TheoryEditor({ exerciseType, items, onChange, fixedAssessmentSummary = false }: {
  exerciseType: string
  items: MathItem[]
  onChange: (items: MathItem[], removedIndex?: number) => void
  fixedAssessmentSummary?: boolean
}) {
  const removable = Boolean(mathTheoryTopic(exerciseType)) || isGrammarTheoryType(exerciseType) ||
    isSocieteTheoryType(exerciseType) || isVieScolaireTheoryType(exerciseType) || isSanteTheoryType(exerciseType) || logistiqueType(exerciseType)?.kind === 'theorie'
  const glossaryBank = mathGlossaryBank(exerciseType)
  const figures = new Map<string, string>()
  const heading = isTpmFamilyConsignesType(exerciseType) ? 'Consignes du test'
    : glossaryBank ? 'Contenu du glossaire'
    : exerciseType === 'sante-soins-vocabulaire-a1' ? 'Contenu du vocabulaire' : 'Contenu de la théorie'
  for (const { id, figure, term } of glossaryBank ?? []) {
    if (id === figure || !figures.has(figure)) figures.set(figure, term)
  }
  return (
    <div className="quad-libre-block" aria-label={heading}>
      <b>{heading}</b>
      {items.map((item, index) => {
        if (fixedAssessmentSummary && (item.prompt === 'consigne-0' || item.prompt === 'consigne-1' || item.prompt === 'evaluation-personnalisee')) return null
        const remove = removable && items.length > 1 ? () => onChange(withoutAt(items, index), index) : undefined
        if (item.mathTheory) {
          const lesson = item.mathTheory
          return (
            <details className="libre-theory-block" key={item.libreId ?? index} open={index === 0}>
              <summary>{lesson.title || 'Leçon'}</summary>
              <MathTheoryFields lesson={lesson} removable={removable}
                update={(patch) => onChange(replaceAt(items, index, { ...item, mathTheory: { ...lesson, ...patch } }))} />
              {remove && <RemovePart label={`Retirer la partie ${index + 1}`} onClick={remove} />}
            </details>
          )
        }
        if (item.glossary && glossaryBank) {
          const entry = item.glossary
          const name = entry.term || `Notion ${index + 1}`
          function update(patch: Partial<MathGlossary>) {
            const glossary = { ...entry, ...patch }
            onChange(replaceAt(items, index, { ...item, glossary, prompt: glossary.term, answer: glossary.definition }))
          }
          function move(to: number) {
            onChange(replaceAt(replaceAt(items, index, items[to]!), to, item))
          }
          return (
            <details className="libre-theory-block" key={item.libreId ?? entry.sourceId ?? index} open={index === 0}>
              <summary>{name}</summary>
              <TextField label="Notion" value={entry.term} onChange={(term) => update({ term })} />
              <TextField label="Définition" value={entry.definition} onChange={(definition) => update({ definition })} multiline />
              <TextField label="Exemple" value={entry.example ?? ''} onChange={(example) => update({ example })} multiline />
              <SelectBox label="Illustration" value={entry.figure} onChange={(figure) => update({ figure })}>
                <option value="">Sans illustration</option>
                {[...figures].map(([figure, label]) => <option key={figure} value={figure}>{label}</option>)}
              </SelectBox>
              {items.length > 1 && (
                <div>
                  <button type="button" disabled={index === 0} aria-label={`Monter la notion ${name}`} onClick={() => move(index - 1)}>Monter</button>
                  <button type="button" disabled={index === items.length - 1} aria-label={`Descendre la notion ${name}`} onClick={() => move(index + 1)}>Descendre</button>
                </div>
              )}
            </details>
          )
        }
        const entry = item.logistiqueGlossaryEntry
        if (entry && item.theoryBlock?.kind === 'paragraph') {
          const paragraph = item.theoryBlock
          function update(term: string, definition: string) {
            onChange(replaceAt(items, index, {
              ...item,
              logistiqueGlossaryEntry: { term, definition },
              theoryBlock: { ...paragraph, text: `{g}${term}{/g} — ${definition}` },
            }))
          }
          return (
            <details className="libre-theory-block" key={item.libreId ?? index} open={index === 0}>
              <summary>{entry.term || `Notion ${index + 1}`}</summary>
              <TextField label="Notion" value={entry.term} onChange={(term) => update(term, entry.definition)} />
              <TextField label="Définition" value={entry.definition} onChange={(definition) => update(entry.term, definition)} multiline />
            </details>
          )
        }
        return item.theoryBlock && (
          <BlockEditor key={item.libreId ?? index} block={item.theoryBlock} index={index} removable={removable} remove={remove}
            update={(theoryBlock) => onChange(replaceAt(items, index, { ...item, theoryBlock }))} />
        )
      })}
    </div>
  )
}
