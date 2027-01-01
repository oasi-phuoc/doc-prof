import { GenreNombre } from '../entrainement/GenreNombre'
import { nounInstruction } from '../entrainement/genre-nombre'
import { Consigne } from '../entrainement/Consigne'
import { b1NounPractice } from './genre-nombre'
import type { FleActivity } from '../catalog'
import { WordCards } from '../dossier/WordCards'
import { cards } from '../dossier/a2/model'
import { lessonB1 } from './programme'
import { situationBank } from '../grammaire/banks'
import { grammarUnit } from '../grammaire/questions'
import { WorkshopPage, workshopFor } from '../grammaire/b1/WorkshopPage'
import { Practice } from '../grammaire/Practice'
import scenes from './dossier-images.json'
import './lesson.css'

function Scene({ topic, kind }: { topic: string, kind: 'oral' | `grammaire-${number}` }) {
  const lesson = topic.slice(4) as keyof typeof scenes
  const images: Record<string, string> = scenes[lesson]
  return <img src={`/lib/images/grammaire/fle/parcours/${lesson}-${kind}.webp`} alt={images[kind]}/>
}

function Response({ correction, text, lines }: { correction: boolean, text: string, lines: number }) {
  return correction ? <p className="fd-key">{text}</p> :
    <div>{Array.from({ length: lines }, (_, i) => <div className="fle-line" key={i}/>)}</div>
}

