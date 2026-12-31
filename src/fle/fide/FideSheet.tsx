import { Ecoute } from '../dossier/Ecoute'
import { localMissions } from '../voix-provisoires'
import { groupUrl } from '../vocabulaire/groupe'
import { WorkshopActivity } from './WorkshopActivity'
import { GreetingActivity } from './GreetingActivity'
import { isFamilyEvent, selectedTwist } from './variants'
import { Progress } from './Progress'
import { titles, withoutArt } from './catalogue'
import { activities, activityTitle, isWorkshop, scenarios, sheetCounts, workshops, type Situation, type Accompagnement } from './parcours'
import { CoursePlan } from './Plan'
import { Lines, Prompts, Task } from './Exercises'
import { ShopActivity } from './ShopActivity'
import { TravelActivity } from './TravelActivity'
import './fide.css'

type Props = {id:Situation,index:number,correction:boolean,twistIndex?:number,support?:Accompagnement}

export function FideSheet({id,index,correction,hasTitle,twistIndex,support='standard'}:Props & {hasTitle?:boolean}) {
  const {student}=sheetCounts(id)
  if (index>=student) return <CoursePlan id={id} index={index-student} support={support}
    variant={twistIndex ? selectedTwist(id,twistIndex) : undefined}/>
  const activity=activities[id][index]
  return <article className="fle-activity fle-dossier fide" lang="fr" data-fide={activity} data-mission={id} data-family={isFamilyEvent(id) || undefined}>
    <header><b>{hasTitle ? 'Mise en situation' : titles[id]}</b>
      <span>{correction && 'Corrigé · '}Exercice {index+1} / {student}</span></header>
    <h2>{activityTitle(activity,id)}</h2>
    <StudentActivity id={id} index={index} correction={correction} twistIndex={twistIndex} support={support}/>
  </article>
}

