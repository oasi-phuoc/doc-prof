import { greetingWords, type GreetingPage } from './salutations'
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
      ['10 min','Lire les expressions choisies. Repérer les formules d’arrivée et de départ. Accepter « Salut » dans les deux groupes.'],
      ['10 min','Montrer un professeur, un ami, puis deux amis. Faire choisir « tu » ou « vous ».'],
      ['10 min','Écouter deux fois les extraits. Repérer les salutations, puis les personnes qui parlent.'],
      ['10 min','Lire les dialogues. Souligner la première salutation et entourer la formule de départ.'],
      ['15 min','Jouer les deux rencontres, puis inverser les rôles. Écrire un message à un ami et un autre au professeur.'],
      ['5 min','Faire le bilan. Rejouer une situation à revoir.'],
    ].map(([time,text])=><p key={time}><b>{time}</b><span>{text}</span></p>)}</div>
    <section><h3>Critères de réussite</h3><p>La formule convient au moment et à la personne. Le verbe correspond au pronom. Accepter toute réponse adaptée à la situation.</p></section>
  </>
  return <LessonObjectives goal="Je peux saluer une personne, demander de ses nouvelles et prendre congé."
    scene="Avant le cours, je rencontre mon professeur, puis mon ami Sami. Comment les saluer ?"
    check={['Je choisis les mots pour saluer et partir.', 'Je choisis entre « tu » et « vous ».',
      'Je reconnais une salutation à l’oral.', 'Je comprends un petit dialogue écrit.',
      'Je demande des nouvelles et je réponds.', 'J’écris un message à un ami ou à mon professeur.']}
    grammar="Tu ou vous ?" phrases={conversations.map(c=>[c.title+' · '+c.register.toLowerCase(), c.hello+' '+c.question])}/>
}

const conversations = [
  {title:'Avec un professeur', register:'Formel', image:'bonjour', hello:'Bonjour, Monsieur !',
    question:'Comment allez-vous ?', answer:'Bien, merci.', reply:'Et vous ?', goodbye:'Au revoir, Monsieur !'},
  {title:'Avec un ami', register:'Informel', image:'salut', hello:'Salut, Sami !',
    question:'Comment vas-tu ?', answer:'Très bien, merci.', reply:'Et toi ?', goodbye:'À bientôt, Sami !'},
]

export function Salutations({page, correction}:{page:GreetingPage;correction:boolean}) {
  const answer = (text:string) => <span className="fle-blank greeting-line">{correction && <b className="fd-key">{text}</b>}</span>
  const [formal, informal] = conversations
  const step = page==='politesse' ? 'theorie' : page==='lexique' ? 'lexique' : 'grammaire'
  return <article className="fle-activity fle-dossier" lang="fr" data-unit="salutations" data-step={step}>
    {page==='politesse' && <GrammarTheory title="Tu ou vous ?"
      rule={<>Avec un professeur, je dis <b>vous</b>. C’est le registre <b>formel</b>.<br/>
        Avec un ami, je dis <b>tu</b>. C’est le registre <b>informel</b>.</>}
      phrases={conversations.flatMap(c=>[
        [c.title+' · '+c.register.toLowerCase(), c.hello],
        [c.question, c.answer+' '+c.reply],
        [c.goodbye, c===formal ? 'Au revoir !' : 'À bientôt !'],
      ])}
      example={<>À plusieurs personnes, je dis <b>vous</b>, même à mes amis. « Salut, Léa et Sami ! Comment allez-vous ? »</>}/>}
    {page==='observer' && <>
      <Consigne text="Lis les deux dialogues. Compare les salutations."/>
      <div className="greeting-dialogues">{conversations.map(c =>
        <section key={c.title}><h3>{c.title}</h3>
          <img src={'/lib/images/grammaire/fle/salutations/'+c.image+'.webp'} alt=""/>
          <p>– {c.hello} {c.question}</p><p>– {c.answer} {c.reply}</p><p>– Bien, merci !</p>
          <p>– {c.goodbye}</p>
        </section>)}</div>
      <Consigne text="Recopie la première question et sa réponse pour chaque dialogue."/>
      <table className="greeting-table"><thead><tr><th>Registre</th><th>Question</th><th>Réponse</th></tr></thead>
        <tbody>{conversations.map(c=><tr key={c.title}><th>{c.register}</th>
          <td>{answer(c.question)}</td><td>{answer(c.answer)}</td></tr>)}</tbody></table>
      <Consigne text="Coche le registre de chaque réplique."/>
      {conversations.map((c,i)=><p key={c.title}><b className="fle-num">{i+1}.</b> {c.reply}　{correction&&!i?'☑':'☐'} formel　{correction&&i?'☑':'☐'} informel</p>)}
    </>}
    {page==='relier' && <>
      <Consigne text="Relie chaque expression à la bonne image."/>
      <div className="greeting-match">
        <div>{conversations.map((c,i)=><figure key={c.title}>
          <img src={'/lib/images/grammaire/fle/salutations/'+c.image+'.webp'} alt={c.title}/>
          <figcaption><b className="fle-num">{i?'B':'A'}.</b> {c.title} ●</figcaption></figure>)}</div>
        <div>{[[formal.question,'A'],[informal.reply,'B'],['tu','B'],[formal.reply,'A'],[informal.question,'B'],['vous','A']].map(([text,key])=>
          <p key={text}>●　{text} {correction && <b className="fd-key">{key}</b>}</p>)}</div>
      </div>
    </>}
    {page==='ordre' && <>
      <Consigne text="Remets les mots dans l’ordre. Écris chaque phrase."/>
      <div className="fd-identity-lines">{[
        ['Monsieur / Bonjour, / !',formal.hello],['allez-vous / Comment / ?',formal.question],
        ['merci. / Très / bien,',informal.answer],['vous / Et / ?',formal.reply],
        ['vas-tu / Comment / ?',informal.question],['toi / Et / ?',informal.reply],['Monsieur / Au revoir, / !',formal.goodbye],
      ].map(([cue,key],i)=><div key={cue}><b className="fle-num">{i+1}.</b>
        <div>{cue}<div className="fle-line">{correction && <span className="fd-key">{key}</span>}</div></div></div>)}</div>
    </>}
    {page==='completer' && <>
      <Consigne text="Complète les dialogues avec ces expressions."/>
      <p className="fd-note">{[formal.question,informal.reply,formal.reply,informal.question].join('　·　')}</p>
      {conversations.map((c,i)=><section key={c.title} className="fd-questions">
        <h3><b className="fle-num">{i+1}.</b> {c.title} · {c.register.toLowerCase()}</h3>
        <p>– {c.hello} {answer(c.question)}</p><p>– {c.answer} {answer(c.reply)}</p><p>– Bien, merci !</p>
      </section>)}
    </>}
    {page==='lexique' && <WordCards words={greetingWords} list={greetingWords}/>}
  </article>
}
