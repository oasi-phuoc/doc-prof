import { schoolDay } from './indices'
import { context, cap, lines, series, task } from './support'

const agenda = lines(`
la rentrée|le début du stage|la fin du bail|la fête du quartier|le premier entretien
la visite du musée|le mariage de mon frère|le tournoi de football|le retour de vacances|la réunion des parents
le concert du chœur|la course à pied|le marché de Noël|la remise des diplômes|le départ du car
la livraison du lit|le début des travaux|la journée du sport|le vide-grenier|la sortie en bateau
le pique-nique des voisins|la fête des écoles|le rendez-vous à la commune|la collecte de vêtements|le déménagement
le repas des bénévoles|la marche en montagne|la visite du dentiste|le spectacle de danse|la vente de gâteaux
la fermeture du magasin|le contrôle de la voiture|le changement d’horaire|la journée du vélo|la sortie au cinéma
la naissance du bébé|le repas de famille|le nettoyage du parc|le début des vendanges|le voyage à Paris
le spectacle de cirque|le dernier cours de ski|le rendez-vous à la banque|le cours de cuisine|la visite du studio
la fin de la formation|la journée portes ouvertes|le premier cours de natation|le concours de dessin|le début du chantier`)
const verbs = lines(`
Je réserve une salle|On range les outils|Les amis apportent des chaises|Je décore la cour|Tu prépares ton dossier
Nous achetons les billets|On choisit les fleurs|Les joueurs essaient leur tenue|Les voisins gardent le chat|Elle invite les familles
Le groupe répète|Vous cherchez des sponsors|On fabrique des bougies|Nous posons pour la photo|Je retrouve le groupe
Tu mesures la chambre|La rue ferme|Les classes forment des équipes|Je trie les jouets|Il prépare les gilets
On prépare les salades|Les parents tiennent un stand|Je demande une attestation|Les jeunes plient les habits|Vous faites les cartons
Je commande du pain|Le guide consulte la carte|Tu remplis le questionnaire|Les danseurs montent sur scène|Les enfants font la caisse
Nous baissons les prix|Il change les pneus|Les chauffeurs lisent la note|On vérifie les freins|Je choisis le film
La famille achète une poussette|Tu envoies les invitations|Les bénévoles ramassent les papiers|On coupe le raisin|Nous préparons les valises
Je garde deux places|Les enfants rendent leurs skis|Elle ouvre un compte|On pèse les légumes|Tu rencontres le propriétaire
Nous rendons nos badges|Les élèves guident les visiteurs|Il essaie ses lunettes|On accroche les dessins|Les ouvriers installent une barrière`)
const outdoors = lines(`
Je taille les arbres|Le lac gèle|On loue des skis|La neige fond|Les feuilles tombent
Les marmottes dorment|Je récolte des cerises|La fontaine ferme|Le jardin reprend vie|Le soleil chauffe la terrasse
Les jours sont courts|Nous semons des radis|Le bateau traverse le lac|Tu ramasses des noix|On boit du thé au chalet
Les oiseaux font leur nid|Les enfants jouent dans l’eau|Je cueille des pommes|Les routes sont blanches|Les tulipes poussent
On dort sous la tente|Les vignes deviennent rouges|Le chasse-neige passe|Les abeilles reviennent|Elle cherche un peu d’ombre
On allume le chauffage|Les enfants font de la luge|La rivière monte|La piscine ouvre|Mon père coupe du bois
Je mets des gants|La famille peint des œufs|Les voisins font des grillades|Nous achetons des courges|On prépare le sapin
Tu plantes des fleurs|Je mange des abricots|Le brouillard cache la plaine|Les nuits sont longues|Les prés deviennent verts
Le glacier perd de la glace|On range les chaises du balcon|Les patineurs sortent|Vous changez les pneus du vélo|Les campeurs arrivent
Les classes font les vendanges|Les bus roulent sur la neige|Le marché vend des asperges|On nage dans le lac|Je cherche des champignons`)
const months = 'mai juin mars juillet octobre avril août septembre février novembre janvier décembre'.split(' ')
const days = 'lundi mardi mercredi jeudi vendredi samedi dimanche'.split(' ')
const clocks = 'une deux trois quatre cinq six sept huit neuf dix onze douze'.split(' ')
const seasons = ['au printemps', 'en été', 'en automne', 'en hiver']
const weather = lines(`
froid dehors|du vent au sommet|une averse sur la ville|beau au bord du lac|du brouillard sur la route
chaud dans le bus|des éclairs derrière la montagne|bon à l’ombre|du soleil sur le balcon|frais dans la forêt
des nuages au sud|très chaud sous la tente|de la neige sur le toit|doux pour la saison|des flocons au sommet
un orage sur Sion|trop sombre pour lire|des éclaircies en montagne|assez sec pour le linge|du verglas devant la gare
très froid au col|un arc-en-ciel après la pluie|moins trois degrés au réveil|de la brume sur les champs|jour très tôt en juin
un peu de pluie ce soir|nuit quand le car arrive|une tempête en mer|presque trente degrés en classe|de grosses gouttes sur la vitre
meilleur près de la rivière|de la grêle dans les vignes|zéro degré à la station|un vent fort sur le pont|mauvais pour le vélo
des flaques dans la rue|trop chaud pour courir|des averses en fin de journée|assez froid pour skier|du givre au jardin
lourd avant la pluie|un risque de gel cette nuit|gris depuis ce matin|une couche de neige au jardin|plus chaud qu’hier
des rafales près du stade|vingt degrés à midi|une alerte à la neige|bon pour marcher|des étoiles dans le ciel`)
const forecasts = new Set([
  0, 3, 5, 7, 9, 11, 13, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48,
])

