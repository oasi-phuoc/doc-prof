import type { Situation } from '../model'
import { Choices } from '../Choices'
import { ordered } from '../../dossier/worksheet'
import lexique from '../../dossier/banques.json'

type Props={unit:string,cases:Situation[],offset:number,id:number,hints:boolean,correction:boolean,draw:number}
const modeles:Record<string,string>={
  logements:'Je cherche une chambre pour une nuit.',
  'a1-l04':'Une porte est ouverte. → Je ferme la porte.',
  adresse:'Je reçois une carte. → Je lis la carte.',
}
const pieces=[...lexique['a1-l04'],...lexique['a1-l06'],...lexique.garde]
function imageNom(unit:string,nom:string) {
  const liste=unit==='logements'?lexique.logements:unit==='adresse'?lexique.adresse:pieces
  const mot=nom.split(' ')[0]
  const simple=mot.replace(/eaux$/,'eau').replace(/s$/,'')
  return liste.find(m=>{
    const racine=m.word.replace(/^(?:le |la |les |l’)/,'')
    if(nom.startsWith('salle') || racine.startsWith('salle'))return nom.replace(/^salles /,'salle ').startsWith(racine)
    const premier=racine.split(' ')[0]
    return premier===mot || premier===simple
  })?.image
}
export function Visite({unit,cases,offset,id,hints,correction,draw}:Props) {
  const aide=id===4 || id===7 && hints
  const articles=unit==='logements'?['un','une','des']:['le','la','l’','les']
  return <>
    {aide && !offset && <div className="ft-model">Exemple · {modeles[unit]}</div>}
    {cases.map((c,i)=>{
      const [debut,fin]=c.gap.split('…')
      const nom=fin.trimStart().slice(0,-1)
      const image=imageNom(unit,nom)
      return <div className="ft-reception" data-case={c.id} key={c.id}>
        <div className="ft-outil">
          {image && <img src={image} alt=""/>}
          <div><b className="fle-num">{offset+i+1}.</b> {c.cue.split(' '+c.source)[0]}</div>
        </div>
        {aide && <Choices words={ordered(articles,draw+offset+i)} balanced/>}
        {id===8 ? <>
          <div>{debut}<b>{c.wrong}</b> {nom}.</div>
          <div className="fle-line">{correction && <b className="fd-key">{c.full}</b>}</div>
          {!correction && <div className="fle-line"/>}
        </> : <div>{debut}<span className="fle-blank">{correction && <b className="fd-key">{c.answer}</b>}</span>{correction?fin:' '+nom+'.'}</div>}
        {correction && <div>{c.reason}</div>}
      </div>
    })}
  </>
}
