import { Progress } from './Progress'
import { greetingWords } from '../salutations'
import { titles } from './catalogue'
import { lessons } from './salutations'
import { ateliers } from './atelier'
import { GreetingPlan } from './GreetingPlan'
import './greetings.css'

type Props = {id:keyof typeof lessons, index:number, correction:boolean}
const headings = ['Je découvre la situation','Je choisis mon objectif','J’écoute le dialogue','Je lis le document',
  'Je choisis entre tu et vous','Je prépare mon message','Je retrouve le dialogue','Je prépare le dialogue',
  'Je joue la situation','Je me débrouille seul']
const letters='ABCD'

export function GreetingSheet({id,index,correction}:Props) {
  const s=lessons[id], a=ateliers[id]
  if (index>=10) return <GreetingPlan id={id} page={index-9}/>
  const path='/lib/images/fle/fide/'+id+'-'
  const scene = (n:number)=><img src={path+n+'.webp'} alt={s.scenes[n-1]}/>
  const lexicon=a.lexicon.map(word=>greetingWords.find(w=>w.word===word)!)
  const line=(answer='',count=1)=>correction && answer
    ? <div className="fd-key gs-answer">{answer}</div>
    : <div>{Array.from({length:count},(_,i)=><div key={i} className="fle-line"/>)}</div>
  const questions=(rows:string[][],start=1)=>rows.map(([q,answer],i)=>
    <section key={q}><b className="fle-num">{i+start}. </b>{q}{line(answer)}</section>)
  const key=(text:string)=>correction && <span className="fd-key">{text}</span>
  return <article className="fle-activity fle-dossier gs" lang="fr">
    <header><b>{index ? titles[id] : 'Les salutations · Mise en situation'}</b><span>{correction && 'Corrigé · '}{index+1} / 10</span></header>
    <h2>{headings[index]}</h2>
    {index===0 && <>
      <p className="fd-note">{s.start}</p>
      <p><b className="fle-num">1. </b>Observez les quatre images. Numérotez-les de 1 à 4.</p>
      <div className="gs-grid">{s.order.map(n=><figure key={n}>{scene(n)}
        <figcaption>{correction ? n+' · '+s.scenes[n-1] : 'N° ……'}</figcaption></figure>)}</div>
      <section><h3>2. À trois, racontez l’histoire.</h3>
        <p>Utilisez « d’abord », « puis », « ensuite » et « enfin ». Quel détail vous aide à trouver la première image ?</p>
        {line('Exemple · '+s.scenes.join(' '))}</section>
    </>}
    {index===1 && <>
      <section><h3>1. Ce que je sais déjà faire</h3><p>Cochez ce que vous savez faire. Entourez votre priorité.</p>
        {s.goals.map(g=><p key={g}>☐　{g}</p>)}</section>
      <section><h3>2. Notre objectif</h3>Comparez vos choix à deux. Complétez « Je veux apprendre à… ».
        {line('Exemple · Je veux apprendre à '+s.objective)}</section>
      <section><h3>3. Les mots utiles</h3>Écrivez un mot ou une expression sous chaque image.</section>
      <div className="fd-note">{[2,0,3,1].map(i=>a.lexicon[i]).join('　·　')}</div>
      <div className="gs-words">{lexicon.map(({image,word},i)=><figure key={word}>
        <img src={image} alt={correction?word:'Illustration '+letters[i]}/><figcaption>{letters[i]}　{correction?word:'…………'}</figcaption></figure>)}</div>
      <section><h3>4. Quelle image convient ?</h3>Écrivez la lettre. Faites deviner un mot à votre partenaire.
        {[1,3,0,2].map(i=><p key={i}><b className="fd-key">{correction?letters[i]:'…'}</b>　{lexicon[i].clue}</p>)}</section>
    </>}
    {index===2 && <>
      <div className="fd-media">{scene(s.listenImage)}<div>
        <p><b>Première écoute.</b> Répondez aux questions 1 et 2.</p>
        <p><b>Deuxième écoute.</b> Notez les détails pour les questions 3 à 5.</p></div></div>
      {questions([...s.listen,a.detail])}
      <section><h3>6. Les mots à l’oreille</h3>Écoutez trois expressions. Entourez ce que vous entendez.</section>
      <p className="fd-note">{a.sounds.map(([choices,answer])=>correction?answer:choices).join('　·　')}</p>
      <section><h3>7. Un doute ?</h3>À deux, changez un mot. Vérifiez avec « Vous avez dit… ? ».</section>
    </>}
    {index===3 && <>
      <p>Soulignez les mots qui vous aident à répondre.</p>
      <div className="fd-note">{s.reading}</div>
      {questions(s.read)}
      <section><h3>5. À deux</h3>{a.readingTask[0]}{line(a.readingTask[1],2)}</section>
    </>}
    {index===4 && <>
      <h3>1. Notion de grammaire · Tu ou vous ?</h3>
      <p className="fd-note">{a.rule}</p>
      <p>Réécrivez chaque phrase avec « tu » ou « vous ».</p>
      {questions(a.practice)}
      <section><h3>2. Je change de personne</h3>{a.switch[0]}{line(a.switch[1],2)}</section>
      <section><h3>3. À deux</h3>Répétez le dialogue à deux voix. Changez de personne et adaptez la question. Écrivez une phrase entendue.
        {line('Exemple · '+a.practice[0][1],2)}</section>
    </>}
    {index===5 && <>
      <section><h3>1. Un message à corriger</h3>Relisez la feuille 4. Barrez les erreurs et corrigez le message.</section>
      <div className="fd-note">{a.draft[0]}</div>
      {line('Exemple · '+a.draft[1],2)}
      <h3>2. Les informations utiles</h3>
      {a.notes.map(([q,r])=><div key={q} className="gs-note"><b>{q}</b>{line(r)}</div>)}
      <section><h3>3. Mon message</h3>{s.write}{line('Exemple · '+s.model,4)}</section>
      <section><h3>4. À deux</h3>Échangez vos messages. Retrouvez les trois informations. Signalez ce qui manque.</section>
    </>}
    {index===6 && <>
      <section><h3>1. Qui parle en premier ?</h3>Numérotez les trois répliques. Soulignez les mots de politesse.</section>
      {a.order.map(n=><p className="fd-note" key={n}>{correction?n:'…'}　{a.exchange[n-1][1]}</p>)}
      <section><h3>2. Qui dit quoi ?</h3>Dans l’ordre du dialogue, écrivez le nom de chaque personne. Lisez à deux voix.
        {line(a.exchange.map(([name])=>name).join(' → '),2)}</section>
      <section><h3>3. Une autre réponse</h3>Changez la deuxième réplique. Adaptez la fin du dialogue.
        {line(a.alternative,3)}</section>
      <section><h3>4. Sans regarder la feuille</h3>Cachez la feuille. Écoutez votre partenaire et répondez. Inversez les rôles.</section>
    </>}
    {index===7 && <>
      <div className="fd-note">{s.words.join('　·　')}<br/>{s.help}</div>
      <p><b>Que dites-vous ?</b> Écrivez une phrase par situation. {key('Exemples possibles')}</p>
      {questions([...s.forms,a.more])}
      <section><h3>5. Vérifiez une information.</h3>{a.mistake[0]}{line(a.mistake[1],2)}</section>
      <section><h3>6. Entraînez-vous à deux.</h3>Cachez les phrases. {s.focus} Inversez les rôles. Notez une formule utile.
        {line(s.words[0])}</section>
    </>}
    {index===8 && <>
      <p>Découpez les cartes. Lisez seulement votre rôle. La personne qui observe garde l’imprévu pour le deuxième tour.</p>
      {[...s.roles,'Écoutez sans interrompre. '+s.check+' Notez une phrase réussie.'].map((role,i)=>
        <section className="gs-card" key={role}>
          <div><img src={path+'abc'[i]+'.webp'} alt={a.cards[i]}/>
            {id==='ecole' && i===1 && <img src={path+'sam.webp'} alt="Sam"/>}</div>
          <div><h3>Carte {letters[i]} · {a.cards[i]}</h3>{role}{i===2 && line(s.forms[0][1])}</div>
        </section>)}
      <section><h3>Deuxième tour · Imprévu à donner à {a.twistFor}</h3>{s.twist}
        {correction && line('Exemple · '+s.outcome)}</section>
      <p><b>Changez de rôle.</b> Rejouez sans lire. Chacun joue au moins une fois le rôle A.</p>
    </>}
    {index===9 && <>
      <div className="fd-media"><img src={path+'transfert.webp'} alt={s.transfer}/><p>{s.transfer}</p></div>
      <section><h3>1. Une nouvelle situation</h3>Jouez sans modèle. Écrivez ensuite ce que vous avez dit.
        {line('Exemple · '+s.example,3)}</section>
      <section><h3>2. Mes progrès</h3>Reprenez vos choix de la feuille 2. Cochez une case par ligne.</section>
      <Progress goals={s.goals}/>
      <section><h3>3. Dans mon quartier</h3>{s.field}{line('',2)}</section>
      <div>La prochaine fois, je vais…{line()}</div>
    </>}
  </article>
}
