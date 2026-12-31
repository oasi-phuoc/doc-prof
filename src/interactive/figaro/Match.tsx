import { lazy, Suspense, useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { Card } from './Cards'
import { PALETTE } from '../domain/palette'
import { mascotStyle, type MascotKind } from '../domain/mascot'
import { act, timedOut, active, advance, answer, endOfRound, listen, waitingForGroup, mark, tally, moves, start, summary, threat, type Game } from './core'
import type { Question } from './catalog'
import { QuizClock } from './QuizClock'
import type { Decision, PlayOptions } from './checkpoint'
import { Attachments, Picture } from './Attachments'

const AudioPlayer = lazy(() => import('../components/Media').then(m => ({ default: m.AudioPlayer })))

export function Mascot({ dragon = false, hero = 'owl' }: { dragon?: boolean; hero?: MascotKind }) {
  return <span aria-hidden="true" className={'fg-mascot' + (dragon ? ' fg-dragon' : '')}
    style={mascotStyle(dragon ? 'dragon' : hero)} />
}

const outcomes = { win: 'Victoire !', loss: 'Le dragon gagne la manche.', retry: 'Défi à reprendre.' }

function Arena({ game: g, hero }: { game: Game; hero: MascotKind }) {
  const max = (g.sizes[g.round] - 1) * 20
  const fighter = (name: string, hp: number, dragon = false) => <div className="fg-fighter">
    <Mascot dragon={dragon} hero={hero} />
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
      const { letter } = PALETTE[i]
      const value = <><Card index={i} />
        {q.choiceImages?.[i] ? <Picture src={q.choiceImages[i]!} alt={'Proposition ' + letter} /> : text}</>
      return onAnswer ? <button type="button" key={i} onClick={() => onAnswer(i)}>{value}</button>
        : <div key={i}>{value}</div>
    })}
  </div>
}

type Update = { game: Game; change: (g: Game, event: Decision) => void }

function countsText(counts: number[]) {
  return counts.map((value, i) => PALETTE[i].letter + ' ' + value).join(' · ')
}

function BoardTally({ game, index, change }: Update & { index: number }) {
  const { question, counts } = game.results[index]
  const [values, setValues] = useState(() => question.choices.map((_, i) => counts?.[i]?.toString() ?? ''))
  const [notice, setNotice] = useState('')
  const save = (next: number[]) => {
    change(tally(game, index, next), { tally: index, counts: next })
    setNotice(next.length ? 'Comptage enregistré pour le bilan.' : 'Comptage effacé.')
  }
  return <details className="fg-board-tally">
    <summary>Compter les cartes{counts && ' · ' + counts.reduce((a, b) => a + b, 0)}</summary>
    <form className="fg-stack" onSubmit={event => {
      event.preventDefault()
      save(values.map(Number))
    }}>
      <p>Facultatif. Note le nombre de cartes levées pour chaque lettre. Écris 0 si personne ne l’a choisie.</p>
      <div className="fg-line">
        {values.map((value, i) => <label key={i}>Cartes {PALETTE[i].letter}
          <input type="number" inputMode="numeric" min={0} max={999} required value={value}
            onChange={event => {
              setNotice('')
              setValues(values.map((n, j) => i === j ? event.target.value : n))
            }} />
        </label>)}
      </div>
      <div className="fg-line">
        <button type="submit">Valider le comptage</button>
        {counts && <button type="button" onClick={() => { setValues(values.map(() => '')); save([]) }}>Effacer le comptage</button>}
      </div>
      {notice && <p role="status">{notice}</p>}
    </form>
  </details>
}

function Actions({ game: g, change }: Update) {
  return <>
    <h3 className="fg-energy">{g.mode === 'solo' ? 'Choisis ton action' : 'Votez à main levée'} <span>Énergie {g.energy} / 2</span></h3>
    {g.player <= threat(g) && <p className="fg-warn">Attention, il reste peu de PV. Le bouclier bloque la riposte.</p>}
    <div className="fg-actions">{moves(g).map(m =>
      <button key={m.id} disabled={!!m.disabled} onClick={() => change(act(g, m.id), m.id)}>
        {m.title}
        <small>{m.damage} dégâts{m.id === 'shield' && threat(g) > 0 && ' · Bloque ' + threat(g) + ' PV'}
          {m.id === 'power' && ' · 2 énergies'}</small>
        {m.disabled && <small>{m.disabled}</small>}
      </button>)}</div>
  </>
}

