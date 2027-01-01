import type {ReactNode} from 'react'

// Le même exercice à deux correspondances peut porter sur du texte,
// des prix, des photos ou deux offres complètes.
export function RelierDeux({gauche,droite,correction,inverse,offre=false}:{
  gauche:ReactNode[],droite:string[],correction:boolean,inverse?:boolean,offre?:boolean
}){
  return <div className="fgc-relier">
    {gauche.map((texte,i)=><div key={i} className="fgc-duo">
      <div className={offre?'fgb-offre':undefined}>
        <b>{i?'B':'A'}.</b>{offre?'':' '}{texte}{offre?<span>●</span>:'　●'}
      </div>
      <div>●　<b>{i+1}.</b> {droite[inverse?1-i:i]}</div>
    </div>)}
    {correction&&<b className="fd-key">{inverse?'A et 2, B et 1.':'A et 1, B et 2.'}</b>}
  </div>
}
