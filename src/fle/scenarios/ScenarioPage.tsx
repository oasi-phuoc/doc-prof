import { ReadingClock } from '@/components/ReadingClock'
import { writingImage } from '../ecriture/a1/illustrations'
import { monthImages } from '../ecriture/a1/mois'
import { isPoster } from '../documents/Poster'
import { Document } from '../documents/Document'
import { readingIndex, extraReading, extraWriting, labels, messagePicture, originalLayout, writingIndices } from '../documents'
import { greetingArt } from '../salutations-texts'
import { imperativeVerbs } from '@/lib/activity-wording'
import { renderActivityWords } from '@/components/sheet-copy'
import { readingLevel } from '../documents/lectures/support'
import { readingText, scenePool } from '../comprehension/scenarios'
import { FleQuestions } from '../comprehension/QuestionList'
import type { Face } from '../dossier/parcours'
import { parts } from '../dossier/parcours'
import { writtenPractice } from './production-practice'
import { heureInvitation } from '../lectures/a1/heureInvitation'
import { readingScene } from '../lectures/a1/readingScene'
import { readingFocus } from '../lectures/a1/faire-connaissance'
import { readingBank } from '../ecrits'
import { production, scenarios } from './scenes'
import { PlaySituation, scenarioPlay } from '../dossier/RoleCards'
import { SpeakingStory } from './SpeakingStory'

function Lines({n}:{n:number}) {
  return Array.from({length:n},(_,i)=><div className="fle-line" key={i}/>)
}

