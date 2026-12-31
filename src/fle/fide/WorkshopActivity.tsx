import { Lines, Prompts, Task } from './Exercises'
import type { Workshop } from './workshop'

type Props = { lesson:Workshop, illustration?: React.ReactNode, readPage:number, activity:'read'|'language'|'writing'|'dialogue', correction:boolean }

export function WorkshopActivity({lesson,illustration,readPage,activity,correction}:Props) {
  const {document,language,writing,dialogue}=lesson
  switch (activity) {
    case 'read': return <>
      <p>Lisez le document. Soulignez les informations qui vous aident à répondre.</p>
      <section>
        <h3>{document.title}</h3>
        {document.clocks && <div className="fide-opening-hours">
          {document.clocks.map(([label,time])=><figure key={label}>
            <img src={'/lib/images/grammaire/fle/lectures/horloge-'+time+'.webp'} alt={'Heure d’ouverture · '+label}/>
            <figcaption>{label}</figcaption>
          </figure>)}
        </div>}
        {document.table && <table className="fd-schedule">
          <thead><tr>{document.table.head.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
          <tbody>{document.table.rows.map(([label,...values],row)=><tr key={row}>
            <th scope="row">{label}</th>
            {values.map((value,i)=><td key={i}>{value}</td>)}
          </tr>)}</tbody>
        </table>}
        <p className="fd-note">{document.text}</p>
      </section>
      <Prompts rows={document.questions} correction={correction}/>
      <Task n={5} title="À deux, prenez une décision.">
        <p>{document.decision[0]}</p>
        <Lines count={2} answer={correction && document.decision[1]}/>
      </Task>
    </>
    case 'language': return <>
      <Task n={1} title={'Notion de grammaire · '+language.title}>
        {illustration
          ? <div className="fd-note fide-rule">{illustration}<p>{language.rule}</p></div>
          : <p className="fd-note">{language.rule}</p>}
        <p>Complétez les phrases. Lisez-les ensuite à voix haute.</p>
        <Prompts rows={language.practice} letters correction={correction}/>
      </Task>
      <Task n={2} title="Je transforme les phrases">
        <p>{language.change[0]}</p>
        <Lines count={2} answer={correction && language.change[1]}/>
      </Task>
      <Task n={3} title="À deux, posez les questions.">
        <p>{language.speak[0]}</p>
        <Lines count={3} answer={correction && 'Exemple · '+language.speak[1]}/>
      </Task>
      <p><b>À retenir.</b> {language.tip}</p>
    </>
    case 'writing': return <>
      <Task n={1} title="Je vérifie un brouillon">
        <p>Comparez le brouillon au document de la feuille {readPage}. {writing.instruction ?? 'Corrigez deux erreurs.'}</p>
        <p className="fd-note">{writing.draft[0]}</p>
        <Lines count={2} answer={correction && writing.draft[1]}/>
      </Task>
      <Task n={2} title={writing.title ?? 'Je complète la fiche'}>
        {writing.plan ? <>
          <p>{writing.plan.instruction}</p>
          <div className="fide-floor-plan" aria-label="Plan du logement" role="group">
            {writing.plan.rooms.map((room,index)=><div key={room} className={correction?'fd-key':undefined}>
              {correction ? room : <span>{index+1}</span>}
            </div>)}
          </div>
        </> : <>
          <p>{writing.map ? 'Repérez les pays sur la carte. Notez le nombre de fiches pour chaque pays.' : 'Utilisez les informations du personnage.'}</p>
          <div className={writing.map ? 'fide-map-task' : undefined}>
            {writing.map && <div className="fide-map">
              <img src={'/lib/images/'+writing.map.image+'.webp'} alt={writing.map.alt}/>
              {writing.map.markers.map(([label,x,y])=>
                <b key={label} style={{left:x+'%',top:y+'%'}}>{label}</b>)}
            </div>}
            <div className="fide-fields">{writing.fields.map(([label,value])=>
              <div key={label}><b>{label}</b><Lines answer={correction && value}/></div>)}</div>
          </div>
        </>}
      </Task>
      <Task n={3} title={writing.taskTitle ?? 'J’écris un message'}>
        <p>{writing.task[0]}</p>
        <Lines count={4} answer={correction && 'Exemple · '+writing.task[1]}/>
      </Task>
      <Task n={4} title="Relisez à deux.">
        <p>{writing.review ?? 'Échangez vos messages. Vérifiez les noms et les nombres, puis dites ce que vous avez compris.'}</p>
      </Task>
    </>
    case 'dialogue': return <>
      <Task n={1} title="Dans quel ordre ?">
        <p>Numérotez les quatre répliques. Entourez les mots qui vous aident à trouver l’ordre.</p>
        {dialogue.order.map(n=><p className="fd-note" key={n}>
          {correction?<b className="fd-key">{n}</b>:'…'}　{dialogue.lines[n-1]}</p>)}
      </Task>
      <Task n={2} title="Qui dit quoi ?">
        <p>Écrivez les rôles dans l’ordre du dialogue. Lisez à deux voix.</p>
        <Lines count={2} answer={correction && [...dialogue.speakers,...dialogue.speakers].join(' → ')}/>
      </Task>
      <Task n={3} title="La situation change">
        <p>{dialogue.change[0]}</p>
        <Lines count={3} answer={correction && 'Exemple · '+dialogue.change[1]}/>
      </Task>
      <Task n={4} title="Sans regarder la feuille">
        <p>Rejouez la scène. Faites répéter une information, puis inversez les rôles.</p>
      </Task>
    </>
  }
}