export const times = [
  series(
    'dateInvitation',
    'Dites le 3 juin pour une date. Dites en juin ou en 2027 pour un mois ou une année.',
    'Annoncez la date. Précisez le jour ou le mois.',
    agenda,
    (event, i) => {
      const day = i % 3 === 0
      const value = day
        ? (i % 27) + 2 + ' ' + months[i % 12]
        : i % 4 === 1
          ? String(2027 + (i % 4))
          : months[i % 12]
      const from = cap(event) + ' • ' + value
      return task(
        verbs[i] +
          '. ' +
          cap(event) +
          ' est prévu' +
          (event.startsWith('la ') ? 'e' : '') +
          ' [' +
          (day ? 'le' : 'en') +
          '] ' +
          value +
          '.',
        [day ? 'en' : 'le', 'à'],
        verbs[i] + '. ' + from,
        'Annoncez la date avec « est prévu » ou « est prévue ».',
        from + '. Quand est-ce ?',
      )
    },
  ),
  series(
    'mois',
    'Pour indiquer le mois, dites « en » et le nom du mois en minuscules.',
    'Précisez le mois de cette activité.',
    lines(`
Je commence le ski|Le carnaval traverse la ville|Les oiseaux reviennent|Tu plantes des tulipes|Ma sœur termine son stage
Nous partons au Tessin|Le camping ouvre ses portes|Le village fête la Suisse|Nos voisins déménagent|Vous changez les pneus
La patinoire accueille les classes|Les enfants préparent Noël|Le magasin propose des soldes|On défile en costume|Les jours deviennent plus longs
Je reprends le vélo|Notre équipe joue la finale|Le festival commence|Lina travaille à la piscine|Les élèves rentrent à l’école
Mon oncle récolte le raisin|Les feuilles changent de couleur|Le chauffage démarre|La commune installe les lumières|Le lac gèle
Tu réserves un chalet|Le club organise une balade|Les trains reprennent cet itinéraire|Je rends les clés|Les voisins se réunissent
Elle garde le chien|Mon cours de français finit|Le bébé arrive|Les pommiers donnent des fruits|Les moutons descendent de la montagne
Nous visitons le salon du livre|Le marché de Noël ouvre|Les cours de danse reprennent|L’hôtel ferme pour travaux|Nous achetons une voiture
La famille va au musée|Les fleurs poussent sur le balcon|Le théâtre présente un spectacle|Les magasins ferment pour les vacances|Mes amis voyagent en bateau
Le nouveau médecin arrive|Tu fais de la soupe à la courge|Papa fête son anniversaire|Les trains de nuit circulent|On commence la formation`),
    (event,i) => {
      const month = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][i % 12]
      const source = event + ' • ' + month
      return task(event+' [en] '+month+'.', ['au','le'], source,
        'Ajoutez le mois à la fin de la phrase.', source+'. En quel mois ?')
    },
  ),
  series(
    'saisons',
    'On dit au printemps. Pour les autres saisons, on dit en été, en automne et en hiver.',
    'Dites ce qui se passe à cette saison.',
    outdoors,
    (event, i) => {
      const season = seasons[[0, 3, 3, 0, 2, 3, 1, 2, 0, 1, 3][i] ?? (i - 11) % 4]
      const [a, b] = season.split(' ')
      return task(
        event + ' [' + a + '] ' + b + '.',
        [a === 'au' ? 'en' : 'au', 'à la'],
        event + '. Saison • ' + b + '.',
        'Ajoutez la saison à la fin.',
        event + ' • ' + b + '. Comment préciser la saison ?',
      )
    },
  ),
  series(
    'heureInvitation',
    'Dites à une heure. À partir de deux, ajoutez un s à heures. Exemple • à trois heures.',
    'Annoncez une heure pour cette activité.',
    verbs,
    (event, i) => {
      const n = [1, 8, 3, 12, 2, 10, 1, 7, 6, 9, 11, 4, 5][i % 13]
      const time = clocks[n - 1] + ' ' + (n === 1 ? 'heure' : 'heures')
      return task(
        event + ' à ' + clocks[n - 1] + ' [' + (n === 1 ? 'heure' : 'heures') + '].',
        [n === 1 ? 'heures' : 'heure', 'heurs'],
        event + ' à ' + n + ' h.',
        'Écrivez l’heure en lettres.',
        event + ' • ' + n + ' h. Comment écrire cet horaire en lettres ?',
        undefined,
        'Écrivez « ' + time + ' ». ' + (n === 1 ? 'Une seule heure.' : 'Il y a plusieurs heures.'),
      )
    },
  ),
  series(
    'meteo',
    'Dites « il fait froid » pour une température. Dites « il y a du vent » pour ce que vous voyez ou sentez.',
    'Donnez le bulletin météo.',
    weather,
    (s, i) => {
      const fait = forecasts.has(i)
      return task(
        'Il [' + (fait ? 'fait' : 'y a') + '] ' + s + '.',
        [fait ? 'y a' : 'fait', 'font'],
        'Météo • ' + s + '.',
        'Faites une phrase avec « Il fait » ou « Il y a ».',
        'Bulletin • ' + s + '. Que dit la radio ?',
      )
    },
  ),
]

