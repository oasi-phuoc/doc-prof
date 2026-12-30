import { lines, series, task, forms, vowel } from './support'

// Formes masculines et féminines, suivies du geste qui permet de reconnaître le métier.
const jobs = lines(`
boulanger boulangère pétrit la pâte|vendeur vendeuse rend la monnaie|infirmier infirmière change un pansement|coiffeur coiffeuse coupe les cheveux|conducteur conductrice ouvre les portes du bus
cuisinier cuisinière prépare la soupe|mécanicien mécanicienne répare un moteur|facteur factrice distribue les lettres|serveur serveuse apporte le menu|jardinier jardinière taille les rosiers
électricien électricienne pose une prise|enseignant enseignante corrige les cahiers|caissier caissière scanne un article|danseur danseuse répète un pas|boucher bouchère découpe la viande
pâtissier pâtissière décore un gâteau|chanteur chanteuse enregistre un refrain|pharmacien pharmacienne vérifie une ordonnance|traducteur traductrice traduit une notice|couturier couturière raccourcit un pantalon
livreur livreuse décharge les cartons|agriculteur agricultrice plante des pommes de terre|musicien musicienne accorde son violon|formateur formatrice explique une règle|gardien gardienne ferme le stade
éditeur éditrice publie un roman|menuisier menuisière fabrique une armoire|animateur animatrice organise un jeu|directeur directrice signe un contrat|policier policière règle la circulation
dessinateur dessinatrice dessine un pont|ambulancier ambulancière transporte un blessé|opticien opticienne ajuste des lunettes|entraîneur entraîneuse prépare le match|assistant assistante classe les dossiers
acteur actrice joue un rôle|éducateur éducatrice accompagne une sortie|informaticien informaticienne installe un logiciel|ouvrier ouvrière assemble des pièces|nageur nageuse participe au relais
pêcheur pêcheuse relève son filet|chercheur chercheuse analyse une plante|auteur autrice écrit un conte|technicien technicienne teste le micro|horloger horlogère nettoie une montre
décorateur décoratrice choisit les rideaux|maraîcher maraîchère récolte les salades|lecteur lectrice lit un texte à la radio|conseiller conseillère propose un prêt|chirurgien chirurgienne opère un patient`)
const origins = lines(`
italien italienne réserve une place au cours|suisse suisse accueille son voisin|français française remplit la fiche de ski|espagnol espagnole demande un permis|portugais portugaise prête son dictionnaire
allemand allemande rejoint la chorale|belge belge ouvre un compte|anglais anglaise cherche une chambre|brésilien brésilienne fait visiter le quartier|canadien canadienne anime le club de lecture
marocain marocaine montre son passeport|tunisien tunisienne expose ses photos|sénégalais sénégalaise fait goûter un plat|algérien algérienne attend un colis|iranien iranienne aide au guichet
japonais japonaise vend un vélo|mexicain mexicaine va au musée|chinois chinoise prépare son arrivée|grec grecque rapporte les clés|indien indienne demande son chemin
syrien syrienne téléphone à la régie|ukrainien ukrainienne présente sa famille|vietnamien vietnamienne fête son diplôme|turc turque achète un abonnement|afghan afghane travaille à la ferme
camerounais camerounaise lance un tournoi|malien malienne parle à la radio|roumain roumaine conduit le car|polonais polonaise traduit la lettre|suédois suédoise accompagne une classe
néerlandais néerlandaise rejoint une équipe|colombien colombienne donne un concert|égyptien égyptienne partage son bureau|irakien irakienne invite ses collègues|pakistanais pakistanaise ouvre une boutique
libanais libanaise écrit au journal|éthiopien éthiopienne cherche un stage|islandais islandaise raconte un voyage|autrichien autrichienne arrive en train|albanais albanaise change de commune
congolais congolaise prend la parole|indonésien indonésienne apporte du café|argentin argentine dessine sa région|coréen coréenne récupère sa carte|finlandais finlandaise skie en Valais
péruvien péruvienne présente son projet|bulgare bulgare apprend le français|norvégien norvégienne visite le château|australien australienne envoie une carte|ivoirien ivoirienne propose une fête`)
const countries = lines(`
Italie|Suisse|France|Espagne|Portugal
Allemagne|Belgique|Angleterre|Brésil|Canada
Maroc|Tunisie|Sénégal|Algérie|Iran
Japon|Mexique|Chine|Grèce|Inde
Syrie|Ukraine|Vietnam|Turquie|Afghanistan
Cameroun|Mali|Roumanie|Pologne|Suède
Pays-Bas|Colombie|Égypte|Irak|Pakistan
Liban|Éthiopie|Islande|Autriche|Albanie
Congo|Indonésie|Argentine|Corée|Finlande
Pérou|Bulgarie|Norvège|Australie|Côte d’Ivoire`)

