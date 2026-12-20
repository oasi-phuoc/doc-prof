import type { Course } from '@/grammaire/theory/fle/course'
import { isTask, tasks } from './pratique'
import { Support } from './Support'
import { InvitationTask } from './InvitationTask'
import { isInvitationUnit } from './invitations'
import { HomeTask } from './HomeTask'
import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { chapter, parts, vocabulary, type Face, type Word } from './parcours'
import { writing } from './ecrits'
import { listening } from './ecoutes'
import { Ecoute, EcouteMot } from './Ecoute'
import { DossierScene } from '../a2/DossierScene'
import './dossier.css'

function Lines({ count = 1 }: { count?: number }) {
  return <div aria-hidden>{Array.from({length: count}, (_, i) => <div className="fle-line" key={i}/>)}</div>
}
function Questions({ rows, correction }: { rows: string[][], correction: boolean }) {
  return <div className="fd-questions">{rows.map(([q, answer], i) => <section key={i}>
    <h3>{i+1}. {q}</h3>
    {correction ? <p className="fd-key">{answer}</p> : <Lines/>}
  </section>)}</div>
}
function Cards({ list, words, exercise, correction }: {list: Word[], words: Word[], exercise: boolean, correction: boolean}) {
  // Compléter la dernière page avec des distracteurs du même lexique.
  const choices = [...list, ...words.filter(w => !list.includes(w)).slice(0, Math.max(0, 4-list.length))]
  // L’ordre reste identique quand le corrigé est rendu séparément.
  let seed = choices.map(w => w.word).join('').split('').reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 0)
  for (let i = choices.length - 1; i > 0; i--) {
    const j = seed % i
    const swap = choices[i]
    choices[i] = choices[j]
    choices[j] = swap
    seed = Math.floor(seed / i)
  }
  return <>
    {exercise && <>
      <p>Écris le numéro du mot sous chaque image ou indice.</p>
      <p className="fd-note">{choices.map((w, i) => (i + 1) + '. ' + w.word).join('　 ·　 ')}</p>
    </>}
    <div className="fd-cards">{list.map((w,i) => <figure key={i}>
      {exercise && w.clue ? <p className="fd-clue">{w.clue}</p> : w.image ? <img src={w.image} alt={exercise ? '' : w.word}/> :
        <p className="fd-clue">{exercise ? w.word.slice(0, 1) + ' ' + '• '.repeat(Math.max(1,w.word.length - 1)) : w.word}</p>}
      {exercise ? <figcaption>{'ABCDEF'[i]}　{correction ?
        <b className="fd-key">{choices.indexOf(w)+1}. {w.word}</b> : '_______'}</figcaption>
        : <figcaption><div><b>{w.word}</b>{w.note && <p>{w.note}</p>}</div><EcouteMot src={w.audio} label={w.word}/></figcaption>}
    </figure>)}</div>
  </>
}

