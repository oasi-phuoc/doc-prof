type Workshop = {
  title: string
  support: string
  timeline?: boolean
  roleScene?: boolean
  example?: string
  cards?: [string,string][]
  plan?: boolean
  lamp?: boolean
  parking?: boolean
  variant?: Workshop
  images?: readonly [string,string,string][]
  task: string
  solution: string
  write: string
  possible: string
  criterion: string
}

const workshops: Record<string,Workshop> = {
  'b1-l01-1': {
    title: 'Remettre les souvenirs dans l’ordre',
    timeline: true,
    support: 'La veille, Olena retrouve des portraits. Vendredi, la classe ouvre l’exposition. Dimanche, le professeur la visite.',
    task: 'Quel jour Olena a-t-elle retrouvé les portraits ? Réunissez les deux premiers faits. Commencez par « Quand nous avons ouvert l’exposition ».',
    solution: 'Jeudi, la veille de vendredi. Quand nous avons ouvert l’exposition, Olena avait déjà retrouvé les portraits.',
    write: 'Écrivez une légende en trois moments. Le photographe part avant l’ouverture. Employez le plus-que-parfait.',
    possible: 'Le photographe était déjà parti quand nous avons ouvert l’exposition. Dimanche, le professeur est venu.',
    criterion: 'Son départ précède l’ouverture. Les trois moments sont compréhensibles.',
  },
  'b1-l01-2': {
    title: 'Corriger les légendes de l’album',
    support: 'Léa a retrouvé les photos de la fête. Elle les a retrouvées à l’école.',
    task: 'Que remplace « les » ? Pourquoi la terminaison change-t-elle ? Corrigez la légende « Les photos que Léa a pris ».',
    solution: '« Les » reprend les photos. Après le verbe, le complément ne commande pas l’accord. Avant le verbe, il le commande. Les photos que Léa a prises.',
    write: 'Écrivez deux légendes avec avoir. Placez « le portrait » après le verbe. Reprenez ensuite « les photos » par « que ».',
    possible: 'Léa a accroché le portrait. Voici les photos que nous avons choisies.',
    criterion: 'Le second participe porte la marque du féminin pluriel.',
  },
  'b1-l04-1': {
    title: 'Annoncer une visite à Neuchâtel',
    support: 'Je vous ai parlé du musée. Ce musée ouvre à 9 h. Vous vous souvenez de la visite libre ? Elle dure une heure.',
    task: 'Relevez les deux verbes suivis de « de ». Reliez les deux premières phrases avec « dont ».',
    solution: 'Parler de et se souvenir de. Le musée dont je vous ai parlé ouvre à 9 h. « Dont » reprend « du musée ».',
    write: 'Invitez le groupe avec « dont ». Prévoyez 20 min à pied après la visite pour être à la gare avant midi.',
    possible: 'Faisons la visite libre dont vous vous souvenez à 9 h. Nous serons à la gare à 10 h 20.',
    criterion: 'Un seul complément avec de. L’heure tient compte du trajet et de la visite.',
  },
  'b1-l04-2': {
    title: 'Indiquer le point de rencontre',
    support: 'Plan du musée et du château',
    plan: true,
    task: 'On se retrouve devant la statue. Elle est dans le jardin. Marquez le lieu. Reliez les faits avec une forme de « lequel ».',
    solution: 'La statue devant laquelle on se retrouve est dans le jardin. « Statue » est féminin singulier.',
    write: 'Dictez un autre lieu à votre binôme avec « dans » ou « près de » et une forme de « lequel ». Faites marquer le lieu.',
    possible: 'Le musée près duquel on se retrouve est à gauche du jardin.',
    criterion: 'Vérifiez le repère. Acceptez aussi « le musée où on se retrouve » si le rendez-vous est à l’intérieur.',
  },
  'b1-l05-1': {
    title: 'Vérifier le devis du téléphone',
    roleScene: true,
    support: 'Atelier',
    cards: [['Reçu','Diagnostic payé · 20 fr.'],['Devis','Écran et pose · 75 fr.']],
    task: 'Le devis indique-t-il si les 20 fr. sont déduits ? Reformulez « Expliquez-moi le prix » avec pouvoir au conditionnel.',
    solution: 'Le devis ne le dit pas. Pourriez-vous m’expliquer le prix ?',
    write: 'À deux, vérifiez la déduction et le solde. Proposez une solution avec « on pourrait ».',
    possible: 'Pourriez-vous confirmer la déduction des 20 fr. ? Il resterait 55 fr. Sinon, on pourrait comparer les devis.',
    criterion: 'Accepter toute proposition claire. Déduire les 20 fr. une seule fois, si le magasin confirme.',
  },
  'b1-l05-2': {
    title: 'Préparer les restitutions',
    support: 'Bon de restitution',
    cards: [['Facture','aux clientes'],['Chargeur','au vendeur'],['Écouteurs','à la cliente']],
    task: 'Le réparateur rend la facture aux clientes. Remplacez la chose, le destinataire, puis les deux.',
    solution: 'Le réparateur la rend aux clientes. Le réparateur leur rend la facture. Le réparateur la leur rend.',
    write: 'Donnez les deux autres messages avec « rendre ». Remplacez chaque fois l’objet et son destinataire.',
    possible: 'Le réparateur le lui rend. Le réparateur les lui rend.',
    criterion: 'Le chargeur est au singulier et les écouteurs au pluriel. La chose précède le destinataire.',
  },
  'b1-l06-1': {
    title: 'Postuler à la bibliothèque',
    support: 'Offre · Accueil le samedi. Candidature · Je viens. Je veux aider les lecteurs. J’explique la démarche. Ils utilisent ensuite l’ordinateur.',
    task: 'Soulignez les sujets. Reliez les deux premières phrases avec « pour », les deux autres avec « pour que » et « pouvoir ».',
    solution: 'Je viens pour aider les lecteurs. J’explique la démarche pour qu’ils puissent utiliser l’ordinateur.',
    write: 'Écrivez deux phrases de motivation. Dites ce que vous voulez faire et ce que les lecteurs pourront faire grâce à vous.',
    possible: 'Je postule pour accueillir les familles. Je montre le site pour que les parents puissent réserver des livres.',
    criterion: 'Un seul sujet appelle l’infinitif. Après pour que, le second sujet commande le subjonctif.',
  },
  'b1-l07-1': {
    title: 'Comparer deux locations',
    support: 'Annonces de colocation · trajet jusqu’au travail',
    cards: [['Chambre à Lausanne','690 fr. + 90 fr. de charges · 5 min'],['Studio à Renens','760 fr. charges comprises · 25 min']],
    task: 'Calculez les loyers avec les charges. Comparez les trajets avec « alors que ». Commencez par la chambre.',
    solution: '780 fr. contre 760 fr. La chambre est à cinq minutes du travail alors que le studio est à vingt-cinq minutes.',
    write: 'Inversez les deux lieux. Recommandez un logement à Sami. Expliquez votre choix.',
    possible: 'Le studio est à 25 min du travail alors que la chambre est à 5 min. Pour économiser 20 fr., prends le studio.',
    criterion: 'La chambre convient aussi si le trajet prime. Vérifiez les deux durées et les prix avec charges.',
  },
  'b1-l08-1': {
    title: 'Répartir les tâches de la réunion',
    support: 'Réunion de 15 bénévoles · 40 fr. disponibles',
    cards: [['Petite salle','12 places · gratuite'],['Grande salle','20 places · 30 fr.']],
    task: 'Choisissez la salle pour 15 bénévoles avec un budget de 40 fr. Réservez avant mardi. Commencez par « Il faut que nous ».',
    solution: 'Il faut que nous réservions la grande salle avant mardi. La petite n’a que 12 places. Il reste 10 fr.',
    write: 'Rédigez une note. Souhaitez que chacun prenne une chaise. Confiez la réservation à Milan et précisez le délai.',
    possible: 'Je souhaite que chacun prenne une chaise. Il faut que Milan réserve la grande salle lundi.',
    criterion: 'Vérifiez la capacité, le prix, le délai et le subjonctif après le souhait et l’obligation.',
  },
  'b1-l09-1': {
    title: 'Rectifier la note de Dany',
    roleScene: true,
    support: 'Message du cabinet · Jeudi à 14 h. Apportez votre carte d’assurance et la liste de vos médicaments. Note de Dany · Jeudi à 16 h.',
    task: 'Corrigez la note. Le secrétariat ajoute « Avez-vous votre carte ? » Rapportez cette question à la place de Dany.',
    solution: 'Jeudi à 14 h. Le secrétariat me demande si j’ai ma carte. Avec si, le sujet précède le verbe.',
    write: 'Comme Dany, rapportez le message à un proche avec « dit » et « demande ».',
    possible: 'Le cabinet dit que mon rendez-vous est jeudi à 14 h. Il me demande de prendre ma carte d’assurance et ma liste de médicaments.',
    criterion: 'Vérifiez le jour, l’heure, les deux documents et le changement de personne.',
  },
  'b1-l10-1': {
    title: 'Comparer deux pauses de Sofia',
    support: 'De 10 h à 10 h 15',
    cards: [['Lundi · 10 h à 10 h 15','Sofia lit. Amir marche.'],['Mardi · 10 h à 10 h 15','Sofia marche et écoute la radio.']],
    task: 'Quel jour Sofia fait-elle deux choses en même temps ? Reliez ses deux gestes avec un gérondif.',
    solution: 'Mardi. Sofia marche en écoutant la radio. Lundi, les deux actions ont des sujets différents.',
    write: 'Mercredi, Sofia attend un appel. Inventez une pause avec deux gestes simultanés. Utilisez un gérondif.',
    possible: 'Sofia garde son téléphone à portée de main en regardant le lac.',
    criterion: 'Les deux gestes sont compatibles. Sofia reste joignable.',
  },
  'b1-l10-2': {
    title: 'Distinguer le regret de la possibilité',
    roleScene: true,
    support: 'Carnet de Sofia · Lundi, j’ai lu mes messages pendant toute la pause. Le parc était ouvert, mais je ne suis pas sortie.',
    task: 'Qu’a fait Sofia ? Exprimez son regret avec devoir et une autre possibilité avec pouvoir, à la première personne.',
    solution: 'Elle a lu ses messages. J’aurais dû ranger mon téléphone. J’aurais pu faire une promenade.',
    write: 'Écrivez une note pour la prochaine pause. Gardez un regret et ajoutez une décision au futur.',
    possible: 'J’aurais dû sortir. Demain, je ferai le tour du parc.',
    criterion: 'L’action regrettée n’a pas eu lieu. La décision porte sur la prochaine pause.',
  },
  'b1-l11-1': {
    title: 'Choisir un menu pour le groupe',
    roleScene: true,
    example: 'Je prends le menu [parce que] le jus est compris. Le café est fermé, [donc] je rentre.',
    support: 'Menus du jour',
    cards: [['Café du Port','Plat végétarien 19 fr. Boisson 4 fr.'],['La Terrasse','Curry végétarien 18 fr. Boisson comprise.']],
    task: '20 francs par personne, boisson incluse. Calculez les totaux. Justifiez le choix avec « parce que ».',
    solution: 'Port · 23 francs. Je choisis la Terrasse parce que le repas coûte 18 francs.',
    write: 'Repas végétarien. Conseillez le groupe avec « donc ».',
    possible: 'Le repas coûte 18 francs, donc il respecte notre budget. Le curry est végétarien.',
    criterion: 'Le choix respecte les deux critères. Le prix justifie la recommandation.',
  },
  'b1-l12-1': {
    title: 'Légender une lampe automatique',
    roleScene: true,
    example: 'Un bouton commande la lampe. La lampe [est commandée] par un bouton.',
    lamp: true,
    support: 'Mouvements, capteur et éclairage du prototype',
    task: 'Notez A ou B. Qui détecte ? Que détecte-t-il ? Passez au passif « Un capteur détecte les mouvements. »',
    solution: 'B détecte A. Les mouvements sont détectés par un capteur.',
    write: 'Autre prototype. Une caméra filme les essais. Une tablette affiche les images. Rédigez les deux légendes au passif.',
    possible: 'Les essais sont filmés par une caméra. Les images sont affichées par une tablette.',
    criterion: 'Gardez le présent. Accordez les participes avec « essais » et « images ».',
  },
  'b1-l13-1': {
    title: 'Vérifier une annonce de fermeture',
    roleScene: true,
    example: 'Il est certain que le site [est] officiel. Je doute que le message [soit] récent.',
    support: 'Deux annonces sur la bibliothèque',
    cards: [['Message sans date','Bibliothèque fermée un mois !'],['Commune · Jeudi 6 juin','Vendredi, seule la salle de lecture ferme. Prêt possible.']],
    task: 'Quel fait est sûr ? Quelle annonce est douteuse ? Utilisez « Il est certain que » et « Je doute que ».',
    solution: 'Il est certain que le prêt reste possible. Je doute que la bibliothèque soit fermée tout le mois.',
    write: 'Corrigez la rumeur. Citez la source, sa date et la salle concernée.',
    possible: 'Selon la commune (6 juin), seule la salle de lecture ferme vendredi. On peut emprunter des livres.',
    criterion: 'Le rectificatif distingue le prêt et la salle de lecture.',
  },
  'b1-l13-2': {
    title: 'Interroger la porte-parole',
    example: '[Ce qui] manque, c’est la source. [Ce qu’]elle lit, c’est le message.',
    support: 'La rumeur annonce un mois de fermeture. La commune précise que seule la salle de lecture ferme vendredi.',
    task: 'Repérez le sujet ou le complément. Complétez « … m’étonne, c’est la rumeur » et « … la commune précise, c’est la date ».',
    solution: 'Ce qui m’étonne, c’est la rumeur. Ce que la commune précise, c’est la date. « Ce qui » est sujet.',
    write: 'Posez une question à la porte-parole. Résumez votre réaction et sa réponse à la radio avec « ce qui » et « ce qu’elle ».',
    possible: 'Quelle salle ferme ? Ce qui me surprend, c’est la rumeur. Ce qu’elle confirme, c’est la fermeture de la salle de lecture vendredi.',
    criterion: 'Distinguez la réaction et le fait confirmé.',
  },
  'b1-l14-1': {
    title: 'Remercier les bénévoles',
    roleScene: true,
    example: 'Je suis ravi que les voisins [soient venus].',
    support: 'Rivière · Samedi, les bénévoles ont planté 12 arbres. Terrain sec. Il reste 6 arbres à planter mercredi. Il faut deux volontaires pour les outils.',
    task: 'Séparez les deux étapes. Pour le travail terminé, commencez par « Je suis contente que ».',
    solution: 'Je suis contente que les bénévoles aient planté douze arbres. Il en reste six.',
    write: 'Remerciez les bénévoles avec « venir » au subjonctif passé. Demandez du renfort pour mercredi.',
    possible: 'Merci ! Je suis ravi que vous soyez venus. Qui peut aider mercredi ? Il nous faut deux personnes pour les outils.',
    criterion: 'Le message distingue le résultat et le besoin du mercredi.',
  },
  'b1-l15-1': {
    title: 'Partager les six places de stationnement',
    parking: true,
    roleScene: true,
    example: '[Même si] la rue est étroite, le camion passe.',
    support: 'Habitants · Un jardin partagé. Commerçants · Deux places de livraison.',
    task: 'Habitants, entourez les places de livraison. Proposez un compromis avec « même si ».',
    solution: 'Même si nous voulons un jardin, nous gardons deux places pour les livraisons. Entourez deux cases au choix.',
    write: 'Commerçants, changez de point de vue. Avec « même si », proposez un partage à soumettre au vote.',
    possible: 'Même si nous avons besoin de place, nous proposons un jardin sur quatre places. Qui est pour ?',
    criterion: 'Vérifiez le total de six, l’indicatif et la position défendue. Le vote reste ouvert.',
  },
  'b1-l03-1': {
    title: 'Expliquer le trajet vers Brigue',
    timeline: true,
    support: '7 h 55 · Achat du billet. 8 h · Arrivée au quai 3. 8 h 10 · Départ du train.',
    task: 'Que faut-il finir avant de rejoindre le quai ? Reliez les deux étapes. Commencez par « Dès que ».',
    solution: 'Dès que j’aurai acheté mon billet, je rejoindrai le quai 3. L’achat précède l’arrivée sur le quai.',
    write: 'Inversez les deux propositions. Précisez à un voyageur le lieu et l’heure du départ.',
    possible: 'Je rejoindrai le quai 3 dès que j’aurai acheté mon billet. Départ de ce quai à 8 h 10.',
    criterion: 'Le billet est acheté avant le trajet vers le quai, dans les deux formulations.',
  },
  'b1-l03-2': {
    title: 'Prévenir un proche du retard',
    support: 'Brigue · Départ à 8 h 10. Guichet ouvert à 8 h. Vente en 15 minutes au minimum. Autre train disponible à 8 h 40.',
    task: 'Vous arrivez à 8 h au guichet. À quelle heure aurez-vous le billet au plus tôt ? Serez-vous à temps ?',
    solution: 'À 8 h 15 au plus tôt. Le premier train sera déjà parti.',
    write: 'Prévenez un proche. Commencez par « Si je rate ce train ». Précisez le prochain départ.',
    possible: 'Si je rate ce train, je prendrai celui de 8 h 40.',
    criterion: 'Après si, le verbe est au présent. La solution au futur respecte le panneau.',
    variant: {
      title: 'Trouver une solution à la panne',
      support: 'Brigue · Départ à 8 h 10. Automate en panne. Guichet ouvert à 8 h. Vente en 15 minutes au minimum. Billet mobile disponible immédiatement.',
      task: 'Comparez le départ et la fin de la vente au guichet si vous arrivez à 8 h. Quel achat reste possible ?',
      solution: 'Au guichet, le billet sera prêt à 8 h 15 au plus tôt. L’achat sur téléphone reste possible.',
      write: 'Prévenez le groupe en commençant par « Si l’automate reste en panne ».',
      possible: 'Si l’automate reste en panne, j’achèterai mon billet sur mon téléphone.',
      criterion: 'La solution tient compte de la panne. Présent après si, futur dans la conséquence.',
    },
  },
  'b1-l02-1': {
    title: 'Demander une place au cours du soir',
    support: 'Fribourg · Rentrée le 2 septembre. Formulaire jusqu’au 12 août inclus. Prérequis (condition d’entrée) · diplôme ou entretien.',
    task: 'Écrivez à, au, du. Je m’intéresse … cette formation. Je veux participer … cours et profiter … délai.',
    solution: 'Je m’intéresse à cette formation. Je veux participer au cours et profiter du délai. À + le donne au et de + le donne du.',
    write: 'Écrivez au secrétariat. Avec votre attestation de stage, faut-il passer un entretien ?',
    possible: 'Bonjour, je souhaite participer à votre cours. J’ai une attestation de stage. Dois-je passer un entretien ? Merci, Nora.',
    criterion: 'Le message précise le document et pose la question. Le diplôme reste facultatif.',
  },
  'b1-l02-2': {
    title: 'Raconter le passage au secrétariat',
    support: 'Nora au secrétariat',
    images: [
      ['A','9 h 10','Nora quitte le bureau.'],
      ['B','9 h','Nora entre dans le bureau.'],
      ['C','9 h 05','Elle remet le formulaire au secrétaire.'],
      ['D','9 h 02','Elle prend son attestation dans son sac.'],
    ],
    task: 'Classez les images. Qui sort ? Que sort-elle ? Racontez D puis A avec « sortir » au passé composé.',
    solution: 'B, D, C, A. Nora a sorti son attestation, puis elle est sortie du bureau. Avoir avec l’objet. Être pour le déplacement. « Sortie » s’accorde avec Nora.',
    write: 'Employez deux fois « passer ». Nora va au secrétariat puis à un entretien.',
    possible: 'Nora est passée au secrétariat, puis elle a passé un entretien.',
    criterion: 'Le lieu indique le déplacement. « Un entretien » est le complément direct.',
  },
}

