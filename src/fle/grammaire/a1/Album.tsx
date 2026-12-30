import type { Situation } from '../model'

const formes=['Mon','Ma','Mes']
type Props={cases:Situation[],correction:boolean,offset:number}

// Une ligne par événement. Deux proches de même nom restent deux légendes
// distinctes, même quand les 50 cas sont demandés.
export function ClasserProches({cases,correction,offset}:Props) {
  return <table className="ft-album">
    <thead><tr><th>Légende</th>{formes.map(mot=><th key={mot}>{mot.toLowerCase()}</th>)}</tr></thead>
    <tbody>{cases.map((c,i)=><tr key={c.id}>
      <td><b>{offset+i+1}.</b> {c.prompt}</td>
      {formes.map(mot=><td key={mot}>{correction && c.answer===mot &&
        <><b className="fd-key">{mot}</b> {c.gap.split(' ')[1]}</>}</td>)}
    </tr>)}</tbody>
  </table>
}
export function PresenterProches({cases,correction,offset,album}:Props & {album:boolean}) {
  return <table className="ft-album">
    <thead><tr><th>{album?'Sur la photo':'Sur la liste'}</th><th>Présentation</th></tr></thead>
    <tbody>{cases.map((c,i)=>{
      const [,nom,...suite]=c.gap.split(' ')
      const article=c.answer==='Mes'?'les ':['oncle','amie','enfant'].includes(nom)?'l’':c.answer==='Ma'?'la ':'le '
      return <tr key={c.id}>
        <td><b>{offset+i+1}.</b> {article+nom}<br/>… {suite.join(' ')}</td>
        <td><div className="fle-line">{correction && <span className="fd-key">Voici {c.answer.toLowerCase()} {nom}.</span>}</div>
        <div className="fle-line">{correction && <><b className="fd-key">{c.answer}</b> {c.gap.slice(2)}</>}</div></td>
      </tr>
    })}</tbody>
  </table>
}

export function CorrigerProches({cases,correction,offset,album}:Props & {album:boolean}) {
  return <>{cases.map((c,i)=>{
    const [,nom,...suite]=c.gap.split(' ')
    const debut=album && c.answer==='Mes'?'Ce sont ':'Voici '
    const erreur=c.answer==='Ma'?'mon':'ma'
    return <div className="ft-transformation" key={c.id}>
      <p>{offset+i+1}. <b>{debut+erreur+' '+nom}.</b> … {suite.join(' ')}</p>
      {correction ? <><p className="fd-key">{debut+c.answer.toLowerCase()+' '+nom}. {c.full}</p><p>{c.reason}</p></> :
        <><div className="fle-line"/><div className="fle-line"/></>}
    </div>
  })}</>
}
