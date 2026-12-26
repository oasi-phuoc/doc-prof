import { greetingWords, type GreetingPage } from './salutations'
import './salutations.css'
import { ordered } from './dossier/worksheet'
import type { Face, Word } from './dossier/parcours'
import { definitionsPerPage, wordsPerPage } from './dossier/parcours'

export function GreetingSheet({face,words}:{face:Face;words:Word[]}) {
  const explain = face.options.view === 'explanation'
  const size = explain ? definitionsPerPage : wordsPerPage
  const cards = ordered(words.slice(face.index*size,(face.index+1)*size),face.options.draw)
  return <article className="fle-activity fle-dossier" data-unit="salutations" data-step={face.part}>
    {face.part === 'guide' ? <>
      <h2>Guide pédagogique · Les salutations</h2>
      <section className="fd-note"><h3>Objectif</h3><p>Saluer, demander des nouvelles et prendre congé. Adapter les mots et le pronom à la personne.</p></section>
      <section><h3>Deux rencontres</h3>
        <p>À l’accueil, dites « Bonjour, Madame. Comment allez-vous ? »</p>
        <p>Dans la cour, dites « Salut, Léa ! Comment vas-tu ? »</p>
        <p>Faites repérer les mots qui changent.</p></section>
      <div className="fd-table">{[
        ['10 min','Lire les expressions choisies. Repérer les formules d’arrivée et de départ. Accepter « Salut » dans les deux groupes.'],
        ['10 min','Montrer une amie, une personne inconnue, puis deux amis. Faire choisir « tu » ou « vous ».'],
        ['10 min','Écouter deux fois les extraits. Repérer les salutations, puis les personnes qui parlent.'],
        ['10 min','Lire le dialogue. Souligner la formule d’accueil et entourer la formule de départ.'],
        ['15 min','Jouer les deux rencontres, puis inverser les rôles. Écrire un message à un ami et un autre au secrétariat.'],
        ['5 min','Faire le bilan. Rejouer une situation à revoir.'],
      ].map(([time,text])=><p key={time}><b>{time}</b><span>{text}</span></p>)}</div>
      <section><h3>Critères de réussite</h3><p>La formule convient au moment et à la personne. Le verbe correspond au pronom. Accepter toute réponse adaptée à la situation.</p></section>
    </> : face.part === 'objectifs' ? <>
      <h2>Les salutations</h2>
      <p className="fd-note">Je peux commencer et finir une conversation.</p>
      <section><h3>À l’accueil</h3><p>Bonjour, Madame. Comment allez-vous ?</p><p>Très bien, merci. Et vous ?</p></section>
      <section><h3>Avec une amie</h3><p>Salut, Léa ! Comment vas-tu ?</p><p>Très bien, merci. Et toi ?</p></section>
      <section><h3>À la fin du cours</h3><ul className="fd-goals">
        {['Je choisis les mots pour saluer et partir.','Je choisis entre « tu » et « vous ».','Je reconnais une salutation à l’oral.','Je comprends un petit dialogue écrit.','Je demande des nouvelles et je réponds.','J’écris un message à un ami ou au secrétariat.'].map(s=><li key={s}>{s}</li>)}
      </ul></section>
    </> : <>
      {explain && <h2>Les mots en situation</h2>}
      {explain ? <div className="fd-table">{cards.map((w,i)=><p key={i}><b>{w.word}</b><span>{w.question || w.clue || w.note}</span></p>)}</div>
        : <div className="greeting-cards">
          {cards.map((w,i)=><figure key={i}>{w.image && <img src={w.image} alt=""/>}<figcaption>{w.word}</figcaption></figure>)}</div>}
    </>}
  </article>
}


