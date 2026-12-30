import { useEffect, useRef, useState } from 'react'
import { PALETTE } from '../domain/palette'
import { mascotStyle } from '../domain/mascot'
import { act, active, advance, answer, endOfRound, mark, moves, start, summary, threat, type Game } from './core'
import type { Question } from './catalog'
import type { Decision } from './checkpoint'
import { FractionFigureView } from '../components/FractionFigureView'
import { NumberSequenceView } from '../components/NumberSequenceView'
import { GeometryFigure } from '@/components/math/GeometryFigure'

export function Mascot({ dragon = false }: { dragon?: boolean }) {
  return <span aria-hidden="true" className={'fg-mascot' + (dragon ? ' fg-dragon' : '')}
    style={mascotStyle(dragon ? 'dragon' : 'owl')} />
}

const outcomes = { win: 'Victoire !', loss: 'Le dragon gagne la manche.', retry: 'Défi à reprendre.' }

function Arena({ game: g }: { game: Game }) {
  const max = (g.sizes[g.round] - 1) * 20
  const fighter = (name: string, hp: number, dragon = false) => <div className="fg-fighter">
    <Mascot dragon={dragon} />
    <div><strong>{name}</strong><div className="fg-gauge"><div style={{ width: (100 * hp / max) + '%' }} /></div>
      <small>{hp} / {max} PV</small></div>
  </div>
  return <div className="fg-arena">
    {fighter(g.mode === 'solo' ? 'Toi' : 'La classe', g.player)}
    <div className="fg-intent">
      {g.phase === 'feedback' ? <><small>Énergie {g.energy} / 2</small> <strong>Tour terminé</strong></>
        : <><small>Le dragon</small> <strong>{threat(g) ? 'attaque · −' + threat(g) + ' PV' : 'se repose'}</strong></>}
    </div>
    {fighter('Dragon', g.dragon, true)}
  </div>
}

export function Choices({ q, onAnswer }: { q: Question; onAnswer?: (i: number) => void }) {
  return <div className="fg-choices">
    {q.choices.map((text, i) => {
      const { color, letter, symbol } = PALETTE[i]
      const value = <><b style={{ background: color }}>{letter} <span aria-hidden="true">{symbol}</span></b>{text}</>
      return onAnswer ? <button type="button" key={i} onClick={() => onAnswer(i)}>{value}</button>
        : <div key={i}>{value}</div>
    })}
  </div>
}

type Update = { game: Game; change: (g: Game, event: Decision) => void }

function Actions({ game: g, change }: Update) {
  return <>
    <h3 className="fg-energy">{g.mode === 'solo' ? 'Choisis ton action' : 'Votez à main levée'} <span>Énergie {g.energy} / 2</span></h3>
    {g.player <= threat(g) && <p className="fg-warn">La chouette risque de perdre la manche. Le bouclier bloque la riposte.</p>}
    <div className="fg-actions">{moves(g).map(m =>
      <button key={m.id} disabled={!!m.disabled} onClick={() => change(act(g, m.id), m.id)}>
        {m.title}
        <small>{m.damage} dégâts{m.id === 'shield' && threat(g) > 0 && ' · Bloque ' + threat(g) + ' PV'}
          {m.id === 'power' && ' · 2 énergies'}</small>
        {m.disabled && <small>{m.disabled}</small>}
      </button>)}</div>
  </>
}

function Turn({ game: g, change, context, previous }: Update & { context?: string; previous?: Game }) {
  const q = g.questions[g.index]
  const asking = g.phase === 'question' || g.phase === 'hint'
  const board = g.kind === 'quiz' && g.mode === 'classe'
  const last = g.results.at(-1)
  const ended = !active(g) && !g.effect
  const prior = previous && context ? previous.questions.slice(0, previous.questions.indexOf(q)) : []
  const prompt = board ? 'Montrez votre carte.' : g.mode === 'classe'
    ? 'Choisissez la réponse du groupe. En cas d’égalité, discutez et revotez.' : 'Choisis une réponse.'
  const next = g.index + 1 === g.questions.length ? 'Voir le bilan' : endOfRound(g) ? 'Manche suivante' : 'Question suivante'

  return <>
    {g.kind === 'figaro' && (ended ? <div className="fg-note">Entraînement sans combat</div> : <Arena game={g} />)}
    <section className="fg-panel fg-turn">
      <small>{asking ? prompt : 'Correction'}</small>
      {context && <div className="fg-note">{context}
        {prior.length > 0 && <details><summary>Étapes précédentes</summary>
          {prior.map(step => <p key={step.prompt}>{step.choices[step.correct]}</p>)}</details>}
      </div>}
      {q.context && <div className="fg-note fg-document">{q.context}</div>}
      <h2>{q.prompt}</h2>
      {q.figure && <div className="fg-figure"><GeometryFigure type={q.figure.type} dims={q.figure.dims} /></div>}
      {q.fractionFigure && <FractionFigureView figure={q.fractionFigure} />}
      {q.numberSequence && <NumberSequenceView sequence={q.numberSequence} />}
      {asking ? <>
        {g.phase === 'hint' && <div role="status" className="fg-warn"><strong>Indice · </strong>{q.hint} Réessaie.</div>}
        <Choices q={q} onAnswer={board ? undefined : i => change(answer(g, i), i)} />
        {board && <button className="fg-primary" onClick={() => change(answer(g, 'reveal'), 'reveal')}>Révéler la réponse</button>}
      </> : last && <>
        <div role="status" className={last.verdict === 'miss' ? 'fg-warn' : 'fg-success'}>
          <strong>{{ direct: 'Bravo !', helped: 'Réussi avec indice', observed: 'Réponse', miss: 'À revoir' }[last.verdict]} · </strong>
          {q.choices[q.correct]}<p>{q.explanation}</p>
        </div>
        {g.phase === 'choice' ? <Actions game={g} change={change} /> : <>
          {g.effect && <p role="status">{g.effect} <strong>{outcomes[g.outcomes[g.round]]}</strong></p>}
          <div className="fg-line">
            {board && <button aria-pressed={last.review} onClick={() => change(mark(g), 'mark')}>{last.review ? '✓ À revoir' : 'À revoir'}</button>}
            <button className="fg-primary" onClick={() => change(advance(g), 'next')}>{next}</button>
          </div>
        </>}
      </>}
      {threat(g, 1) >= 40 && <p className="fg-warn">Au prochain tour, le dragon prépare une attaque de {threat(g, 1)} PV.</p>}
    </section>
  </>
}

