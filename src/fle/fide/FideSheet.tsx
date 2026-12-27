import './fide.css'
import { titles, type Parcours } from './catalogue'
import { CoursePlan } from './Plan'
import { lessons } from './salutations'

const stories = {
  ...lessons,
  retour: {
    start:'Aya a acheté des baskets neuves. Après deux jours, elle a un problème. Que peut-elle faire ?',
    scenes:['La semelle se décolle.','Aya retrouve le ticket de caisse.','Elle montre le défaut au vendeur.','Elle reçoit une nouvelle paire.'],
    goals:['Je peux décrire le défaut.','Je peux retrouver le prix et la date.','Je peux demander un échange.','Je peux dire si la solution me convient.'],
    reading:'Boutique du Pont · Sion\nTicket du 12 mai · 14 h 30\nBaskets rouges · réf. R38 · pointure 38\nPrix 60 CHF     Rabais −10 CHF     Payé 50 CHF\n\nUn défaut ? Présentez les chaussures et le ticket au service clientèle. Nous vérifions le produit et proposons une solution.',
    read:[['Quand Aya a-t-elle acheté les baskets ?','Le 12 mai à 14 h 30.'],['Quel est le prix après le rabais ?','50 francs.'],['Quelle est la référence ? Et la pointure ?','R38 · 38.'],['Où aller ? Que faut-il montrer ?','Au service clientèle avec les baskets et le ticket.']],
    listen:[['Qui parle ? Où ?','Aya et le vendeur, au magasin.'],['Quel est le problème ?','La semelle se décolle.'],['Quelles sont les deux solutions ?','Un échange ou un remboursement.'],['Que choisit Aya ?','Un échange, dans la même pointure.']],
    words:['une semelle','le ticket','échanger','rembourser'],
    forms:[['Tu montres la chaussure.','Regardez, la semelle se décolle.'],['Tu présentes la preuve d’achat.','Voici mon ticket de caisse.'],['Tu demandes une autre paire.','Je voudrais les échanger, s’il vous plaît.']],
    write:'Complète le formulaire de retour. Décris le problème et demande une solution.',
    model:'Bonjour, j’ai acheté des baskets le 12 mai. La semelle se décolle. Est-ce que je peux les échanger ? Merci, Aya.',
    roles:['Tu es Aya. Tu veux les mêmes baskets pour demain. Montre le ticket et explique le problème. Demande une solution.','Tu travailles au magasin. Vérifie la date et la pointure. Propose une autre paire ou un remboursement. Demande le choix de la cliente.'],
    twist:'La pointure 38 est épuisée. Le magasin peut commander les baskets pour vendredi. Accepte ou demande une autre solution.',
    outcome:'Je préfère un remboursement. J’ai besoin des chaussures demain.',
    transfer:'La fermeture de ton sac est cassée. Explique le problème et demande une solution. Quel document prends-tu ?',
    field:'Sur un vrai ticket, repère le magasin, la date et le prix. Cache les données personnelles. Demande comment signaler un défaut.',
  },
  vue: {
    start:'Sami prépare sa demande de permis d’élève conducteur. Il doit faire contrôler sa vue. Par où commencer ?',
    scenes:['Sami trouve un opticien.','Il téléphone pour un rendez-vous.','Il suit les consignes du test.','Il récupère son formulaire.'],
    goals:['Je peux trouver un opticien.','Je peux fixer un rendez-vous.','Je peux demander le prix et les documents.','Je peux suivre une consigne ou demander de répéter.'],
    reading:'Optique du Parc · Rue du Lac 8, Sion\nTest de vue pour le permis · sur rendez-vous\nMardi et jeudi de 9 h à 18 h · 20 CHF\nApportez votre formulaire et une pièce d’identité. Si vous portez des lunettes, prenez-les.\n\nOptique de la Gare · Place 2, Sion\nVente de lunettes uniquement. Pas de test pour le permis.',
    read:[['Où Sami peut-il passer le test ?','Optique du Parc, rue du Lac 8.'],['Pourquoi pas à la gare ?','Ce magasin ne fait pas le test.'],['Quels jours peut-il venir ? À quel prix ?','Mardi ou jeudi. Le test coûte 20 francs.'],['Que doit-il apporter s’il porte des lunettes ?','Le formulaire, une pièce d’identité et ses lunettes.']],
    listen:[['Pourquoi Sami téléphone-t-il ?','Pour un test de vue pour le permis.'],['Quel jour ne convient pas ? Pourquoi ?','Mardi, il est en cours.'],['Quel rendez-vous accepte-t-il ?','Jeudi à 16 h 30.'],['Combien doit-il payer ?','20 francs.']],
    words:['un œil','les lunettes','le formulaire','une forme floue'],
    forms:[['Tu appelles pour le permis.','Je voudrais un rendez-vous pour un test de vue.'],['Tu ne peux pas venir mardi.','Est-ce possible jeudi ?'],['Tu ne comprends pas une consigne.','Pouvez-vous répéter plus lentement ?']],
    write:'Dans ton agenda, note le lieu, le jour, l’heure, le prix et les affaires à prendre pour le rendez-vous de Sami.',
    model:'Jeudi, 16 h 30 · Optique du Parc, rue du Lac 8. Prendre 20 francs, le formulaire, ma pièce d’identité et mes lunettes.',
    roles:['Tu es Sami. Tu as cours mardi. Téléphone, demande un autre jour, le prix et les documents. Confirme. Sur place, dis ce que tu vois.','Tu es opticien ou opticienne. Propose mardi, puis jeudi à 16 h 30. Utilise l’annonce. Sur place, donne deux consignes avec les formes. Rends le formulaire.'],
    twist:'Jeudi à 16 h 30, il n’y a plus de place. Propose 17 h 15. Le client vérifie l’heure et change son agenda.',
    outcome:'D’accord pour jeudi à 17 h 15. Je dois apporter mes lunettes ?',
    transfer:'Tu dois prendre rendez-vous chez le dentiste. Demande une date, refuse le premier horaire et confirme le second.',
    field:'Repère un opticien près de chez toi. Note son adresse et ses horaires. Prépare une question sur le test, sans réserver inutilement.',
  },
}

