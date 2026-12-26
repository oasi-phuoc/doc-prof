import { consignesCO } from '../vocabulaire/annonces'
import { illustratedCard } from '../vocabulaire/dessins'
import { libelleMot } from '../vocabulaire/articles'
import { FleQuestions } from '../comprehension/QuestionList'
import { dossierPool } from '../comprehension/dossier'
import { objectives } from '../entrainement/plan'
import { definition, describe } from '../entrainement/lexique'
import { TrainingPage } from '../entrainement/Fiche'
import type { Course } from '@/grammaire/theory/fle/course'
import { isTask, tasks } from './pratique'
import { Support } from './Support'
import { InvitationTask } from './InvitationTask'
import { isInvitationUnit } from './invitations'
import { HomeTask } from './HomeTask'
import { CarteSuisse } from '../vocabulaire/CarteSuisse'
import { GreetingSheet } from '../Salutations'
import { VocabulaireA1 } from '../entrainement/VocabulaireA1'
import { definitionsPerPage, chapter, parts, vocabulary, wordsPerPage, type Face } from './parcours'
import { WordCards, SelectedPractice } from './WordCards'
import { lexiconOrder, ordered } from './worksheet'
import { rolePlay, PlaySituation, RoleCards } from './RoleCards'
import { drawContent } from './draw'
import { supportCO } from '../co/banque'
import { comprehension, groupUrl } from '../vocabulaire/groupe'
import { GroupQr } from '../vocabulaire/AudioGroupe'
import { Ecoute } from './Ecoute'
import { DossierScene } from '../a2/DossierScene'
import { situationBanks } from '../grammaire/banks'
import { IdentityVerbs } from '../grammaire/ExercicesIdentite'
import { Practice } from '../grammaire/Practice'
import './dossier.css'

