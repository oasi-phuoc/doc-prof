import { Exercices as ExercicesDeterminants } from '../grammaire/a1/determinants/Exercices'
import { ateliersDeterminants } from '../grammaire/a1/determinants'
import { Rencontres, GroupesPossessifs } from '../grammaire/a1/rencontres/Rencontres'
import { FicheFamille } from '../grammaire/a1/rencontres/Famille'
import { leconsFamille } from '../grammaire/a1/rencontres/menu'
import { rencontres } from '../grammaire/a1/rencontres/modeles'
import { CadransHeure } from '../vocabulaire/CadransHeure'
import { Possessifs } from '../grammaire/Possessifs'
import { PossessiveReference } from './FamilyGrammar'
import { notions, secondeFeuille } from '../theorie'
import { NotionPage } from '../theorie/NotionPage'
import { AnswerBox } from '@/fle/AnswerBox'
import { AccordsA1 } from '../grammaire/AccordsA1'
import { accordRange } from '../grammaire/accords-a1'
import { Origine } from '../grammaire/OriginePage'
import { EtreExercise } from '../grammaire/EtreExercise'
import { GreetingListening } from '../GreetingListening'
import { consignesCO } from '../vocabulaire/annonces'
import { illustratedCard } from '../vocabulaire/dessins'
import { refreshPosition } from '../vocabulaire/description'
import { libelleMot } from '../vocabulaire/articles'
import { FleQuestions } from '../comprehension/QuestionList'
import { dossierPool } from '../comprehension/dossier'
import { objectives } from '../entrainement/plan'
import { describe } from '../entrainement/lexique'
import { TrainingPage } from '../entrainement/Fiche'
import type { Course } from '@/grammaire/theory/fle/course'
import { isTask, tasks } from './pratique'
import { Support } from './Support'
import { InvitationTask } from './InvitationTask'
import { isInvitationUnit } from './invitations'
import { HomeTask } from './HomeTask'
import { GoodForm } from '../grammaire/GoodForm'
import { Consigne } from '../entrainement/Consigne'
import { GrammarTheory, LessonObjectives } from './LessonSections'
import { Lexicon } from './Lexicon'
import { GreetingSheet, Salutations } from '../Salutations'
import { VocabulaireA1 } from '../entrainement/VocabulaireA1'
import { definitionsPerPage, chapter, parts, vocabulary, lexiconSize, type Face } from './parcours'
import { WordCards, SelectedPractice } from './WordCards'
import { ordered } from './worksheet'
import { rolePlay, PlaySituation, RoleCards } from './RoleCards'
import { drawContent } from './draw'
import { supportCO } from '../co/banque'
import { comprehension, groupUrl } from '../vocabulaire/groupe'
import { Ecoute } from './Ecoute'
import { DossierScene } from '../a2/DossierScene'
import { PersonalGrammar } from './PersonalGrammar'
import { TreeExercise } from './TreeExercise'
import { familyGrammarBanks } from '../grammaire/famille'
import { FamilyExercise } from '../grammaire/relations-sheet'
import { PronomsPossessifs } from '../grammaire/PronomsPossessifs'
import { FamilyGrammar, Timeline } from './FamilyGrammar'
import { notionFor } from './notions'
import { lessonSituations, situationBank } from '../grammaire/banks'
import { IdentityVerbs } from '../grammaire/ExercicesIdentite'
import { Practice } from '../grammaire/Practice'
import './dossier.css'

// Reprendre de courts échanges de la notion, en variant les formes avant
// de répéter une réponse. La consigne et le corrigé de l’exercice restent séparés.
function theoryExamples(cases: readonly {cue:string,marked:string,answer:string}[]) {
  const sorted=[...cases].sort((a,b)=>(a.cue.length+a.marked.length)-(b.cue.length+b.marked.length))
  const variants=new Set<string>()
  const first=sorted.filter(({answer})=>{
    const key=answer.toLowerCase()
    if (variants.has(key)) return false
    variants.add(key)
    return true
  })
  return [...first,...sorted.filter(row=>!first.includes(row))].slice(0,5).map(row=>[row.cue,row.marked])
}

