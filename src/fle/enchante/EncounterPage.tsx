import { AnswerBox } from '@/fle/AnswerBox'
import { GoodForm } from '../grammaire/GoodForm'
import { Consigne } from '../entrainement/Consigne'
import { Choices } from '../grammaire/Choices'
import { libelleMot } from '../vocabulaire/articles'
import { useContext } from 'react'
import { FleForms } from '../comprehension/forms'
import { FleQuestions } from '../comprehension/QuestionList'
import recordings from './recordings.json'
import { Ecoute } from '../dossier/Ecoute'
import { FamilyPicture } from '../vocabulaire/FamilyPicture'
import { healthUnits } from '../health-units'
import { isPilotPage, people, personFor } from './inscription'
import { PilotPageView, RegistrationPage } from './RegistrationPage'
import { ateliers } from '../ateliers'
import type { ReactNode } from 'react'
import { accordPages, type AccordPage } from './accords'
import { fleSkills } from '../catalog'
import { choices, courses, pages, fleSheets } from '@/grammaire/theory/fle/course'
import { bankOf, sample, skills, type Draw, type Practice } from './bank'
import { Dialogue } from './Dialogue'
import './encounter.css'

function Lines({ count }: { count: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div className="fle-line" key={i} />)}</div>
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return <section><h3>{title}</h3>{children}</section>
}

function Correction({ text }: { text: string }) {
  return <p className="fle-solution">{text.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith('[') ? <strong key={i}>{part.slice(1, -1)}</strong> : part)}</p>
}

const familyContext: Record<string, string> = {
  'la fille': 'de Nina', 'le couple': 'formé par Ana et Léo', 'la famille': 'de Mila',
}

