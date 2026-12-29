import { greetingGames } from '../scenarios/salutations'
import type { Course } from '@/grammaire/theory/fle/course'
import { chapter, type Face } from './parcours'
import { drawContent } from './draw'
import { oralArt } from './oral-art'
import guides from './role-guides.json'
import { production, scenarios } from '../scenarios/scenes'
import { oralGame } from '../scenarios/oral'
import { scenarioArt } from '../scenarios/scenario-art'
import { rolePlayB1 } from '../b1/role-plays'
import './role-cards.css'

type Side = 'recto' | 'verso'
type Actor = {
  letter: string, name: string, task: string, steps: string[], cue?: string,
  x: number, y: number, dotX: number, dotY: number,
}

// Certaines scènes commencent par une réponse du second rôle. Pour les cartes,
// chaque amorce doit être utilisable seule, même sans le dialogue du corrigé.
const openings: Record<string, [string, string]> = {
  metiers: ['Bonjour, qui peut réparer la roue de mon vélo ?', 'Bonjour. Quel est le problème avec votre roue ?'],
  voisinage: ['Bonjour, la machine sera libre à quinze heures ?', 'Elle finit à quinze heures dix. Vous pouvez attendre un peu ?'],
  outilsBureau: ['Mon ordinateur ne démarre pas. Vous pouvez m’aider ?', 'Voulez-vous essayer cet ordinateur ?'],
  entreprise: ['Bienvenue. Nous avons une réunion ce matin.', 'Bonjour, je commence aujourd’hui. Qui dois-je rencontrer ?'],
  accessoires: ['Bonjour, j’ai perdu mon écharpe dans le train.', 'Est-ce cette écharpe ? De quelle couleur est-elle ?'],
  boissons: ['Pardon, je voulais un café sans lait.', 'Voici votre café au lait.'],
  recette: ['J’ai la recette. Est-ce qu’on a assez de farine ?', 'Oui, mais il reste très peu de beurre.'],
  symptomes: ['Bonjour, je suis malade depuis hier.', 'Cabinet du Parc, bonjour. Qu’est-ce qui ne va pas ?'],
  centres: ['Je cherche le centre de santé. À quel arrêt dois-je descendre ?', 'Montrez-moi l’adresse sur votre lettre.'],
  blessures: ['J’ai fait une chute hier à vélo.', 'Où es-tu tombée ?'],
  lieuxVille: ['Je dois poster une lettre avant midi. Où est la poste ?', 'Tu vois la banque ? La poste est juste à côté.'],
  chambre: ['Bonjour, j’ai oublié mes lunettes.', 'Hôtel des Bains, bonjour. Quel était votre numéro de chambre ?'],
  collecteA2: ['Je voudrais aider pour la collecte de samedi.', 'Très bien, nous cherchons trois personnes pour le matin.'],
  depotA2: ['Bonjour, c’est mon premier jour. Où puis-je prendre mon gilet ?', 'Votre gilet est à l’accueil. Portez-le dans tout le dépôt.'],
  'a2-l10': ['Bonjour, j’aimerais donner un vélo. Acceptez-vous les vélos à réparer ?', 'Oui. Dans quel état est votre vélo ?'],
}

function illustratedPlay(lesson: Course | 'B1', face: Face) {
  if (lesson === 'B1') return rolePlayB1(face.unit, face.options.draw)
  const chapterData = chapter(face.unit)
  const art = oralArt(face.unit)
  if (!art || !chapterData) return
  const { roles, dialogue, speakers, situation } = drawContent(lesson, face)
  if (!roles) return
  // Les personnages restent à leur place. Seules les lettres suivent le tirage.
  const actors = art.people.map(([name, x, y, dotX, dotY], i): Actor => ({
    name, x, y, dotX, dotY, letter: speakers[i],
    task: roles[speakers[i] === 'A' ? 0 : 1],
    steps: guides[face.unit as keyof typeof guides]?.[i] ?? [roles[i]],
    cue: openings[face.unit]?.[i] ?? dialogue?.[i],
  }))
  return { actors, situation, title: chapterData.title, goal: chapterData.goal, src: art.src, unit: face.unit }
}

type Play = {
  unit:string, title:string, situation:string, goal:string, src:string, actors:Actor[], scenario?:number,
}

// La fiche, les deux faces et l’impression des cartes utilisent la même distribution.
import { oralPractice } from '../scenarios/production-practice'

export function scenarioPlay(face: Face) {
  const {unit,options} = face
  const scenario = options.scenario ?? 0
  const {title,content} = production(scenarios(unit)[scenario],options.advanced)
  const bank=oralPractice(face)
  const questions=bank.select(options.practice).slice(0,options.practice?.key===bank.pool.key ? options.practice.ids.length : undefined)
  const {image,goal,missions} = unit==='salutations' ? greetingGames[scenario] : oralGame(title)
  const art = scenarioArt(unit,scenario,title) ?? oralArt(image ?? unit)
  const speakers = (options.draw ?? 0) % 2 ? 'BA' : 'AB'
  const scene = art ? {
    src:art.src,
    actors:art.people.map(([name,x,y,dotX,dotY],i)=>({name,x,y,dotX,dotY,letter:speakers[i]})),
  } : rolePlayB1(unit,options.draw)!
  // Certains jeux B1 commencent par la personne de droite.
  const actors = scene.actors.map((actor):Actor=>{
    const i = speakers.indexOf(actor.letter)
    const [role,task,cue] = missions[i]
    const name = image ? role : actor.name
    const steps = i===0
      ? [...questions.map(([question])=>question),task,...(questions.length===2 ? ['Vérifiez la réponse avec votre partenaire.'] : [])]
      : [task,'Utilisez un détail de la situation.', 'Posez une question à votre partenaire.', 'Assurez-vous que vous êtes d’accord.']
    return {...actor,name,task,cue,steps}
  })
  return {unit,title,scenario,situation:content,goal,src:scene.src,actors,questions,speakers}
}