function Summary({ game: g }: { game: Game }) {
  const { direct, helped, missed, remaining, units } = summary(g)
  return <>
    <div className="fg-scores">
      {g.kind === 'quiz' && g.mode === 'classe' ? <div><strong>{g.results.length}</strong>Présentées au tableau</div> : <>
        <div><strong>{direct}</strong>Du premier coup</div>
        {g.kind === 'figaro' && <div><strong>{helped}</strong>Avec indice</div>}
        <div><strong>{missed}</strong>À retravailler</div>
      </>}
      {remaining > 0 && <div><strong>{remaining}</strong>Non vues</div>}
    </div>
    {g.outcomes.map((outcome, i) => <p key={i}>Manche {i + 1} · <strong>{outcomes[outcome]}</strong></p>)}
    <h2>Par rubrique</h2>
    {Array.from(units, ([unit, data]) => <p key={unit} className="fg-row">{unit}
      <span>{data.seen} {data.seen === 1 ? 'question' : 'questions'} · {data.revisit} à revoir</span></p>)}
  </>
}

export function Match({ initial, title, context, quit, home, checking, resume, restored, record, storage }: {
  restored?: Game
  record?: (event: Decision | 'finish' | 'restart') => void
  storage: string
  checking: boolean; resume: (next: () => void) => void
  initial: Game; title: string; context?: string; quit: () => void; home: () => void
}) {
  const [game, setGame] = useState(restored ?? initial)
  const [previous, setPrevious] = useState<Game>()
  const [paused, setPaused] = useState(!!restored)
  const change: Update['change'] = (next, event) => {
    if (game === next) return
    if (!previous) record?.(next.phase === 'summary' ? 'finish' : event)
    setGame(next)
  }
  const heading = useRef<HTMLHeadingElement>(null)
  const finished = game.phase === 'summary'
  const review = finished ? summary(game).review : []
  const mode = game.mode === 'solo' ? 'Solo' : 'En classe'
  const name = game.kind === 'figaro' ? 'Figaro' : 'Quiz'
  const progress = 'Question ' + (game.index + 1) + ' sur ' + game.questions.length

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    if (game.phase === 'question' || finished || paused) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [game.index, game.phase, finished, paused])

  return <>
    <div className="fg-row">
      <div><p className="fg-label">{title}</p>
        <h1 ref={heading} tabIndex={-1}>{paused ? 'Pause' : finished ? previous ? 'Bilan de la révision' : 'Bilan'
          : (previous ? 'Révision' : name) + ' · ' + mode}</h1>
      </div>
      {!finished && <div className="fg-badge">{game.sizes.length > 1 && 'Manche ' + (game.round + 1) + ' · '}{progress}</div>}
    </div>

    {paused ? <section className="fg-panel">
      <h2>{name} · {mode}</h2>
      <p role="status">{storage}</p>
      <div className="fg-line">
        <button className="fg-primary" disabled={checking} onClick={() => resume(() => setPaused(false))}>Reprendre</button>
        <button onClick={() => { record?.('finish'); setPaused(false); setGame({ ...game, phase: 'summary' }) }}>Arrêter et voir le bilan</button>
        <button onClick={() => { record?.('finish'); quit() }}>Abandonner</button>
        {record && <button onClick={home}>Retour à l’accueil</button>}
      </div>
    </section> : finished ? <section className="fg-panel">
      <Summary game={game} />
      {previous && <details><summary>Bilan initial</summary><Summary game={previous} /></details>}
      <div className="fg-line">
        {!previous && review.length > 0 && <button disabled={checking} className="fg-primary" onClick={() => resume(() => {
          setPrevious(game)
          setGame(start(review, game.kind, game.mode, true))
        })}>Revoir les questions ({review.length})</button>}
        <button disabled={checking} onClick={() => resume(() => { record?.('restart'); setPrevious(undefined); setGame(initial) })}>Rejouer</button>
        <button onClick={quit}>Retour</button>
        <button onClick={home}>Quitter</button>
      </div>
    </section> : <>
      <Turn game={game} change={change} context={context} previous={previous} />
      <div className="fg-row">
        <button onClick={() => setPaused(true)}>Pause</button>
        <button className="fg-link" onClick={quit}>Quitter l’essai</button>
      </div>
    </>}
  </>
}
