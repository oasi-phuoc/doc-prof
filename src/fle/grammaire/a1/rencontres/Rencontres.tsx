import { familyTrainingBank } from '../../famille'
import { situationPractice } from '../../practice-bank'
import { Arbre, Gattegno, OrdreFamille } from './Supports'
import { AnswerBox } from '../../../AnswerBox'
import { Consigne } from '../../../entrainement/Consigne'
import type { Face } from '../../../dossier/parcours'
import { rencontres } from './modeles'
import { pratiqueRencontres } from './banque'
import { Blanc, Carte, Entourer, Ligne, Relier } from '../../supports/Reponses'
import { mélange, type Cas } from './principes'
import './rencontres.css'

const exemples:Record<number,string>={
  1004:'Qui / ? / tu / es → Qui es-tu ?',
  1009:'Léo (il) dit bonjour. → Il dit bonjour.',
  1013:'Quel / numéro / ? / est / ton → Quel est ton numéro ?',
  1014:'Ville · Sion. Où habitez-vous ? → J’habite à Sion.',
  1015:'Je parle grec. → Quelle langue parlez-vous ?',
  1018:'Lucas · départ Italie → Lucas vient d’Italie.',
  1022:'Léa est malienne. Marie est malienne. → Léa et Marie sont maliennes.',
  1023:'Départ Chine · luxembourgeois → Je viens de Chine. Je suis luxembourgeois.',
  1025:'Elle est fleuriste. → C’est une fleuriste.',
  1030:'Dentiste → Elle soigne les dents. Elle a un miroir.',
  1058:'Léo est marié à Mia. → Ils sont mariés.',
  1059:'Luc · mariage · Nina → Luc est marié à Nina.',
  1067:'Eva est la mère de Nora. → Nora est la fille d’Eva.',
  1070:'Léo et Nina sont en couple.',
}

