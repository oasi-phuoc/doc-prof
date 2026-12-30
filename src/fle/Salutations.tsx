import { useContext } from 'react'
import { FleForms } from './comprehension/forms'
import { expressionPractice,exchangePractice,orderPractice,dialoguePractice } from './greeting-practice'
import { AnswerBox } from '@/fle/AnswerBox'
import { FleQuestions } from './comprehension/QuestionList'
import type { Picked } from './comprehension/questions'
import { Turn } from './enchante/Dialogue'
import { punctuate } from './entrainement/punctuation'
import { PHRASE_COLORS } from '@/francais/phrase-banks'
import { createRng, shuffle } from '@/math/rng'
import { registers as conversations, roleImage, exchangeCapacity, discussions, conversationPool } from './salutations-bank'
import { SubjectTheory } from './dossier/PersonalGrammar'
import { SubjectPractice } from './SubjectPractice'
import { greetingTheory, greetingWords, type GreetingPage } from './salutations'
import './salutations.css'
import { GrammarTheory, LessonObjectives } from './dossier/LessonSections'
import { WordCards } from './dossier/WordCards'
import { Consigne } from './entrainement/Consigne'
import { Lexicon } from './dossier/Lexicon'
import type { Face, Word } from './dossier/parcours'

export function GreetingSheet({face,words,lexiconHeading}:{face:Face;words:Word[];lexiconHeading?:React.ReactNode}) {
  if (face.part === 'lexique') return <Lexicon face={face} words={words} lexiconHeading={lexiconHeading}/>
  if (face.part === 'guide') return <>
    <h2>Les salutations</h2>
    <div className="fd-note"><h3>Objectif du sous-thème</h3><p>Saluer, demander des nouvelles et prendre congé. Adapter les mots et le pronom à la personne.</p></div>
    <section><h3>Situation de départ</h3>
      {conversations.map(c=><p key={c.title}>{c.title} ({c.register.toLowerCase()}) · « {c.hello} {c.question} »</p>)}
    </section>
    <section><h3>Préparation</h3><p>Prévoir les fiches, les images et les extraits audio. Garder cette page pour l’enseignant.</p></section>
    <div className="fd-table">{[
      ['10 min','Lire les expressions choisies. Repérer les formules d’arrivée et de départ. « Salut » convient pour arriver ou partir entre amis.'],
      ['10 min','Montrer un professeur, un ami, puis deux amis. Choisir « tu » ou « vous », puis remplacer les prénoms par des pronoms sujets.'],
      ['10 min','Écouter deux fois les extraits. Repérer les salutations, puis les personnes qui parlent.'],
      ['10 min','Lire les dialogues. Souligner la première salutation et entourer la formule de départ.'],
      ['15 min','Jouer les deux rencontres, puis inverser les rôles. Écrire un message à un ami et un autre au professeur.'],
      ['5 min','Faire le bilan. Rejouer une situation à revoir.'],
    ].map(([time,text],i)=><p key={i}><b>{time}</b><span>{text}</span></p>)}</div>
    <section><h3>Critères de réussite</h3><p>La formule convient au moment et à la personne. Le verbe correspond au pronom. Accepter toute réponse adaptée à la situation.</p></section>
  </>
  return <LessonObjectives goal="Je peux saluer une personne, demander de ses nouvelles et prendre congé."
    scene="Je rencontre mon professeur, puis mon ami Sami. Comment les saluer ?"
    check={['Je choisis les mots pour saluer et partir.', 'Je choisis entre « tu » et « vous ».',
      'Je reconnais une salutation à l’oral.', 'Je comprends un petit dialogue écrit.',
      'Je demande des nouvelles et je réponds.', 'J’écris un message à un ami ou à mon professeur.']}
    grammar="La politesse et les pronoms sujets." phrases={conversations.map(c=>[c.title,c.register.toLowerCase(),c.hello+' '+c.question])}/>
}