export function rolePlay(lesson: Course | 'B1', face: Face): Play | undefined {
  return face.options.scenario == null ? illustratedPlay(lesson,face) : scenarioPlay(face)
}

export function PlaySituation({play}:{play:Play}) {
  return <>
    <div className="fle-dossier-scene">
      <img src={play.src} alt={play.actors.map(a=>a.name).join(' et ')}/>
      <p className="fd-note fd-text">{play.situation}</p>
    </div>
    <p className="fd-goal"><b>Objectif</b>　{play.goal}</p>
    {play.actors.slice().sort((a,b)=>a.letter.localeCompare(b.letter)).map(actor=>
      <section className="fd-role" data-letter={actor.letter} key={actor.letter}>
        <h3>Rôle {actor.letter} · {actor.name}</h3>
        <p>{actor.task}</p>
      </section>)}
  </>
}

function Label({ actor }: { actor: Actor }) {
  return <div className="rc-label" data-letter={actor.letter}>
    <span>Rôle {actor.letter}</span><strong>{actor.name}</strong>
  </div>
}

function Scene({ play }: { play: Play }) {
  return <div className="rc-illustration">
    <img className="rc-image" src={play.src} alt={play.situation}/>
    {play.actors.map((actor, i) => {
      // Coordonnées en millimètres de la carte. Le trait rejoint l’épaule.
      const x = 20 + 144 * actor.dotX / 100
      const y = 27 + 96 * actor.dotY / 100
      const elbow = i ? 171 : 13
      return <div key={actor.letter} className="rc-marker" data-letter={actor.letter}>
        <Label actor={actor}/>
        <svg viewBox="0 0 184 128" aria-hidden="true">
          <path d={`M${elbow} 21 V${y-9} L${x} ${y}`}/>
          <circle cx={x} cy={y} r="1.65"/>
        </svg>
      </div>
    })}
  </div>
}

function Portrait({ actor, src }: { actor: Actor, src: string }) {
  // Afficher le même personnage en gros plan, sans créer de deuxième version du dessin.
  return <>
    <div className="rc-portrait">
      <img src={src} alt={actor.name} style={{ left: (50 - actor.x * 2.4) + '%', top: (50 - actor.y * 1.6) + '%' }}/>
    </div>
    <Label actor={actor}/>
  </>
}

export function RoleCards({ play, side }: { play: Play, side: Side }) {
  const front = side === 'recto'
  // Retournement sur le bord long. Le texte reste à l’endroit.
  const actors = front ? play.actors : [...play.actors].reverse()
  return <article className="rc-page" data-side={side} data-unit={play.unit} data-scenario={play.scenario} lang="fr">
    <div className="rc-heading"><span>Production orale　·　{play.scenario != null && 'Situation '+(play.scenario+1)+'　·　'}{play.title}</span>
      <strong>{front ? 'Recto　/　Images' : 'Verso　/　Consignes'}</strong>
    </div>
    <div className="rc-grid">
      <section className="rc-situation">
        {front ? <Scene play={play}/> : <div className="rc-story">
          <span className="rc-kicker">Mise en situation</span>
          <h2>{play.title}</h2>
          <p>{play.situation}</p>
          <div className="rc-goal"><strong>Objectif</strong><p>{play.goal}</p></div>
          {play.scenario == null && <div className="rc-help">
            <strong>Si vous ne comprenez pas</strong>
            <p>« Pouvez-vous répéter plus lentement ? »</p>
            <p>« Si j’ai bien compris, … C’est bien ça ? »</p>
          </div>}
        </div>}
      </section>
      {actors.map(actor => <section key={actor.letter} data-letter={actor.letter}
        className="rc-person" aria-label={'Rôle ' + actor.letter + ' · ' + actor.name}>
        {front ? <Portrait actor={actor} src={play.src}/> : <>
          <Label actor={actor}/>
          {actor.cue && <div className="rc-cue"><strong>Pour commencer</strong><p>« {actor.cue} »</p></div>}
          <ol className="rc-task">
            {actor.steps.map(step => {
              const [action] = step.split(' ', 1)
              return <li key={step}><strong>{action}</strong>{step.slice(action.length)}</li>
            })}
          </ol>
        </>}
      </section>)}
    </div>
    <div className="rc-footer">{front
      ? 'Découpez les trois cartes sur les pointillés, puis plastifiez-les séparément.'
      : 'Posez la situation au centre. Distribuez une carte par personne, puis échangez les rôles.'}</div>
  </article>
}