function ShortExercises({ draw, correction }: { draw: Draw; correction: boolean }) {
  const offset=useContext(FleForms)?.questionStart??0
  const { images, pairs, practiceRows, pictureOptions, questionRow, casesFor } = bankOf(draw)
  const other = !['fle-a1-l01','fle-a1-l10'].includes(draw.topic)
  const shopping = draw.topic === 'fle-a1-l10'
  const { selection, exercise, avoir, seed } = draw
  const rows = selection.rows!
  const illustration = (entry: typeof images[number]) => draw.topic === 'fle-a1-l02'
    ? <FamilyPicture word={entry.word} image={entry.image} />
    : <img src={entry.image} alt={libelleMot(entry.word)} />
  const prompts = practiceRows(exercise, avoir, selection)
  const cases = casesFor(exercise, selection)
  let atelier = exercise === 'write' && !pairs && rows.length === 2 && draw.sheetId && ateliers[draw.sheetId]
  if (exercise === 'write' && cases && rows.length === 2) {
    const [transform, reuse] = sample(cases.length, 2, rows[0]*cases.length + rows[1], rows).map(i => cases[i])
    atelier = { situation:transform.source, consigne:transform.change, reponse:transform.marked,
      action:reuse.production, exemple:reuse.marked }
  }
  if (atelier) {
    const questions = rows.map(i => questionRow(draw, i))
    const hints = [...new Set(questions.map(row => row[1]!))].sort((a,b) => a.localeCompare(b, 'fr'))
    return <div className="fle-workshop">
      <Part title={cases && draw.topic === 'fle-a2-l23' ? '1. Complétez les deux textes.' : '1. Complétez les deux phrases.'}>
        {hints.length === 1 ? <p>Utilisez le même mot deux fois.</p> : <Choices words={hints}/>}
        {questions.map(([prompt, answer], i) => <div className="fle-try" key={i}>
          {correction ? <Correction text={cases?.[rows[i]].marked ?? prompt!.replace('…', '[' + answer! + ']')}/> :
            <><p>{prompt}</p><Lines count={1}/></>}
        </div>)}
      </Part>
      <div className="fle-document"><b>La situation</b><p>{atelier.situation}</p></div>
      <Part title="2. Utilisez la règle.">
        <p>{atelier.consigne}</p>
        {correction ? <Correction text={atelier.reponse}/> : <Lines count={2}/>}
      </Part>
      <Part title="3. À vous de répondre.">
        <p>{atelier.action}</p>
        {correction ? <><p><b>Exemple de réponse</b></p><Correction text={atelier.exemple}/></> : <Lines count={3}/>}
      </Part>
    </div>
  }
  const countries = draw.accord === 'nationalites'
  if (pairs && exercise === 'words') return <>
    <Part title="Observez les images. Lisez les deux phrases de chaque ligne.">
      <table className="fle-accords">
        <thead><tr><th>{countries ? 'Pays' : 'Métier'}</th><th>Masculin</th><th>Féminin</th></tr></thead>
        <tbody>{rows.map(i => {
          const entry = pairs[i]!
          return <tr key={i}>
            <th scope="row"><img src={entry.image} alt={countries ? '' : entry.word}/>{countries && entry.word}</th>
            <td>Il est <b>{entry.masculine}</b>.</td>
            <td>Elle est <b>{entry.feminine}</b>.</td>
          </tr>
        })}</tbody>
      </table>
    </Part>
    <Part title="Je retiens">
      {countries ? <>
        <p>Pour dire ma nationalité, j’utilise le verbe <b>être</b>.</p>
        <p>Il est italien. Elle est italienne. Le mot change.</p>
        <p>Il est suisse. Elle est suisse. Le mot reste le même.</p>
      </> : <>
        <p>Un vendeur, une vendeuse. Il est <b>vendeur</b>. Elle est <b>vendeuse</b>.</p>
        <p>Un dentiste, une dentiste. Le mot <b>dentiste</b> reste le même.</p>
      </>}
    </Part>
    <Part title="À deux"><p>Cache la colonne de droite. Ton partenaire lit la phrase avec « il ».
      Dites la phrase avec « elle ». Puis changez de rôle.</p></Part>
  </>
  if (exercise === 'words') return <>
    <Part title="Regardez les images. Lisez les mots à voix haute.">
      <div className="fle-pictures">{rows.map(i => {
        const entry = images[i]!
        return <figure key={i}>{illustration(entry)}<figcaption>{libelleMot(entry.word)}</figcaption></figure>
      })}</div>
    </Part>
    <Part title="Lisez les phrases. Retrouvez le mot de chaque image.">
      {rows.map((i, n) => <p key={i}>{offset + n + 1}. {images[i]!.sentence}</p>)}
    </Part>
    <Part title="Cachez les mots. Écrivez le mot de chaque image.">
      {rows.map((i, n) => <p className="fle-label-line" key={i}>{offset + n + 1}. {correction ? libelleMot(images[i]!.word) : <span />}</p>)}
    </Part>
    <Part title="À deux"><p>Choisissez une image. {other ? 'Décrivez ce que vous voyez.' : shopping ? 'Faites une demande avec « Je voudrais » ou « Pourriez-vous ».' : 'Faites une phrase avec « être » ou « avoir ».'} Votre partenaire montre l’image.</p></Part>
  </>
  if (exercise === 'scenes' || exercise === 'images') return <>
    {draw.topic === 'fle-a1-l02' && rows.some(i => i < 20) && <p>Pour les liens de famille, utilisez l’album de Mila.</p>}
    <p className="fle-instruction"><b>Cochez</b> l’image qui correspond {exercise === 'images' ? 'au mot.' : 'à la phrase.'}</p>
    {rows.map((i, n) => <Part key={i} title={`${offset + n + 1}. ${prompts[i]}` +
      (draw.topic === 'fle-a1-l02' && familyContext[prompts[i]] ? ' ' + familyContext[prompts[i]] : '')}>
      <div className="fle-pictures">{pictureOptions(draw, i).map(option => <figure key={option.word}>
        {illustration(option)}
        <figcaption><AnswerBox checked={correction && option===images[i]}/></figcaption>
      </figure>)}</div>
    </Part>)}
  </>
  if (exercise==='text' && (pairs || !shopping && !other)) return <>
    <Consigne text="Choisissez la bonne forme et réécrivez la phrase."/>
    <div className="fd-good-forms">{rows.map((i,n)=>{
      const {prompt,options,answer}=choices(questionRow(draw,i),Math.abs(seed)+offset+n)
      return <GoodForm key={i} number={offset+n+1} prompt={prompt!} words={options} answer={answer!}
        correction={correction} reason={cases?.[i].reason}/>
    })}</div>
  </>
  const write = exercise === 'write'
  const dialogue = exercise === 'dialogue'
  return <>
    {pairs && !cases && <div className="fle-document">
      <p>{countries ? 'Les deux personnes ont la même nationalité.' : 'Les deux personnes font le même métier.'}</p>
      <p><b>Exemple</b> · {countries ? 'Il est australien. Elle est australienne.' : 'Elle est musicienne. Il est musicien.'}</p>
    </div>}
    <p>{write ? <><b>Complétez</b> puis <b>écrivez</b> chaque phrase en entier.</>
      : <><b>Cochez</b> {dialogue ? 'la réponse adaptée.' : pairs ? 'le mot qui convient.' : shopping || other ? 'la bonne réponse.' : 'la bonne forme du verbe.'}</>}</p>
    {rows.map((i, n) => {
      const { prompt, options, answer } = choices(questionRow(draw, i), Math.abs(seed) + offset + n)
      return <Part key={i} title={`${offset + n + 1}. ${prompt}`}>
        {write ? correction ? <p className="fle-solution">{prompt!.replace('…', pairs ? answer! + '.' : answer!).replace(/’ +/g, '’')}</p> : <Lines count={2} />
          : <div className="fle-options">{options.map(option => <p key={option}>
            {option}<AnswerBox checked={correction && answer===option}/>
          </p>)}</div>}
        {correction && cases && <p className="fle-solution">{cases[i].reason}</p>}
      </Part>
    })}
    {dialogue && <Part title="À deux"><p>Choisissez un échange. Jouez les deux rôles avec votre partenaire. {other ? 'Changez un détail et recommencez.' : shopping ? 'Changez un détail de la demande.' : 'Changez les informations pour vous présenter.'}</p></Part>}
  </>
}