function Turn({ game: g, change, context, previous, hero, onZoom, paused }: Update & { paused: boolean; onZoom: (open: boolean) => void; context?: string; previous?: Game; hero: MascotKind }) {
  const q = g.questions[g.index]
  const asking = g.phase === 'question' || g.phase === 'hint'
  const board = g.kind === 'quiz' && g.mode === 'classe'
  const last = g.results.at(-1)
  const waiting = waitingForGroup(g)
  const group = (q.audio || q.delayed) && q.group ? g.questions.filter(item => item.group === q.group) : [q]
  const ended = !active(g) && !g.effect
  const prior = previous && context ? previous.questions.slice(0, previous.questions.indexOf(q)) : []
  const prompt = board ? 'Montrez votre carte.' : g.mode === 'classe'
    ? 'Choisissez la réponse du groupe. En cas d’égalité, discutez et revotez.' : 'Choisis une réponse.'
  const next = g.index + 1 === g.questions.length ? 'Voir le bilan' : endOfRound(g) ? 'Manche suivante' : 'Question suivante'

  return <>
    {g.kind === 'figaro' && (ended ? <div className="fg-note">Entraînement sans combat</div> : <Arena game={g} hero={hero} />)}
    <section className="fg-panel fg-turn">
      <small>{asking ? prompt : waiting ? 'Réponse enregistrée' : 'Correction'}</small>
      {q.delayed && <p>Exercice · Question {group.indexOf(q) + 1} sur {group.length}</p>}
      {q.audio && <div>
        <p>Écoute · Question {group.indexOf(q) + 1} sur {group.length}</p>
        <Suspense fallback={<p role="status">Chargement de l’écoute…</p>}>
          <AudioPlayer key={q.group ?? g.index} src={q.audio} parts={q.audioParts} listens={g.listens}
            maxListens={q.maxListens} paused={paused || !asking} onListenStarted={() => change(listen(g), 'listen')} />
        </Suspense>
      </div>}
      {context && <div className="fg-note">{context}
        {prior.length > 0 && <details><summary>Étapes précédentes</summary>
          {prior.map(step => <p key={step.prompt}>{step.choices[step.correct]}</p>)}</details>}
      </div>}
      {q.context && <div className="fg-note fg-document">{q.context}</div>}
      <h2>{q.prompt}</h2>
      <Attachments q={q} onZoom={onZoom} />
      {asking ? <>
        {g.phase === 'hint' && <div role="status" className="fg-warn"><strong>Indice · </strong>{q.hint} Réessaie.</div>}
        <Choices q={q} onAnswer={board ? undefined : i => change(answer(g, i), i)} />
        {board && <button className="fg-primary" onClick={() => change(answer(g, 'reveal'), 'reveal')}>{waiting ? 'Valider le vote' : 'Révéler la réponse'}</button>}
      </> : last && <>
        {waiting ? <p role="status">La correction arrive à la fin du document.</p> :
          g.results.map(({ question: item, verdict, review }, i) => group.includes(item) &&
            <div key={i} role="status" className={verdict === 'miss' || verdict === 'timeout' ? 'fg-warn' : 'fg-success'}>
              {group.length > 1 && <p>{item.prompt}</p>}
              <strong>{{ direct: 'Bravo !', helped: 'Réussi avec indice', observed: 'Réponse', miss: 'À revoir', timeout: 'Temps écoulé' }[verdict]} · </strong>
              {item.choiceImages?.[item.correct] && <>
                {PALETTE[item.correct].letter} <Picture src={item.choiceImages[item.correct]!} alt="Bonne réponse" />
              </>}
              {item.choices[item.correct]}<p>{item.explanation}</p>
              {board && <BoardTally game={g} index={i} change={change} />}
              {board && <button aria-pressed={review} onClick={() => change(mark(g, i), { mark: i })}>
                {review ? '✓ À revoir' : 'À revoir'}</button>}
            </div>)}
        {!waiting && q.transcript && <details><summary>Transcription</summary><p className="fg-document">{q.transcript}</p></details>}
        {g.phase === 'choice' ? <Actions game={g} change={change} /> : <>
          {g.effect && <p role="status">{g.effect} <strong>{outcomes[g.outcomes[g.round]]}</strong></p>}
          <div className="fg-line">
            <button className="fg-primary" onClick={() => change(advance(g), 'next')}>{next}</button>
          </div>
        </>}
      </>}
      {threat(g, 1) >= 40 && <p className="fg-warn">Au prochain tour, le dragon prépare une attaque de {threat(g, 1)} PV.</p>}
    </section>
  </>
}

function Summary({ game: g }: { game: Game }) {
  const { direct, helped, missed, timedOut, remaining, units } = summary(g)
  return <>
    <div className="fg-scores">
      {g.kind === 'quiz' && g.mode === 'classe' ? <div><strong>{g.results.length}</strong>Présentées au tableau</div> : <>
        <div><strong>{direct}</strong>Du premier coup</div>
        {g.kind === 'figaro' && <div><strong>{helped}</strong>Avec indice</div>}
        <div><strong>{missed}</strong>À retravailler</div>
        {timedOut > 0 && <div><strong>{timedOut}</strong>Sans réponse</div>}
      </>}
      {remaining > 0 && <div><strong>{remaining}</strong>Non vues</div>}
    </div>
    {g.outcomes.map((outcome, i) => <p key={i}>Manche {i + 1} · <strong>{outcomes[outcome]}</strong></p>)}
    {g.results.some(result => result.counts) && <details>
      <summary>Cartes comptées au tableau</summary>
      <p>Observations de l’enseignant, sans score individuel.</p>
      {g.results.map(({ counts, question }, i) => counts && <p key={i}>
        {i + 1}. {question.prompt}<br /><strong>{countsText(counts)}</strong>
      </p>)}
    </details>}
    <h2>Par rubrique</h2>
    {Array.from(units, ([unit, data]) => <p key={unit} className="fg-row">{unit}
      <span>{data.seen} {data.seen === 1 ? 'question' : 'questions'} · {data.revisit} à revoir</span></p>)}
  </>
}