export function ScenarioPage({face,correction}:{face:Face,level:string,correction:boolean}) {
  const {unit,part,options} = face
  if (part==='PO') {
    if (options.poMode==='scenes') return <SpeakingStory face={face} correction={correction}/>
    const play = scenarioPlay(face)
    return <article className="fle-activity fle-dossier fle-scenario" data-step={part} data-unit={unit} data-scenario={play.scenario} lang="fr">
      <header><b>{parts.PO}</b>{correction && <span>Corrigé</span>}</header>
      <div><b className="fd-level">Situation {play.scenario+1}</b>
        <h2>{play.title}</h2></div>
      <PlaySituation play={play}/>
      {correction ? <section className="fd-dialogue">
        <h3>Exemple de début d’échange</h3>
        {[...play.actors].sort((a,b)=>play.speakers.indexOf(a.letter)-play.speakers.indexOf(b.letter)).map(a=><p key={a.letter}><b>{a.letter}　</b>{a.cue}</p>)}
        <h3>Repères pour le dialogue</h3>
        {play.questions.map(([q,a])=><p key={q}>{q} <b>{a}</b></p>)}
      </section> : <section><h3>Préparation</h3>
        <p>{play.questions.map(([question])=>question).join(' ')}</p>
        <Lines n={3}/>
      </section>}
      <p className="fd-note"><b>Jouez</b> la scène à deux. <b>Prenez</b> chacun une carte, puis <b>échangez</b> les rôles.</p>
    </article>
  }
  const index = part==='CE' ? readingIndex(unit,options.scenario ?? 0) : options.scenario ?? 0
  const other=part==='CE' ? extraReading(unit,index) : undefined
  const task=part==='PE' ? extraWriting(unit,index) : undefined
  const focus=readingFocus[unit]?.[index]
  const document = part === 'CE' ? readingBank(unit)?.[index] : undefined
  const writing = part === 'PE' && (task || options.writingMode || options.writingRevision || options.practice || focus) ? writtenPractice(face).select(options.practice)[0] : undefined
  const source = document ?? writing
  // Certaines PE ont un support indépendant de la lecture du même numéro.
  const linked = writing && readingBank(unit)?.[index]?.[0] === writing[0]
  const monthImage=writing && unit==='mois' ? monthImages[writing[0]] : undefined
  const picture = writing && (monthImage ?? writingImage(unit, writing[0]))
  const illustration = task ? task.image : other ? undefined : picture ? picture : unit==='salutations' ? greetingArt(index) : source && (document || linked) && readingScene(source[0])
  const advanced = options.advanced
  const scene = source || other ? undefined : production(scenarios(unit)[index],advanced)
  const title = other?.title ?? source?.[0] ?? scene!.title
  const content = (part==='CE' && (document || other) ? readingText(unit,index,!!advanced) : source?.[advanced ? 2 : 1]) ?? scene!.content
  const layout=other ?? task ?? (part==='CE' ? originalLayout(title,content) : {genre:'situation' as const})
  const promptOnly=options.writingMode && writing && !task?.format && layout.genre==='situation' && writingIndices(unit,'prompt').includes(index)
  const reply=options.writingMode && (task?.genre==='mail' || task?.genre==='sms')
  const clock=writing?.[7] && <img className="fd-writing-clock"
    src={`/lib/images/grammaire/fle/supports/horloge-${writing[7]}.webp`}
    alt="Lisez la petite aiguille bleue pour les heures et la grande aiguille orange pour les minutes."/>
  const photo=messagePicture(task,options.writingPhoto)
  const attachment=photo ? <img className="fd-attached-photo" src={photo[0]} alt={photo[1]}/> : clock
  if ((task?.format || promptOnly || reply) && writing) {
    return <article className="fle-activity fle-dossier fle-scenario" data-step="PE" data-unit={unit} data-scenario={index} data-document={layout.genre} data-writing="compact" data-prompt={layout.genre==='situation' || undefined} lang="fr">
      <header><b>{parts.PE}</b>{correction && <span>Corrigé</span>}</header>
      {(task?.format==='email' || reply) && <Document layout={layout} title={title} text={content} attachment={attachment}>{content}</Document>}
      <Writing context={promptOnly ? content : undefined} task={writing[advanced ? 5 : 3]}
        response={writing[advanced ? 6 : 4]} lines={task?.format==='email' ? 9 : reply ? 7 : 12}
        advanced={false} correction={correction} compact/>
    </article>
  }
  const reading = part === 'CE'
  const singleVersion=other || (task && task.row[3]===task.row[5])
  const graded = reading && readingLevel(unit)==='fle-a1'
  const levelLabel = graded ? (advanced ? 'Difficile · A1.2' : 'Facile · A1.1') : singleVersion ? labels[layout.genre] : source ? (advanced ? 'Avancé' : 'Facile') : (advanced ? 'Écrit renforcé' : 'Écrit standard')
  const facsimile=task || monthImage || (layout.genre!=='situation' && layout.genre!=='dialogue')
  return <article className="fle-activity fle-dossier fle-scenario" data-step={part} data-unit={unit} data-scenario={index} data-reading={graded ? (advanced ? 'a1.2' : 'a1.1') : undefined} data-document={facsimile ? layout.genre : undefined} lang="fr">
    <header><b>{parts[part]}{graded && isPoster(layout.genre) && ' · '+levelLabel}</b>{correction && <span>Corrigé</span>}</header>
    {isPoster(layout.genre) ? null : facsimile ? <div className="fd-document-heading"><h2>{title}</h2>
      <b className="fd-level">Situation {index+1} · {levelLabel}</b></div> : <>
      <h2>{title}</h2>
      <b className="fd-level">Situation {index+1} · {levelLabel}</b>
    </>}
    <Document layout={layout} title={title} text={content} attachment={attachment}>
      {illustration && <img className="fd-reading-scene" src={illustration[0]} alt={illustration[1]}/>}
      {document && unit === 'heureInvitation' && <ReadingClock {...heureInvitation[index]}/>}
      {clock}
      {reading && unit==='salutations' && content.includes(' — ') ? <span className="gs-speakers">{content.split('\n').map((line,i)=>{
        const [speaker,text]=line.replace(/(\d) h\b/g,'$1\u00a0h').split(' — ')
        return <span key={i}><b>{speaker}</b><span>–</span><span>{text}</span></span>
      })}</span> : content}
    </Document>
    {writing ? <Writing task={writing[advanced ? 5 : 3]} response={writing[advanced ? 6 : 4]}
      lines={task && task.row[3]===task.row[5] ? (unit.startsWith('fle-b1-') ? 12 : 8) : (task || monthImage) && advanced ? 8 : undefined}
      advanced={!!advanced} correction={correction}/> : other ? <>
      <p className="fle-instruction"><b>Lisez</b> le document. <b>Cochez</b> ou <b>écrivez</b> la bonne réponse.</p>
      <FleQuestions pool={scenePool(unit,index,!!advanced)} selection={options.questions} correction={correction}/>
    </> : reading ? <>
      <p className="fle-instruction"><b>Lisez</b> le document.{' '}
        {unit === 'portrait' && 'Repérez les mots qui décrivent la personne. '}
        {unit === 'dateInvitation' && 'Cherchez les jours de la semaine. '}
        {unit === 'saisons' && 'Repérez la saison et les activités. '}
        {unit === 'heureInvitation' && 'Cherchez les heures. Que se passe-t-il à chaque heure ? '}
        {unit === 'a1-l03' && 'Repérez les personnes, le motif de l’invitation et la réponse. '}
        {unit === 'buffet' && 'Repérez les aliments et les tâches de chacun. '}
        {unit === 'adresse' && 'Vérifiez les noms, les numéros et les lieux. '}
        {unit === 'logements' && 'Repérez le type de logement et les besoins de la personne. '}
        {unit === 'a1-l04' && 'Suivez les indications pour retrouver les pièces et les objets. '}
        {unit === 'a1-l05' && 'Cherchez ce que chaque appareil peut faire et ce qui ne marche pas. '}
        {unit === 'reparateurs' && 'Repérez le métier, le travail demandé et le moment de la visite. '}
        {unit === 'pannes' && 'Repérez la panne, le lieu et les disponibilités pour un rendez-vous. '}
        {unit === 'a1-l06' && 'Suivez les indications pour trouver les lieux et les objets dans l’immeuble. '}
        {unit === 'qualites' && 'Observez les gestes des voisins et les mots qui décrivent leur attitude. '}
        {unit === 'vieClasse' && 'Cherchez qui donne la consigne et à qui elle s’adresse. '}
        {unit === 'animaux' && 'Repérez l’animal. Que peut-on faire ? Que faut-il éviter ? '}
        {unit === 'voisinage' && 'Repérez le lieu et la règle à respecter. '}
        {unit === 'a1-l07' && 'Repérez le jour et l’heure. Vérifiez ce qui change. '}
        {unit === 'campus' && 'Repérez le point de départ. Suivez les indications jusqu’au lieu demandé. '}
        {unit === 'materiel' && 'Cherchez le matériel nécessaire et les gestes à faire. '}
        {unit === 'devoirs' && 'Repérez le travail demandé et le moment où il faut le terminer. '}
        {unit === 'inscription' && 'Cherchez les documents à présenter et le lieu de chaque démarche. '}
        {unit === 'tempsJournee' && 'Cherchez les moments de la journée. Que se passe-t-il avant et après ? '}
        {unit === 'rituels' && 'Repérez les habitudes du matin et du soir. Qui fait quoi ? '}
        {unit === 'a1-l08' && 'Cherchez les objets et les vêtements. Dans quel ordre la personne se prépare-t-elle ? '}
        {unit === 'troisRepas' && 'Repérez le repas, son heure et les aliments. '}
        {unit === 'quotidien' && 'Cherchez qui fait chaque activité. Est-ce tous les jours ou seulement parfois ? '}
        {unit === 'outilsBureau' && 'Repérez le matériel. De quoi la personne a-t-elle besoin ? '}
        {unit === 'a1-l09' && 'Cherchez qui fait chaque action. Que montre cette action ? '}
        {unit === 'entreprise' && 'Repérez les personnes et les lieux. Que va-t-il se passer ensuite ? '}
        {unit === 'a1-l10' && 'Repérez le vêtement et sa taille. Est-ce qu’il va à la personne ? '}
        {unit === 'cadeaux' && 'Pour qui est le cadeau ? Comparez les prix et les goûts. '}
        {unit === 'couleurs' && 'Cherchez les mots de couleur. Quel objet va avec chaque couleur ? '}
        {unit === 'accessoires' && 'Quel accessoire cherchez-vous ? Repérez les détails et les lieux. '}
        {unit === 'matieres' && 'Cherchez le nom de la matière. Quel vêtement est concerné ? '}
        {unit === 'tenue' && 'Qui porte quoi ? Cherchez les vêtements et les accessoires utiles. '}
        {unit === 'a1-l11' && 'Que veut manger la personne ? Vérifiez les ingrédients du plat. '}
        {unit === 'boissons' && 'Qui boit quoi ? Cherchez les mots « avec » et « sans ». '}
        {focus ? <>Repérez {focus}. Pour chaque question, utilisez le texte. <b>Cochez</b> la bonne réponse parmi les choix. Sur les lignes, <b>écrivez</b> votre réponse.</>
          : <><b>Cochez</b> ou <b>écrivez</b> la bonne réponse.</>}</p>
      <FleQuestions pool={scenePool(unit,index,!!advanced)} selection={options.questions} correction={correction}/>
    </> : <Production scene={scene!} advanced={!!advanced} correction={correction}/>}
  </article>
}

