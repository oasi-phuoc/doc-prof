import { Lines, Prompts, Task } from './Exercises'
import { ateliers } from './atelier'
import { lessons } from './salutations'
import type { GreetingId } from './greetings'

export function GreetingActivity({id,activity,correction}:{
  id:GreetingId, activity:'document'|'register'|'message'|'exchange', correction:boolean
}) {
  const s=lessons[id], a=ateliers[id]
  switch (activity) {
    case 'document': return <>
      <p><b>Lisez</b> le document. Soulignez les mots qui vous aident à répondre.</p>
      <p className="fd-note">{s.reading}</p>
      <Prompts rows={s.read} correction={correction}/>
      <Task n={5} title="À deux, utilisez le document.">
        <p>{a.readingTask[0]}</p>
        <Lines count={2} answer={correction && a.readingTask[1]}/>
      </Task>
    </>
    case 'register': return <>
      <Task n={1} title="Notion de grammaire · Tu ou vous ?">
        <p className="fd-note">{a.rule}</p>
        <p>Réécrivez chaque phrase avec « tu » ou « vous ». Lisez le verbe à voix haute.</p>
        <Prompts letters rows={a.practice} correction={correction}/>
      </Task>
      <Task n={2} title="Je change de personne">
        <p>{a.switch[0]}</p>
        <Lines count={2} answer={correction && a.switch[1]}/>
      </Task>
      <Task n={3} title="À deux, changez de rôle.">
        <p>Demandez à un ami comment il va, puis posez la même question à votre professeur. Écrivez les deux versions.</p>
        <Lines count={3} answer={correction && 'Exemple · Tu vas bien ? Vous allez bien ?'}/>
      </Task>
      <p><b>À retenir.</b> Je tutoie un ami. Je vouvoie une personne que je ne connais pas. À plusieurs personnes, je dis « vous ».</p>
    </>
    case 'message': return <>
      <Task n={1} title="Un message à corriger">
        <p>Comparez ce brouillon au document de la feuille 4. Barrez les erreurs et réécrivez le message.</p>
        <p className="fd-note">{a.draft[0]}</p>
        <Lines count={2} answer={correction && a.draft[1]}/>
      </Task>
      <Task n={2} title="Les informations utiles">
        <p>Notez ce que votre destinataire doit savoir.</p>
        <div className="fide-fields">{a.notes.map(([label,value])=>
          <div key={label}><b>{label}</b><Lines answer={correction && value}/></div>)}</div>
      </Task>
      <Task n={3} title="Mon message">
        <p>{s.write} Commencez par une salutation et prenez congé à la fin.</p>
        <Lines count={4} answer={correction && 'Exemple · '+s.model}/>
      </Task>
      <Task n={4} title="Relisez à deux.">
        <p>Retrouvez les trois informations dans le message de votre partenaire. Signalez ce qui manque.</p>
      </Task>
    </>
    case 'exchange': return <>
      <Task n={1} title="Qui parle en premier ?">
        <p>Numérotez les trois répliques. Soulignez les mots de politesse.</p>
        {a.order.map(n=><p className="fd-note" key={n}>
          {correction?<b className="fd-key">{n}</b>:'…'}　{a.exchange[n-1][1]}</p>)}
      </Task>
      <Task n={2} title="Qui dit quoi ?">
        <p>Écrivez le nom des personnes dans l’ordre du dialogue. Lisez à deux voix.</p>
        <Lines count={2} answer={correction && a.exchange.map(([name])=>name).join(' → ')}/>
      </Task>
      <Task n={3} title="Une autre réponse">
        <p>Changez la deuxième réplique. Adaptez la fin du dialogue.</p>
        <Lines count={3} answer={correction && a.alternative}/>
      </Task>
      <Task n={4} title="Sans regarder la feuille">
        <p>Cachez le dialogue. Écoutez votre partenaire et répondez. Inversez les rôles.</p>
      </Task>
    </>
  }
}