function StudentActivity({id,index,correction,twistIndex,support}:Props) {
  const guided=support==='guided'
  const independent=support==='independent'
  const scenario=scenarios[id]
  const event=selectedTwist(id,twistIndex)
  const {scenes,goals,words,listening,transfer}=scenario
  const textOnly=withoutArt.has(id)
  const activity=activities[id][index]
  const selection=activity==='listening' && localMissions.has(id) ? 'mission.'+id : undefined
  const visual=(key:string | number,src:string,alt:string,caption=alt)=>textOnly
    ? <span className="fide-placeholder" data-visual={id+'-'+key}>{caption}</span>
    : <img src={src} alt={alt}/>
  const scene=(n:number)=>visual(n,'/lib/images/fle/fide/'+id+'-'+n+'.webp',scenes[n-1],
    activity==='listening' ? 'Écoute à deux voix' : scenes[n-1])
  switch (activity) {
    case 'story': return <>
      <p className="fd-note">{scenario.start}</p>
      <p><b className="fle-num">1.</b> {textOnly?'Lisez les quatre scènes.':'Observez les quatre images.'} Numérotez-les de 1 à 4.</p>
      <div className="fide-grid">{(scenario.order ?? [3,1,4,2]).map(n=><figure key={n}>{scene(n)}
        <figcaption>{correction ? <b className="fd-key">{n}{!textOnly && ' · '+scenes[n-1]}</b> : 'N° ……'}</figcaption>
      </figure>)}</div>
      <Task n={2} title="À deux, que dites-vous ?">
        <p>Essayez une phrase sans aide. Racontez les étapes. Quel détail indique le début ?</p>
        <Lines answer={correction && 'Exemple · '+scenario.firstClue}/>
      </Task>
    </>
    case 'words': return <>
      <Task n={1} title="Ce que je sais déjà faire">
        <p>Cochez ce que vous savez déjà faire. Entourez un objectif à travailler en priorité.</p>
        <div className="fide-checklist">{goals.map(goal=><p key={goal}>☐　{goal}</p>)}</div>
      </Task>
      <Task n={2} title="Notre objectif">
        <p>Comparez vos choix à deux. Complétez « Je veux apprendre à… ».</p>
        <Lines answer={correction && 'Exemple · '+scenario.priority}/>
      </Task>
      <Task n={3} title="Les mots utiles">
        <p>{guided ? 'Écoutez chaque mot. Montrez son image. Répétez le mot.' : 'Écrivez sous chaque image le mot qui convient.'}</p>
        {!independent && <p className="fd-note">{[3,2,0,1].map(i=>words[i][0]).join('　·　')}</p>}
        <div className="fide-objects">{words.map(([word,image],i)=><figure key={word}>
          <img src={image} alt={correction?word:'Illustration '+'ABCD'[i]}/>
          <figcaption>{'ABCD'[i]}　{correction ? <b className="fd-key">{word}</b> : <span className="fide-word-line"/>}</figcaption>
        </figure>)}</div>
      </Task>
      <Task n={4} title="De quel mot s’agit-il ?">
        <p>{guided ? 'Montrez la bonne image.' : 'Écrivez la lettre de l’image.'} Faites ensuite deviner un mot à votre partenaire.</p>
        {[1,3,2,0].map(i=><p className="fide-match" key={i}><b className={correction?'fd-key':undefined}>{correction?'ABCD'[i]:'…'}</b>{words[i][2]}</p>)}
      </Task>
    </>
    case 'listening': return <>
      <div className="fd-media">{scene(listening.scene)}
        <p><b>Première écoute.</b> Écoutez le dialogue. Répondez aux questions 1 et 2.<br/>
          <b>Deuxième écoute.</b> {guided ? 'Écoutez avec des pauses. Répondez à voix haute aux questions 3 à 5.' : independent ? 'Répondez aux questions 3 à 5. Résumez la demande en une phrase.' : 'Notez les détails pour les questions 3 à 5.'}</p>
        {selection && <Ecoute key={selection} src={groupUrl(selection)} label={titles[id]} selection={selection}/>}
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
      {!independent && <p className="fd-note">{scenario.help ?? 'Pour demander poliment, commencez par « Je voudrais… » ou « Est-ce que je peux… ? ». Pensez à remercier.'}
        {guided && <><br/><b>Pour commencer</b> · {scenario.forms[0][1]}</>}
      </p>}
      <p><b>Que dites-vous ?</b> {guided ? 'Dites vos phrases. Notez un mot pour chacune.' : 'Écrivez une phrase pour chaque situation.'}</p>
      <Prompts rows={scenario.forms.map(([q,a])=>[q,'Exemple · '+a])} correction={correction}/>
      <Task n={5} title="Vérifiez une information.">
        <p>{scenario.partner}</p>
        <Lines count={2} answer={correction && 'Exemple · '+scenario.reply}/>
      </Task>
      <Task n={6} title="Entraînez-vous à deux.">
        <p>{scenario.focus ?? 'Saluez et expliquez votre demande.'} {independent ? 'Cachez vos phrases. Changez un détail et rejouez.' : guided ? 'Regardez la feuille 1. Rejouez sans la feuille.' : textOnly ? 'Utilisez les scènes de la feuille 1. Rejouez sans aide.' : 'Utilisez vos phrases, puis les images seules. Rejouez sans aide.'}</p>
        <p>Notez une expression utile entendue chez votre partenaire.</p>
        <Lines answer={correction && 'Exemple · '+scenario.success}/>
      </Task>
    </>
    case 'roles': return <>
      <p>Découpez les cartes. Lisez votre rôle en secret. C garde l’imprévu pour le deuxième tour.
        {guided && ' Au premier tour, gardez la feuille 8.'}
        {independent && ' Jouez de mémoire dès le premier tour.'}</p>
      <div className="fide-cut">
        {scenario.cards.map((name,i)=><section key={name} className="fide-role">
          <div className="fide-portraits">
            {visual('abc'[i],'/lib/images/fle/fide/'+id+'-'+'abc'[i]+'.webp',name,'ABC'[i])}
            {id==='ecole' && i===1 && <img src="/lib/images/fle/fide/ecole-sam.webp" alt="Sam"/>}
          </div>
          <div><h3>Carte {'ABC'[i]} · {name}</h3>
            {i<2 ? <p>{scenario.roles[i]}</p> : <>
              <p>{scenario.observation ?? 'Faites redire la décision aux deux partenaires.'}</p>
              <p className="fide-observe">☐ Salutation　☐ Demande　☐ Vérification　☐ Accord</p>
              <p>Notez une phrase réussie. Donnez un conseil.</p>
              <Lines count={2} answer={correction && 'Exemple · '+scenario.success}/>
            </>}
          </div>
        </section>)}
        <section><h3>Deuxième tour · Imprévu à donner à {event.twistFor}</h3>
          <p>{event.twist}</p>
          {correction && <p className="fd-key">Réponse possible · {event.outcome}</p>}
        </section>
      </div>
      <p><b>Rejouez sans aide.</b> Vérifiez votre accord. Changez de rôle pour que chacun joue A.</p>
    </>
    case 'review': return <>
      <div className="fd-media">{visual('transfert','/lib/images/'+transfer.image+'.webp',transfer.alt)}
        <p>{transfer.task}</p></div>
      <Task n={1} title="Une nouvelle situation">
        <p>Jouez sans modèle. Écrivez ensuite ce que vous avez dit.</p>
        <Lines count={3} answer={correction && 'Exemple · '+transfer.model}/>
      </Task>
      <Task n={2} title="Mes progrès">
        <p>Reprenez vos choix de la feuille 2. Cochez une case par ligne.</p>
        <Progress goals={goals}/>
      </Task>
      <Task n={3} title="Dans mon quartier ou en classe">
        <p>{scenario.field}</p>
        <Lines count={2} answer={correction && 'Exemple · '+scenario.fieldQuestion}/>
        <p>La prochaine fois, je vais…</p>
        <Lines answer={correction && 'Réponse personnelle en lien avec l’objectif choisi.'}/>
      </Task>
    </>
    case 'read': case 'language': case 'writing': case 'dialogue':
      if (isWorkshop(id)) return <WorkshopActivity lesson={workshops[id]} activity={activity}
        illustration={activity==='language' && isFamilyEvent(id) ? scene(listening.scene) : undefined}
        readPage={activities[id].indexOf('read')+1} correction={correction}/>
      break
    case 'document': case 'register': case 'message': case 'exchange':
      if (id!=='retour' && id!=='vue' && !isWorkshop(id)) return <GreetingActivity id={id} activity={activity} correction={correction}/>
      break
    case 'receipt': case 'conditions': case 'defects': case 'returnForm':
      return <ShopActivity activity={activity} correction={correction}/>
    case 'ads': case 'appointment': case 'agenda': case 'directions':
      return <TravelActivity activity={activity} correction={correction}/>
  }
  throw new Error(`Activité « ${activity} » incompatible avec le parcours « ${id} »`)
}
