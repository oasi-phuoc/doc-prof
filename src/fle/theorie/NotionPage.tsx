import { PetitPlan } from '../grammaire/a1/PlanLogement'
import { RoueSaisons } from '../grammaire/a1/ProgrammeAnnuel'
import { VueLieu } from '../grammaire/a1/ScenesLieu'
import { vues } from '../grammaire/a1/lieux'
import { Change, Forms, Remember, Scene } from '../dossier/PersonalGrammar'
import type { Notion } from './model'

function focus(value:string) {
  return value.split(/\[([^\]]+)\]/).map((word,i)=>i%2 ? <b key={i}>{word}</b> : word)
}

export function NotionPage({page}:{page:Notion}) {
  const rule=<p>{focus(page.rule)}</p>
  return <div className="fg-lesson fg-notion" data-page="1" data-notion={page.id}>
    {page.id==='nommer-ou-decrire' && rule}
    {page.id==='pieces-plan'||page.id==='pieces-nombre' ? <PetitPlan/> : page.id==='prepositions-temporelles' ? <RoueSaisons/> : page.id==='nommer-ou-decrire' ? <div className="fl-double">
      <div><VueLieu vue={vues[0]} pointe="cible"/>Qu’est-ce que c’est ?<p><b>C’est</b> une banane.</p></div>
      <div><VueLieu vue={vues[0]}/>Qu’est-ce qu’il y a à gauche de la pomme ?
        <p><b>Il y a</b> une banane.</p></div>
    </div> : <Scene src={page.image} alt={page.alt}>
      {page.scene.map((line,i)=><p key={i}>– {focus(line)}</p>)}
    </Scene>}
    {page.id!=='nommer-ou-decrire' && rule}
    <Forms head={page.head} rows={page.rows.map(([a,b])=>[focus(a),focus(b)])}/>
    <Change title={page.change} rule={focus(page.why)} rows={page.pairs.map(([a,b])=>[focus(a),focus(b)])}/>
    <Remember>{focus(page.remember)}</Remember>
  </div>
}
