import { identity, isIdentity } from './identite'
import { WorkshopActivity } from './WorkshopActivity'
import { GreetingActivity } from './GreetingActivity'
import { Progress } from './Progress'
import { titles } from './catalogue'
import { activities, activityTitle, scenarios, sheetCounts, type Situation } from './parcours'
import { CoursePlan } from './Plan'
import { Lines, Prompts, Task } from './Exercises'
import { ShopActivity } from './ShopActivity'
import { TravelActivity } from './TravelActivity'
import './fide.css'

type Props = {id:Situation,index:number,correction:boolean}

export function FideSheet({id,index,correction,hasTitle}:Props & {hasTitle?:boolean}) {
  const {student}=sheetCounts(id)
  if (index>=student) return <CoursePlan id={id} index={index-student}/>
  const activity=activities[id][index]
  return <article className="fle-activity fle-dossier fide" lang="fr" data-fide={activity}>
    <header><b>{hasTitle ? 'Mise en situation · '+scenarios[id].theme : titles[id]}</b>
      <span>{correction && 'Corrigé · '}Exercice {index+1} / {student}</span></header>
    <h2>{activityTitle(activity)}</h2>
    <StudentActivity id={id} index={index} correction={correction}/>
  </article>
}

function StudentActivity({id,index,correction}:Props) {
  const scenario=scenarios[id]
  const {scenes,goals,words,listening,transfer}=scenario
  const scene=(n:number)=><img src={'/lib/images/fle/fide/'+id+'-'+n+'.webp'} alt={scenes[n-1]}/>
  const activity=activities[id][index]
  switch (activity) {
    case 'story': return <>
      <p className="fd-note">{scenario.start}</p>
      <p><b className="fle-num">1.</b> Observez les quatre images. Numérotez-les de 1 à 4.</p>
      <div className="fide-grid">{(scenario.order ?? [3,1,4,2]).map(n=><figure key={n}>{scene(n)}
        <figcaption>{correction ? <b className="fd-key">{n} · {scenes[n-1]}</b> : 'N° ……'}</figcaption>
      </figure>)}</div>
      <Task n={2} title="À trois, racontez l’histoire.">
        <p>Utilisez « d’abord », « puis », « ensuite » et « enfin ». Quel détail vous aide à trouver la première image ?</p>
        <Lines answer={correction && scenario.firstClue}/>
      </Task>
    </>
    case 'words': return <>
      <Task n={1} title="Ce que je sais déjà faire">
        <p>Cochez ce que vous savez déjà faire. Entourez un objectif à travailler en priorité.</p>
        <div className="fide-checklist">{goals.map(goal=><p key={goal}>☐　{goal}</p>)}</div>
      </Task>
      <Task n={2} title="Notre objectif">
        <p>Comparez vos choix à deux. Complétez « Je veux apprendre à… ».</p>
        <Lines answer={correction && scenario.priority}/>
      </Task>
      <Task n={3} title="Les mots utiles">
        <p>Écrivez sous chaque image le mot qui convient.</p>
        <p className="fd-note">{[3,2,0,1].map(i=>words[i][0]).join('　·　')}</p>
        <div className="fide-objects">{words.map(([word,image],i)=><figure key={word}>
          <img src={image} alt={correction?word:'Illustration '+'ABCD'[i]}/>
          <figcaption>{'ABCD'[i]}　{correction ? <b className="fd-key">{word}</b> : <span className="fide-word-line"/>}</figcaption>
        </figure>)}</div>
      </Task>
      <Task n={4} title="De quel mot s’agit-il ?">
        <p>Écrivez la lettre de l’image. Faites ensuite deviner un mot à votre partenaire.</p>
        {[1,3,2,0].map(i=><p className="fide-match" key={i}><b className={correction?'fd-key':undefined}>{correction?'ABCD'[i]:'…'}</b>{words[i][2]}</p>)}
      </Task>
    </>
    case 'listening': return <>
      <div className="fd-media">{scene(listening.scene)}
        <p><b>Première écoute.</b> Écoutez le dialogue lu en classe. Répondez aux questions 1 et 2.<br/>
          <b>Deuxième écoute.</b> Notez les détails pour les questions 3 à 5.</p>
      </div>
      <Prompts rows={listening.questions} correction={correction}/>
      <Task n={6} title={listening.expressions?'Les mots à l’oreille':'Les nombres à l’oreille'}>
        <p>Écoutez trois {listening.expressions?'expressions':'nouveaux nombres'}. Entourez ce que vous entendez.</p>
        <div className="fd-note">{listening.choices.join('　·　')}</div>
        {correction && <p className="fd-key">{listening.dictation.join('　·　')}</p>}
      </Task>
      <Task n={7} title="Un doute ?">
        <p>À deux, changez un {listening.expressions?'mot':'nombre'}. Vérifiez avec « Vous avez dit… ? ».</p>
      </Task>
    </>
    case 'rehearsal': return <>
      <p className="fd-note">{scenario.help ?? 'Pour demander poliment, commencez par « Je voudrais… » ou « Est-ce que je peux… ? ». Pensez à remercier.'}</p>
      <p><b>Que dites-vous ?</b> Écrivez une phrase pour chaque situation.</p>
      <Prompts rows={scenario.forms} correction={correction}/>
      <Task n={5} title="Vérifiez une information.">
        <p>{scenario.partner}</p>
        <Lines count={2} answer={correction && scenario.reply}/>
      </Task>
      <Task n={6} title="Entraînez-vous à deux.">
        <p>Cachez les phrases. {scenario.focus ?? 'Saluez, expliquez votre demande et écoutez la réponse.'} Changez un détail, puis inversez les rôles.</p>
        <p>Notez une expression utile entendue chez votre partenaire.</p>
        <Lines answer={correction && 'Exemple possible · Vous pouvez répéter, s’il vous plaît ?'}/>
      </Task>
    </>
    case 'roles': return <>
      <p>Découpez les cartes. Lisez seulement votre rôle. La personne qui observe garde l’imprévu pour le deuxième tour.</p>
      <div className="fide-cut">
        {scenario.cards.map((name,i)=><section key={name} className="fide-role">
          <div className="fide-portraits">
            <img src={'/lib/images/fle/fide/'+id+'-'+'abc'[i]+'.webp'} alt={name}/>
            {id==='ecole' && i===1 && <img src="/lib/images/fle/fide/ecole-sam.webp" alt="Sam"/>}
          </div>
          <div><h3>Carte {'ABC'[i]} · {name}</h3>
            {i<2 ? <p>{scenario.roles[i]}</p> : <>
              <p>Écoutez sans interrompre. {scenario.observation ?? 'Faites redire la décision aux deux partenaires.'} Notez une phrase réussie.</p>
              <Lines answer={correction && scenario.success}/>
            </>}
          </div>
        </section>)}
        <section><h3>Deuxième tour · Imprévu à donner à {scenario.twistFor ?? 'B'}</h3>
          <p>{scenario.twist}</p>
          {correction && <p className="fd-key">Réponse possible · {scenario.outcome}</p>}
        </section>
      </div>
      <p><b>Changez de rôle.</b> Rejouez sans aide. À la fin, chacun doit avoir joué le rôle A.</p>
    </>
    case 'review': return <>
      <div className="fd-media"><img src={'/lib/images/'+transfer.image+'.webp'} alt={transfer.alt}/>
        <p>{transfer.task}</p></div>
      <Task n={1} title="Une nouvelle situation">
        <p>Jouez sans modèle. Écrivez ensuite ce que vous avez dit.</p>
        <Lines count={3} answer={correction && transfer.model}/>
      </Task>
      <Task n={2} title="Mes progrès">
        <p>Reprenez vos choix de la feuille 2. Cochez une case par ligne.</p>
        <Progress goals={goals}/>
      </Task>
      <Task n={3} title="Dans mon quartier">
        <p>{scenario.field}</p>
        <Lines count={2} answer={correction && scenario.fieldQuestion}/>
        <p>La prochaine fois, je vais…</p>
        <Lines answer={correction && 'Réponse personnelle en lien avec l’objectif choisi.'}/>
      </Task>
    </>
    case 'read': case 'language': case 'writing': case 'dialogue':
      if (isIdentity(id)) return <WorkshopActivity lesson={identity[id]} activity={activity} correction={correction}/>
      break
    case 'document': case 'register': case 'message': case 'exchange':
      if (id!=='retour' && id!=='vue' && !isIdentity(id)) return <GreetingActivity id={id} activity={activity} correction={correction}/>
      break
    case 'receipt': case 'conditions': case 'defects': case 'returnForm':
      return <ShopActivity activity={activity} correction={correction}/>
    case 'ads': case 'appointment': case 'agenda': case 'directions':
      return <TravelActivity activity={activity} correction={correction}/>
  }
}