function Exercice({id,cas,tirage,correction:ok}:{id:number,cas:Cas,tirage:number,correction:boolean}) {
  const [a,b,c,d,e,f,g,h]=cas.valeurs
  const images=cas.images??[]
  const ligne=(reponse:string)=><Ligne reponse={reponse} afficher={ok}/>
  const blanc=(texte:string,reponse:string,autre?:string,long=false)=>
    <Blanc texte={texte} reponses={autre?[reponse,autre]:[reponse]} afficher={ok} long={long}/>
  const choix=(texte:string,reponse:string,mots:string[])=>
    <Entourer texte={texte} reponse={reponse} choix={mots} afficher={ok}/>
  const image=(i:number,alt:string)=><img src={images[i]} alt={alt}/>
  const portrait=(i:number,nom:string)=><div className="rcg-portrait">{image(i,'Portrait de '+nom)}<span>{nom}</span></div>
  const associer=(paires:Parameters<typeof Relier>[0]['paires'])=><Relier paires={paires} afficher={ok} tirage={tirage}/>
  const groupes=<Gattegno ligne={cas} tirage={tirage} afficher={ok} arbre={id===1066}/>
  switch(id){
    case 1001:return <div className="rcg-duo">
      {[[a,b],[c,d]].map(([titre,q],i)=><Carte key={i}>
        {image(i,titre)}<b>{titre}</b>
        <div>{i?'Salut ! ':'Bonjour ! '}{ok?<u className="fd-key">{q}</u>:q}</div>
        <div>– {e}</div>
      </Carte>)}
    </div>
    case 1003:return associer([[portrait(0,a),b],[portrait(1,c),d]])
    case 1004:case 1013:return groupes
    case 1005:case 1006:return <div className={id===1005?'rcg-face':'rcg-scene'}>
      {image(0,a)}<div><b>{a}</b>{blanc('– '+c,b)}{blanc('– '+d,b)}</div>
    </div>
    case 1007:return <div className="rcg-repere"><b>{a}</b>{choix(c,b,[d,e,f])}</div>
    case 1008:return <div className="rcg-sujets">{portrait(0,a)}{portrait(1,c)}{blanc(d,b)}</div>
    case 1009:case 1025:case 1059:case 1065:return <>{a}{ligne(b)}</>
    case 1010:return <><Carte>{a}</Carte>{choix(c,b,[d,e,f])}{ligne(c.replace('…',b))}</>
    case 1011:return ok?<div>
      <b className="fd-circled">{b}</b> <u className="fd-key">{c}</u>{a.slice(b.length+c.length+1)}
    </div>:<div>{a}</div>
    case 1012:return <>
      <div className="rcg-banque">{mélange(tirage,[b,d]).map(s=><span key={s}>{s}</span>)}</div>
      {blanc(a,b,undefined,true)}{blanc(c,d,undefined,true)}
    </>
    case 1014:return <div className="rcg-repere">
      <Carte><div>{a}</div><div>{c}</div></Carte>
      <div>{e}{ligne(b)}{f}{ligne(d)}</div>
    </div>
    case 1015:return <>
      <Carte>{a}<div>{c} <span className="rcg-vide"/></div></Carte>
      <div>Réponse · « {d} »</div>{ligne(b)}
    </>
    case 1016:case 1017:return <div className="rcg-face">
      {image(0,'Drapeau · '+c)}<div>
        <b>{c}{id===1017?' → '+d:''}</b>
        {id===1016?choix(a.replace('…','… '),b,['de','du','d’']):blanc(a,b)}
      </div>
    </div>
    case 1018:return <div className="rcg-face">{image(0,'Portrait de '+a)}<div>
      <b>{a}</b> · Départ {c}{ligne(b)}
    </div></div>
    case 1019:case 1027:return <>{choix(a,b,[c,d,e])}{ligne(a.replace('…',b))}</>
    case 1020:return <><b>{a}</b><div className="rcg-images">
      {images.map((src,i)=><div key={src}>{image(i,'Scène '+('ABC'[i]))}
        <div>{'ABC'[i]} <AnswerBox checked={ok&&b==='ABC'[i]}/></div>
      </div>)}
    </div></>
    case 1021:return <><Carte>{a}</Carte>{blanc(c,b,undefined,true)}</>
    case 1022:case 1026:return <>
      <div className="rcg-duo"><Carte>{a}</Carte><Carte>{c}</Carte></div>
      {id===1022?ligne(b):blanc(d,b,undefined,true)}
    </>
    case 1023:return <><Carte><b>{a}</b><div>Départ · {c}</div><div>Nationalité · {e}</div></Carte>
      {ligne(b)}{ligne(d)}
    </>
    case 1024:return <div className="rcg-face">{image(0,a)}<div>
      <Carte>{a}</Carte>{choix(c,b,[d,e])}
    </div></div>
    case 1028:return <div className="rcg-face">{image(0,'Au travail')}{blanc(a,b)}</div>
    case 1029:return <div className="rcg-scene">{image(0,'La personne au travail et son matériel')}{blanc(a,b)}{blanc(c,d)}</div>
    case 1030:return <div className="rcg-repere">
      <Carte>{image(0,a)}<b>{a}</b><div>{c}</div><div>{e}</div></Carte>
      <div>{ligne(b)}{ligne(d)}</div>
    </div>
    case 1052:return associer([[a,b],[c,d]])
    case 1053:return choix(a,b,['à','de'])
    case 1054:return <>{blanc(a,b)}{blanc(c,d)}{blanc(e,f)}</>
    case 1055:return <>{blanc(a,b)}{blanc(c,d)}</>
    case 1056:return <>
      {[a,c,d].map((phrase,i)=><div key={i}><AnswerBox checked={ok&&b==='ABC'[i]}/> {'ABC'[i]}. {phrase}</div>)}
      {ok&&<b className="fd-key">{b}. {e}</b>}
    </>
    case 1057:return <><Carte>{a}</Carte><div>Légende · {c} ({d})</div>{ligne(b)}</>
    case 1058:return <>
      <div className="rcg-sujets">{portrait(0,c)}{portrait(1,d)}<span>{a}</span></div>
      {ligne(b)}
    </>
    case 1060:return <><div className="rcg-duo"><Carte>{a}</Carte><Carte>{c}</Carte></div>{ligne(b)}{ligne(d)}</>
    case 1061:return <><Arbre parent={d} autre={e} lien="fratrie" enfants={[f,g]} branche={1}/>{blanc(a,b,c)}</>
    case 1062:return <Carte>{a}{blanc(c,b,undefined,true)}</Carte>
    case 1063:return <><Carte>{a}</Carte>{associer([[b,c],[d,e],[f,g]])}</>
    case 1064:return blanc(a,b,c)
    case 1066:return <><Arbre parent={b+(d==='le père'?' (il)':' (elle)')} enfants={[c]}/>{groupes}</>
    case 1067:return <>{a} <b>{c}</b>{ligne(b)}</>
    case 1068:return <>
      <div className="rcg-mariage"><span>{e}</span><small>enfant</small><div><span>{f}</span><small>mariage</small><span>{g}</span></div></div>
      {blanc(a,b,undefined,true)}{blanc(c,d,undefined,true)}
    </>
    case 1069:return <>
      <Carte>Enfant · {e}</Carte><div className="rcg-duo">{portrait(0,a)}{portrait(1,c)}</div>
      {ligne(b)}{ligne(d)}
    </>
    case 1070:return <>
      <Arbre parent={a} autre={c} lien="fratrie" enfants={[e+' · '+h]}/>
      <Carte>Couple · {a} et {d}</Carte>
      {[b,cas.valeurs[8],cas.valeurs[9],f,g].map((s,i)=>
        <div key={i}>{i===3?'Question':i===4?'Réponse':null}{ligne(s)}</div>)}
    </>
  }
}

