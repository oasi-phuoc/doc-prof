import type { ReactNode } from 'react'
import './personal-grammar.css'

const fle='/lib/images/grammaire/fle/'
const gestures='/lib/images/grammaire/falc/etre/'
const jobsFolder=fle+'identite/'
const countries='/lib/images/vocabulaire/pays/'

type Example = [left:ReactNode,right:ReactNode]
type Comparison = [before:ReactNode,after:ReactNode]

export function Scene({src,alt,children}:{src:string,alt:string,children:ReactNode}) {
  return <div className="fd-note fg-scene">
    <img src={src+'.webp'} alt={alt}/>
    <div>{children}</div>
  </div>
}

export function Forms({head,rows}:{head:[string,string],rows:Example[]}) {
  return <section>
    <h3>Les expressions à mémoriser</h3>
    <table className="fg-forms">
      <thead><tr>{head.map(s=><th key={s} scope="col">{s}</th>)}</tr></thead>
      <tbody>{rows.map(([left,right],i)=><tr key={i}>
        <th scope="row">{left}</th><td>{right}</td>
      </tr>)}</tbody>
    </table>
  </section>
}

// Les deux exemples restent côte à côte. Le gras signale aussi le changement
// sur une photocopie en noir et blanc.
export function Change({title,rule,rows}:{title:string,rule:ReactNode,rows:Comparison[]}) {
  return <section className="fg-change">
    <h3>{title}</h3>
    <p>{rule}</p>
    {rows.map(([before,after],i)=><div key={i}>
      <span>{before}</span><span aria-hidden="true">→</span><span>{after}</span>
    </div>)}
  </section>
}

export function Remember({children}:{children:ReactNode}) {
  return <div className="fd-note fg-remember"><h3>Je retiens</h3>{children}</div>
}

function Subjects({index}:{index:number}) {
  if (index===0) return <>
    <h2>Je parle de moi ou des autres</h2>
    <Scene src={fle+'etre-rencontre'} alt="Une femme se présente à un homme.">
      <p>– <b>Je</b> suis Léa. Et toi ?</p>
      <p>– <b>Je</b> suis Karim.</p>
      <p>– <b>Tu</b> es dans ma classe ?</p>
    </Scene>
    <Forms head={['La personne','Le pronom sujet']} rows={[
      ['Moi',<><b>Je</b> parle français.</>],
      ['Toi, mon ami',<><b>Tu</b> parles français.</>],
      ['Karim',<><b>Il</b> parle français.</>],
      ['Léa',<><b>Elle</b> parle français.</>],
      ['Karim et moi, à l’oral',<><b>On</b> parle français.</>],
      ['Karim et moi',<><b>Nous</b> parlons français.</>],
      ['Toi et Léa',<><b>Vous</b> parlez français.</>],
      ['Karim et Léa',<><b>Ils</b> parlent français.</>],
      ['Léa et Sara',<><b>Elles</b> parlent français.</>],
    ]}/>
    <Remember>Le <b>sujet</b> indique qui fait l’action.<br/>Un <b>pronom</b> peut remplacer un prénom.</Remember>
  </>
  return <>
    <h2>Je choisis le pronom sujet</h2>
    <Scene src={gestures+'il-elle-on'} alt="Une main montre une femme.">
      <p>Voici Sara. <b>Elle</b> arrive.</p>
      <p>« Elle » remplace « Sara ».</p>
      <p>Le pronom se place avant le verbe.</p>
    </Scene>
    <Change title="Je parle d’une personne ou d’un groupe" rule="Le verbe change avec le sujet." rows={[
      ['Sara arrive.',<><b>Elle</b> arrive.</>],
      ['Karim et Sami arrivent.',<><b>Ils</b> arrivent.</>],
      ['Karim et Sara arrivent.',<><b>Ils</b> arrivent.</>],
      ['Sara et Léa arrivent.',<><b>Elles</b> arrivent.</>],
    ]}/>
    <Change title="Je fais partie du groupe" rule="À l’oral, « on » remplace souvent « nous »." rows={[
      ['Sara et moi',<>Nous <b>sommes</b> ici.</>],
      ['Nous sommes ici.',<>On <b>est</b> ici.</>],
    ]}/>
    <Change title="Je parle à quelqu’un" rule="Je peux dire « vous » à une seule personne." rows={[
      ['À un ami',<>Sami, <b>tu</b> viens ?</>],
      ['Par politesse',<>Madame, <b>vous</b> venez ?</>],
      ['À plusieurs personnes',<>Les amis, <b>vous</b> venez ?</>],
    ]}/>
    <Remember>Devant une voyelle ou un h muet, <b>je</b> devient <b>j’</b>.<br/><b>J’</b>arrive à 8 heures.　<b>J’</b>habite à Sion.</Remember>
  </>
}