export function FideSheet({id,index,correction}:{id:Parcours,index:number,correction:boolean}) {
  const s = stories[id]
  const shop = id==='retour'
  const lesson = id==='vue' || shop ? undefined : lessons[id]
  const reading = index===(shop ? 1 : 2)
  const image = (n:number)=><img src={'/lib/images/fle/fide/'+id+'-'+n+'.webp'} alt={s.scenes[n-1]}/>
  const line = (answer='')=><div className="fle-line">{correction && <span className="fd-key">{answer}</span>}</div>
  const questions = (rows:string[][])=><div className="fd-questions">{rows.map(([q,a],i)=>
    <section key={q}><b className="fle-num">{i+1}. </b>{q}{line(a)}</section>)}</div>
  if (index>=6) return <CoursePlan id={id} last={index===7}/>
  const steps=['Je découvre la situation',shop?'Je lis et je repère':'J’écoute et je vérifie',shop?'J’écoute et je vérifie':'Je lis et je repère','Je prépare mes mots','Je joue la situation','Je me débrouille seul']
  return <article className="fle-activity fle-dossier fide" lang="fr">
    <header><b>{lesson && !index ? 'Les salutations · Mise en situation' : titles[id]}</b><span>{correction && 'Corrigé · '}{index+1} / 6</span></header>
    <h2>{steps[index]}</h2>
    {index===0 && <>
      <p className="fd-note">{s.start}</p>
      <p><b>Observe</b> les images. Numérote-les de 1 à 4. Raconte l’histoire à deux.</p>
      <div className="fide-grid">{(lesson?.order ?? [3,1,4,2]).map(n=><figure key={n}>{image(n)}
        <figcaption>{correction ? n+' · '+s.scenes[n-1] : 'N° ……'}</figcaption></figure>)}</div>
      <p><b>Discutez.</b> Qu’est-ce que tu sais déjà faire ? Choisissez un objectif ensemble.</p>
      <div>Je veux apprendre à…{line(lesson?.objective)}</div>
    </>}
    {(index===1 || index===2) && <>
      {reading ? <>
        <p><b>Lis</b> le document. Souligne les informations utiles.</p>
        <div className="fd-note">{s.reading}</div>
        <small>{lesson ? 'Document créé pour le cours.' : 'Exemple fictif pour le cours. Les conditions dépendent de l’établissement.'}</small>
      </> : <>
        <div className="fd-media">{image(lesson?.listenImage ?? (shop?3:2))}<p><b>Écoute</b> le dialogue lu en classe. Qui parle ? Écoute encore une fois et note les détails.</p></div>
        <p className="fd-note">Si tu hésites, demande « Vous pouvez répéter, s’il vous plaît ? »</p>
      </>}
      {questions(reading?s.read:s.listen)}
      <section><h3>À deux</h3><p>{reading?'Compare les réponses. Montre à ton partenaire où tu as trouvé chaque information.':'Dis ce que tu as compris. Ton partenaire vérifie. Demandez une dernière écoute si nécessaire.'}</p></section>
    </>}
    {index===3 && <>
      <p className="fd-note">{s.words.join('　·　')}</p>
      {lesson ? <p><b>Dis</b> ces mots à deux. {lesson.focus}</p> : <p><b>Montre</b> ou mime chaque mot. Que dis-tu dans ces trois situations ?</p>}
      {correction && <strong>Exemples de réponses</strong>}
      {questions(s.forms)}
      <section><h3>À toi d’écrire</h3><p>{s.write}</p></section>
      {shop && <div className="fd-note"><b>Service clientèle · Retour</b><br/>
        Article et référence {correction ? 'Baskets R38' : '…………………………'}　Date {correction ? '12 mai' : '…………'}<br/>
        Je souhaite　{correction?'☑':'☐'} un échange　☐ un remboursement</div>}
      {correction ? <p className="fd-key">{s.model}</p> : <div>{line()}{line()}{line()}{line()}</div>}
      <p>Échange ta feuille avec un camarade. Quelle information manque encore ?</p>
    </>}
    {index===4 && <>
      <p>À deux, choisissez un rôle. Lisez seulement votre carte. Puis cachez les aides et inversez les rôles.</p>
      {s.roles.map((role,i)=><section className="fd-note" key={role}><h3>Rôle {i?'B':'A'}</h3>{role}</section>)}
      {lesson ? <section><h3>Pour commencer</h3>{lesson.help}</section> : shop ? <p>Utilise le ticket de la feuille 2. Pour commencer, dis « Bonjour, j’ai un problème avec… »</p> :
        <section><h3>Jeu de consignes · simulation</h3>
          <p className="fide-shapes">○　□　△　　／　　△　○　□</p>
          <p>« Cachez un œil. Regardez à droite. Montrez le triangle. » Réponds ou dis « Je vois flou ». Ce jeu ne mesure pas ta vue.</p></section>}
      <section><h3>Un imprévu</h3>{s.twist}</section>
      <div>{correction ? 'Exemple de réponse' : 'Ma réponse'}{line(s.outcome)}</div>
      <p>{lesson?.check ?? 'Ton partenaire reformule la décision. Est-ce bien ce que tu voulais ?'}</p>
    </>}
    {index===5 && <>
      <p className="fd-note">{s.transfer}</p>
      <p><b>Joue</b> cette nouvelle scène sans modèle. Ton partenaire note une phrase réussie.</p>
      <div>La phrase utile{line(lesson?.example)}{line()}</div>
      <table><thead><tr><th>Je fais le point</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
        <tbody>{s.goals.map(g=><tr key={g}><td>{g}</td><td>☐</td><td>☐</td><td>☐</td></tr>)}</tbody></table>
      <section><h3>Dans mon quartier</h3>{s.field}</section>
      <div>Ce que je vais essayer cette semaine{line()}{line()}</div>
    </>}
  </article>
}