function Order({seed,correction,quantity,practice,offset}:{offset:number,practice?:Picked,seed:number,correction:boolean,quantity?:number}) {
  return <>
    <Consigne text="Remettez les mots dans l’ordre. Écrivez chaque phrase."/>
    <div className="gs-order">{orderPractice(seed).select(practice).slice(offset,offset+(quantity??7)).map(([answer,words],i)=>{
      const tokens=punctuate(answer,words.map(([text,category,joinBefore])=>({text,category,joinBefore})))
      const shuffled=shuffle(createRng(seed+offset+i),tokens)
      if(shuffled.every((t,j)=>t===tokens[j])) shuffled.reverse()
      return <div key={answer}><b className="fle-num">{offset+i+1}.</b>
        <div><div className="phrase-bubble-row">
          {shuffled.map(({text,category,joinBefore},j)=>{
            const fill=PHRASE_COLORS[category]
            return <span key={j} className="phrase-bubble" data-category={category}
              style={{backgroundColor:fill,borderColor:'color-mix(in srgb, '+fill+' 72%, #42516a)'}}>{joinBefore}{text}</span>
          })}
        </div><div className="fle-line">{correction && <b className="fd-key">{answer}</b>}</div></div>
      </div>
    })}</div>
  </>
}

function Compare({seed,correction,quantity,practice,offset}:{offset:number,practice?:Picked,seed:number,correction:boolean,quantity?:number}) {
  const support=useContext(FleForms)?.support
  return <>
    {!offset && support!=='after' && <>
    <Consigne text="Lisez les deux dialogues. Comparez les salutations."/>
    <div className="gs-pair">{conversations.map(c =>
      <section className="gs-panel" key={c.title}>
        <h3>{c.title}</h3>
        <img src={'/lib/images/grammaire/fle/salutations/'+c.image+'.webp'} alt={c.title}/>
        <Turn>{c.hello}<br/>{c.question}</Turn><Turn>{c.answer} {c.reply}</Turn>
        <Turn>Bien, merci !</Turn><Turn>{c.goodbye}</Turn>
      </section>)}</div>
    <Consigne text="Recopiez la première question et sa réponse."/>
    <div className="gs-copy">{conversations.map(c=>
      <section className="gs-panel" key={c.register}><h3>{c.register}</h3>
        <p>Question : <span>{correction && <b className="fd-key">{c.question}</b>}</span></p>
        <p>Réponse : <span>{correction && <b className="fd-key">{c.answer}</b>}</span></p>
      </section>)}</div>
    </>}
    {support!=='only' && <>
    <Consigne text="Cochez une ou deux cases par expression."/>
    <table className="gs-check"><thead><tr><th>Expression</th><th>Formel</th><th>Informel</th></tr></thead>
      <tbody>{expressionPractice(seed,5,true).select(practice).slice(offset,offset+(quantity??5)).map(({line,key},i)=><tr key={line}>
        <td><b className="fle-num">{offset+i+1}.</b> {line}</td>
        {['A','B'].map(k=><td key={k}><AnswerBox checked={correction && key.includes(k)}/></td>)}
      </tr>)}</tbody></table>
    </>}
  </>
}

function Complete({seed,correction,quantity,practice,offset}:{offset:number,practice?:Picked,seed:number,correction:boolean,quantity?:number}) {
  const pair=dialoguePractice(seed).select(practice).slice(offset,offset+(quantity??3))
  return <>
    <Consigne text={(pair.length===1 ? "Complétez le dialogue." : "Complétez les dialogues.")+" Utilisez chaque expression une fois."}/>
    <div className="gs-choices" data-count={pair.length*2}>{shuffle(createRng(seed),pair.flatMap(([,,,answers])=>answers)).map((a,i)=><span key={i}>{a}</span>)}</div>
    {pair.map(([title,image,lines,answers],i)=>{
      let gap=0
      return <section className="gs-fill" key={title}>
        <div className="gs-illustrated"><b className="fle-num">{offset+i+1}.</b><img src={roleImage(image)} alt={title}/>
          <div>{lines.map((line,j)=>{
            const [before,after]=line.split('~')
            const answer=after===undefined ? undefined : answers[gap++]
            return <Turn key={j}>{before}{answer && <span className="fle-blank greeting-line">
              {correction && <b className="fd-key">{answer}</b>}</span>}{after}</Turn>
          })}</div>
        </div>
      </section>
    })}
  </>
}

