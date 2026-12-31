import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const titres=(objet:string)=>objet.toLowerCase().replace(/^l’|^(?:le |la |les |deux |ce |cette |ma |ta |ton |mon |ces |une |un )/,'')
function illustration(unit:string,objet:string) {
  const mots=unit==='poterieA2'?lexique.poterieA2:lexique['a2-l12']
  const racine=titres(objet).replace(/^grand |^petits |^vieille /,'').split(' ')[0]
  const cle=racine==='pinceaux'?'pinceau':racine==='tableaux'?'tableau':
    racine==='seaux'?'seau':racine==='rouleaux'?'rouleau':racine.replace(/s$/,'')
  return mots.find(m=>titres(m.word).split(' ')[0]===cle)
}
export function AteliersArts({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const poterie=unit==='poterieA2'
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {poterie?
      'Où gardes-tu le bol ? → Je le garde dans une boîte.':
      'Tu utilises ta palette ? → Oui, je l’utilise pour le portrait.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const outil=illustration(unit,c.hint!)
      const choix=ordered(['le','la','l’','les'],draw+offset+i)
      return <div className="ft-reception" data-case={c.id} key={c.id}>
        <div className="ft-outil">
          {outil && <img src={outil.image} alt=""/>}
          <div><b className="fle-num">{offset+i+1}.</b> {c.cue}</div>
        </div>
        {aide && <Choices words={choix} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b>{c.wrong.endsWith('’')?'':' '}{fin.trimStart()}</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>→ {debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{correction?fin:' '+fin.trimStart()}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