function Lines({ count = 1 }: { count?: number }) {
  return <div aria-hidden>{Array.from({length: count }, (_, i) => <div className="fle-line" key={i}/>)}</div>
}
function Questions({ rows, correction }: { rows: string[][], correction: boolean }) {
  return <div className="fd-questions">{rows.map(([q, answer], i) => <section key={i}>
    <h3><b className="fle-num">{i+1}.</b> {q}</h3>
    {correction ? <p className="fd-key">{answer}</p> : <Lines/>}
  </section>)}</div>
}
export function Dossier({ lesson, face, correction, exerciseNumbers, lexiconHeading, audioInHeading }: { audioInHeading?:boolean, lexiconHeading?:React.ReactNode, exerciseNumbers?:number[], lesson: Course, face: Face, correction: boolean }) {
  const { unit, options, part, index, count } = face
  const first = chapter(unit)
  if (face.cardSide) {
    const play = rolePlay(lesson, face)
    if (play) return <RoleCards play={play} side={face.cardSide}/>
  }
  const play = part === 'PO' ? rolePlay(lesson,face) : undefined
  const { draw } = options
  const bank = face.verb ? lessonSituations(unit === 'nationalites' ? 'fle-a1-l01-1' : 'fle-a1-l01-2')
    : options.grammarNotion ? familyGrammarBanks[notionFor(unit,options.grammarNotion)?.[0] ?? options.grammarNotion]
    : options.grammarRevision && situationBank(unit,options.grammarRevision)
  const words = options.words?.length ? options.words.map(w=>illustratedCard(unit==='descriptionLieu' ? refreshPosition(w) : w)) : vocabulary(lesson, unit)
  const name = unit === 'salutations' ? 'Les salutations' : first?.title ?? lesson.title
  const key = correction && ['vocabulaire','grammaire','CO','CE','PO','PE'].includes(part)
  function frame(content: React.ReactNode, vocabularyLayout=false) {
    return <article className={vocabularyLayout ? "fle-activity fle-dossier va-sheet" : "fle-activity fle-dossier"} lang="fr" data-unit={unit} data-step={part}>
      {!['lexique','vocabulaire','theorie','grammaire'].includes(part) && <header>
        <b>{part==='objectifs' ? 'Objectif' : parts[part]}</b>
        <span>{[key && 'Corrigé',count > 1 && (index+1)+'/'+count].filter(Boolean).join(' · ')}</span>
      </header>}
      {content}
    </article>
  }
  const atelier=part==='grammaire' && face.session && ateliersDeterminants[unit]?.[face.session.tasks[0].id]
  if(atelier)return frame(<ExercicesDeterminants atelier={atelier} face={face} correction={correction}/>,
    atelier.type==='aller'||atelier.type==='retour')
  if (unit==='a1-l02' && options.cahierA1 && face.session?.tasks[0]?.id===6)
    return frame(<GroupesPossessifs face={face} correction={correction}/>)
  if (part==='grammaire' && face.session && rencontres[unit]?.[face.session.tasks[0].id])
    return <Rencontres face={face} correction={correction}/>
  if (part==='theorie' && leconsFamille[unit] && options.grammarRevision===3)
    return frame(<FicheFamille unit={unit}/>)
  if(options.familyMode)return frame(<FamilyExercise mode={options.familyMode} face={face} correction={correction}/>)
  if(options.pronoun) return frame(<PronomsPossessifs mode={options.pronoun} face={face} correction={correction}/>)
  if(options.possessive)return frame(<Possessifs face={face} correction={correction}/>,
    options.possessive==='pluriel' || options.possessive==='singulier')
  if(unit==='a1-l02' && part==='theorie' && index===1)return frame(<PossessiveReference/>)
  if(options.clockReading) return frame(<CadransHeure face={face} correction={correction}/>)
  if(options.treeReading) return frame(<TreeExercise face={face} words={words} correction={correction}/>)
  if(part==='theorie' && face.notion) {
    const page=notions(unit,face.notion).find(n=>n.id===face.notion)
    if(page) return frame(<NotionPage page={index===1 ? secondeFeuille(page.id) ?? page : page}/>)
  }
  const accord=options.accordA1 ?? face.accordA1
  if (accord) {
    const {value}=accordRange(accord,options.practiceQuantity)
    return frame(<AccordsA1 mode={accord} jobs={unit==='metiers'} words={words} seed={draw ?? options.group ?? 0}
      batch={face.grammarBatch ?? {offset:0,length:value,total:value}} correction={correction}/>)
  }
  if (options.origin) return frame(<Origine practice={options.practice} mode={options.origin} seed={draw ?? 0} batch={face.grammarBatch} correction={correction}/>)
  if (options.etre) return frame(<EtreExercise practice={options.practice} jobs={unit==='metiers'} batch={face.grammarBatch} format={options.etre} correction={correction}
    seed={draw ?? 0} quantity={options.practiceQuantity}/>)
  const notion = part === 'theorie' && notionFor(unit, face.notion)
  if (notion && notion[0]==='temps' && face.index===1) return frame(<Timeline/>)
  if (notion) return frame(<FamilyGrammar notion={notion[0]} title={notion[1]}/>)
  if (part === 'theorie' && (unit === 'nationalites' || unit === 'metiers')) {
    return frame(<PersonalGrammar jobs={unit === 'metiers'} verb={face.verb} index={index}/>)
  }
  if (unit === 'salutations') {
    if (part==='CO') return frame(<GreetingListening seed={options.draw} correction={correction}/>)
    if (options.greeting) return <Salutations practice={options.practice} page={options.greeting} correction={correction}
      seed={options.draw} selection={options.questions} offset={face.grammarBatch?.offset} quantity={face.grammarBatch?.length??options.practiceQuantity} index={index}/>
    if (face.session) return <VocabulaireA1 face={face} cards={words.map(describe)} correction={correction} exerciseNumbers={exerciseNumbers}/>
    return frame(<GreetingSheet face={face} words={words} lexiconHeading={lexiconHeading}/>)
  }
  if (face.session && options.training && first) return <TrainingPage exerciseNumbers={exerciseNumbers} face={face} correction={correction} chapter={first} words={words}/>
  const size = options.view==='explanation' && !options.step ? definitionsPerPage : lexiconSize(unit)
  const list = words.slice(index * size, (index + 1) * size)
  const recap = words.map(w => libelleMot(w.word)).join('　·　')
  const goal = first?.goal ?? lesson.goal
  const { exercises, reading, situation: scene, roles, model, transfer, picture, dialogue, speakers } = drawContent(lesson, face)
  const sheet = lesson.sheets[index] ?? lesson.sheets[0]
  const track = part==='CO' || part==='guide' ? supportCO(unit==='mois'?'dateInvitation':unit, options.track) : undefined
  const oral = track?.src ? comprehension(track.src) : undefined
  const grammar = face.verb ? (unit === 'nationalites' ? 'Le verbe être au présent' : 'Le verbe avoir au présent') : first?.heading ?? sheet.titre
  const writingLevel = options.advanced ? 'Renforcé · fin ' + lesson.level : 'Standard · ' + lesson.level
  const writingCount = lesson.level === 'A1' ? options.advanced ? '5 à 7' : '2 à 3' : options.advanced ? '7 à 9' : '4 à 5'
  const phrases = first?.phrases ?? sheet.exemples.map(e => [e.question, e.reponse.replace(/[[\]]/g,'')])
  const check = first?.check ?? [goal, 'Je réutilise les mots de la leçon dans une phrase.', 'Je comprends un message et je peux y répondre.']
  function body() {
    switch (part) {
      case 'guide': return <>
        <h2>{name}</h2>
        <div className="fd-note"><h3>Objectif du sous-thème</h3><p>{goal}</p></div>
        <section><h3>Situation de départ</h3><p>{scene}</p></section>
        <section><h3>Préparation</h3><p>Prévoir un exemplaire par personne, de quoi écrire et {oral ? 'un appareil pour écouter la piste.' : 'la transcription à lire deux fois, disponible dans les paramètres de la compréhension orale.'}{first?.material && ' ' + first.material} Garder cette page pour l’enseignant.</p></section>
        <div className="fd-table">{[
          ['5 min', 'Découvrir la situation. Faire nommer les objets ou les personnes déjà connus.'],
          ['15 min', 'Montrer les images, dire les mots, puis cacher les légendes. Faire les exercices en binômes.'],
          ['15 min', 'Observer les exemples et faire varier les réponses. ' + grammar + '.'],
          ['10 min', first?.cue ? 'Écouter deux fois. ' + first.cue : 'Écouter une fois pour comprendre la situation et une deuxième fois pour relever les détails.'],
          ['20 min', 'Lire le document, jouer les deux rôles puis écrire un message. Niveau ' + writingLevel.toLowerCase() + '.'],
          ['10 min', 'Reprendre les difficultés et compléter l’autoévaluation.'],
        ].map(([time, line]) => <p key={line}><b>{time}</b><span>{line}</span></p>)}</div>
        <div className="fd-media">{oral ? <Ecoute src={track!.src} label="Support du sous-thème"/> : <p><b>{track!.title}</b> · À lire deux fois</p>}<div><h3>Critère de réussite</h3><p>{first?.check[2] ?? lesson.criteria}</p></div></div>
      </>
      case 'objectifs': return <LessonObjectives goal={goal} scene={scene} check={check}
        grammar={objectives.get(unit)?.goal ?? grammar} phrases={phrases}/>
      case 'lexique': return <Lexicon face={face} words={words} lexiconHeading={lexiconHeading}/>
      case 'vocabulaire':
        if (face.practice && (face.adapted || (draw && lesson.level !== 'A2'))) return <SelectedPractice unit={unit} range={face.vocabularyBatch} words={words}
          quiz={face.practice === 'task'} draw={draw} correction={correction}/>
        if (face.application) {
          if (isInvitationUnit(face.application)) return <InvitationTask unit={face.application} correction={correction}/>
          if (!isTask(face.application)) return <HomeTask unit={face.application} correction={correction}/>
          const task = tasks[face.application]
          return <>
            <h2>{task.title}</h2>
            <p className="fle-instruction">{task.instruction}</p>
            <Support task={task} words={words}/>
            <Questions rows={ordered(task.questions, draw)} correction={correction}/>
          </>
        }
        return !face.practice && list.length ? <>
          <WordCards unit={unit} range={face.vocabularyBatch} list={list} words={words} draw={draw} exercise correction={correction}/>
      </> : <>
        <p className="fle-instruction"><b>Lisez</b> chaque phrase et <b>écrivez</b> votre réponse.</p>
        <Questions rows={ordered(first!.practice, draw)} correction={correction}/>
        <p className="fd-note">{first!.transfer}</p>
        {correction ? <p className="fd-key">{first!.model}</p> : <Lines count={3}/>}
      </>
      case 'theorie': return <GrammarTheory
        title={grammar === 'Les expressions à retenir' ? objectives.get(unit)?.goal ?? grammar : grammar}
        rule={bank?.rule ?? first?.rule ?? sheet.regle.replace(/[[\]]/g,'')}
        chunk={unit==='identite'}
        phrases={unit==='identite' ? phrases : bank ? theoryExamples(bank.cases) :
          sheet.exemples.map(e=>[e.question,e.reponse])} example={first?.example ?? sheet.bilan.replace(/[[\]]/g,'')}>
        {!first && <div className="fd-media"><img src={sheet.image} alt={sheet.alt}/><p>{sheet.situation}</p></div>}
      </GrammarTheory>
      case 'grammaire': return unit==='identite' ? <IdentityVerbs practice={options.practice} draw={draw ?? 0} correction={correction} batch={face.grammarBatch}/> : <>
        {options.grammarNotion && <h3>{notionFor(unit,options.grammarNotion)?.[1]}</h3>}
        {!face.grammarBatch?.offset && <Consigne text="Choisissez la bonne forme et réécrivez la phrase."/>}
        {bank ? <Practice practice={options.practice} bank={bank} batch={face.grammarBatch} correction={correction} draw={draw ?? 0}/> : <>
        <div className="fd-good-forms">{exercises.map(([prompt,answer,...rest],i)=>{
          const choices = [...rest]
          choices.splice((i+1+(draw ?? 0))%(rest.length+1),0,answer)
          return <GoodForm key={i} number={i+1} prompt={prompt} words={choices} answer={answer} correction={correction}/>
        })}</div>
        <section><h3>À vous</h3><p>{first?.transfer ?? sheet.objectif}</p>
          {correction ? <p className="fd-key">{first?.model ?? sheet.exemples[0].reponse.replace(/[[\]]/g,'')}</p> : <Lines count={2}/>}</section>
        </>}
      </>
      case 'CO': return track && <>
        {!audioInHeading && <h2 className="fd-lexicon-title">J’écoute et je comprends
          {oral && <Ecoute key={oral.code} src={groupUrl(oral.code)} selection={oral.code} label={oral.title}/>}
        </h2>}
        {options.scenario != null && <b className="fd-level">Situation {options.scenario+1}</b>}
        <div className="fd-media fle-instruction" data-tcf-id={track.script ? undefined : track.id} data-co-id={track.id}>
          <p><b>{track!.title}</b> · {oral ? <>{consignesCO.instruction} Deux écoutes, chacune après la sonnerie.</>
            : <>Audio à enregistrer. Lisez les questions. Écoutez deux fois le texte lu en classe, puis répondez.</>}</p></div>
        <FleQuestions pool={dossierPool(lesson,face)} selection={options.questions} correction={correction}/>
        {correction && !track.script && track.transcription && track.transcription.length < 410 && <p className="fd-note fd-transcript">{track.transcription}</p>}
      </>
      case 'CE': return <>
        <h2>Je lis et je comprends</h2><section><h3>{reading.genre}</h3><p className="fd-note fd-text">{reading.text}</p></section>
        <p className="fle-instruction"><b>Cochez</b> ou <b>écrivez</b> la réponse à partir du texte.</p>
        <FleQuestions pool={dossierPool(lesson,face)} selection={options.questions} correction={correction}/>
      </>
      case 'PO': return <>
        <h2>On joue la situation</h2>
        {play ? <PlaySituation play={play}/> : <>
        {picture ? <div className="fd-media">{picture.image && <img src={picture.image} alt={picture.alt}/>}<p className="fd-note">{scene}</p></div>
          : <DossierScene lesson={lesson.id} unit={unit} kind="oral"><p className="fd-note">{scene}</p></DossierScene>}
        {roles ? roles.map((role, i) => <section key={i}><h3>Rôle {'AB'[i]}</h3><p>{role}</p></section>)
          : <section><h3>À deux</h3><p>{lesson.roles}</p></section>}
        </>}
        <section><h3>Préparation</h3><p>Notez trois mots utiles et une question. Jouez la scène sans lire vos notes. Puis inversez les rôles.</p>{!(correction && dialogue) && <Lines count={4}/>}</section>
        {correction && (dialogue ? <section className="fd-dialogue"><h3>Exemple d’échange</h3>
          {dialogue.map((line,i) => <p key={i}><b>{speakers[i%2]}　</b>{line}</p>)}
        </section> : <p className="fd-key">{model}</p>)}
        <p className="fd-note">{transfer}</p>
      </>
      case 'PE': return <>
        <h2>Je passe à l’écrit</h2><p className="fd-note">{reading.task}</p>
        <section><h3>Écrivez {writingCount} phrases.</h3>
          {options.advanced && <p>Ajoutez une précision utile et reliez vos idées avec « et », « mais » ou « parce que ».</p>}</section>
        {correction ? <section><h3>{reading.model.split(/[.!?]+/).filter(s => s.trim()).length < Number(writingCount[0])
            ? 'Début de réponse possible' : 'Exemple possible'}</h3><p className="fd-key">{reading.model}</p>
          <p>D’autres formulations sont possibles. Vérifier les informations demandées, la clarté et la forme des phrases.</p></section>
          : <Lines count={options.advanced ? 12 : 8}/>}
        <p className="fd-note">Je relis mon texte. J’ai répondu à la demande. J’ai vérifié les majuscules et les points.</p>
      </>
      case 'bilan': return <>
        <h2>Ce que j’ai appris</h2><div className="fd-note"><h3>{name}</h3><p>{goal}</p></div>
        <section><h3>Mes mots utiles</h3><p>{recap.length <= 180 ? recap : 'Relisez les pages de vocabulaire.'}</p>
          <p>{words.length < 3 ? 'Je recopie les mots à retenir.' : 'J’écris les trois mots que je veux retenir.'}</p><Lines count={2}/></section>
        <section><h3>Mon rappel</h3><p>{first?.phrases[0].join('　—　') ?? sheet.bilan.replace(/[[\]]/g,'')}</p></section>
        <section><h3>Je m’évalue</h3><table><thead><tr><th>Je sais faire</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
          <tbody>{check.map(point => <tr key={point}><td>{point}</td><td><AnswerBox/></td><td><AnswerBox/></td><td><AnswerBox/></td></tr>)}</tbody></table></section>
        <section><h3>Mon prochain objectif</h3><Lines count={2}/></section>
      </>
    }
  }
  return frame(<>
    {(part === 'CE' || part === 'PE') && <b className="fd-level">{writingLevel}</b>}
    {body()}
  </>)
}
