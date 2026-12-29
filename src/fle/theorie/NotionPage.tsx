import { Change, Forms, Remember, Scene } from '../dossier/PersonalGrammar'
import type { Notion } from './model'

function focus(value:string) {
  return value.split(/\[([^\]]+)\]/).map((word,i)=>i%2 ? <b key={i}>{word}</b> : word)
}

export function NotionPage({page}:{page:Notion}) {
  return <div className="fg-lesson fg-notion" data-page="1" data-notion={page.id}>
    <Scene src={page.image} alt={page.alt}>
      {page.scene.map((line,i)=><p key={i}>– {focus(line)}</p>)}
    </Scene>
    <p>{focus(page.rule)}</p>
    <Forms head={page.head} rows={page.rows.map(([a,b])=>[focus(a),focus(b)])}/>
    <Change title={page.change} rule={focus(page.why)} rows={page.pairs.map(([a,b])=>[focus(a),focus(b)])}/>
    <Remember>{focus(page.remember)}</Remember>
  </div>
}
