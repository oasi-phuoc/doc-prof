import type { ReactNode } from 'react'
import { fleSkills } from '../catalog'
import { choices, fleSheets, pages } from '@/grammaire/theory/fle/course'
import { images, message, pictureOptions, practiceRows, questionRow, reading, situation, skills, type Draw, type Practice } from './bank'
import './encounter.css'

function Lines({ count }: { count: number }) {
  return <div aria-hidden="true">{Array.from({ length: count }, (_, i) => <div className="fle-line" key={i} />)}</div>
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return <section><h3>{title}</h3>{children}</section>
}

function ShortExercises({ draw, correction }: { draw: Draw; correction: boolean }) {
  const { selection, exercise, avoir, seed } = draw
  const rows = selection.rows!
  const prompts = practiceRows(exercise, avoir)
  if (exercise === 'words') return <>
    <Part title="Regarde les images. Lis les mots à voix haute.">
      <div className="fle-pictures">{rows.map(i => {
        const entry = images[i]!
        return <figure key={i}><img src={entry.image} alt={entry.word}/><figcaption>{entry.word}</figcaption></figure>
      })}</div>
    </Part>
    <Part title="Lis les phrases. Retrouve le mot de chaque image.">
      {rows.map((i, n) => <p key={i}>{n + 1}. {images[i]!.etre}</p>)}
    </Part>
    <Part title="Cache les mots. Écris le mot de chaque image.">
      {rows.map((i, n) => <p className="fle-label-line" key={i}>{n + 1}. {correction ? images[i]!.word : <span />}</p>)}
    </Part>
    <Part title="À deux"><p>Choisis une image. Fais une phrase avec « être » ou « avoir ». Ton partenaire montre l’image.</p></Part>
  </>
  if (exercise === 'scenes' || exercise === 'images') return <>
    <p><b>Coche</b> l’image qui correspond {exercise === 'images' ? 'au mot.' : 'à la phrase.'}</p>
    {rows.map((i, n) => <Part key={i} title={`${n + 1}. ${prompts[i]}`}>
      <div className="fle-pictures">{pictureOptions(draw, i).map(option => <figure key={option.image}>
        <img src={option.image} alt={option.word} />
        <figcaption>{correction && option === images[i] ? '✓' : '□'}</figcaption>
      </figure>)}</div>
    </Part>)}
  </>
  const write = exercise === 'write'
  const dialogue = exercise === 'dialogue'
  return <>
    <p>{write ? <><b>Complète</b> puis <b>écris</b> chaque phrase en entier.</>
      : <><b>Coche</b> {dialogue ? 'la réponse adaptée.' : 'la bonne forme du verbe.'}</>}</p>
    {rows.map((i, n) => {
      const { prompt, options, answer } = choices(questionRow(draw, i), Math.abs(seed) + n)
      return <Part key={i} title={`${n + 1}. ${prompt}`}>
        {write ? correction ? <p className="fle-solution">{prompt!.replace('…', answer!)}</p> : <Lines count={2} />
          : <div className="fle-options">{options.map(option => <p key={option}>
            <span>{correction && answer === option ? '✓' : '□'}</span>{option}
          </p>)}</div>}
      </Part>
    })}
    {dialogue && <Part title="À deux"><p>Choisis un échange. Joue les deux rôles avec ton partenaire. Change les informations pour te présenter.</p></Part>}
  </>
}

function SkillPage({ draw, correction }: { draw: Draw; correction: boolean }) {
  const { skill, selection } = draw
  const { id } = selection
  const scene = situation(id)
  const sheet = fleSheets.find(item => item.id === scene.sheet)
  const multi = draw.exercise === 'task'
  if (skill === 'CO' || skill === 'CE') {
    const listening = skill === 'CO'
    const source = listening ? message(id) : reading(id)
    return <>
      {listening && multi && sheet && <figure className="fle-opening">
        <img src={sheet.image} alt={scene.alt} />
        <figcaption>{scene.intro}</figcaption>
      </figure>}
      {listening ? correction
        ? <Part title="Message à lire deux fois"><p className="fle-document">{source.text}</p></Part>
        : <p><b>Écoute</b> le message deux fois. <b>Réponds</b> aux questions.</p>
        : <Part title={reading(id).genre}><p className="fle-document">{source.text}</p></Part>}
      {!listening && <p><b>Lis</b> le document. <b>Réponds</b> avec les informations du texte.</p>}
      {selection[skill]!.map((index, n) => {
        const [question, answer] = source.questions[index]!
        return <Part title={`${n + 1}. ${question}`} key={index}>
          {correction ? <p className="fle-solution">{answer}</p> : <Lines count={1}/>}
        </Part>
      })}
    </>
  }
  return <>
    <div className="fle-recap">
      {sheet && <img src={sheet.image} alt={scene.alt} />}
      <p>{scene.intro}</p>
    </div>
    {!multi && <div className="fle-document">
      <p><b>Message</b> · {message(id).text}</p>
      <p><b>{reading(id).genre}</b> · {reading(id).text}</p>
    </div>}
    {skill === 'PO' ? <>
      <Part title="1. Préparez la rencontre"><p>Choisissez un rôle chacun. Inventez les informations qui manquent.</p></Part>
      <div className="fle-roles">
        <Part title="Rôle A"><p>{scene.roleA}</p></Part>
        <Part title="Rôle B"><p>{scene.roleB}</p></Part>
      </div>
      <Part title="2. Jouez la scène"><p>Saluez votre partenaire. Écoutez sa réponse et posez une question. Puis échangez les rôles.</p></Part>
      {correction ? <Part title="Exemple de dialogue"><p className="fle-solution">{scene.oralModel}</p></Part>
        : <Part title="Notes pour parler"><Lines count={multi ? 3 : 1}/></Part>}
      <Part title="3. Présentez votre partenaire"><p>Donnez son prénom, sa nationalité et son métier. Ajoutez un détail avec « il a » ou « elle a ».</p></Part>
    </> : <>
      <Part title="1. Préparez votre réponse"><p>{scene.writing}</p></Part>
      <Part title="2. Écrivez"><p>Utilisez une forme d’<b>être</b> et une forme d’<b>avoir</b>. Vous pouvez inventer les informations qui manquent.</p>
        {correction ? <p className="fle-solution"><b>Exemple possible</b> · {scene.writtenModel}</p> : <Lines count={multi ? 9 : 5}/>}
      </Part>
      <Part title="3. Relisez"><p>□ J’ai donné les informations demandées.</p><p>□ J’ai vérifié les noms et les deux verbes.</p></Part>
    </>}
  </>
}

export function EncounterPage({ draw, correction }: { draw: Draw; correction: boolean }) {
  const { skill, exercise, selection, avoir } = draw
  const label = skill ? fleSkills[skill] : pages[exercise as Practice]
  const heading = skill === 'CO' ? message(selection.id).title
    : skill ? reading(selection.id).title : ['text', 'write', 'scenes'].includes(exercise)
    ? `Le verbe ${avoir ? 'avoir' : 'être'} au présent` : 'Enchanté !'
  return <article className={`fle-activity fle-encounter fle-${exercise}`} lang="fr">
    <header><b>FLE A1 · Enchanté !　/　{label}</b>
      <b>{correction && 'Corrigé '}{skill && exercise === 'task' && `${skills.indexOf(skill) + 1} / 4`}</b>
    </header>
    <h2>{heading}</h2>
    {skill ? <SkillPage draw={draw} correction={correction}/> : <ShortExercises draw={draw} correction={correction}/>}
  </article>
}
