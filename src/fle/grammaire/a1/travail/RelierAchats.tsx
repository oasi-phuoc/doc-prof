import type {ReactNode} from 'react'

type Props={
  supports:[ReactNode,ReactNode]
  etiquettes:[string,string]
  correction:boolean
  inverse?:boolean
}

export function RelierAchats({supports,etiquettes,correction,inverse}:Props){
  return <div className="fgc-relier">
    {supports.map((support,i)=><div className="fgc-duo" key={i}>
      <div className="fgb-offre"><b>{i?'B':'A'}.</b>{support}<span>●</span></div>
      <div>●　<b>{i+1}.</b> {etiquettes[inverse?1-i:i]}</div>
    </div>)}
    {correction&&<b className="fd-key">{inverse?'A et 2, B et 1.':'A et 1, B et 2.'}</b>}
  </div>
}