export function Salutations({page,correction,seed=0,quantity,offset=0,index=0,selection,practice}:{
  page:GreetingPage; offset?:number; correction:boolean; seed?:number; quantity?:number; index?:number; selection?:Picked; practice?:Picked
}) {
  const step = greetingTheory(page) ? 'theorie' : page==='lexique' ? 'lexique' : 'grammaire'
  const [title,picture,turns]=discussions[Math.abs(seed)%discussions.length]
  return <article className="fle-activity fle-dossier" lang="fr" data-unit="salutations" data-step={step} data-greeting={page}>
    {page==='sujets' && <SubjectTheory index={index}/>}
    {(page==='choisirSujet' || page==='ecrireSujet' || page==='remplacerSujet') && <SubjectPractice practice={practice} offset={offset} write={page==='ecrireSujet'} quantity={quantity} replace={page==='remplacerSujet'} seed={seed} correction={correction}/>}
    {page==='politesse' && <GrammarTheory chunk title="La politesse"
      rule={<>Avec un professeur, je dis <b>vous</b>. C’est le registre <b>formel</b>.<br/>
        Dire « vous » à une personne, c’est le <b>vouvoiement</b>.<br/>
        Avec un ami, je dis <b>tu</b>. C’est le registre <b>informel</b>.<br/>
        Dire « tu » à une personne, c’est le <b>tutoiement</b>.</>}
      phrases={conversations.flatMap(c=>[
        [c.title+' · '+c.register.toLowerCase(), c.hello],
        [c.question, c.answer+' '+c.reply],
        [c.goodbye, c===conversations[0] ? 'Au revoir !' : 'À bientôt !'],
      ])}
      example={<>À plusieurs personnes, je dis <b>vous</b>, même à mes amis.<br/>« Salut, Léa et Sami ! Comment allez-vous ? »</>}/>}
    {page==='observer' && <Compare practice={practice} offset={offset} quantity={quantity} seed={seed} correction={correction}/>}
    {page==='relier' && <>
      <Consigne text="Reliez chaque expression à une image ou aux deux."/>
      <div className="gs-match">
        <div>{conversations.map(c=><figure className="gs-panel" key={c.title}>
          <figcaption>{c.title}</figcaption>
          <img src={'/lib/images/grammaire/fle/salutations/'+c.image+'.webp'} alt={c.title}/>
        </figure>)}</div>
        <div>{expressionPractice(seed,quantity??10).select(practice).slice(offset,offset+(quantity??10)).map(({line,key})=>
          <p key={line}>{line} {correction && <b className="fd-key">{key==='AB'?'Les deux':key==='A'?'Professeur':'Ami'}</b>}</p>)}</div>
      </div>
    </>}
    {page==='ordre' && <Order practice={practice} offset={offset} quantity={quantity} seed={seed} correction={correction}/>}
    {page==='completer' && <Complete practice={practice} offset={offset} quantity={quantity} seed={seed} correction={correction}/>}
    {page==='pronom' && <>
      <p className="fle-instruction"><b>Complétez</b> avec <b className="fle-num">tu</b> ou <b className="fle-num">vous</b>.</p>
      <div className="gs-exchanges">{exchangePractice(seed).select(practice).slice(offset,offset+(quantity??exchangeCapacity))
        .map(([picture,situation,cue,reply,key],i)=>{
          const [start,end]=cue.split('~')
          return <div key={picture}><img src={roleImage(picture)} alt={situation}/>
            <div className="gs-turns"><b className="fle-num">{offset+i+1}.</b><div>
              <Turn>{start}<span className="gs-gap">{correction && <b className="fd-key">{key}</b>}</span>{end}</Turn>
              <Turn>{reply}</Turn></div>
            </div></div>
        })}</div>
    </>}
    {page==='conversation' && <>
      <h2>{title}</h2>
      <div className="gs-reading fd-note"><img src={roleImage(picture)} alt={title}/>
        <div>{turns.map((turn,i)=><Turn key={i}>{turn}</Turn>)}</div>
      </div>
      <p className="fle-instruction"><b>Lisez</b> le dialogue. <b>Cochez</b> ou <b>écrivez</b> la bonne réponse.</p>
      <FleQuestions pool={conversationPool(seed)} selection={selection} correction={correction}/>
    </>}
    {page==='lexique' && <WordCards words={greetingWords} list={greetingWords}/>}
  </article>
}