function Lines({ count = 1 }: { count?: number }) {
  return <div aria-hidden>{Array.from({length: count}, (_, i) => <div className="fle-line" key={i}/>)}</div>
}
function Questions({ rows, correction }: { rows: string[][], correction: boolean }) {
  return <div className="fd-questions">{rows.map(([q, answer], i) => <section key={i}>
    <h3><b className="fle-num">{i+1}.</b> {q}</h3>
    {correction ? <p className="fd-key">{answer}</p> : <Lines/>}
  </section>)}</div>
}
export function Dossier({ lesson, face, correction, exerciseNumbers, lexiconHeading }: { lexiconHeading?:React.ReactNode, exerciseNumbers?:number[], lesson: Course, face: Face, correction: boolean }) {
  const { unit, options, part, index, count } = face
  const first = chapter(unit)
  if (face.cardSide) {
    const play = rolePlay(lesson, face)
    if (play) return <RoleCards play={play} side={face.cardSide}/>
  }
  const play = part === 'PO' ? rolePlay(lesson,face) : undefined
  const { draw } = options
  const bank = options.grammarRevision && situationBanks.get(unit)
  const words = options.words?.length ? options.words.map(illustratedCard) : vocabulary(lesson, unit)
  if (unit === 'salutations') {
    if (face.session) return <VocabulaireA1 face={face} cards={words.map(describe)} correction={correction} exerciseNumbers={exerciseNumbers}/>
    return <GreetingSheet face={face} words={words}/>
  }
  if (face.session && options.training && first) return <TrainingPage exerciseNumbers={exerciseNumbers} face={face} correction={correction} chapter={first} words={words}/>
  const size = options.view==='explanation' && !options.step ? definitionsPerPage : wordsPerPage
  const list = words.slice(index * size, (index + 1) * size)
  const recap = words.map(w => libelleMot(w.word)).join('　·　')
  const name = first?.title ?? lesson.title
  const goal = first?.goal ?? lesson.goal
  const { exercises, reading, situation: scene, roles, model, transfer, picture, dialogue, speakers } = drawContent(lesson, face)
  const sheet = lesson.sheets[index] ?? lesson.sheets[0]
  const track = supportCO(unit, options.track)
  const oral = track.src ? comprehension(track.src) : undefined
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
        <section><h3>Préparation</h3><p>Prévoir un exemplaire par personne, de quoi écrire et {oral ? 'un appareil pour écouter la piste.' : 'la transcription à lire deux fois, disponible dans les paramètres de la compréhension orale.'}{first?.material && ' ' + first.material} Garder cette page pour l’enseignant.</p></section>
        <div className="fd-table">{[
          ['5 min', 'Découvrir la situation. Faire nommer les objets ou les personnes déjà connus.'],
          ['15 min', 'Montrer les images, dire les mots, puis cacher les légendes. Faire les exercices en binômes.'],
          ['15 min', 'Observer les exemples et faire varier les réponses. ' + grammar + '.'],
          ['10 min', first?.cue ? 'Écouter deux fois. ' + first.cue : 'Écouter une fois pour comprendre la situation et une deuxième fois pour relever les détails.'],
          ['20 min', 'Lire le document, jouer les deux rôles puis écrire un message. Niveau ' + writingLevel.toLowerCase() + '.'],
          ['10 min', 'Reprendre les difficultés et compléter l’autoévaluation.'],
        ].map(([time, line]) => <p key={line}><b>{time}</b><span>{line}</span></p>)}</div>
        <div className="fd-media">{oral ? <Ecoute src={track.src} label="Support du sous-thème"/> : <p><b>{track.title}</b> · À lire deux fois</p>}<div><h3>Critère de réussite</h3><p>{first?.check[2] ?? lesson.criteria}</p></div></div>
      </>
      case 'objectifs': return <>
        <h2>Ce que je vais apprendre</h2>
        <p className="fd-note">{goal}</p>
        <section><h3>La situation</h3><p>{scene}</p></section>
        <section><h3>À la fin du cours</h3>
          <ul className="fd-goals">{check.filter(point=>point!==goal).map(point => <li key={point}>{point}</li>)}</ul>
        </section>
        <section><h3>Les mots et la grammaire</h3>
          <p>{objectives.get(unit)?.goal ?? grammar}</p>
          <div className="fd-table">{phrases.slice(0,2).map(([q,a],i) =>
            <p key={i}><span>{q}</span><b>{a}</b></p>)}</div>
        </section>
      </>
      case 'lexique': return options.view === 'explanation' ? <>
        <p><b>Apprends</b> la définition des mots.</p>
        <div className="fd-definitions">{ordered(list,draw).map(describe).map(card=><section key={card.word}>
          {card.image ? <img src={card.image} alt=""/> : <span/>}
          <h3>{libelleMot(card.word)}</h3>
          <p>{definition(card)}</p>
        </section>)}</div>
      </> : face.map || !list.length ? <>
        <h2>La Suisse et ses cinq voisins</h2><CarteSuisse className="fd-map"/>
        <div className="fd-table">{[['la Suisse','Je viens de Suisse.'],['la France','Je viens de France.'],['l’Allemagne','Je viens d’Allemagne.'],
          ['l’Italie','Je viens d’Italie.'],['l’Autriche','Je viens d’Autriche.'],['le Liechtenstein','Je viens du Liechtenstein.']].map(([country,ex]) =>
          <p key={country}><b>{country}</b><span>{ex}</span></p>)}</div>
        <p className="fd-note">On peut venir du même pays et parler des langues différentes.</p>
      </> : <>
        <div className="fd-lexicon-title">
          {lexiconHeading}
          <p><b>Apprends</b> les mots.</p>
          {index === 0 && <GroupQr unit={unit} words={lexiconOrder(words,options)}/>}
        </div>
        <WordCards list={list} words={words} draw={draw}/>
      </>
      case 'vocabulaire':
        if (face.practice && (face.adapted || (draw && lesson.level !== 'A2'))) return <SelectedPractice words={words}
          quiz={face.practice === 'task'} draw={draw} correction={correction}/>
        if (face.application) {
          if (isInvitationUnit(face.application)) return <InvitationTask unit={face.application} correction={correction}/>
          if (!isTask(face.application)) return <HomeTask unit={face.application} correction={correction}/>
          const task = tasks[face.application]
          return <>
            <h2>{task.title}</h2>
            <p>{task.instruction}</p>
            <Support task={task} words={words}/>
            <Questions rows={ordered(task.questions, draw)} correction={correction}/>
          </>
        }
        return !face.practice && list.length ? <>
          <WordCards list={list} words={words} draw={draw} exercise correction={correction}/>
      </> : <>
        <p><b>Lisez</b> chaque phrase et <b>écrivez</b> votre réponse.</p>
        <Questions rows={ordered(first!.practice, draw)} correction={correction}/>
        <p className="fd-note">{first!.transfer}</p>
        {correction ? <p className="fd-key">{first!.model}</p> : <Lines count={3}/>}
      </>
      case 'theorie': return <>
        <p><b>Lis</b> la règle et <b>observe</b> les exemples.</p>
        <h2>{grammar === 'Les expressions à retenir' ? objectives.get(unit)?.goal ?? grammar : grammar}</h2>
        <p className="fd-note">{bank?.rule ?? first?.rule ?? sheet.regle.replace(/[[\]]/g,'')}</p>
        {!first && <div className="fd-media"><img src={sheet.image} alt={sheet.alt}/><p>{sheet.situation}</p></div>}
        <h3>Les expressions à mémoriser</h3>
        <div className="fd-table">{phrases.map(([q, a],i) => <p key={i}><span>{q}</span><b>{a}</b></p>)}</div>
        <section><h3>À deux</h3><p><b>Cache</b> les réponses. <b>Écoute</b> une question et <b>réponds</b>. <b>Change</b> un détail à chaque tour.</p></section>
        <p className="fd-note">{first?.example ?? sheet.bilan.replace(/[[\]]/g,'')}</p>
      </>
      case 'grammaire': return unit==='identite' ? <IdentityVerbs draw={draw ?? 0} correction={correction} batch={face.grammarBatch}/> : bank ? <>
        <p className="ft-goal">{grammar}</p>
        <DossierScene lesson={lesson.id} unit={unit} kind="grammaire">
          <p><b>Choisis</b> la bonne forme. <b>Écris</b> la phrase.<br/>{bank.rule}</p>
        </DossierScene>
        <Practice bank={bank} batch={face.grammarBatch} correction={correction} draw={draw ?? 0}/>
      </> : <>
        <h2>{first ? first.heading : sheet.titre}</h2>
        <DossierScene lesson={draw ? '' : lesson.id} unit={unit} kind="grammaire">
          <p><b>Choisissez</b> la bonne forme et <b>réécrivez</b> la phrase.</p>
        </DossierScene>
        <Questions correction={correction} rows={exercises.map(([prompt, answer, ...rest], i) => {
          const choices = [...rest]
          choices.splice((i + 1 + (draw ?? 0)) % (rest.length+1), 0, answer)
          return [prompt + '　(' + choices.join(' / ') + ')', prompt.replace('…', answer).replace(/’ /g, '’')]
        })}/>
        <section><h3>À toi</h3><p>{first?.transfer ?? sheet.objectif}</p>
          {correction ? <p className="fd-key">{first?.model ?? sheet.exemples[0].reponse.replace(/[[\]]/g,'')}</p> : <Lines count={2}/>}</section>
      </>
      case 'CO': return <>
        <h2 className="fd-lexicon-title">J’écoute et je comprends
          {oral && <Ecoute key={oral.code} src={groupUrl(oral.code)} selection={oral.code} label={oral.title}/>}
        </h2>
        {options.scenario != null && <b className="fd-level">Situation {options.scenario+1}</b>}
        <div className="fd-media" data-tcf-id={track.script ? undefined : track.id} data-co-id={track.id}>
          <p><b>{track.title}</b> · {oral ? <>{consignesCO.instruction} Deux écoutes, chacune après la sonnerie.</>
            : <>Audio à enregistrer. Lisez les questions. Écoutez deux fois le texte lu en classe, puis répondez.</>}</p></div>
        <FleQuestions pool={dossierPool(lesson,face)} selection={options.questions} correction={correction}/>
        {correction && !track.script && track.transcription && track.transcription.length < 410 && <p className="fd-note fd-transcript">{track.transcription}</p>}
      </>
      case 'CE': return <>
        <h2>Je lis et je comprends</h2><section><h3>{reading.genre}</h3><p className="fd-note fd-text">{reading.text}</p></section>
        <p><b>Cochez</b> ou <b>écrivez</b> la réponse à partir du texte.</p>
        <FleQuestions pool={dossierPool(lesson,face)} selection={options.questions} correction={correction}/>
      </>
      case 'PO': return <>
        <h2>On joue la situation</h2>
        {play ? <PlaySituation play={play}/> : <>
        {picture ? <div className="fd-media">{picture.image && <img src={picture.image} alt={picture.alt}/>}<p className="fd-note">{scene}</p></div>
          : <DossierScene lesson={lesson.id} unit={unit} kind="oral"><p className="fd-note">{scene}</p></DossierScene>}
        {roles ? roles.map((role, i) => <section key={i}><h3>Rôle {'AB'[i]}</h3><p>{role}</p></section>)
          : <section><h3>À deux</h3><p>{lesson.roles}</p></section>}
        </>}
        <section><h3>Préparation</h3><p>Note trois mots utiles et une question. Joue la scène sans lire tes notes. Puis inversez les rôles.</p>{!(correction && dialogue) && <Lines count={4}/>}</section>
        {correction && (dialogue ? <section className="fd-dialogue"><h3>Exemple d’échange</h3>
          {dialogue.map((line,i) => <p key={i}><b>{speakers[i%2]}　</b>{line}</p>)}
        </section> : <p className="fd-key">{model}</p>)}
        <p className="fd-note">{transfer}</p>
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
          <p>{words.length < 3 ? 'Je recopie les mots à retenir.' : 'J’écris les trois mots que je veux retenir.'}</p><Lines count={2}/></section>
        <section><h3>Mon rappel</h3><p>{first?.phrases[0].join('　—　') ?? sheet.bilan.replace(/[[\]]/g,'')}</p></section>
        <section><h3>Je m’évalue</h3><table><thead><tr><th>Je sais faire</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
          <tbody>{check.map(point => <tr key={point}><td>{point}</td><td>☐</td><td>☐</td><td>☐</td></tr>)}</tbody></table></section>
        <section><h3>Mon prochain objectif</h3><Lines count={2}/></section>
      </>
    }
  }
  return <article className="fle-activity fle-dossier" lang="fr" data-unit={unit} data-step={part}>
    {!['lexique','vocabulaire','theorie','grammaire'].includes(part) && <header><b>{lesson.level}.{lesson.n}　·　{name}</b>
      <span>{key ? 'Corrigé　·　' : ''}{part === 'guide' ? 'Guide pédagogique' : parts[part]}{count > 1 && '　'+(index+1)+'/'+count}</span></header>}
    {(part === 'CE' || part === 'PE') && <b className="fd-level">{writingLevel}</b>}
    {body()}
  </article>
}
