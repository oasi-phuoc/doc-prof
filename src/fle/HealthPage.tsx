import { Choices } from './grammaire/Choices'
import type { Course } from '@/grammaire/theory/fle/course'
import { healthPages, healthUnits, type HealthPage } from './health-units'
import './health.css'

type Props = { lesson: Course; page: HealthPage | 'guide'; correction: boolean }

function Line({ answer }: { answer: string | false }) {
  return <div className="fle-line">{answer}</div>
}

function phrase([start, verb, end]: [string, string, string]) {
  return [start, verb, end].join(' ').replaceAll('’ ', '’')
}

export function HealthSheet({ lesson, page, correction }: Props) {
  const unit = healthUnits[lesson.id]!
  const heading = 'FLE ' + lesson.level + ' · ' + lesson.n
  if (page === 'guide') {
    const stages = [
      ['0 – 5 min', unit.starter],
      ['5 – 17 min', 'Montrer les images une à une. Faire nommer, puis cacher les mots. Autoriser une réponse par geste.'],
      ['17 – 28 min', 'Lire les modèles à deux. Faire repérer le mot qui change. Comparer les phrases et corriger une erreur.'],
      ['28 – 38 min', 'Remettre le dialogue dans l’ordre. Plier la fiche entre les rôles. Jouer la scène, puis inverser les rôles.'],
      ['38 – 46 min', 'Montrer la scène ci-dessous. Lire le message une fois sans écrire, puis une seconde fois avec des pauses.'],
      ['46 – 54 min', 'Distribuer le document. Faire souligner les indices. Vérifier les informations entendues et lues.'],
      ['54 – 67 min', 'Faire jouer la situation finale. Chacun rédige ensuite un message. Le partenaire vérifie les détails.'],
      ['67 – 75 min', unit.transfer],
    ]
    return <article className="fle-activity fle-health fle-health-guide" lang="fr">
      <header><b>{heading}　/　Guide pédagogique</b><b>75 minutes</b></header>
      <h2>{lesson.topic}</h2>
      <div className="health-tip"><b>{unit.goal}</b><p>Matériel　7 fiches par élève et un crayon. Distribuer les feuilles au fur et à mesure. Jouer des personnages fictifs. Chacun peut choisir le rôle qui lui convient.</p></div>
      <div className="health-plan">{stages.map(([time, action]) =>
        <div key={time}><b>{time}</b><p>{action}</p></div>)}</div>
      <section><h3>Situation finale　·　Comprendre, parler et écrire</h3><p>{lesson.situation}</p></section>
      <section><h3>Message à lire deux fois</h3><p className="health-tip">{lesson.audio}</p></section>
      <section><h3>Observation individuelle</h3><p>{unit.criteria}</p><p>□ Sans aide　　 □ Avec une image ou un modèle　　 □ À reprendre</p></section>
    </article>
  }

  const part = { healthWords: 'Vocabulaire', healthForms: 'Grammaire', healthExchange: 'Communication' }[page]
  return <article className="fle-activity fle-health" lang="fr">
    <header><b>{part}</b><b>{correction && 'Corrigé'}</b></header>
    <h2>{healthPages[page]}</h2>
    {page === 'healthWords' && <>
      <section><h3>1. Regardez chaque image. Dites le mot avec son article.</h3>
        <div className="health-images">{unit.words.map(([name, path]) => <figure key={path}>
          <img src={'/lib/images/' + path + '.webp'} alt={name}/><figcaption>{name}</figcaption>
        </figure>)}</div>
      </section>
      <section><h3>2. Quel mot va avec chaque phrase ? Écrivez-le.</h3>
        {unit.identify.map(([clue, i]) => <div key={clue}><p>{clue}</p><Line answer={correction && unit.words[i]![0]}/></div>)}
      </section>
      <section><h3>3. Cachez les mots et travaille avec un partenaire.</h3>
        <p>Montrez une image. Votre partenaire donne le mot. Changez de rôle.</p>
      </section>
      <div className="health-tip">{unit.reminder}</div>
    </>}
    {page === 'healthForms' && <>
      <section><h3>1. Lisez les phrases. Repérez les mots en gras.</h3>
        <div className="health-models">{unit.rule.map(([pattern, model]) =>
          <div key={pattern}><b>{pattern}</b><p>{model}</p></div>)}</div>
      </section>
      <section><h3>2. Complétez les phrases.</h3>
        <p className="health-tip">Choisissez parmi　<Choices words={unit.choices}/></p>
        {unit.gaps.map(row => <div key={row[0]} className="health-gap">{correction ? <b>{phrase(row)}</b> :
          <>{row[0]}<span/>{row[2]}</>}</div>)}
      </section>
      <section><h3>3. Corrigez cette phrase.</h3><p>{unit.error[0]}</p>
        <Line answer={correction && unit.error[1]}/>
      </section>
      <section><h3>4. Dites une autre phrase avec un modèle de votre choix.</h3>
        <p>Votre partenaire retrouve le modèle. Écrivez votre phrase.</p>
        <Line answer={correction && unit.rule[0]![1]}/>
      </section>
    </>}
    {page === 'healthExchange' && <>
      <p className="health-tip">{unit.scene}</p>
      <section><h3>1. Numérotez les répliques de 1 à 4.</h3>
        {[2, 0, 3, 1].map(i => <p className="health-reply" key={i}><b>{correction && i + 1}</b>{unit.dialogue[i]}</p>)}
      </section>
      <section><h3>2. Jouez la scène à deux. Chacun lit son rôle.</h3>
        <div className="health-roles">{unit.roles.map((role, i) => <div key={role}>
          <b>Rôle {i ? 'B' : 'A'}</b><p>{role}</p>
        </div>)}</div>
        <p>Si une information manque, demandez de répéter.</p>
      </section>
      <section><h3>3. {unit.trace[0]}</h3>
        {correction ? <b>{unit.trace[1]}</b> : <><Line answer={false}/><Line answer={false}/></>}
      </section>
      <section><h3>4. Vérifiez ensemble.</h3><p>□ J’ai donné les informations demandées.</p><p>□ J’ai répété la réponse pour vérifier.</p></section>
    </>}
  </article>
}
