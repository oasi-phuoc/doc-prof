import type { ReactNode } from 'react'

type Expressions = readonly (readonly string[])[]

function ExpressionTable({rows}: {rows:Expressions}) {
  return <div className="fd-table">{rows.map(([context,value,example],i) =>
    <p key={i} className={example ? 'fd-register' : undefined}><span>{context}</span>
      {example ? <><span>{value}</span><b>{example}</b></> : <b>{value}</b>}</p>)}</div>
}

export function LessonObjectives({goal,scene,check,grammar,phrases}: {
  goal:string, scene:string, check:string[], grammar:string, phrases:Expressions
}) {
  return <>
    <h2>Ce que je vais apprendre</h2>
    <p className="fd-note">{goal}</p>
    <section><h3>La situation</h3><p>{scene}</p></section>
    <section><h3>À la fin du cours</h3>
      <ul className="fd-goals">{check.filter(point=>point!==goal).map(point => <li key={point}>{point}</li>)}</ul>
    </section>
    <section><h3>Les mots et la grammaire</h3>
      <p>{grammar}</p>
      <ExpressionTable rows={phrases.slice(0,2)}/>
    </section>
  </>
}

export function GrammarTheory({title,rule,phrases,example,children,tableTitle,task}: {
  title:string, rule:ReactNode, phrases:Expressions, example:ReactNode, children?:ReactNode, tableTitle?:string, task?:string
}) {
  return <>
    <p><b>Lisez</b> la règle et <b>observez</b> les exemples.</p>
    <h2>{title}</h2>
    <p className="fd-note">{rule}</p>
    {children}
    <h3>{tableTitle ?? 'Les expressions à mémoriser'}</h3>
    <ExpressionTable rows={phrases}/>
    <section><h3>À deux</h3><p>{task ?? <><b>Cachez</b> les réponses. <b>Écoutez</b> une question et <b>répondez</b>. <b>Changez</b> un détail à chaque tour.</>}</p></section>
    <p className="fd-note">{example}</p>
  </>
}