export function Match({ back, initial, title, context, quit, home, checking, resume, restored, record, storage, options, milliseconds, saveClock }: {
  back: Ref<() => void>
  options: PlayOptions; milliseconds?: number; saveClock: (left: number) => void
  restored?: Game
  record?: (event: Decision | 'finish' | 'restart' | 'discard') => void
  storage: string
  checking: boolean; resume: (next: () => void) => void
  initial: Game; title: string; context?: string; quit: () => void; home: () => void
}) {
  const [game, setGame] = useState(restored ?? initial)
  const [previous, setPrevious] = useState<Game>()
  const [zoom, setZoom] = useState(false)
  const [paused, setPaused] = useState(!!restored && restored.phase !== 'summary')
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

  const temporary = !record && !previous
  const abandon = () => {
    if (previous) {
      if (confirm('Quitter la révision et retrouver le bilan initial ?')) {
        setGame(previous)
        setPrevious(undefined)
        setPaused(false)
      }
    } else if (confirm('Abandonner la partie et effacer sa progression ?')) { record?.('discard'); quit() }
  }
  useImperativeHandle(back, () => () => {
    const modal = document.querySelector<HTMLDialogElement>('.fg-turn dialog[open]')
    if (modal) { modal.close(); return }
    if (finished) quit()
    else if (paused) abandon()
    else setPaused(true)
  })
  const auto = game.phase === 'feedback' && options.automatic && game.mode === 'solo'
  const duration = game.kind !== 'quiz' || game.questions[game.index].audio || finished || previous ? 0
    : auto ? 6000 : game.phase === 'question' ? options.seconds * 1000 : 0
  useEffect(() => {
    if (finished) return
    const hidden = () => { if (document.hidden) { setPaused(true); setZoom(false) } }
    document.addEventListener('visibilitychange', hidden)
    return () => document.removeEventListener('visibilitychange', hidden)
  }, [finished])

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

    {duration > 0 && <QuizClock key={game.index + game.phase} feedback={auto} paused={paused || zoom}
      milliseconds={restored === game && milliseconds ? Math.min(milliseconds, duration) : duration}
      save={saveClock} done={() => auto ? change(advance(game), 'next') : change(timedOut(game), 'timeout')} />}
    {!finished && <div className="fg-stack" style={paused ? { display: 'none' } : undefined}>
      <Turn paused={paused} onZoom={setZoom} hero={options.mascot} game={game} change={change} context={context} previous={previous} />
      <div className="fg-row">
        <button onClick={() => setPaused(true)}>Pause</button>
        <button className="fg-link" onClick={() => temporary ? quit() : setPaused(true)}>{temporary ? 'Quitter l’essai' : 'Quitter la partie'}</button>
      </div>
    </div>}
    {paused ? <section className="fg-panel">
      <h2>{name} · {mode}</h2>
      <p role="status">{previous ? 'Révision temporaire. Le bilan initial reste disponible.' : storage}</p>
      <div className="fg-line">
        <button className="fg-primary" disabled={checking} onClick={() => resume(() => setPaused(false))}>Reprendre</button>
        <button onClick={() => {
          if (!confirm('Terminer maintenant et afficher les questions non vues au bilan ?')) return
          if (!previous) record?.('finish')
          setPaused(false)
          setGame({ ...game, phase: 'summary' })
        }}>Arrêter et voir le bilan</button>
        <button onClick={abandon}>Abandonner</button>
        {record && !previous && <button onClick={home}>Retour à l’accueil</button>}
        {record && !previous && <button onClick={quit}>Retour à la préparation</button>}
      </div>
    </section> : finished ? <section className="fg-panel">
      <Summary game={game} />
      {record && !previous && <small>Ce bilan reste sur cet appareil pendant sept jours au maximum, jusqu’à son effacement ou au démarrage d’une nouvelle partie enregistrée.</small>}
      {previous && <details><summary>Bilan initial</summary><Summary game={previous} /></details>}
      <div className="fg-line">
        {!previous && review.length > 0 && <button disabled={checking} className="fg-primary" onClick={() => resume(() => {
          setPrevious(game)
          setGame(start(review, game.kind, game.mode, true))
        })}>Revoir les questions ({review.length})</button>}
        <button disabled={checking} onClick={() => resume(() => {
          if (record && !confirm('Remplacer le bilan enregistré par une nouvelle partie ?')) return
          record?.('restart')
          setPrevious(undefined)
          setGame(initial)
        })}>Rejouer</button>
        <button onClick={quit}>Retour</button>
        <button onClick={home}>Quitter</button>
      </div>
    </section> : null}
  </>
}