export const classTasks = lines(`
rendre le devoir|choisir un livre|préparer le test|écouter le dialogue|écrire une lettre
voir la directrice|récupérer le bulletin|jouer la scène|corriger la dictée|visiter la bibliothèque
changer de groupe|poser une question|commencer le dessin|lire le journal|faire une pause
ranger les tables|coller la photo|finir la copie|demander de l’aide|présenter un métier
prendre le bus scolaire|revoir la leçon|passer à l’oral|construire la maquette|remplir le cahier
imprimer les fiches|rejoindre la classe|signer le règlement|chercher un stage|ouvrir le classeur
suivre le cours de sport|sortir dans la cour|retrouver le professeur|apporter la calculatrice|partir en excursion
aller à la piscine|préparer un exposé|montrer son travail|faire le bilan|répondre au message
utiliser le dictionnaire|apprendre le poème|vérifier les réponses|envoyer le dossier|remettre les clés
tester le micro|réserver un ordinateur|distribuer les rôles|planter les graines|expliquer la règle`)
const campus = lines(`
déposer les copies|chercher les albums|réviser avec le groupe|faire le test d’écoute|préparer les enveloppes
attendre les parents|retirer les résultats|répéter le spectacle|revoir les erreurs|rencontrer l’auteur
demander un autre niveau|parler à la conseillère|suivre le cours de dessin|lire la presse|prendre le café
apporter les chaises|compléter le dossier|rendre le texte|suivre le cours d’appui|voir la présentation des métiers
demander une carte de bus|trouver le guide de grammaire|passer l’examen oral|peindre les murs de la maquette|recevoir les cahiers neufs
faire les photocopies|retrouver les camarades|signer la feuille|rencontrer les entreprises|ranger les classeurs
laisser les affaires de sport|rejoindre le surveillant|voir le professeur|faire les calculs|écouter le guide
retirer les entrées pour la piscine|présenter le canton|accrocher les affiches|remettre le rapport|rencontrer la secrétaire
consulter les dictionnaires|lire le poème à haute voix|discuter des résultats|déposer la demande|chercher le concierge
préparer le micro|emprunter une tablette|rencontrer les comédiens|chercher un pot|expliquer le jeu`)
const homework = lines(`
recopier le devoir|rendre le résumé du roman|apprendre les mots du test|enregistrer la conversation|écrire une carte
préparer les questions des parents|calculer la moyenne|mémoriser mes phrases de théâtre|corriger trois mots|faire la liste des livres
lire les pages du niveau suivant|envoyer la question|dessiner le portrait|découper l’article|relire les notes du matin
compter les tables|coller la photo|finir le texte|demander un rendez-vous|décrire un métier
lire les horaires du bus|trouver un exemple|préparer la réponse orale|construire la maquette|remplir le cahier
imprimer les fiches|retrouver le groupe|signer le règlement|envoyer une demande de stage|classer les feuilles
préparer le sac de sport|rédiger les règles de la cour|écrire au professeur|acheter la calculatrice|préparer la sortie
rendre le formulaire de natation|chercher une carte du Valais|terminer le dessin|faire le bilan|envoyer la réponse
chercher la définition|apprendre le poème|vérifier les réponses|joindre les documents|noter les numéros des clés
tester la voix|réserver un ordinateur|distribuer les rôles|planter les graines|expliquer la règle`)
const registration = lines(`
demander un formulaire|signer la demande|rendre la carte|choisir le niveau|rencontrer le directeur
passer le test|retirer un dossier|déposer une photo|appeler le secrétariat|visiter le centre
payer le cours|attendre son tour|prendre un ticket|montrer son permis|choisir les horaires
réserver une place|venir avec un parent|présenter le diplôme|acheter le manuel|faire une copie
demander une aide|remplir la fiche|activer la carte|valider son adresse|donner son numéro
corriger une erreur|recevoir la réponse|changer de classe|expliquer son projet|trouver la liste
consulter le planning|prendre rendez-vous|récupérer le reçu|rendre le badge|vérifier son nom
commander une photo|annoncer un retard|parler au responsable|changer le mot de passe|confirmer sa venue
demander le tarif|choisir un atelier|faire la demande en ligne|prolonger son inscription|localiser le bureau des langues
annuler la demande|indiquer sa date de naissance|venir en personne|voir le résultat|commencer le stage`)