function SkillPage({ draw, correction }: { draw: Draw; correction: boolean }) {
  const { skill, selection } = draw
  const { id } = selection
  const { situation, message, reading } = bankOf(draw)
  const other = !['fle-a1-l01','fle-a1-l10'].includes(draw.topic)
  const shopping = draw.topic === 'fle-a1-l10'
  const scene = situation(id)
  const multi = draw.exercise === 'task'
  if (skill === 'CO' || skill === 'CE') {
    const listening = skill === 'CO'
    const source = listening ? message(id) : reading(id)
    return <>
      {listening && multi && scene.image && <figure className="fle-opening">
        <img src={scene.image} alt={scene.alt} />
        <figcaption>{scene.intro}</figcaption>
      </figure>}
      {listening ? correction
        ? <Part title="Message à lire deux fois"><p className="fle-document">{source.text}</p></Part>
        : <p className="fle-instruction"><b>Écoutez</b> le message deux fois. <b>Répondez</b> aux questions.</p>
        : <Part title={reading(id).genre}><p className="fle-document">{source.text}</p></Part>}
      {!listening && <p className="fle-instruction"><b>Lisez</b> le document. <b>Répondez</b> avec les informations du texte.</p>}
      <FleQuestions pool={{key:source.text,questions:bankOf(draw).comprehension(skill,id)}}
        selection={{key:source.text,ids:selection[skill]??[],edits:selection.edits?.[skill]}} correction={correction}/>
    </>
  }
  const roles = <div className="fle-roles">
    <Part title="Rôle A"><p>{scene.roleA}</p></Part>
    <Part title="Rôle B"><p>{scene.roleB}</p></Part>
  </div>
  const introductions = draw.topic === 'fle-a1-l01'
  if (introductions && skill === 'PO' && correction) {
    return <>
      <p>{scene.intro}</p>
      {roles}
      <Part title="Exemple de dialogue"><Dialogue text={scene.oralModel}/></Part>
      {id && Object.hasOwn(recordings, id) && <Ecoute src={'/lib/audio/fle/a1/enchante/' + id + '.mp3'} label="Échange à écouter"/>}
    </>
  }
  return <>
    <div className="fle-recap">
      {scene.image && <img src={scene.image} alt={scene.alt} />}
      <p>{scene.intro}</p>
    </div>
    {!multi && <div className="fle-document">
      <p><b>Message</b> · {message(id).text}</p>
      <p><b>{reading(id).genre}</b> · {reading(id).text}</p>
    </div>}
    {skill === 'PO' ? <>
      <Part title="1. Préparez la rencontre"><p>Choisissez un rôle chacun. Inventez les informations qui manquent.</p></Part>
      {roles}
      <Part title="2. Jouez la scène"><p>Saluez votre partenaire. Écoutez sa réponse et posez une question. Puis échangez les rôles.</p></Part>
      {correction ? <Part title="Exemple de dialogue"><p className="fle-solution">{scene.oralModel}</p></Part>
        : <Part title="Notes pour parler"><Lines count={multi ? 3 : 1}/></Part>}
      {shopping ? <Part title="3. Confirmez votre choix"><p>Répétez la demande avec « Je voudrais » ou « Pourriez-vous ». Précisez un détail et remerciez votre partenaire.</p></Part>
        : <Part title="3. Vérifiez"><p>Répétez les informations de votre partenaire. Demandez si vous avez bien compris.</p></Part>}
    </> : <>
      <Part title="1. Préparez votre réponse"><p>{scene.writing}</p></Part>
      <Part title="2. Écrivez"><p>{other ? "Écrivez des phrases courtes." : shopping ? <>Faites une demande polie avec <b>je voudrais</b> ou <b>pourriez-vous</b>.</> : <>Utilisez une forme d’<b>être</b> et une forme d’<b>avoir</b>.</>} Vous pouvez inventer les informations qui manquent.</p>
        {correction ? <p className="fle-solution"><b>Exemple possible</b> · {scene.writtenModel}</p> : <Lines count={multi ? 9 : 5}/>}
      </Part>
      <Part title="3. Relisez"><p>□ J’ai donné les informations demandées.</p><p>□ {other ? 'J’ai vérifié les mots de la leçon.' : shopping ? 'Ma demande est polie et précise.' : 'J’ai vérifié les noms et les deux verbes.'}</p></Part>
    </>}
  </>
}