// La suite d’une fiche ne retire aucun élève du tirage et ne renumérote
// jamais les groupes d’un exercice. Les mots d’aide sont répétés sur la suite.
export function Rencontres({face,correction}:{face:Face,correction:boolean}) {
  const {unit,options,grammarBatch}=face
  const id=face.session!.tasks[0].id
  const [,consigne,initial,,critere]=rencontres[unit][id]
  const {draw=0,training,practice}=options
  const {offset,length}=grammarBatch??{offset:0,length:training?.quantity??initial}
  const lignes=pratiqueRencontres(unit,id,draw,training?.quantity).select(practice).slice(offset,offset+length)
  const numero=(i:number)=><b className="fle-num">{offset+i+1}.</b>
  return <article className="fle-activity fle-dossier fle-training" lang="fr" data-unit={unit} data-step="grammaire">
    <section data-format={id}>
      <Consigne text={consigne}/>
      <div className="rcg" data-atelier={id}>
        {!offset&&exemples[id]&&<div className="ft-model"><b>Exemple</b> · {exemples[id]}</div>}
        {id===1054&&<div className="rcg-banque">{['à','de','avec'].map(mot=><span key={mot}>{mot}</span>)}</div>}
        {id===1002?<table>
          <thead><tr><th>Formule</th><th>Formel</th><th>Informel</th></tr></thead>
          <tbody>{lignes.map(({valeurs:[texte,registres],ref},i)=><tr key={ref} data-case={unit+'/'+id+'/'+ref}>
            <td>{numero(i)} {texte}</td>
            {['A','B'].map(code=><td key={code}><AnswerBox checked={correction&&registres.includes(code)}/></td>)}
          </tr>)}</tbody>
        </table>:lignes.map((cas,i)=><div className="rcg-question" key={cas.ref} data-case={unit+'/'+id+'/'+cas.ref}>
          {numero(i)}<div><Exercice id={id} cas={cas} tirage={draw+id*17+cas.ref*3917} correction={correction}/></div>
        </div>)}
        {correction&&<div className="fd-key">{critere}</div>}
      </div>
    </section>
  </article>
}

export function GroupesPossessifs({face,correction}:{face:Face,correction:boolean}){
  const {options,grammarBatch}=face
  const {draw=0,training,practice}=options
  const {offset,length}=grammarBatch??{offset:0,length:training?.quantity??7}
  const exercices=situationPractice(familyTrainingBank('mon',6),6,draw,training?.quantity,options.grammarOffset)
    .select(practice).slice(offset,offset+length)
  return <section className="fle-training">
    <Consigne text="Reconstituez chaque phrase. Respectez le premier mot."/>
    <div className="rcg" data-atelier="1051">{exercices.map(({id,full},i)=>
      <div className="rcg-question" key={id}>
        <b className="fle-num">{offset+i+1}.</b>
        <div><OrdreFamille phrase={full} tirage={draw+i+offset} afficher={correction}/></div>
      </div>)}
    </div>
  </section>
}