function gender(row: string, i: number, kind: 'métier' | 'nationalité' | 'qualité') {
  const [male, female, ...words] = row.split(' ')
  const she = i % 2 === 0
  const [who, other, form, inverse] = she ? ['Elle', 'Il', female, male] : ['Il', 'Elle', male, female]
  const action = words.join(' ')
  const nominal = kind === 'métier'
  const choices = [form, inverse, form + 's', inverse + 's', 'être ' + form].filter((w) => w !== form)
  const errors = [...new Set(choices)]
  const sentence = (p: string, adj: string) =>
    i % 3 === 0
      ? p + ' est ' + adj + '. ' + p + ' ' + action + '.'
      : p + ' ' + action + '. ' + p + ' est ' + adj + '.'
  const change = 'Parlez ' + (she ? 'd’une femme' : 'd’un homme') + '. Commencez par ' + who + '.'
  const prompt =
    who +
    ' ' +
    action +
    (kind === 'nationalité' ? '. Pays • ' + countries[i] : '. Mot • ' + male) +
    '. ' +
    (nominal
      ? 'Quel est son métier ?'
      : kind === 'qualité'
        ? 'Quelle qualité vois-tu ?'
        : 'Quelle est sa nationalité ?')
  return task(
    sentence(who, '[' + form + ']'),
    errors,
    sentence(other, inverse),
    change,
    prompt,
    kind === 'nationalité' ? countries[i] : undefined,
    'Avec « ' +
      who.toLowerCase() +
      ' », écrivez « ' +
      form +
      ' ». ' +
      (form === inverse ? 'Le mot ne change pas.' : she ? 'C’est le féminin.' : 'C’est le masculin.'),
  )
}
const family = lines(`
garde mon bébé|répare la poussette|cherche les enfants à midi|apporte le goûter|aide aux devoirs
vit à Sierre|habite au-dessus de chez moi|vient pour mon mariage|dessine notre arbre de famille|connaît le nom de la montagne
me prête sa voiture|prépare un album|donne le bain au petit|me raconte une histoire|partage ma chambre
invite les voisins|attend un bébé|téléphone chaque dimanche|aime le fromage|prend le train de nuit
organise la fête|signe le mot pour l’école|joue aux cartes avec moi|reste à la maison|se marie en été
cherche un travail|a perdu ses clés|attend devant la crèche|part en voyage|fête son anniversaire
prend une photo du groupe|range les jouets|passe à la pharmacie|gagne la course|arrose les fleurs
reçoit un diplôme|apprend à nager|fait le café|me montre un jeu|vend sa maison
travaille le soir|offre les alliances|ouvre les cadeaux|m’accompagne à la gare|joue du piano
écrit à la famille|promène le chien|déménage demain|m’apprend à conduire|choisit le prénom du bébé`)
const links = lines(`
envoie les invitations|raconte son enfance|dort chez moi|reconnaît la mariée|loue une grande salle
me donne une recette|rentre de voyage|visite le nouveau logement|fait une vidéo du repas|salue les invités
s’assoit près de moi|garde la maison|corrige les noms sur la liste|porte le bouquet|vit en Italie
décore la voiture|connaît nos cousins|retourne au village|prend des nouvelles|prépare les lits
m’offre un vélo|fait une tarte|monte la tente|souffle les bougies|lave les assiettes
étudie à Genève|écrit un livre|appelle le taxi|envoie une carte de fête|pêche au bord du lac
attend le premier bus|descend du car|monte sur scène|se présente au groupe|joue avec le chat
chante pour le bébé|parle trois langues|ouvre la porte|choisit une date|aime la campagne
conduit les invités|me montre de vieilles photos|lit le message|plante un arbre|joue au ballon
prépare le voyage|indique notre adresse|fait le discours|choisit la musique|s’occupe du jardin`)
const plural: Record<string, string> = {
  garde: 'gardent',
  vit: 'vivent',
  habite: 'habitent',
  vient: 'viennent',
  dessine: 'dessinent',
  connaît: 'connaissent',
  invite: 'invitent',
  attend: 'attendent',
  téléphone: 'téléphonent',
  aime: 'aiment',
  prend: 'prennent',
  organise: 'organisent',
  joue: 'jouent',
  reste: 'restent',
  cherche: 'cherchent',
  part: 'partent',
  fête: 'fêtent',
  range: 'rangent',
  passe: 'passent',
  gagne: 'gagnent',
  arrose: 'arrosent',
  reçoit: 'reçoivent',
  apprend: 'apprennent',
  fait: 'font',
  travaille: 'travaillent',
  ouvre: 'ouvrent',
  promène: 'promènent',
  déménage: 'déménagent',
  écrit: 'écrivent',
  envoie: 'envoient',
  loue: 'louent',
  visite: 'visitent',
  salue: 'saluent',
  porte: 'portent',
  décore: 'décorent',
  prépare: 'préparent',
  monte: 'montent',
  lave: 'lavent',
  étudie: 'étudient',
  appelle: 'appellent',
  descend: 'descendent',
  chante: 'chantent',
  parle: 'parlent',
  choisit: 'choisissent',
  conduit: 'conduisent',
  lit: 'lisent',
  plante: 'plantent',
}
function possessive(event: string, i: number, extended: boolean) {
  const [first, ...rest] = event.split(' ')
  const many = i % 3 === 1 && plural[first]
  const f = i % 2 === 0
  const noun = many
    ? (extended ? ['cousines', 'oncles', 'grands-parents', 'nièces'] : ['parents', 'frères', 'sœurs', 'enfants'])[
        i % 4
      ]
    : extended
      ? [
          'tante',
          'oncle',
          'amie',
          'neveu',
          'nièce',
          'grand-père',
          'grand-mère',
          'cousin',
          'belle-sœur',
          'beau-frère',
        ][i % 10]
      : ['sœur', 'père', 'mère', 'frère', 'fille', 'fils'][i % 6]
  const p = many ? 2 : f && !vowel(noun) ? 1 : 0
  const [a, b, c] = forms('Mon Ma Mes', p)
  const action = many ? [plural[first], ...rest].join(' ') : event
  const photo = 'Album • ' + noun + '. Quelle légende se termine par « ' + action + ' » ?'
  const guest = 'Invité • ' + noun + '. Qui ' + event + ' ?'
  return task(
    '[' + a + '] ' + noun + ' ' + action + '.',
    [b, c],
    ['Ton', 'Ta', 'Tes'][p] + ' ' + noun + ' ' + action + '.',
    'Remplacez le premier mot par mon, ma ou mes. Gardez la suite.',
    extended ? guest : photo,
    undefined,
    'On dit « ' +
      a.toLowerCase() +
      ' ' +
      noun +
      ' ». ' +
      (many
        ? 'Il y a plusieurs personnes.'
        : vowel(noun)
          ? 'Le nom commence par une voyelle.'
          : f
            ? 'Le nom est féminin.'
            : 'Le nom est masculin.'),
  )
}
const qualities = lines(`
calme calme parle doucement|poli polie dit bonjour au gardien|attentif attentive écoute les questions|discret discrète garde un secret|patient patiente attend son tour
généreux généreuse partage son repas|sportif sportive court chaque matin|ponctuel ponctuelle arrive à l’heure|curieux curieuse pose des questions|soigneux soigneuse nettoie ses outils
sérieux sérieuse vérifie les chiffres|prudent prudente regarde avant de traverser|actif active organise la sortie|gentil gentille aide un enfant|créatif créative invente des jeux
organisé organisée prépare un planning|souriant souriante accueille les visiteurs|courageux courageuse défend son ami|rapide rapide termine avant midi|précis précise mesure chaque côté
sociable sociable va vers les autres|serviable serviable porte les sacs|respectueux respectueuse frappe avant de rentrer|honnête honnête rend un billet trouvé|dynamique dynamique propose une activité
content contente reçoit une bonne nouvelle|fiable fiable tient sa promesse|heureux heureuse retrouve sa famille|motivé motivée suit un cours du soir|sensible sensible pleure devant un film
franc franche dit ce qui ne va pas|ordonné ordonnée classe les lettres|modeste modeste parle peu de son succès|responsable responsable signale un problème|autonome autonome se déplace sans aide
amusant amusante raconte des blagues|solidaire solidaire remplace un collègue malade|aimable aimable demande des nouvelles|habile habile fabrique des meubles|juste juste donne la même part à tous
efficace efficace règle le problème en cinq minutes|économe économe éteint la lumière|disponible disponible répond au téléphone|accueillant accueillante invite les nouveaux|positif positive cherche une solution
volontaire volontaire propose son aide|concentré concentrée lit sans bruit|travailleur travailleuse révise après le cours|ouvert ouverte accepte une idée nouvelle|généreux généreuse donne des vêtements`)
const looks = lines(`
les yeux verts|une longue barbe|des cheveux bouclés|le nez fin|des taches de rousseur
une cicatrice au menton|les cheveux attachés|des lunettes rondes|un grand sourire|les épaules larges
une veste rayée|les yeux clairs|un chapeau rouge|des mains fines|les oreilles percées
des cheveux gris|une petite moustache|les joues roses|un tatouage au bras|un visage rond
une queue de cheval|les cheveux courts|une frange|les sourcils noirs|un pull à fleurs
grande sur la photo|petit pour son âge|debout au fond|assis au premier rang|blonde comme sa mère
brun avec une barbe|mince et très sportive|chauve depuis peu|rousse comme sa sœur|musclé des bras
pâle ce matin|habillé en bleu|souriante sur le portrait|grand et mince|coiffée pour la fête
facile à reconnaître|à gauche du groupe|près de la fenêtre|en robe verte|de dos sur le dessin
la plus jeune du groupe|au centre du cercle|en tenue de sport|sur le banc à droite|plus petite que son amie`)
// Les démarches ne permettent pas de déduire l’état civil. La fiche donne
// le statut, et l’élève l’accorde avec la personne présentée.
const civil=lines(`
signe le registre avec son mari|demande une copie du jugement|choisit ses alliances|cherche un petit logement|reçoit son livret de famille
annonce son mariage au travail|organise les vacances avec son ex|prépare les invitations|rend les clés de son ancien logement|réserve une chambre pour le couple
présente sa femme au club|met à jour son dossier|fixe la date de la fête|fait suivre son courrier|déclare son mariage à la commune
fête ses dix ans de mariage|reprend son ancien nom|achète sa tenue de fête|ouvre un compte personnel|montre son acte de mariage
ajoute son mari au bail|indique son nouveau domicile|demande à deux amis de venir au mariage|partage les meubles|présente son épouse à ses amis
apporte une photo de son mariage|rencontre son ex à l’école|prépare le repas de fête|explique le changement aux enfants|a épousé son ami à Sion
demande un extrait de mariage|règle les frais du divorce|essaie une bague|change de boîte aux lettres|écrit à son mari
remplit la déclaration du couple|signe le nouveau bail|invite la famille à la cérémonie|vit dans un autre village|fête ses noces en Valais
montre son alliance|lit la lettre du tribunal|réserve une salle pour la noce|vient chercher ses affaires|travaille avec sa femme
part en voyage de noces|garde son enfant le mercredi|parle de ses projets de mariage|loue un studio|partage le nom de son mari`)

