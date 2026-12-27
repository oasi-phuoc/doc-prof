import { titles } from './catalogue'
import { lessons } from './salutations'
import { ateliers } from './atelier'
import { Progress } from './Progress'

export function GreetingPlan({id,page}:{id:keyof typeof lessons,page:number}) {
  const s=lessons[id], a=ateliers[id]
  const first=page===1
  const rows=first ? [
    ['Observer',10,s.observe,'Identifier les personnes, les lieux et les gestes.','Groupe · F1'],
    ['Classer',10,'Faire justifier le début de la scène.','Raconter dans l’ordre à trois voix.','Trios · F1'],
    ['Choisir',10,'Lire les objectifs. Accueillir une réponse par geste.','Cocher ses acquis. Choisir une priorité.','Duos · F2'],
    ['Nommer',10,'Masquer les mots, puis donner un indice.','Associer images, mots et indices.','Duos · F2'],
    ['Écouter',15,s.listening,'Écouter deux fois. Comparer les réponses.','Seul · F3'],
    ['Distinguer',10,'Dicter les trois expressions du guide.','Entourer et demander confirmation.','Duos · F3'],
    ['Lire',15,s.document,'Justifier une réponse avec un mot du document.','Duos · F4'],
    ['Adapter',10,'Faire entendre le changement du verbe.','Passer de « tu » à « vous » ou inversement.','Oral · F5'],
  ] : [
    ['Reprendre',10,'Rappeler la situation avec deux images.','Formuler une question à chaque personne.','Duos · F1, 5'],
    ['Écrire',15,'Faire comparer le brouillon et le document.','Corriger les erreurs et écrire un message.','Écrit · F4, 6'],
    ['Ordonner',10,'Laisser choisir la première réplique.','Rétablir le dialogue. Modifier une réponse.','Duos · F7'],
    ['Préparer',10,'Faire varier le destinataire de la demande.','Préparer les répliques puis les cacher.','Oral · F8'],
    ['Jouer',15,'Distribuer les cartes A, B et C. Garder le dernier volet pour C.','Jouer sans lire. C écoute et relève une réussite.','Trios · F9'],
    ['Réagir',10,s.game,'Rejouer avec l’imprévu. Tourner les rôles.','Trios · F9'],
    ['Transférer',10,'Changer de lieu, retirer les cartes.','Improviser, puis écrire une phrase utile.','Duos · F10'],
    ['Évaluer',10,'Faire comparer les deux bilans.','Vérifier son objectif et choisir un défi.','Seul · F2, 10'],
  ]
  return <article className="fle-activity fle-dossier gs gs-plan" lang="fr">
    <header><b>Plan de cours · A1 · Les salutations · Démarche inspirée de fide</b><span>{page} / 3</span></header>
    <h2>{titles[id]}</h2>
    {page<=2 ? <>
      <div className="fd-note"><h3>Séance {page} sur 2 · {first?'Comprendre et choisir ses mots':'Réagir et agir seul'} · 90 min</h3>
        {first?s.aim:s.transfer}</div>
      <p><b>Matériel</b> · {first?'Feuilles 1 à 5 et support d’écoute de la page 3.': 'Feuilles 4 à 10, cartes découpées. '+s.material}</p>
      <table><thead><tr><th>Étape</th><th>Enseignant</th><th>Élèves</th><th>Organisation</th></tr></thead>
        <tbody>{rows.map(([step,time,teacher,students,mode])=><tr key={step}><th>{step}<br/>{time} min</th><td>{teacher}</td><td>{students}</td><td>{mode}</td></tr>)}</tbody>
      </table>
      <section><h3>Différenciation</h3>
        <p><b>Avec aide</b> · {first?'Faire pointer les images. Lire les indices un à un.':s.help}</p>
        <p><b>Pour aller plus loin</b> · {first?'Reformuler une question du document pour une autre personne.':a.challenge}</p>
      </section>
      <section><h3>Critère de réussite et retour en groupe</h3>{first?s.criteria[0]+' Faire entendre deux façons de saluer.':a.success+' Comparer les solutions.'}</section>
    </> : <>
      <section><h3>Support d’écoute · feuille 3</h3>Lire à deux voix sans dire les noms ni les indications entre crochets. Faire comparer les réponses. Relire avec une pause après chaque réplique.</section>
      <div className="fd-note">{s.script}</div>
      <section><h3>Exercice 6 · À dicter séparément, puis à répéter</h3>{a.sounds.map(pair=>pair[1]).join('　/　')}</section>
      <section><h3>Observation individuelle · jeu de rôle</h3>
        <p>Nom …………………………　Date ………………</p>Noter 1 pour le premier essai et 2 pour le second. Demander de répéter est une stratégie autonome.</section>
      <Progress goals={s.criteria}/>
      <p>Phrase réussie ………………………………………………………</p><p>À reprendre ……………………………………………………………</p>
      <p><b>Au cours suivant</b> · {s.follow}</p>
    </>}
  </article>
}
