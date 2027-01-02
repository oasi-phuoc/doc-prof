import type { ReactNode } from 'react'
import { createRng, shuffle } from '@/math/rng'
import type { PhraseToken } from '@/math/types'
import { AnswerBox } from '../../../AnswerBox'
import type { Face } from '../../../dossier/parcours'
import { Consigne } from '../../../entrainement/Consigne'
import { Groupes } from '../../supports/Groupes'
import { cap } from '../support'
import { pratique, type Atelier } from './modele'
import '../../possessifs.css'
import './exercices.css'

function jetons(phrase:string):PhraseToken[]{
  const mots=phrase.match(/[\p{L}-]+’?|[.!?]/gu)??[]
  return mots.map((text,i)=>{
    const mot=text.toLowerCase()
    const category=/^[.!?]$/.test(mot)?'interjection'
      : /^(je|tu|il|elle|nous|vous|ils|elles|on)$/.test(mot)?'pronom'
      : i===1?'verbe'
      : /^(ce|cet|cette|ces|le|la|les|l’|un|une|des|du)$/.test(mot)?'determinant'
      : /^(à|de|au|aux)$/.test(mot)?'preposition'
      : /^(composée)$/.test(mot)?'adjectif':'nom'
    return {text,category}
  })
}

export function Exercices({atelier,face,correction}:{atelier:Atelier,face:Face,correction:boolean}){
  const {options,unit,grammarBatch}=face
  const id=face.session!.tasks[0].id
  const {type,lecon,etape,exemple,titres}=atelier
  const seed=options.draw??0
  const offset=grammarBatch?.offset??0
  const banque=pratique(atelier,unit,id,seed,options.training?.quantity??options.practiceQuantity,options.grammarOffset)
  const lignes=banque.select(options.practice).slice(offset,offset+(grammarBatch?.length??banque.pool.defaults!.length))
  const consigne=<Consigne text={etape[1]}/>
  const numero=(i:number)=><b className="fle-num">{offset+i+1}.</b>
  const cle=(s:string)=>correction&&<b className="fd-key">{s}</b>
  const trait=(s:string,long=false)=><span className={long?'fp-line':'fp-gap'}>{cle(s)}</span>
  const phrase=(texte:string,reponse:string,contenu:ReactNode=trait(reponse))=>{
    const [avant,apres]=texte.split('…')
    const [nom,...suite]=(apres??'').trimStart().split(' ')
    return <>{avant}<span className="det-groupe">{contenu}{reponse.endsWith('’')?'':' '}{nom}</span>{suite.length?' '+suite.join(' '):''}</>
  }
  if(type==='aller'||type==='retour')return <section data-format={type==='aller'?33:34}>
    {consigne}
    <div className="va-lines">{lignes.map(([a,b],i)=><div className="va-row" key={i}>
      {numero(i)}<span>{a}</span><span className="va-write">{cle(b)}</span>
    </div>)}</div>
  </section>
  if(type==='ordre')return <section className="fle-training">{consigne}
    <div className="rcg">{lignes.map(([texte],i)=><div className="rcg-question" key={i}>
      {numero(i)}<div><Groupes phrase={texte} tokens={jetons(texte)} tirage={seed+offset+i} afficher={correction}/></div>
    </div>)}</div>
  </section>
  function tableau(entetes:string[],cellules:(ligne:string[])=>ReactNode){
    return <table><thead><tr>{entetes.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{lignes.map((ligne,i)=><tr key={i}>{cellules(ligne)}</tr>)}</tbody></table>
  }
  function question([a,b,c,d]:string[],i:number){
    if(type==='choix'){
      const rng=createRng(seed+id+offset+i)
      const choix=shuffle(rng,[b,...shuffle(rng,lecon.formes.filter(f=>f!==b)).slice(0,2)])
      return phrase(a,b,<span className="fd-verb-choices fp-choices">{choix.map((mot,k)=>
        <span key={mot}>{k?' / ':''}{correction&&mot===b?cle(mot):mot}</span>)}</span>)
    }
    if(type==='indice')return <><b className="fp-hint">{c}</b> {phrase(a,b)}</>
    if(type==='remplacer')return <span className="fp-columns">
      <span>{phrase(a,b,<b className="fp-article">{b}</b>)}</span><span>→ {phrase(c,d)}</span>
    </span>
    return <>{a}{type==='changer'&&<> → <b>{c}</b></>}{trait(b,true)}</>
  }
  function contenu(){
    if(type==='relier'){
      const droite=shuffle(createRng(seed+id+43),lignes)
      if(droite.length>1&&droite.every((v,i)=>v===lignes[i]))droite.push(droite.shift()!)
      return <div className="fp-connect">{lignes.map(([forme],i)=><div key={i}>
        {numero(i)}<span>{forme}</span><i/><span/><i/>
        <span>{droite[i][1]} {cle('('+String(lignes.indexOf(droite[i])+offset+1)+')')}</span>
      </div>)}</div>
    }
    if(type==='classer'){
      const colonnes=lecon.formes.map(f=>lignes.filter(([,v])=>v===f))
      return <>
        <div className="fd-word-choices fp-words">{shuffle(createRng(seed+id+14),lignes).map(([mot],i)=>
          <span key={i} className={mot.length>7?'fp-wide':undefined}>{mot}</span>)}</div>
        <table><thead><tr>{lecon.formes.map(f=><th key={f}>{cap(f)}</th>)}</tr></thead>
          <tbody>{Array.from({length:Math.max(...colonnes.map(c=>c.length))},(_,i)=><tr key={i}>
            {colonnes.map((col,k)=><td key={k}>{trait(col[i]?.[0]??'',true)}</td>)}
          </tr>)}</tbody>
        </table>
      </>
    }
    if(type==='genre')return <>
      <p className="fp-note"><b>M</b> = masculin · <b>F</b> = féminin · <b>S</b> = singulier · <b>P</b> = pluriel</p>
      {tableau(['Nom','M','F','S','P','Réponse'],([nom,f,g,n])=><>
        <td>{nom}</td>{['M','F','S','P'].map(code=><td key={code}><AnswerBox checked={correction&&(code===g||code===n)}/></td>)}
        <td>{phrase('…'+nom,f)}</td>
      </>)}
    </>
    if(type==='tableau')return tableau(titres!,([a,b])=><><td>{a}</td><td>{trait(b,true)}</td></>)
    if(type==='images')return <div className="fp-images">{lignes.map(([a,b,objet],i)=><div key={i}>
      {numero(i)}<img src={lecon.mots.find(m=>m.nom===objet)?.image} alt={objet}/><span>{phrase(a,b)}</span>
    </div>)}</div>
    return <>
      {exemple&&<p className="fp-example"><b>Exemple</b> · {exemple}</p>}
      {correction&&(type==='repondre'||type==='demander')&&<p className="fp-note">{etape[4]}</p>}
      <div className="fp-list">{lignes.map((ligne,i)=><div key={i}>{numero(i)}<div>{question(ligne,i)}</div></div>)}</div>
    </>
  }
  return <div className="fp det-a1" data-kind={type}>{consigne}{contenu()}</div>
}