export function LessonPage({ activity, correction, draw, batch,practice, support, revision }: {
  revision?:1|2|3
  support?:'only'|'after'
  practice?:import('../comprehension/questions').Picked
  batch?: import('../grammaire/questions').GrammarBatch
  activity: Extract<FleActivity, { kind: 'b1' }>, correction: boolean, draw?: number
}) {
  const lesson = lessonB1(activity.topic)!
  const { part } = activity
  const { words, expressions, points } = lesson
  const list = cards(...words)
  const unit = grammarUnit(activity,'')
  const bank = part==='point' && draw != null && situationBank(unit,revision)
  const workshop = bank ? workshopFor(unit,bank.revision,draw) : undefined
  function body() {
    switch (part) {
      case 'guide': return <>
        <h2>Guide pédagogique</h2>
        <p className="fd-note"><b>Objectif</b><br/>{lesson.goal}</p>
        <section><h3>Situation de départ · 10 min</h3><p>{lesson.opening}</p></section>
        <section><h3>Vocabulaire · 15 min</h3>
          <p>Afficher les quatre images. Faire nommer les objets, puis introduire les expressions « {expressions[0][0]} » et « {expressions[1][0]} ». Faire produire un exemple à deux.</p></section>
        <section><h3>Grammaire · 20 min</h3>
          <p>{points.map(p => p[0]).join(' · ')}</p>
          <p>Lire les exemples, cacher la règle et faire expliquer les choix. Pour retravailler une difficulté, ouvrir la notion dans Grammaire.</p></section>
        <section><h3>Écouter et lire · 15 min</h3>
          <p>Faire écouter la piste une fois pour identifier la situation, puis une seconde fois pour relever un détail. Lire le document et faire justifier la réponse avec ses mots.</p></section>
        <section><h3>Parler et écrire · 25 min</h3>
          <p>Jouer la scène, puis inverser les rôles. {lesson.writing} Utiliser les quatre fiches de compétence pour prolonger le travail.</p></section>
        <section><h3>Bilan · 5 min</h3><p>{lesson.check} Si nécessaire, refaire la tâche avec les mots illustrés.</p></section>
      </>
      case 'words': return <>
        <p><b>Apprends</b> les mots.</p>
        <WordCards list={list} words={list}/>
        <h3>Deux expressions utiles</h3>
        {expressions.map(([term, meaning]) => <p className="fd-note" key={term}><b>{term}</b><br/>{meaning}</p>)}
        <p><b>Choisissez</b> une image. <b>Utilisez</b> une expression pour parler de cette image.</p>
      </>
      case 'genre-nombre': {
        const bank=b1NounPractice(activity.topic,draw,batch?.total,practice?.initialCount)!
        const start=batch?.offset??0
        const rows=bank.select(practice).slice(start,start+(batch?.length??list.length))
        return <><Consigne text={nounInstruction}/><GenreNombre rows={rows} offset={start} correction={correction}/></>
      }
      case 'practice': {
        const start=batch?.offset??0
        const end=batch ? start+batch.length : list.length+expressions.length
        const prompts=expressions.slice().reverse().slice(Math.max(0,start-list.length),Math.max(0,end-list.length))
        return <>
          {start<list.length && <WordCards range={batch} list={list} words={list} exercise correction={correction}/>}
          {prompts.length>0 && <section><h3>Retrouvez les expressions</h3>
            {prompts.map(([term, meaning]) => <div key={term}>
              <p>{meaning}</p><Response text={term} lines={1} correction={correction}/>
            </div>)}</section>}
        </>
      }
      case 'point': {
        const [name, rule, phrase, answer, example] = points[activity.index]
        const intro=!batch?.offset && support!=='after'
        const last=!batch || batch.followup!=='separate' && batch.offset+batch.length===batch.total
        return <>
          {intro && !workshop && <p className="fle-instruction"><b>Lisez</b> la règle et <b>observez</b> l’exemple.</p>}
          <h2>{name}</h2>
          {intro && <section>{!workshop && <h3>Observez</h3>}
            <div className={workshop?.images ? undefined : 'fle-dossier-scene'}>
              {!workshop?.images && <Scene topic={activity.topic} kind={workshop?.roleScene ? 'oral' : `grammaire-${activity.index+1}`}/>}
              <p className="fd-note">
                {workshop && bank && <>{bank.rule}<br/></>}
                {(workshop?.example ?? example).split(/\[([^\]]+)\]/).map((text,i) => i%2 ? <b key={i}>{text}</b> : text)}
              </p>
            </div>
          </section>}
          {intro && !workshop && <section><h3>À retenir</h3><p>{bank ? bank.rule : rule}</p></section>}
          {intro && workshop && <WorkshopPage entry={workshop} correction={correction}/>}
          {support==='only' ? null : bank ? <>
            {batch?.followup==='only' ? null : workshop ? <p className="fle-instruction"><b>Choisissez</b> la bonne forme. <b>Écrivez</b> la phrase.</p> :
              <p className="fle-instruction"><b>Lisez</b> la question. <b>Choisissez</b> la bonne forme pour la réponse.</p>}
            <Practice practice={practice} bank={bank} batch={batch} draw={draw!} correction={correction} story/>
          </> : <>
          <section><h3>Complétez la phrase</h3><p>{phrase}</p>
            <Response correction={correction} text={answer} lines={2}/></section>
          <section><h3>À vous</h3>
            <p><b>Reprenez</b> la phrase. <b>Changez</b> un détail. <b>Expliquez</b> votre choix à une autre personne.</p>
            <Response correction={correction} text="Accepter une autre phrase qui respecte la règle et garde un sens." lines={4}/></section>
          </>}
          {last && support!=='only' && <p className="b1-check">□ Je peux expliquer la règle avec mes mots.</p>}
        </>
      }
      case 'task': return <>
        <h2>Je passe à l’action</h2>
        <p><b>Mon objectif</b>　{lesson.goal}</p>
        <section><h3>Lisez le document</h3><p className="fd-note">{lesson.document}</p></section>
        <section><p>{lesson.question}</p>
          <Response correction={correction} text={lesson.answer} lines={2}/></section>
        <section><h3>Jouez la scène à deux. Changez de rôle.</h3>
          <div className="fle-dossier-scene">
            <Scene topic={activity.topic} kind="oral"/>
            <div>{lesson.roles.map((role,i) => <p key={role}><b>{i ? 'B' : 'A'}　</b>{role}</p>)}</div>
          </div>
        </section>
        <section><h3>{lesson.writing}</h3>
          <Response correction={correction} text={'Exemple de réponse. ' + lesson.model} lines={5}/></section>
        <p className="b1-check">□ {lesson.check}</p>
      </>
    }
  }
  return <article lang="fr" className="fle-activity fle-dossier fle-b1" data-step={part} data-unit={activity.topic} data-b1-workshop={workshop ? unit : undefined}>
    {(part==='guide' || part==='task') && <header><b>{part==='guide' ? 'Guide pédagogique' : activity.category}</b>
      <span>{part==='guide' ? '90 min' : correction && 'Corrigé'}</span>
    </header>}
    {body()}
  </article>
}
