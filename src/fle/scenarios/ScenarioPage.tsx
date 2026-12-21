import { scenePool } from '../comprehension/scenarios'
import { FleQuestions } from '../comprehension/QuestionList'
import type { Face } from '../dossier/parcours'
import { chapter, parts } from '../dossier/parcours'
import { lessonB1 } from '../b1/programme'
import { writingBank } from '../ecriture/bank'
import { readingScene } from '../lectures/a1/readingScene'
import { readingBank } from '../lectures/bank'
import { production, scenarios } from './scenes'

function Lines({n}:{n:number}) {
  return Array.from({length:n},(_,i)=><div className="fle-line" key={i}/>)
}

export function ScenarioPage({face,level,correction}:{face:Face,level:string,correction:boolean}) {
  const {unit,part,options} = face
  const index = options.scenario ?? 0
  const document = part === 'CE' ? readingBank(unit)?.[index] : undefined
  const illustration = document && readingScene(document[0])
  const writing = part === 'PE' && options.writingRevision ? writingBank(unit)?.[index] : undefined
  const source = document ?? writing
  const advanced = options.advanced
  const scene = source ? undefined : production(scenarios(unit)[index],advanced)
  const title = source ? source[0] : scene!.title
  const content = source ? source[advanced ? 2 : 1] : scene!.content
  const oral = part === 'PO'
  const reading = part === 'CE'
  const lesson = chapter(unit)?.title ?? lessonB1(unit)?.title
  const levelLabel = source ? (advanced ? 'Avancé' : 'Facile') : (advanced ? 'Écrit renforcé' : 'Écrit standard')
  return <article className="fle-activity fle-dossier fle-scenario" data-step={part} data-unit={unit} data-scenario={index} lang="fr">
    <header><b>{level} · {lesson}</b><span>{correction && 'Corrigé · '}{parts[part]}</span></header>
    <h2>{title}</h2>
    <b className="fd-level">Situation {index+1}{!oral && ' · '+levelLabel}</b>
    <p className="fd-note fd-text">
      {illustration && <img className="fd-reading-scene" src={illustration[0]} alt={illustration[1]}/>}
      {writing?.[7] && <img className="fd-writing-clock"
        src={`/lib/images/grammaire/fle/supports/horloge-${writing[7]}.webp`}
        alt="Lis la petite aiguille bleue pour les heures et la grande aiguille orange pour les minutes."/>}
      {content}
    </p>
    {writing ? <Writing task={writing[advanced ? 5 : 3]} response={writing[advanced ? 6 : 4]}
      advanced={!!advanced} correction={correction}/> : reading ? <>
      <p><b>Lisez</b> le document.{' '}
        {unit === 'a1-l03' && 'Repérez les personnes, le motif de l’invitation et la réponse. '}
        {unit === 'buffet' && 'Repérez les aliments et les tâches de chacun. '}
        <b>Cochez</b> ou <b>écrivez</b> la bonne réponse.</p>
      <FleQuestions pool={scenePool(unit,index,!!advanced)} selection={options.questions} correction={correction}/>
    </> : <Production scene={scene!} advanced={!!advanced} oral={oral} correction={correction}/>}
  </article>
}

function Production({scene,advanced,oral,correction}:{
  scene:ReturnType<typeof production>,advanced:boolean,oral:boolean,correction:boolean
}) {
  const {questions,task,model,extra,example} = scene
  const response = model + (advanced ? ' '+example : '')
  return oral ? <>
      <h3>Jouez la scène à deux.</h3>
      <section><h3>Rôle A</h3><p>Présente la situation. Pose ces questions à ton partenaire.</p>
        {questions.map(([q])=><p key={q}>{q}</p>)}</section>
      <section><h3>Rôle B</h3><p>Réponds avec les informations du document. Propose la suite.</p></section>
      <section><h3>À deux</h3><p>Mettez-vous d’accord pour préparer le message suivant.</p><p>{task}</p></section>
      {correction ? <p className="fd-key">{questions.map(([,a])=>a).join(' ')} {response}</p> : <Lines n={3}/>}
    </> : <Writing task={task} extra={extra} response={response} advanced={advanced} correction={correction}/>
}

function Writing({task,extra,response,advanced,correction}:{
  task:string,extra?:string,response:string,advanced:boolean,correction:boolean
}) {
  return <>
      <section><h3>À toi d’écrire</h3><p>{task}</p>{advanced && extra && <p>{extra}</p>}</section>
      {correction ? <section><h3>Exemple de réponse</h3><p className="fd-key fd-text">{response}</p>
        <p>D’autres formulations sont possibles. Vérifier le destinataire et les informations demandées.</p>
      </section> : <section><Lines n={advanced ? 10 : 7}/></section>}
      <p className="fd-note">Relis ton texte. As-tu donné toutes les informations demandées ?</p>
    </>
}
