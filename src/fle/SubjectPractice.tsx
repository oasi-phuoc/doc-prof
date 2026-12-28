import { Choices } from './grammaire/Choices'
import { createRng, shuffle } from '@/math/rng'
import { Consigne } from './entrainement/Consigne'

const choices = [
  ['Je me présente.', 'suis Nina.', 'Je'],
  ['Je parle de moi.', 'habite à Sion.', 'J’'],
  ['Je tutoie Sami.', 'vas bien ?', 'Tu'],
  ['Je parle de Léo.', 'arrive demain.', 'Il'],
  ['Je parle de Léa.', 'dit bonjour.', 'Elle'],
  ['Mes amis et moi, à l’oral.', 'est en classe.', 'On'],
  ['Lina et moi', 'sommes ici.', 'Nous'],
  ['Je salue deux amis.', 'allez bien ?', 'Vous'],
  ['Sami et Zoé', 'parlent français.', 'Ils'],
  ['Nina et Léa', 'rentrent ensemble.', 'Elles'],
]
const replacements = [
  ['Sami','salue son ami.','Il'], ['Mia','arrive en classe.','Elle'],
  ['Lina et moi','disons bonjour.','Nous'], ['Sami et toi','êtes en avance.','Vous'],
  ['Paul et Ali','se présentent.','Ils'], ['Lina et Sara','vont au cours.','Elles'],
  ['Sara et Paul','parlent ensemble.','Ils'], ['Le professeur','dit au revoir.','Il'],
  ['La voisine','sourit.','Elle'], ['Mes sœurs','saluent la classe.','Elles'],
]

export function SubjectPractice({replace,seed,correction}:{replace:boolean,seed:number,correction:boolean}) {
  const rows = shuffle(createRng(seed),replace ? replacements : choices)
  if (replace) return <>
    <Consigne text="Remplacez les mots en gras par un pronom sujet. Réécrivez la phrase."/>
    <p className="fd-note">Nora arrive. → Elle arrive.</p>
    <div className="fd-questions">{rows.slice(0,7).map(([name,end,answer],i)=>
      <section key={name}><p><b className="fle-num">{i+1}.</b> <b>{name}</b> {end}</p>
        {correction ? <p className="fd-key">{answer} {end}</p> : <div className="fle-line"/>}
      </section>)}</div>
  </>
  return <>
    <Consigne text="Complétez les phrases. Utilisez chaque pronom une fois."/>
    <Choices words={choices.map(([, ,word])=>word)}/>
    <div className="fd-questions">{rows.map(([cue,sentence,answer],i)=>
      <section key={cue}><p><b className="fle-num">{i+1}.</b> {cue}　<span className={correction ? undefined : 'fle-blank'}>
        {correction && <b className="fd-key">{answer}</b>}</span>{answer!=='J’' && ' '}{sentence}</p></section>)}</div>
  </>
}