export function ask(action: string, word: string, info: string, reply: string, errors: string[]) {
  return task(
    '[' + word + '] faut-il ' + action + ' ?',
    errors,
    'Il faut ' + action + ' ' + reply + '.',
    'Posez une question sur ' + info + '. Utilisez « faut-il ».',
    'Tu dois ' + action + '. Comment demander ' + info + ' ?',
    cap(info),
  )
}

export const school = [
  series(
    'a1-l07',
    'Demandez le jour avec « Quel jour ». Pour une heure, demandez « À quelle heure ».',
    'Demandez le moment de l’activité.',
    classTasks,
    (s, i) =>
      context(
        schoolDay[i],
        i % 2
          ? ask(s, 'Quel jour', 'le jour', days[i % 7], ['Quel jours', 'Quelle jour'])
          : ask(s, 'À quelle heure', 'l’heure', 'à ' + (8 + (i % 10)) + ' h', ['À quel heure', 'À quelles heure']),
      ),
  ),
  series(
    'campus',
    'On dit dans quelle salle et à quel étage. Salle est féminin. Étage est masculin.',
    'Demandez le lieu de cette activité.',
    campus,
    (s, i) =>
      context(
        schoolDay[i],
        i % 2
          ? ask(s, 'À quel étage', 'l’étage', ['au deuxième étage','au premier étage','au troisième étage'][i%3], ['À quelle étage', 'À quels étage'])
          : ask(s, 'Dans quelle salle', 'la salle', 'dans la salle '+(i+2), [
              'Dans quel salle',
              'Dans quelles salle',
            ]),
      ),
  ),
  series(
    'devoirs',
    'Dites « Pour quand » pour une date limite. Dites « Combien de temps » pour une durée.',
    'Demandez la date ou la durée du travail.',
    homework,
    (s, i) =>
      context(
        schoolDay[i],
        i % 2
          ? ask(s, 'Pour quand', 'la date limite', 'pour ' + days[i % 7], ['Combien de', 'Qui'])
          : task(
              '[Combien de temps] faut-il pour ' + s + ' ?',
              ['Combien des temps', 'Quel durée'],
              'Il faut vingt minutes pour ' + s + '.',
              'Demandez la durée avec « combien ».',
              'Tu dois ' + s + '. Comment demander la durée ?',
              'Durée',
            ),
      ),
  ),
  series(
    'inscription',
    'Où demande un lieu. Quand demande un moment. Comment demande la façon de faire.',
    'Posez votre question au secrétariat.',
    registration,
    (s, i) => {
      const n = i % 3
      const words = ['Où', 'Quand', 'Comment']
      return ask(
        s,
        words[n],
        ['le lieu', 'le moment', 'la façon de faire'][n],
        ['au centre', 'demain', 'avec de l’aide'][n],
        words.filter((w) => w !== words[n]),
      )
    },
  ),
]