export function workshopFor(unit:string,revision:number,draw=0) {
  if (revision < (unit.startsWith('b1-l01-') || unit==='b1-l04-1' ? 3 : 2)) return undefined
  const entry=workshops[unit]
  return draw%2 && entry?.variant ? entry.variant : entry
}

export function WorkshopPage({entry,correction}:{entry:Workshop,correction:boolean}) {
  const answer=(text:string,n:number)=>correction ? <p className="fd-key">{text}</p> :
    Array.from({length:n},(_,i)=><div key={i} className="fle-line"/>)
  return <section className="b1-situation">
    <h3>{entry.title}</h3>
    {entry.parking ? <div role="group" aria-label={entry.support}>
      <div className="b1-docs">{[1,2,3,4,5,6].map(n=><div key={n}>{n}</div>)}</div>
      <p>{entry.support}</p>
    </div> : entry.lamp ? <div className="b1-docs" role="group" aria-label={entry.support}>
      <div><b>A</b> · Mouvements</div><b aria-hidden="true">→</b>
      <div><b>B</b> · Capteur</div><b aria-hidden="true">→</b>
      <div>La lampe s’allume<br/>pendant 2 min.</div>
    </div> : entry.cards ? <div className="b1-docs" role="group" aria-label={entry.support}>
      {entry.cards.map(([label,text])=><div key={label}><b>{label}</b><br/>{text}</div>)}
    </div> : entry.plan ? <div className="b1-plan" role="group" aria-label={entry.support}>
      <div>Musée</div>
      <div>Jardin · Statue<br/>{correction && <b>× Rendez-vous</b>}</div>
      <div>Château</div>
    </div> : entry.images ? <div className="b1-nora" role="group" aria-label={entry.support}>
      {entry.images.map(([letter,time,alt])=><figure key={letter}>
        <img src={`/lib/images/grammaire/fle/parcours/b1-l02-nora-${letter.toLowerCase()}.webp`} alt={alt}/>
        <figcaption><b>{letter}</b> · {time}</figcaption>
      </figure>)}
    </div> : entry.timeline
      ? <ol className="b1-frise">{entry.support.split('. ').map(text=><li key={text}>{text}</li>)}</ol>
      : <p>{entry.support}</p>}
    <p className="b1-enonce"><b>1.</b> {entry.task.split('…').map((text,i)=><span key={i}>
      {i>0 && <span className="b1-mot"/>}{text}</span>)}</p>
    {answer(entry.solution,2)}
    <p><b>2.</b> {entry.write}</p>
    {answer('Réponse possible · '+entry.possible,3)}
    {correction && <p>{entry.criterion}</p>}
  </section>
}