export function Dossier({ lesson, face, correction }: { lesson: Course, face: Face, correction: boolean }) {
  const { unit, options, part, index, count } = face
  const first = chapter(unit)
  const words = options.words ?? vocabulary(lesson, unit)
  const list = words.slice(index*6, index*6+6)
  const recap = words.map(w => w.word).join('　·　')
  const name = first?.title ?? lesson.title
  const goal = first?.goal ?? lesson.goal
  const scene = first?.situation ?? lesson.situation
  const sheet = lesson.sheets[index] ?? lesson.sheets[0]
  const reading = writing(lesson, unit, !!options.advanced)
  const track = listening(unit, options.track)
  const grammar = first?.heading ?? sheet.titre
  const writingLevel = options.advanced ? 'Renforcé · fin ' + lesson.level : 'Standard · ' + lesson.level
  const writingCount = lesson.level === 'A1' ? options.advanced ? '5 à 7' : '2 à 3' : options.advanced ? '7 à 9' : '4 à 5'
  const key = correction && ['vocabulaire','grammaire','CO','CE','PO','PE'].includes(part)
  const phrases = first?.phrases ?? sheet.exemples.map(e => [e.question, e.reponse.replace(/[[\]]/g,'')])
  const check = first?.check ?? [goal, 'Je réutilise les mots de la leçon dans une phrase.', 'Je comprends un message et je peux y répondre.']
  function body() {
    switch (part) {
      case 'guide': return <>
        <h2>{name}</h2>
        <div className="fd-note"><h3>Objectif du sous-thème</h3><p>{goal}</p></div>
        <section><h3>Situation de départ</h3><p>{scene}</p></section>
        <section><h3>Préparation</h3><p>Prévoir un exemplaire par personne, de quoi écrire et un appareil pour écouter la piste.{first?.material && ' ' + first.material} Garder cette page pour l’enseignant.</p></section>
        <div className="fd-table">{[
          ['5 min', 'Découvrir la situation. Faire nommer les objets ou les personnes déjà connus.'],
          ['15 min', 'Montrer les images, dire les mots, puis cacher les légendes. Faire les exercices en binômes.'],
          ['15 min', 'Observer les exemples et faire varier les réponses. ' + grammar + '.'],
          ['10 min', 'Écouter une fois pour comprendre la situation et une deuxième fois pour relever les détails.'],
          ['20 min', 'Lire le document, jouer les deux rôles puis écrire un message. Niveau ' + writingLevel.toLowerCase() + '.'],
          ['10 min', 'Reprendre les difficultés et compléter l’autoévaluation.'],
        ].map(([time, line]) => <p key={line}><b>{time}</b><span>{line}</span></p>)}</div>
        <div className="fd-media"><Ecoute src={track.src} label="Support du sous-thème"/><div><h3>Critère de réussite</h3><p>{first?.check[2] ?? lesson.criteria}</p></div></div>
      </>
      case 'lexique': return !list.length ? <>
        <h2>La Suisse et ses cinq voisins</h2><CarteSuisse className="fd-map"/>
        <div className="fd-table">{[['la Suisse','Je viens de Suisse.'],['la France','Je viens de France.'],['l’Allemagne','Je viens d’Allemagne.'],
          ['l’Italie','Je viens d’Italie.'],['l’Autriche','Je viens d’Autriche.'],['le Liechtenstein','Je viens du Liechtenstein.']].map(([country,ex]) =>
          <p key={country}><b>{country}</b><span>{ex}</span></p>)}</div>
        <p className="fd-note">On peut venir du même pays et parler des langues différentes.</p>
      </> : <><h2>Les mots à apprendre</h2><Cards list={list} words={words} exercise={false} correction={false}/></>
      case 'vocabulaire':
        if (face.application) {
          if (isInvitationUnit(face.application)) return <InvitationTask unit={face.application} correction={correction}/>
          if (!isTask(face.application)) return <HomeTask unit={face.application} correction={correction}/>
          const task = tasks[face.application]
          return <>
            <h2>{task.title}</h2>
            <p>{task.instruction}</p>
            <Support task={task} words={words}/>
            <Questions rows={task.questions} correction={correction}/>
          </>
        }
        return list.length ? <>
        <h2>Je retrouve les mots</h2><Cards list={list} words={words} exercise correction={correction}/>
        <section><h3>À deux</h3><p>Montre une image ou un indice. Ton partenaire dit le mot puis l’emploie dans une phrase. Changez de rôle.</p></section>
      </> : <>
        <h2>Les mots en situation</h2><p>Lis chaque phrase et écris ta réponse.</p>
        <Questions rows={first!.practice} correction={correction}/>
        <p className="fd-note">{first!.transfer}</p>
        {correction ? <p className="fd-key">{first!.model}</p> : <Lines count={3}/>}
      </>
      case 'theorie': return <>
        <h2>{grammar}</h2>
        <p className="fd-note">{first?.rule ?? sheet.regle.replace(/[[\]]/g,'')}</p>
        {!first && <div className="fd-media"><img src={sheet.image} alt={sheet.alt}/><p>{sheet.situation}</p></div>}
        <h3>Les expressions à mémoriser</h3>
        <div className="fd-table">{phrases.map(([q, a],i) => <p key={i}><span>{q}</span><b>{a}</b></p>)}</div>
        <section><h3>À deux</h3><p>Cache les réponses. Écoute une question et réponds. Change un détail à chaque tour.</p></section>
        <p className="fd-note">{first?.example ?? sheet.bilan.replace(/[[\]]/g,'')}</p>
      </>
      case 'grammaire': return <>
        <h2>{first ? first.heading : sheet.titre}</h2>
        <DossierScene lesson={unit} kind="grammaire">
          <p>Choisis la bonne forme et réécris la phrase.</p>
        </DossierScene>
        <Questions correction={correction} rows={(first?.exercises ?? sheet.qcm).map(([prompt, answer, ...rest], i) => {
          const choices = [...rest]
          choices.splice((i + 1) % (rest.length+1), 0, answer)
          return [prompt + '　(' + choices.join(' / ') + ')', prompt.replace('…', answer).replace(/’ /g, '’')]
        })}/>
        <section><h3>À toi</h3><p>{first?.transfer ?? sheet.objectif}</p>
          {correction ? <p className="fd-key">{first?.model ?? sheet.exemples[0].reponse.replace(/[[\]]/g,'')}</p> : <Lines count={2}/>}</section>
      </>
      case 'CO': return <>
        <h2>J’écoute et je comprends</h2>
        <div className="fd-media" data-tcf-id={track.id}><Ecoute src={track.src} label="Compréhension orale"/>
          <p>Écoute une première fois. Lis les questions, écoute encore une fois et coche une réponse par question.</p></div>
        {track.questions.map((q,i) => <section key={i}><h3>{i+1}. {q.enonce}</h3>
          <div className={q.illustrated ? 'fd-trio' : undefined}>
            {q.choix.map(c => <p key={c.id} className={correction && c.correct ? 'fd-key' : ''}>
              {c.image && <img src={c.image} alt=""/>}
              {correction && c.correct ? '☑' : '☐'}　{c.texte}
            </p>)}
          </div>
        </section>)}
        {correction && track.transcription && track.transcription.length < 410 && <p className="fd-note fd-transcript">{track.transcription}</p>}
      </>
      case 'CE': return <>
        <h2>Je lis et je comprends</h2><section><h3>{reading.genre}</h3><p className="fd-note fd-text">{reading.text}</p></section>
        <p>Réponds à partir du texte.</p><Questions rows={reading.questions} correction={correction}/>
      </>
      case 'PO': return <>
        <h2>On joue la situation</h2>
        <DossierScene lesson={unit} kind="oral"><p className="fd-note">{scene}</p></DossierScene>
        {first ? first.roles.map((role, i) => <section key={i}><h3>Rôle {'AB'[i]}</h3><p>{role}</p></section>)
          : <section><h3>À deux</h3><p>{lesson.roles}</p></section>}
        <section><h3>Préparation</h3><p>Note trois mots utiles et une question. Joue la scène sans lire tes notes. Puis inversez les rôles.</p>{!(correction && first?.dialogue) && <Lines count={4}/>}</section>
        {correction && (first?.dialogue ? <section className="fd-dialogue"><h3>Exemple d’échange</h3>
          {first.dialogue.map((line,i) => <p key={i}><b>{'AB'[i%2]}　</b>{line}</p>)}
        </section> : <p className="fd-key">{first?.example ?? lesson.criteria}</p>)}
        <p className="fd-note">{first?.transfer ?? lesson.transfer}</p>
      </>
      case 'PE': return <>
        <h2>Je passe à l’écrit</h2><p className="fd-note">{reading.task}</p>
        <section><h3>Écris {writingCount} phrases.</h3>
          {options.advanced && <p>Ajoute une précision utile et relie tes idées avec « et », « mais » ou « parce que ».</p>}</section>
        {correction ? <section><h3>{reading.model.split(/[.!?]+/).filter(s => s.trim()).length < Number(writingCount[0])
            ? 'Début de réponse possible' : 'Exemple possible'}</h3><p className="fd-key">{reading.model}</p>
          <p>D’autres formulations sont possibles. Vérifier les informations demandées, la clarté et la forme des phrases.</p></section>
          : <Lines count={options.advanced ? 12 : 8}/>}
        <p className="fd-note">Je relis mon texte. J’ai répondu à la demande. J’ai vérifié les majuscules et les points.</p>
      </>
      case 'bilan': return <>
        <h2>Ce que j’ai appris</h2><div className="fd-note"><h3>{name}</h3><p>{goal}</p></div>
        <section><h3>Mes mots utiles</h3><p>{recap.length <= 180 ? recap : 'Relis les pages de vocabulaire.'}</p>
          <p>J’écris les trois mots que je veux retenir.</p><Lines count={2}/></section>
        <section><h3>Mon rappel</h3><p>{first?.phrases[0].join('　—　') ?? sheet.bilan.replace(/[[\]]/g,'')}</p></section>
        <section><h3>Je m’évalue</h3><table><thead><tr><th>Je sais faire</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
          <tbody>{check.map(point => <tr key={point}><td>{point}</td><td>☐</td><td>☐</td><td>☐</td></tr>)}</tbody></table></section>
        <section><h3>Mon prochain objectif</h3><Lines count={2}/></section>
      </>
    }
  }
  return <article className="fle-activity fle-dossier" lang="fr" data-unit={unit} data-step={part}>
    <header><b>{lesson.level}.{lesson.n}　·　{name}</b>
      <span>{key ? 'Corrigé　·　' : ''}{part === 'guide' ? 'Guide pédagogique' : parts[part]}{count > 1 && '　'+(index+1)+'/'+count}</span></header>
    {(part === 'CE' || part === 'PE') && <b className="fd-level">{writingLevel}</b>}
    {body()}
  </article>
}
