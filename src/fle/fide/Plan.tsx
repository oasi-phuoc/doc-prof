import { titles, type Parcours } from './catalogue'
import { greetingPlan, lessons } from './salutations'

const plans = {
  retour: {
    duration:'4 séances de 90 min',
    aim:'Signaler un défaut, justifier son achat et négocier une solution acceptable.',
    material:'Baskets ou photo, boîte, tickets anonymisés, étiquettes de prix et feuilles 1 à 6.',
    rows:[
      ['1 · Découvrir','Projeter les images sans commentaire. Faire classer les étapes, puis demander qui a déjà rapporté un objet.','Raconter par gestes puis en mots. Trier « je sais / je veux apprendre ». Choisir un objectif commun.','Trios · oral · F1','20 + 30 + 40 min'],
      ['2 · Lire le ticket','Masquer le prix payé. Faire distinguer prix initial et rabais. Comparer deux justificatifs et discuter du cas sans ticket.','Repérer date, référence, pointure et prix. Montrer où aller. Expliquer à quoi sert le ticket.','Binômes · lecture et oral · F2','15 + 45 + 30 min'],
      ['3 · Expliquer','Lire le dialogue deux fois. Faire mimer « se décoller ». Modéliser une demande polie.','Repérer les deux solutions. Décrire le défaut puis rédiger le message. Vérifier les quatre informations à deux.','Seul puis à deux · écoute et écrit · F3–4','20 + 30 + 40 min'],
      ['4 · Agir','Installer un comptoir. Introduire la rupture de stock au second tour. Observer sans interrompre.','Jouer les deux rôles. Changer de partenaire pour le sac cassé. Cocher le bilan et choisir un défi.','Trios · interaction et écrit · F5–6','40 + 30 + 20 min'],
    ],
    script:'– Bonjour, j’ai acheté ces baskets ici. La semelle se décolle.\n– Bonjour. Vous avez le ticket ?\n– Oui, le voici. Que pouvez-vous me proposer ?\n– Je peux vous rembourser ou échanger les baskets.\n– Je voudrais un échange. Vous avez la même pointure ?\n– Oui, du 38. Voici la nouvelle paire.\n– Merci beaucoup, au revoir !',
    criteria:['Présente le ticket et identifie la bonne paire.','Montre ou nomme le défaut de façon compréhensible.','Distingue échange et remboursement.','Formule une demande et confirme la solution.'],
    follow:'Faire comparer deux tickets anonymisés. Que demander si le ticket est perdu ? Distinguer la réponse du vendeur fictif des conditions réelles de chaque commerce.',
  },
  vue: {
    duration:'2 séances de 90 min',
    aim:'Trouver un opticien, prendre rendez-vous et comprendre des consignes simples pour le permis.',
    material:'Images, téléphones factices, agenda, annonce et feuille de formes. Aucun document personnel nécessaire.',
    rows:[
      ['1 · Situer','Montrer le pictogramme de la voiture et les lunettes. Faire situer le test dans la demande de permis.','Classer les scènes. Dire ce qui est connu. Choisir une difficulté à travailler.','Groupe · oral · F1','10 + 10 min'],
      ['1 · Téléphoner','Lire le dialogue une fois pour le sens puis une fois pour les détails. Dicter deux horaires proches.','Identifier le motif et l’horaire refusé. Répéter puis noter le rendez-vous retenu.','Seul puis à deux · écoute et écrit · F2','15 + 15 min'],
      ['1 · Choisir','Distribuer les annonces. Faire justifier le choix puis masquer le modèle.','Écarter le lieu inadapté. Vérifier les documents, le prix et le lieu. Écrire dans l’agenda.','Binômes · lecture et écrit · F3–4','20 + 20 min'],
      ['2 · Comprendre','Réactiver le lexique par gestes. Donner une consigne à la fois puis en enchaîner deux.','Pointer les formes, nommer gauche et droite, demander de répéter.','Groupe · écoute et oral · F4–5','10 + 10 min'],
      ['2 · Interagir','Placer les duos dos à dos pour l’appel. Installer le cabinet. Modifier l’heure au second tour.','Négocier le créneau, confirmer et jouer le test. Inverser les rôles et rectifier l’agenda.','Duos · oral et écrit · F5','20 + 20 min'],
      ['2 · Transférer','Proposer un appel chez le dentiste. Reprendre deux difficultés observées.','Rejouer sans aide, s’autoévaluer et préparer une recherche locale.','Trios puis seul · F6','20 + 10 min'],
    ],
    script:'– Optique du Parc, bonjour !\n– Bonjour, je voudrais un test de vue pour le permis.\n– Mardi à neuf heures, ça vous va ?\n– Mardi, je suis en cours. Vous avez une place jeudi ?\n– Oui, à seize heures trente.\n– Jeudi à seize heures trente, c’est bon. Combien ça coûte ?\n– Vingt francs. Apportez le formulaire et une pièce d’identité.\n– Merci, à jeudi !',
    criteria:['Identifie un lieu qui propose le test.','Explique la raison de l’appel et négocie une heure.','Confirme le rendez-vous et note les documents.','Suit deux consignes ou demande une reformulation.'],
    follow:'Au cours suivant, comparer les horaires des opticiens trouvés. Vérifier les démarches auprès du service cantonal. Le jeu évalue la langue, jamais la vision.',
  },
}

export function CoursePlan({id,last}:{id:Parcours,last:boolean}) {
  const p=id==='retour' || id==='vue' ? plans[id] : greetingPlan(lessons[id])
  return <article className="fle-activity fle-dossier fide fide-plan" lang="fr">
    <header><b>Plan de cours · A1 · Démarche inspirée de fide</b><span>{last?2:1} / 2</span></header>
    <h2>{titles[id]}</h2>
    {!last ? <>
      <p className="fd-note"><b>{p.duration}</b> · {p.aim}</p>
      <p><b>Matériel</b> · {p.material}</p>
      <table><thead><tr><th>Séance et étape</th><th>Enseignant</th><th>Participants</th><th>Modalité et support</th></tr></thead>
        <tbody>{p.rows.map(([step,teacher,students,mode,time])=><tr key={step}>
          <th>{step}<br/>{time}</th><td>{teacher}</td><td>{students}</td><td>{mode}</td>
        </tr>)}</tbody></table>
      <p>Au début de chaque séance, reprendre l’objectif choisi. À la fin, demander une démonstration courte. Répartir les durées entre découverte, entraînement et retour selon les besoins.</p>
    </> : <>
      <section><h3>Support d’écoute · feuille {id==='retour'?3:2}</h3>
        <p>Lire à deux voix sans montrer le texte. Marquer une pause après chaque réplique à la deuxième écoute.</p></section>
      <p className="fd-note">{p.script}</p>
      <section><h3>Observation individuelle · jeu de rôle</h3>
        <p>Nom …………………………　 Date ………………　 Observer un premier essai avec aide, puis le second sans modèle.</p></section>
      <table><thead><tr><th>Indicateurs</th><th>Seul</th><th>Avec aide</th><th>À revoir</th></tr></thead>
        <tbody>{p.criteria.map(c=><tr key={c}><td>{c}</td><td>☐</td><td>☐</td><td>☐</td></tr>)}</tbody></table>
      <p><b>Différenciation</b> · Autoriser le pointage et donner les débuts de phrase de la feuille 4. Pour aller plus loin, changer une donnée sans prévenir et demander une confirmation.</p>
      <p><b>Retour en classe</b> · {p.follow}</p>
    </>}
  </article>
}