function Verb({avoir,index}:{avoir:boolean,index:number}) {
  if (index===0) return <>
    <h2>Le verbe {avoir?'avoir':'être'} au présent</h2>
    {avoir ? <Scene src={fle+'a1-l01-2-decouverte'} alt="Un homme tend un stylo à une femme.">
      <p>– Tu <b>as</b> un stylo ?</p>
      <p>– Oui, j’<b>ai</b> un stylo bleu.</p>
      <p>– Merci, Karim !</p>
    </Scene> : <Scene src={fle+'a1-l01-1-decouverte'} alt="Léa et Karim se présentent en classe.">
      <p>– Bonjour ! Je <b>suis</b> Léa.</p>
      <p>– Bonjour Léa ! Je <b>suis</b> Karim.</p>
      <p>– Tu <b>es</b> étudiant ?</p>
      <p>– Oui, je <b>suis</b> étudiant.</p>
    </Scene>}
    <Forms head={['Sujet et verbe','Exemple']} rows={avoir ? [
      [<>J’<b>ai</b></>,<>J’<b>ai</b> un stylo.</>],
      [<>Tu <b>as</b></>,<>Tu <b>as</b> une clé ?</>],
      [<>Il / Elle / On <b>a</b></>,<>Elle <b>a</b> 20 ans.</>],
      [<>Nous <b>avons</b></>,<>Nous <b>avons</b> un cours.</>],
      [<>Vous <b>avez</b></>,<>Vous <b>avez</b> rendez-vous ?</>],
      [<>Ils / Elles <b>ont</b></>,<>Ils <b>ont</b> besoin d’aide.</>],
    ] : [
      [<>Je <b>suis</b></>,<>Je <b>suis</b> Léa.</>],
      [<>Tu <b>es</b></>,<>Tu <b>es</b> en classe ?</>],
      [<>Il / Elle / On <b>est</b></>,<>Elle <b>est</b> suisse.</>],
      [<>Nous <b>sommes</b></>,<>Nous <b>sommes</b> amis.</>],
      [<>Vous <b>êtes</b></>,<>Vous <b>êtes</b> professeur ?</>],
      [<>Ils / Elles <b>sont</b></>,<>Elles <b>sont</b> à l’école.</>],
    ]}/>
    <Remember>Le sujet change. La forme du verbe change.<br/>
      {avoir ? <>Karim <b>a</b> un badge.　Léa et Karim <b>ont</b> un badge.</>
        : <>Léa <b>est</b> ici.　Léa et Karim <b>sont</b> ici.</>}
    </Remember>
  </>
  return avoir ? <>
    <h2>Quand utiliser « avoir » ?</h2>
    <Scene src={fle+'a1-l01-2-usage-2'} alt="Les deux adultes montrent leur badge.">
      <p>– Vous <b>avez</b> un badge ?</p>
      <p>– Oui, nous <b>avons</b> un badge.</p>
      <p>À l’oral, on dit aussi « On <b>a</b> un badge. »</p>
    </Scene>
    <Change title="Je dis ce que j’ai" rule="« Avoir » sert aussi à dire mon âge." rows={[
      ['Un objet',<>J’<b>ai</b> une clé.</>],
      ['Mon âge',<>J’<b>ai</b> 20 ans.</>],
      ['Un besoin',<>J’<b>ai</b> besoin d’aide.</>],
      ['Une sensation',<>J’<b>ai</b> froid.</>],
    ]}/>
    <Change title="Je raccourcis « je »" rule="Le mot « ai » commence par une voyelle." rows={[
      ['Je + ai',<>J’<b>ai</b> un vélo.</>],
      ['Tu + as',<>Tu <b>as</b> un vélo.</>],
    ]}/>
    <Change title="Je réponds par « non »" rule="Après « pas », un ou une devient souvent de." rows={[
      ['J’ai un badge.',<>Je <b>n’ai pas de</b> badge.</>],
      ['Elle a une clé.',<>Elle <b>n’a pas de</b> clé.</>],
    ]}/>
    <Remember>Mon métier. Je <b>suis</b> mécanicien.<br/>Mon outil. J’<b>ai</b> une clé.</Remember>
  </> : <>
    <h2>Quand utiliser « être » ?</h2>
    <div className="fg-uses">
      <figure><img src={fle+'sara-couturiere.webp'} alt="Une couturière travaille."/><figcaption>Qui es-tu ?<br/>Je <b>suis</b> couturière.</figcaption></figure>
      <figure><img src={fle+'gare-train-quai.webp'} alt="Un homme sur le quai, près du train."/><figcaption>Tu es où ?<br/>Je <b>suis</b> à la gare.</figcaption></figure>
      <figure><img src={fle+'sara-contente.webp'} alt="Une femme sourit."/><figcaption>Tu vas bien ?<br/>Je <b>suis</b> contente.</figcaption></figure>
    </div>
    <Change title="Je change le sujet" rule="Le verbe change avec la personne." rows={[
      ['Je suis en classe.',<>Tu <b>es</b> en classe.</>],
      ['Il est à la gare.',<>Ils <b>sont</b> à la gare.</>],
      ['Nous sommes amis.',<>On <b>est</b> amis.</>],
    ]}/>
    <Change title="Je réponds par « non »" rule="Devant une voyelle, « ne » devient « n’ »." rows={[
      ['Je suis en retard.',<>Je <b>ne suis pas</b> en retard.</>],
      ['Elle est ici.',<>Elle <b>n’est pas</b> ici.</>],
    ]}/>
    <section><h3>À l’oral</h3>
      <p>J’écris « tu <b>es</b> » et « il <b>est</b> ».</p>
      <p>« Es » et « est » ont le même son.</p>
      <p>Dans « vous <b>êtes</b> », on entend le son « z ».</p>
    </section>
    <Remember>Pour mon âge, j’utilise <b>avoir</b>.<br/>J’<b>ai</b> 20 ans. Je <b>suis</b> étudiant.</Remember>
  </>
}

