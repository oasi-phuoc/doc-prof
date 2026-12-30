import { cap, lines, series, task, vowel } from '../a1/support'
export const goal = series(
  'b1-l06-1',
  'Même personne pour les deux actions ? Utilisez pour et un infinitif. Si la personne change, utilisez pour que et le subjonctif.',
  'Précisez le but avec pour ou pour que. Indiquez qui doit agir.',
  lines(`
Je consulte les offres/trouver un stage|Tu choisis une photo récente/actualiser ton profil|La candidate téléphone/connaître le salaire|Vous relisez le contrat/éviter une erreur|Il suit des cours de nuit/changer de métier
On note les horaires/calculer le temps de trajet|Ma sœur prend congé/passer un entretien|Le chef ferme la cuisine/faire un inventaire|Nous demandons un certificat/prouver notre expérience|La patronne visite le salon/recruter des apprentis
Je garde les annonces/préparer mes questions|Vous rangez les outils/libérer le passage|Tu répètes ta présentation/gagner en assurance|Elle réserve une salle/recevoir les candidats|Le livreur utilise un chariot/ménager son dos
On met des gants/protéger ses mains|La stagiaire observe son collègue/apprendre le geste|Nous partageons un bureau/réduire les frais|Le vendeur scanne le code/vérifier le stock|Je prends le train du matin/arriver à temps
Le salarié contacte le syndicat/comprendre ses droits|Tu parles moins vite/bien articuler les mots|Nous préparons un planning/répartir les gardes|La fleuriste ouvre tôt/accueillir les clients du marché|Il filme ses créations/montrer son savoir-faire
Je laisse mon numéro/la recruteuse puisse me joindre|On traduit les règles/les nouveaux sachent quoi faire|Elle joint une carte/le candidat trouve le dépôt|Tu apportes ton diplôme/le directeur voie tes résultats|Je réserve une place/ma collègue puisse venir
Vous coupez le courant/le technicien travaille en sécurité|Le chef explique la panne/nous comprenions le retard|On décale le rendez-vous/vous ayez le temps de venir|Ils installent une rampe/le public puisse entrer|Nous posons une affiche/les voisins soient informés
La secrétaire imprime un double/je garde une copie|Je ferme la porte/la réunion reste privée|On agrandit le texte/tu lises mieux|Elle change son service/son collègue parte en vacances|Je fais une pause/mon binôme prenne le relais
Le chef montre un modèle/les apprentis fassent un essai|Nous ouvrons un guichet/la file soit moins longue|Tu envoies un rappel/les clients viennent à l’heure|On offre une formation/je puisse utiliser la caisse|Vous tracez des flèches/le camion suive le bon chemin
Le comité vote un budget/chaque équipe ait du matériel|Il prête son casque/la visiteuse soit protégée|Je vérifie le micro/tout le monde entende|La directrice adapte les postes/les seniors restent en emploi|Le candidat précise ses dates/le service prépare son contrat
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const same = i < 25
    const objective = same ? b : 'il faut que ' + b
    return task(
      a + ' [' + (same ? 'pour' : 'pour que') + '] ' + b + '.',
      [same ? 'pour que' : 'pour', same ? 'afin que' : 'afin de'],
      a + '. But · ' + objective + '.',
      'Faites une phrase avec « pour » ou « pour que ».',
      a + '. Dans quel but ?',
      undefined,
      same
        ? 'Le sujet fait les deux actions. Après « pour », gardez l’infinitif.'
        : 'Le sujet change. Après « pour que », mettez le second verbe au subjonctif.',
    )
  },
)

export const housing = series(
  'b1-l07-1',
  'Pour opposer deux faits, reliez deux phrases avec alors que ou tandis que. Après contrairement à, nommez la personne ou la chose comparée.',
  'Opposez les deux éléments du logement. Utilisez un lien d’opposition.',
  lines(`
La cuisine donne au sud/le séjour reste sombre|Je préfère le centre/mon frère veut du calme|L’ancien bail incluait le chauffage/le nouveau le facture à part|Les locataires réclament une douche/la régie propose une baignoire|Le balcon sèche vite/la cave reste humide
Nous partageons les repas/chacun lave son linge|Les murs sont épais/le plafond laisse passer le bruit|Ma chambre est meublée/la tienne est vide|Tu travailles la nuit/je me lève tôt|Les chiens sont admis/les chats sont interdits
Le studio coûte peu/le parking est cher|Le bois garde la chaleur/le carrelage est froid|On trie les déchets/personne ne sort les sacs|La chambre ferme à clé/le bureau reste ouvert|Ma colocataire cuisine/je fais la vaisselle
Le propriétaire habite ici/le concierge vient le lundi|Les enfants jouent dehors/les adultes discutent au salon|Je cherche une sous-location/tu veux acheter|La cour est commune/le jardin est privé|Le rez-de-chaussée a une terrasse/l’étage offre une vue
Le robinet fuit encore/la chasse fonctionne enfin|Cet immeuble a un ascenseur/chez moi il faut monter à pied|Les étudiants partent en juin/les familles arrivent en août|Je paie par virement/elle préfère le guichet|La rue est animée/la chambre donne sur une cour tranquille
Les fenêtres sont neuves/les volets datent de 1950|Cette clé ouvre le garage/l’autre sert au local à vélos|Les charges augmentent/le loyer reste stable|Mon voisin répare tout/je fais venir un artisan|Le grenier est plein/le débarras est libre
La régie promet une remise/le contrat indique le plein tarif|Les rideaux arrêtent la lumière/le store filtre à peine le soleil|Le bus passe souvent/le train est rare|Une pièce sert de chambre/l’autre accueille mes élèves|Le tapis retient la poussière/le sol nu se nettoie facilement
Le courrier arrive en bas/les colis montent à l’étage|Nous avons le wifi/les voisins attendent la fibre|Elle veut repeindre/il préfère garder les murs blancs|Mon fauteuil tient dans la cabine/le canapé passe par la fenêtre|Le premier mois est offert/la caution est élevée
Le four chauffe trop/la plaque reste froide|Tu prends des bains/je préfère une douche rapide|Mes plantes aiment la fenêtre/les tiennes craignent le soleil|Le couloir résonne/la bibliothèque absorbe les sons|Je reste pour le déménagement/les autres partent en voyage
Les voisins du haut louent/ceux du bas sont propriétaires|On peut fumer sur le balcon/le salon est non-fumeur|Le père signe le bail/la fille occupe le logement|Le radiateur bourdonne/la ventilation est silencieuse|Le chat dort sur mon lit/le chien garde la porte
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const link = (i % 2 ? 'tandis qu' : 'alors qu') + (vowel(b) ? '’' : 'e')
    return task(
      a + ' [' + link + ']' + (vowel(b) ? '' : ' ') + b + '.',
      ['malgré', 'contrairement à'],
      a + '. ' + cap(b) + '.',
      'Reliez avec « ' + (i % 2 ? 'tandis que' : 'alors que') + ' ».',
      a + '. Quel contraste avec « ' + b + ' » ?',
      undefined,
      'Deux faits sont mis en contraste. Le deuxième contient un sujet et un verbe. « Malgré » demanderait un nom.',
    )
  },
)

