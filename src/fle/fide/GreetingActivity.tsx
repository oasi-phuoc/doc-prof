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
      <p><b>Lisez</b> le document. <b>Repérez</b> les mots qui vous aident à répondre.</p>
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
        <p><b>Complétez</b> avec « tu » ou « vous ». <b>Lisez</b> chaque phrase à voix haute.</p>
        <Prompts letters rows={a.practice} correction={correction}/>
      </Task>
      <Task n={2} title="Je change de personne">
        <p>{a.switch[0]}</p>
        <Lines count={2} answer={correction && a.switch[1]}/>
      </Task>
      <Task n={3} title="À deux, changez de rôle.">
        <p>{a.speak[0]} <b>Écrivez</b> les deux phrases.</p>
        <Lines count={3} answer={correction && 'Exemple · '+a.speak[1]}/>
      </Task>
      <p><b>À retenir.</b> À un ami, je dis « tu ». À un adulte que je ne connais pas, je dis « vous ». À plusieurs personnes, je dis « vous ».</p>
    </>
    case 'message': return <>
      <Task n={1} title="Un message à corriger">
        <p><b>Comparez</b> ce message au document de la feuille 4. Barrez les erreurs. <b>Réécrivez</b> le message.</p>
        <p className="fd-note">{a.draft[0]}</p>
        <Lines count={2} answer={correction && 'Exemple · '+a.draft[1]}/>
      </Task>
      <Task n={2} title="Les informations utiles">
        <p>{s.write} <b>Notez</b> les informations utiles.</p>
        <div className="fide-fields">{a.notes.map(([label,value])=>
          <div key={label}><b>{label}</b><Lines answer={correction && value}/></div>)}</div>
      </Task>
      <Task n={3} title="Mon message">
        <p><b>Écrivez</b> votre message avec ces informations. Saluez au début. Dites au revoir à la fin.</p>
        <Lines count={4} answer={correction && 'Exemple · '+s.model}/>
      </Task>
      <Task n={4} title="Relisez à deux.">
        <p><b>Vérifiez</b> les trois informations avec votre partenaire. Signalez ce qui manque.</p>
      </Task>
    </>
    case 'exchange': return <>
      <Task n={1} title="Qui parle en premier ?">
        <p><b>Numérotez</b> les trois répliques de 1 à 3.</p>
        {a.order.map(n=><p className="fd-note" key={n}>
          {correction?<b className="fd-key">{n}</b>:'…'}　{a.exchange[n-1][1]}</p>)}
      </Task>
      <Task n={2} title="Qui dit quoi ?">
        <p><b>Notez</b> qui parle à chaque fois. <b>Lisez</b> le dialogue à deux voix.</p>
        <Lines count={2} answer={correction && a.exchange.map(([name])=>name).join(' → ')}/>
      </Task>
      <Task n={3} title="Une autre réponse">
        <p><b>Changez</b> la deuxième réplique. Adaptez la fin du dialogue.</p>
        <Lines count={3} answer={correction && a.alternative}/>
      </Task>
      <Task n={4} title="Sans regarder la feuille">
        <p>Cachez le dialogue. <b>Écoutez</b> votre partenaire. <b>Répondez</b>. Inversez les rôles.</p>
      </Task>
    </>
  }
}