const conversations = [
  ['À l’accueil', 'bonjour', 'Bonjour, Madame. Comment allez-vous ?', 'Bien, merci. Et vous ?', 'Très bien, merci.'],
  ['Avec un ami', 'salut', 'Salut, Sami ! Ça va ?', 'Oui, merci. Et toi ?', 'Non, je suis malade.'],
]
const forms = [
  ['Comment allez-vous ?', 'Et vous ?', 'vous'],
  ['Ça va ?', 'Et toi ?', 'tu'],
]
export function Salutations({page, correction}:{page:GreetingPage;correction:boolean}) {
  const answer = (text:string) => <span className="greeting-line">{correction ? text : ' '}</span>
  const scenes = <div className="greeting-dialogues">{conversations.map(([title,image,...lines]) =>
    <section key={title}><h3>{title}</h3>
      <img src={'/lib/images/grammaire/fle/salutations/'+image+'.webp'} alt={title}/>
      {lines.map(line=><p key={line}>– {line}</p>)}
    </section>)}</div>
  return <article className="fle-activity fle-salutations">
    {page==='politesse' && <>
      <h2>Tu ou vous ?</h2>
      {scenes}
      <div className="greeting-dialogues">
        <section><h3>Relation formelle</h3><p>Je parle à une personne inconnue.</p><p>Je dis <b>vous</b>.</p><p>Comment allez-<b>vous</b> ?</p></section>
        <section><h3>Relation informelle</h3><p>Je parle à un ami.</p><p>Je dis <b>tu</b>.</p><p>Comment vas-<b>tu</b> ?</p></section>
      </div>
      <section className="fle-document"><h3>Je retiens</h3>
        <p>Je réponds. Puis je pose la même question.</p>
        <p>À l’accueil, je dis « <b>Et vous ?</b> »</p>
        <p>Avec un ami, je dis « <b>Et toi ?</b> »</p>
        <p>À plusieurs personnes, je dis toujours <b>vous</b>.</p>
      </section>
    </>}
    {page==='observer' && <>
      <h2>Deux façons de se saluer</h2>
      <p><b>Lis</b> les deux dialogues.</p>{scenes}
      <p><b>Recopie</b> la première question et sa réponse.</p>
      <table><thead><tr><th>Relation</th><th>Question</th><th>Réponse</th></tr></thead>
        <tbody>{['Formelle','Informelle'].map((name,i)=><tr key={name}><th>{name}</th>
          <td>{answer(forms[i][0])}</td><td>{answer(i?'Oui, merci.':'Bien, merci.')}</td></tr>)}</tbody></table>
      <p><b>Coche</b> la relation dans ces dialogues.</p>
      {['Et vous ?','Et toi ?'].map((q,i)=><p key={q}><b>{q}</b>　{correction&&!i?'☑':'☐'} formelle　{correction&&i?'☑':'☐'} informelle</p>)}
    </>}
    {page==='relier' && <>
      <h2>À qui je parle ?</h2><p><b>Relie</b> chaque expression à la bonne image.</p>
      <div className="greeting-match">
        <div>{conversations.map(([title,id],i)=><figure key={id}>
          <img src={'/lib/images/grammaire/fle/salutations/'+id+'.webp'} alt={title}/>
          <figcaption>{i?'B · Un ami':'A · Une personne inconnue'} ●</figcaption></figure>)}</div>
        <div>{[0,1,0,1,0,1].map((id,i)=><p key={i}>●　{[forms[0][0],forms[1][0],'vous','Et toi ?','Et vous ?','tu'][i]} {correction && <b>{id?'B':'A'}</b>}</p>)}</div>
      </div>
    </>}
    {page==='ordre' && <>
      <h2>Les mots dans l’ordre</h2><p><b>Remets</b> les mots dans l’ordre.</p>
      {[
        ['Madame / Bonjour / !','Bonjour Madame !'],['allez-vous / Comment / ?','Comment allez-vous ?'],
        ['merci. / Très / bien,','Très bien, merci.'],['vous / Et / ?','Et vous ?'],
        ['va / Ça / ?','Ça va ?'],['toi / Et / ?','Et toi ?'],['Monsieur / Au revoir / !','Au revoir Monsieur !'],
      ].map(([cue,key],i)=><section key={cue}><p><b>{i+1}.</b> {cue}</p><p>{answer(key)}</p></section>)}
    </>}
    {page==='completer' && <>
      <h2>Je demande des nouvelles</h2>
      <p><b>Complète</b> les dialogues avec ces expressions.</p>
      <p className="fle-document">comment allez-vous ?　·　Et toi ?　·　Et vous ?　·　ça va ?</p>
      <section><h3>Avec un ami</h3><p>– Salut, {answer('ça va ?')}</p><p>– Oui ! {answer('Et toi ?')}</p><p>– Oui, très bien !</p></section>
      <section><h3>À l’accueil</h3><p>– Bonjour Monsieur, {answer('comment allez-vous ?')}</p><p>– Très bien, merci. {answer('Et vous ?')}</p><p>– Très bien !</p></section>
    </>}
    {page==='lexique' && <div className="greeting-cards">{greetingWords.map(w=><figure key={w.word}><img src={w.image} alt=""/><figcaption>{w.word}</figcaption></figure>)}</div>}
  </article>
}