function Nationalities({index}:{index:number}) {
  if (index===0) return <>
    <h2>Les adjectifs de nationalité</h2>
    <Scene src={countries+'italie'} alt="L’Italie aux couleurs de son drapeau.">
      <p>– Quelle est ta nationalité ?</p>
      <p>– Je suis <b>italienne</b>. Et toi ?</p>
      <p>– Moi aussi, je suis <b>italien</b>.</p>
    </Scene>
    <Forms head={['Masculin','Féminin']} rows={[
      [<>Il est <b>suisse</b>.</>,<>Elle est <b>suisse</b>.</>],
      [<>Il est <b>français</b>.</>,<>Elle est <b>française</b>.</>],
      [<>Il est <b>allemand</b>.</>,<>Elle est <b>allemande</b>.</>],
      [<>Il est <b>italien</b>.</>,<>Elle est <b>italienne</b>.</>],
      [<>Il est <b>autrichien</b>.</>,<>Elle est <b>autrichienne</b>.</>],
      [<>Il est <b>liechtensteinois</b>.</>,<>Elle est <b>liechtensteinoise</b>.</>],
    ]}/>
    <Remember>Il est <b>italien</b>. Elle est <b>italienne</b>.<br/>
      Les <b>adjectifs</b> de nationalité commencent par une <b>minuscule</b>.</Remember>
  </>
  return <>
    <h2>J’accorde la nationalité</h2>
    <Scene src={countries+'ukraine'} alt="L’Ukraine aux couleurs de son drapeau.">
      <p>Mon pays, c’est <b>l’Ukraine</b>.</p>
      <p>Il est ukrain<b>ien</b>. Elle est ukrain<b>ienne</b>.</p>
      <p>La fin peut changer au féminin.</p>
    </Scene>
    <Change title="Du masculin au féminin" rule="Souvent, j’ajoute un e." rows={[
      ['afghan',<>afghan<b>e</b></>],
      ['marocain',<>marocain<b>e</b></>],
      [<>syr<b>ien</b></>,<>syr<b>ienne</b></>],
      [<>tur<b>c</b></>,<>tur<b>que</b></>],
    ]}/>
    <Change title="Le mot se termine déjà par e" rule="Ici, le mot reste le même." rows={[
      ['Il est suisse.',<>Elle est <b>suisse</b>.</>],
      ['Il est russe.',<>Elle est <b>russe</b>.</>],
    ]}/>
    <Change title="Du singulier au pluriel" rule="Pour plusieurs personnes, j’ajoute souvent un s." rows={[
      ['Elle est italienne.',<>Elles sont italienne<b>s</b>.</>],
      ['Il est français.',<>Ils sont françai<b>s</b>.</>],
    ]}/>
    <Remember>L’adjectif commence par une minuscule. Elle est <b>italienne</b>.<br/>
      Le nom prend une majuscule. C’est une <b>Italienne</b>.</Remember>
  </>
}

