import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}

function Disposition({hint}:{hint:string}) {
  const [sujet,objet,position]=hint.split(' • ')
  const interieur=position==='à l’intérieur'
  const ligne=position.startsWith('côté')
  const inverse=position==='côté droit' || position.startsWith('plus bas')
  const carte={border:'.3mm solid currentColor',padding:'1mm 3mm',borderRadius:'1mm'}
  const repere=<span style={carte}>{objet}</span>
  const piece=<strong style={{...carte,background:'white'}}>{sujet}</strong>
  return <div style={{display:'inline-flex',flexDirection:ligne?'row':'column',gap:interieur?'2mm':ligne?'4mm':0,
    alignItems:'center',textAlign:'center',...(interieur?carte:{})}} aria-label={hint}>
    {interieur?<>{objet}{piece}</>:inverse?<>{repere}{piece}</>:<>{piece}{repere}</>}
  </div>
}

export function ReperesVoyage({unit,cases,offset,id,hints,correction,draw}:Props) {
  const piece=unit==='chambre'
  const aide=id===4 || id===7 && hints
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {piece?
      'La chaise est à gauche du lit. Le lit est à droite de la chaise.':
      'le lac → Je marche au bord du lac.'}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const choix=piece?[c.answer,c.wrong]:['du','de la','de l’','des']
      const lieu=piece?undefined:lexique.paysages.find(v=>v.word===c.hint)
      return <div key={c.id} className={piece?'ft-reception':'ft-pair'} data-case={c.id}>
        <div className="ft-outil"><b className="fle-num">{offset+i+1}.</b>
          {piece?<Disposition hint={c.hint!}/>:<>{lieu && <img src={lieu.image} alt=""/>}{c.hint}</>}
        </div>
        {aide && <Choices words={ordered(choix,draw+offset+i)} balanced/>}
        <div>{debut}{id===8?<b>{c.wrong}</b>:<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>}{id===8 || !correction?' '+fin.trimStart():fin}</div>
        {id===8 && <>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