const verbs: Record<string, string> = {
  fais: 'faire',
  a: 'avoir',
  sont: 'être',
  peut: 'pouvoir',
  savons: 'savoir',
  prends: 'prendre',
  vont: 'aller',
  est: 'être',
  viens: 'venir',
  finissons: 'finir',
  fait: 'faire',
  avez: 'avoir',
  devient: 'devenir',
  es: 'être',
  voit: 'voir',
  partons: 'partir',
  prend: 'prendre',
  choisissez: 'choisir',
  met: 'mettre',
  intervient: 'intervenir',
  dit: 'dire',
  va: 'aller',
  lis: 'lire',
  écrivons: 'écrire',
  êtes: 'être',
  tient: 'tenir',
  connaît: 'connaître',
  ouvrons: 'ouvrir',
  as: 'avoir',
  fournit: 'fournir',
  reçoit: 'recevoir',
  restez: 'rester',
  suis: 'être',
  pouvons: 'pouvoir',
  réponds: 'répondre',
  rend: 'rendre',
  ont: 'avoir',
  prenons: 'prendre',
  attends: 'attendre',
  peuvent: 'pouvoir',
  sait: 'savoir',
  vérifiez: 'vérifier',
}
const request = [
  'Il faut',
  'La responsable veut',
  'Je souhaite',
  'Le comité propose',
  'Nous demandons',
  'Il est important',
  'Tu préfères',
  'Les bénévoles souhaitent',
  'La présidente exige',
  'Il vaut mieux',
]
export const project = series(
  'b1-l08-1',
  'Après un souhait ou une obligation avec que, utilisez le subjonctif. Cherchez le sujet du deuxième verbe.',
  'Exprimez le souhait ou la règle. Mettez le deuxième verbe au subjonctif.',
  lines(`
tu/fasses/fais/le plan|on/ait/a/un budget clair|les groupes/soient/sont/prêts lundi|le public/puisse/peut/voter|nous/sachions/savons/qui dirige
je/prenne/prends/la parole|les jeunes/aillent/vont/au conseil|le local/soit/est/libre|tu/viennes/viens/avec les plans|nous/finissions/finissons/les affiches
la chorale/fasse/fait/l’ouverture|vous/ayez/avez/un badge|la salle/devienne/devient/un atelier|tu/sois/es/notre arbitre|on/voie/voit/la maquette
nous/partions/partons/en binômes|le club/prenne/prend/les frais en charge|vous/choisissiez/choisissez/le logo|je/fasse/fais/le montage|la fête/ait/a/lieu dehors
on/mette/met/le lien en ligne|la commune/intervienne/intervient/sur place|chacun/dise/dit/son avis|la classe/aille/va/au musée|tu/lises/lis/le règlement
nous/écrivions/écrivons/les décisions|vous/soyez/êtes/tous présents|le matériel/tienne/tient/dans le coffre|la liste/soit/est/à jour|on/connaisse/connaît/les risques
je/vienne/viens/plus tôt|le jury/voie/voit/les deux films|nous/ouvrions/ouvrons/les portes ensemble|tu/aies/as/un rôle précis|la ville/fournisse/fournit/les tables
on/reçoive/reçoit/les billets par mail|vous/restiez/restez/pour le rangement|je/sois/suis/à la buvette|nous/puissions/pouvons/nous relayer|la caisse/soit/est/sous clé
tu/répondes/réponds/aux partenaires|le trésorier/rende/rend/les comptes|les artistes/aient/ont/une loge|on/fasse/fait/un essai sonore|nous/prenions/prenons/des notes
la porte/soit/est/ouverte|tu/attendes/attends/le signal|les enfants/puissent/peuvent/participer|le chef/sache/sait/le prix exact|vous/vérifiiez/vérifiez/les câbles
`),
  (row, i) => {
    const [s, a, b, tail] = row.split('/')
    const start = request[Math.floor(i / 5)]
    const prefix = start + (vowel(s) ? ' qu’' : ' que ') + s
    return task(
      prefix + ' [' + a + '] ' + tail + '.',
      [b, verbs[b]],
      cap(s) + ' ' + b + ' ' + tail + '.',
      'Commencez par « ' + start + (vowel(s) ? ' qu’' : ' que') + ' ».',
      'Projet · ' + s + ' / ' + verbs[b] + ' ' + tail + '. Comment poursuivre « ' + start + ' » ?',
      undefined,
      '« ' + start + ' » demande le subjonctif. Avec « ' + s + ' », écrivez « ' + a + ' ».',
    )
  },
)