export const persons = [
  series(
    'nationalites',
    'Il est italien. Elle est italienne. Écrivez la nationalité avec une minuscule.',
    'Présentez la personne. Donnez sa nationalité.',
    origins,
    (s, i) => gender(s, i, 'nationalité'),
  ),
  series(
    'metiers',
    'Il est boulanger. Elle est boulangère. Après être, le métier peut venir sans article.',
    'Dites le métier de cette personne.',
    jobs,
    (s, i) => gender(s, i, 'métier'),
  ),
  series(
    'a1-l02',
    'Dites mon frère, ma sœur et mes parents. Regardez le nom après le petit mot.',
    'Écrivez la légende avec mon, ma ou mes.',
    family,
    (s, i) => possessive(s, i, false),
  ),
  series(
    'parente',
    'Dites mon oncle, ma tante et mes cousins. Avant une voyelle, utilisez mon au singulier.',
    'Répondez avec mon, ma ou mes. Parlez de vos invités.',
    links,
    (s, i) => possessive(s, i, true),
  ),
  series(
    'a1-l09',
    'La collègue est patiente. Le collègue est patient. Regardez qui fait le geste.',
    'Donnez une qualité de votre collègue.',
    qualities,
    (s, i) => gender(s, i, 'qualité'),
  ),
  series(
    'qualites',
    'Pour donner un conseil, dites « Sois patient » à un homme ou « Sois patiente » à une femme.',
    'Donnez un conseil à votre voisin ou à votre voisine.',
    qualities,
    (s, i) => {
      const [m, f, ...action] = s.split(' ')
      const form = i % 2 ? m : f
      const who = i % 2 ? 'voisin' : 'voisine'
      const a = action.join(' ')
      return task(
        'Ton ' + (i % 2 ? 'voisin' : 'amie') + ' ' + a + '. Sois [' + form + '] aussi !',
        [m === f ? 'être' : i % 2 ? f : m, form + 's'],
        'Ton ' + (i % 2 ? 'voisin' : 'amie') + ' ' + a + '. Tu dois être ' + form + ' aussi.',
        'Donnez le même conseil à votre ' + (i % 2 ? 'voisin' : 'amie') + '. Utilisez « Sois ».',
        'Un ami ' + a + '. Quel conseil donnes-tu à ' + (who === 'voisin' ? 'un voisin' : 'une voisine') + ' ?',
        who === 'voisin' ? 'À un homme' : 'À une femme',
      )
    },
  ),
  series(
    'portrait',
    'Elle a les cheveux noirs. Elle est grande. Utilisez avoir pour un détail du corps ou un objet.',
    'Décrivez la personne avec être ou avoir.',
    looks,
    (s, i) => {
      const p = i < 25 ? (i % 2 ? 'Il' : 'Elle') : i % 2 ? 'Elle' : 'Il'
      const verb = i < 25 ? 'a' : 'est'
      return task(
        p + ' [' + verb + '] ' + s + '.',
        i < 25 ? ['est', 'ont'] : ['a', 'sont'],
        p + ' • ' + (i < 25 ? 'avoir' : 'être') + ' • ' + s,
        'Faites une phrase au présent.',
        'Portrait • ' + s + '. Comment décrire cette personne avec « ' + p + ' » ?',
      )
    },
  ),
  series(
    'etatCivil',
    'Elle est mariée. Ils sont mariés. Regardez la personne et le nombre.',
    'Dites la situation de famille de cette personne.',
    civil,
    (event, i) => {
      const p = i % 2 ? 'Il' : 'Elle'
      const state = ['marié', 'divorcé', 'fiancé', 'séparé', 'marié'][i % 5]
      const form = state + (i % 2 ? '' : 'e')
      return task(
        p + ' ' + event + '. ' + p + ' est [' + form + '].',
        [i % 2 ? state + 'e' : state, form + 's'],
        p + ' ' + event + '. ' + (i % 2 ? 'Elle est ' + state + 'e.' : 'Il est ' + state + '.'),
        'Dans la deuxième phrase, parlez aussi de ' + (i % 2 ? 'lui.' : 'cette femme.'),
        p + ' ' + event + '. Mot • ' + state + '. Quelle est sa situation de famille ?',
        'Accord avec ' + p.toLowerCase(),
      )
    },
  ),
]