function Jobs({index}:{index:number}) {
  if (index===0) return <>
    <h2>Les noms de métiers</h2>
    <Scene src={fle+'sara-couturiere'} alt="Une couturière utilise une machine à coudre.">
      <p>– Quel est ton métier ?</p>
      <p>– Je suis <b>couturière</b>.</p>
      <p>Je fais des vêtements.</p>
    </Scene>
    <Forms head={['Masculin','Féminin']} rows={[
      ['un mécanicien',<>une mécanic<b>ienne</b></>],
      ['un infirmier',<>une infirm<b>ière</b></>],
      ['un vendeur',<>une vend<b>euse</b></>],
      ['un conducteur',<>une conduc<b>trice</b></>],
      ['un employé',<>une employé<b>e</b></>],
      ['un dentiste',<><b>une</b> dentiste</>],
    ]}/>
    <Remember>Le petit mot devant le métier indique le <b>genre</b>.<br/>
      Au masculin, je dis <b>un</b>. Au féminin, je dis <b>une</b>.</Remember>
  </>
  return <>
    <h2>Je présente un métier</h2>
    <div className="fg-uses fg-pair">
      <figure><img src={fle+'vocabulaire/metier-infirmier.webp'} alt="Un infirmier prend la tension d’un homme."/><figcaption>Il est infirm<b>ier</b>.</figcaption></figure>
      <figure><img src={jobsFolder+'mila.webp'} alt="Une infirmière prend la tension d’un homme."/><figcaption>Elle est infirm<b>ière</b>.</figcaption></figure>
    </div>
    <Change title="Je dis le métier" rule="Après « c’est », je garde un ou une." rows={[
      ['C’est un infirmier.',<>Il est <b>infirmier</b>.</>],
      ['C’est une infirmière.',<>Elle est <b>infirmière</b>.</>],
    ]}/>
    <Change title="Je regarde la fin du mot" rule="La fin change souvent au féminin." rows={[
      [<>un employ<b>é</b></>,<>une employ<b>ée</b></>],
      [<>un infirm<b>ier</b></>,<>une infirm<b>ière</b></>],
      [<>un mécanic<b>ien</b></>,<>une mécanic<b>ienne</b></>],
      [<>un vend<b>eur</b></>,<>une vend<b>euse</b></>],
      [<>un conduc<b>teur</b></>,<>une conduc<b>trice</b></>],
    ]}/>
    <Change title="Je parle de plusieurs personnes" rule="Au pluriel, je mets souvent un s." rows={[
      ['Elle est vendeuse.',<>Elles sont vendeuse<b>s</b>.</>],
      ['Il est infirmier.',<>Ils sont infirmier<b>s</b>.</>],
    ]}/>
    <Remember>Certains noms restent les mêmes.<br/>C’est <b>un</b> dentiste.　C’est <b>une</b> dentiste.</Remember>
  </>
}

export function PersonalGrammar({jobs,verb,index}:{jobs:boolean,verb?:boolean,index:number}) {
  return <div className="fg-lesson" data-page={index+1}>
    {verb ? <Verb avoir={jobs} index={index}/> : jobs ? <Jobs index={index}/> : <Nationalities index={index}/>}
  </div>
}

export function SubjectTheory({index}:{index:number}) {
  return <div className="fg-lesson" data-page={index+1}><Subjects index={index}/></div>
}
