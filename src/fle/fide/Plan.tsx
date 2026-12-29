import type { Twist } from './imprevus'
import { localMissions } from '../voix-provisoires'
import { titles } from './catalogue'
import { activities, scenarios, sheetCounts, type Situation, type Accompagnement } from './parcours'

export function CoursePlan({id,index,variant,support}:{id:Situation,index:number,variant?:Twist,support?:Accompagnement}) {
  const {sessions,listening,criteria,follow,level='A1'}=scenarios[id]
  const session=sessions[index]
  return <article className="fle-activity fle-dossier fide fide-plan" lang="fr">
    <header><b>Plan de cours · {level} · Démarche inspirée de fide</b>
      <span>{index+1} / {sheetCounts(id).guides}</span></header>
    <h2>{titles[id]}</h2>
    {session ? <>
      <section className="fd-note">
        <h3>Séance {index+1} sur {sessions.length} · {session.title} · {session.steps.reduce((sum,[minutes])=>sum+minutes,0)} min</h3>
        <p>{session.goal}</p>
      </section>
      <p><b>Matériel</b> · {session.material}</p>
      <table className="fide-steps"><thead><tr>
        <th>Étape</th><th>Enseignant</th><th>Élèves</th><th>Organisation</th>
      </tr></thead><tbody>{session.steps.map(([minutes,name,teacher,students,group,unexpected])=>
        <tr key={name}><th scope="row">{name}<br/>{minutes} min</th>
          <td>{unexpected && variant ? <>Donner à C le volet « {variant.label} » pour {variant.twistFor}. Observer la réaction.</> : teacher}</td>
          <td>{unexpected && variant ? 'Réagir, vérifier la solution et changer de rôle.' : students}</td>
          <td>{group}</td></tr>)}</tbody></table>
      <section><h3>Différenciation{support==='guided' ? ' · Guidé' : support==='independent' ? ' · Autonome' : ''}</h3>
        <p><b>Avec aide</b> · {session.support}</p>
        <p><b>Pour aller plus loin</b> · {session.challenge}</p>
      </section>
      <section><h3>Critère de réussite et retour en groupe</h3><p>{session.check}</p></section>
    </> : <>
      <section><h3>Support d’écoute · feuille {activities[id].indexOf('listening')+1}</h3>
        <p>{localMissions.has(id) ? 'Utiliser le QR de la feuille ou lire deux fois sans dire les noms des rôles.' :
          'Lire sans annoncer les noms ni les indications entre crochets.'} {support==='guided'
          ? 'Relire avec des pauses. Accepter le pointage et les réponses orales. Répéter les mots utiles de la feuille 2.'
          : support==='independent' ? 'Relire puis faire résumer la demande, sans phrase modèle.' : 'Laisser comparer les réponses, puis relire avec des pauses.'}</p>
      </section>
      <p className="fd-note">{listening.script}</p>
      <p><b>Exercice 6</b> · Dicter séparément, hors dialogue, puis faire répéter.<br/>
        {listening.dictation.join('　 /　 ')}</p>
      <section><h3>Observation individuelle · jeu de rôle</h3>
        <p>Nom ……………………………………………　 Date …………………………</p>
        <p>Noter 1 dans la case du premier essai et 2 pour le second, sans modèle. Une demande de répétition spontanée compte comme une stratégie autonome.</p>
      </section>
      <table><thead><tr><th>Indicateurs</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
        <tbody>{criteria.map(c=><tr key={c}><td>{c}</td><td/><td/><td/></tr>)}</tbody></table>
      <p>Phrase réussie ……………………………………………………………………………</p>
      <p>À reprendre …………………………………………………………………………………</p>
      <p><b>Au cours suivant</b> · {follow}</p>
    </>}
  </article>
}