export function EncounterPage({ draw, correction }: { draw: Draw; correction: boolean }) {
  const { skill, exercise, selection, avoir } = draw
  const person = personFor(selection.id)
  if (isPilotPage(exercise)) return <PilotPageView page={exercise} person={person ?? people[0]!} correction={correction}/>
  if (person && skill) return <RegistrationPage person={person} draw={draw} correction={correction}/>
  const { title, message, reading, grammar: notion } = bankOf(draw)
  const label = draw.accord ? accordPages[exercise as AccordPage] : skill ? fleSkills[skill] : pages[exercise as Practice]
  // Les identifiants de banque restent stables quand une leçon change de position.
  const course = courses.find(c => 'fle-' + c.id === draw.topic)
  const health = course && healthUnits[course.id]
  const enrichedA1 = draw.topic?.startsWith('fle-a1-') && !['fle-a1-l01','fle-a1-l10'].includes(draw.topic)
  const sheet = enrichedA1 && draw.sheetId
    ? fleSheets.find(s => s.id === draw.sheetId) : undefined
  const grammar = notion ?? sheet?.titre ?? (!['fle-a1-l01','fle-a1-l10'].includes(draw.topic) ? title : draw.topic === 'fle-a1-l10' ? 'Demander poliment en magasin' : `Le verbe ${avoir ? 'avoir' : 'être'} au présent`)
  const heading = draw.accord ? exercise === 'images' ? title : 'Le masculin et le féminin'
    : draw.topic === 'fle-a1-l01' && (exercise === 'words' || exercise === 'images') ? 'L’identité'
    : (skill === 'CO' || skill === 'CE') && (enrichedA1 || notion) ? title
    : skill === 'CO' ? message(selection.id).title
    : skill ? reading(selection.id).title : ['text', 'write', 'scenes'].includes(exercise) ? grammar : title
  return <article className={`fle-activity fle-encounter fle-${exercise}`} lang="fr">
    <header><b>{label}</b>
      <b>{correction && 'Corrigé '}{!health && skill && exercise === 'task' && `${skills.indexOf(skill) + 1} / 4`}</b>
    </header>
    {(skill || !['text','write'].includes(exercise)) && <h2>{heading}</h2>}
    {skill ? <SkillPage draw={draw} correction={correction}/> : <ShortExercises draw={draw} correction={correction}/>}
  </article>
}