function Production({scene,advanced,correction}:{
  scene:ReturnType<typeof production>,advanced:boolean,correction:boolean
}) {
  const {task,model,extra,example} = scene
  const response = model + (advanced ? ' '+example : '')
  return <Writing task={task} extra={extra} response={response} advanced={advanced} correction={correction}/>
}

// La situation et l’action à réaliser se lisent dans le même paragraphe.
// Ne pas accentuer les infinitifs du contexte, par exemple « vous ne pouvez pas venir ».
function writingInstruction(text:string) {
  const action=Array.from(text.matchAll(/(?<!\S)\p{Lu}\p{L}+/gu)).find(match=>imperativeVerbs.has(match[0].toLowerCase()))
  if (!action) return renderActivityWords(text)
  return <>{text.slice(0,action.index)}{renderActivityWords(text.slice(action.index))}</>
}

function Writing({task,context,extra,response,advanced,correction,lines,compact}:{
  task:string,context?:string,extra?:string,response:string,advanced:boolean,correction:boolean,lines?:number,compact?:boolean
}) {
  return <>
      <section>
        {!compact && <h3>À vous d’écrire</h3>}
        <p className="fle-instruction">{context && context+' '}{compact ? writingInstruction(task) : renderActivityWords(task)}</p>
        {advanced && extra && <p>{renderActivityWords(extra)}</p>}
      </section>
      {correction ? <section><h3>Exemple de réponse</h3><p className="fd-key fd-text">{response}</p>
        <p>D’autres formulations sont possibles. Vérifier le destinataire et les informations demandées.</p>
      </section> : <section><Lines n={lines ?? (advanced ? 10 : 7)}/></section>}
      {!compact && <p className="fd-note"><b>Relisez</b> votre texte. Avez-vous donné toutes les informations demandées ?</p>}
    </>
}
