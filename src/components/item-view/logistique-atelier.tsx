import type { ReactNode } from 'react'
import type { WorkshopPage } from '@/logistique/atelier-content'
import type { WorkshopField } from '@/logistique/atelier'
import { renderMathInstructionWords } from '@/components/sheet-copy'
import './logistique-atelier.css'

const sections = [
  ['meaning', 'i', 'Je comprends'],
  ['action', '→', 'Je fais'],
  ['check', '!', 'Je vérifie'],
  ['trace', '≡', 'Je transmets'],
] as const

type Props = { page: WorkshopPage; answers: boolean }

function Model({ page }: Props) {
  const { fields, illustration } = page
  return <>
    {illustration && <figure className="atelier-figure">
      <img src={illustration.src} alt={illustration.alt} />
      {illustration.caption && <figcaption>{illustration.caption}</figcaption>}
    </figure>}
    {sections.map(([key, symbol, label]) =>
      <section key={key} className={`atelier-band is-${key}`} data-atelier-field={key}>
        <h4><span aria-hidden="true">{symbol}</span>{label}</h4>
        <p>{key === 'trace' ? <>« {fields.trace} »</> : renderMathInstructionWords(fields[key])}</p>
      </section>)}
    <p className="atelier-source">Repère du cours {page.code} · {page.section}</p>
  </>
}

function Lines({ count }: { count: number }) {
  return <div className="atelier-lines" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => <span key={i} />)}
  </div>
}

function Task({ title, children }: { title: string; children: ReactNode }) {
  return <section className="atelier-task"><h4>{title}</h4>{children}</section>
}

function Gaps({ page, answers }: Props) {
  const { fields: f, words, face } = page
  const gap = (key: 'firstWord' | 'secondWord') =>
    <span data-atelier-field={key} className="atelier-blank">{answers && f[key]}</span>
  return <>
    <Task title="Les mots du métier">
      <p><strong>Complétez</strong> le texte.{words && <> <strong>Utilisez</strong> chaque mot une fois.</>}</p>
      {words && <div className="atelier-words">{words.map((word, i) => <span key={i}>{word}</span>)}</div>}
      <p className="atelier-gap-text" data-atelier-field="gapStart">
        {f.gapStart}{gap('firstWord')}{f.gapMiddle}{gap('secondWord')}{f.gapEnd}
      </p>
    </Task>
    {face === 'texte' && <Task title="Les mots à retenir">
      <p><strong>Cachez</strong> le texte complété. <strong>Écrivez</strong> les deux mots de mémoire.</p>
      <p><strong>Vérifiez</strong> leur orthographe. <strong>Corrigez</strong> si nécessaire.</p>
      {answers ? <p className="atelier-solution">{f.firstWord} · {f.secondWord}</p> : <Lines count={4} />}
    </Task>}
  </>
}

function Situation({ page, answers }: Props) {
  const { fields, guided, face } = page
  const alone = face === 'situation'
  return <>
    {alone && <div className="atelier-documents">
      {(['A', 'B'] as const).map(id => <section key={id}>
        <h4 data-atelier-field={`title${id}`}><b>{id}</b>{fields[`title${id}`]}</h4>
        <p data-atelier-field={`document${id}`}>{fields[`document${id}`]}</p>
      </section>)}
    </div>}
    <Task title={alone ? 'Comparez les deux documents' : 'À votre poste'}>
      <p>{!alone && fields.context && <><span data-atelier-field="context">{renderMathInstructionWords(fields.context)}</span>{' '}</>}
        <span data-atelier-field="prompt">{renderMathInstructionWords(fields.prompt)}</span></p>
      {guided && <p className="atelier-hint"><strong>Soulignez</strong> les informations utiles. <strong>Répondez</strong> avec vos mots.</p>}
      {!guided && <p><strong>Justifiez</strong> votre réponse {alone ? 'avec les informations des deux documents.' : 'avec un élément de la situation.'}</p>}
      {answers ? <div className="atelier-solution" data-atelier-field="solution">
        <strong>Réponse possible</strong><p>{fields.solution}</p>
      </div> : <Lines count={alone ? 5 : 3} />}
    </Task>
    <Task title="Le message à un collègue">
      <p>{guided ? <><strong>Complétez</strong> les deux phrases.</> :
        <><strong>Rédigez</strong> un message court. <strong>Indiquez</strong> le fait observé et la prochaine action.</>}</p>
      {answers ? <p className="atelier-solution" data-atelier-field="message">« {fields.message} »</p>
        : guided ? <div className="atelier-starters"><span>J’ai constaté que</span><span>Je propose de</span></div>
        : <Lines count={alone ? 4 : 3} />}
    </Task>
  </>
}

function Crossword({ page: { grid, fields }, answers }: Props) {
  const cells = Array.from({ length: grid.b * grid.h }, () => ({ letter: '', number: 0 }))
  for (const entry of grid.entries) {
    Array.from(entry.word).forEach((letter, index) => {
      const at = (entry.r + index * entry.d) * grid.b + entry.c + index * (1 - entry.d)
      cells[at]!.letter = letter
      if (!index) cells[at]!.number = entry.n
    })
  }
  return <>
    <p><strong>Lisez</strong> les définitions. <strong>Écrivez</strong> une lettre par case, en majuscules et sans accents.</p>
    <div className="atelier-crossword" role="img" aria-label={`Grille de ${grid.h} lignes et ${grid.b} colonnes`}
      style={{ gridTemplateColumns: `repeat(${grid.b}, 1fr)`, width: `min(100%, calc(${grid.b} * var(--atelier-cell, 2.25em)))` }}>
      {cells.map(({ letter, number }, i) => letter ? <span key={i}>
        {number > 0 && <small>{number}</small>}{answers && letter}
      </span> : <span key={i} className="is-empty" />)}
    </div>
    <div className="atelier-clues">
      {['Horizontalement', 'Verticalement'].map((direction, d) => <div key={direction}>
        <h4>{direction}</h4>
        {grid.entries.map(({ n, d: axis, sol }, i) => axis === d &&
          <p key={i} data-atelier-field={`clue${i}`}><b>{n}.</b> {fields[`clue${i}` as WorkshopField]}
            {answers && <strong className="atelier-key"> {sol}</strong>}</p>)}
      </div>)}
    </div>
  </>
}

const labels = { recto: 'Recto · Exemple', verso: 'Verso · Entraînement', texte: 'Texte à trous',
  situation: 'Mini-cas', grille: 'Mots croisés' }

export function LogistiqueWorkshop({ page, answers }: Props) {
  const { face } = page
  return <article className="log-atelier" data-face={face}>
    <header className="atelier-head">
      <div><span>Logistique {page.diploma} · {face === 'grille' ? 'Révision' : 'Module ' + page.code}</span>
        <span>{answers ? 'Corrigé · ' : ''}{labels[face]}</span></div>
      {face === 'grille' ? <h3>{page.grid.name}</h3> : <h3 data-atelier-field="title">{page.fields.title}</h3>}
    </header>
    {face === 'recto' && <Model page={page} answers={answers} />}
    {face === 'verso' && <section className="atelier-band is-check" data-atelier-field="check">
      <h4><span aria-hidden="true">!</span>Je retiens</h4><p>{renderMathInstructionWords(page.fields.check)}</p>
    </section>}
    {(face === 'texte' || face === 'verso') && <Gaps page={page} answers={answers} />}
    {(face === 'situation' || face === 'verso') && <Situation page={page} answers={answers} />}
    {face === 'grille' && <Crossword page={page} answers={answers} />}
  </article>
}
