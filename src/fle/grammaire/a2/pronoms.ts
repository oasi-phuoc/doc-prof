import { cap, lines, series, task, vowel } from '../a1/support'

// Le destinataire est placé à la fin de l’action. La barre indique la
// séparation sujet / verbe pour déplacer le pronom sans deviner sa place.
const kitchen = lines(`
Je/donne la recette|Tu/montres le four|Il/prête une balance|Nous/apportons le pain|Vous/expliquez la cuisson
Elles/servent la salade|On/offre un tablier|La cheffe/confie le dessert|Mon frère/propose du thé|Je/passe le sel
Tu/écris le menu|Les voisins/vendent du miel|Elle/réserve une part|Nous/envoyons la liste|Vous/demandez des glaçons
On/laisse la cuisine|Ils/apprennent à faire la pâte|Je/recommande cette huile|Ma sœur/lit les ingrédients|Tu/tends une cuillère
Le chef/promet une surprise|Nous/préparons un goûter|Vous/conseillez le poisson|Je/garde une chaise|Les enfants/portent les verres
Elle/raconte son voyage|Tu/sers un jus|On/achète des épices|Mes amis/présentent le plat|Je/rappelle la date
Nous/montrons comment pétrir|Vous/donnez un conseil|Il/coupe du fromage|La voisine/apporte un moule|Tu/prêtes un couteau
Je/propose de goûter|La vendeuse/emballe la tarte|Ils/demandent le prix|On/fait une place|Nous/offrons des biscuits
Elle/passe le rouleau|Vous/lisez les étapes|Tu/ajoutes une portion|On/verse de l’eau|Je/sers des légumes
Le pâtissier/envoie une photo|Nous/laissons le choix|Tu/gardes un peu de soupe|Il/rend la casserole|Mes parents/préparent du café
`)
const calm = lines(`
Je/propose une marche|On/indique un banc|Tu/envoies une invitation|Ma tante/recommande ce parc|Vous/téléphonez
Nous/décrivons le chemin|Il/offre une balade en bateau|Elles/prêtent une carte|Je/montre le lac|La guide/raconte une légende
Tu/conseilles le yoga|Vous/écrivez un message|Le jardinier/donne des fleurs|On/apporte un plaid|Je/parle de la forêt
Nous/réservons une cabine|Elle/demande un avis|Le gardien/ouvre le portail|Tu/donnes rendez-vous|Ils/montrent la vue
Je/promets une pause|Vous/proposez une tisane|Ma mère/lit une histoire|Nous/envoyons le plan|On/explique le trajet
Elle/garde une place à l’ombre|Je/demande de parler moins fort|Tu/recommandes le bain thermal|Le club/offre deux entrées|Mes amis/achètent un billet
Nous/apportons des coussins|Il/prête un vélo|On/rappelle le dernier bus|Je/présente une amie|Vous/répondez avec plaisir
La voisine/conseille le musée|Elles/font signe|Tu/montres les oiseaux|Nous/racontons notre sortie|Je/lis les horaires
On/donne un numéro utile|Les enfants/chantent une chanson|La réceptionniste/confirme la date|Il/parle du sentier facile|Tu/tends la main
Je/conseille de rester ici|Vous/envoyez un souvenir|Elle/rend les jumelles|Nous/proposons une partie de cartes|Le chauffeur/annonce le départ
`)
function indirect(unit: string, items: string[]) {
  const to = [
    'à ma cousine',
    'aux invités',
    'à mon ami',
    'à mes parents',
    'au groupe',
    'aux enfants',
    'à ma voisine',
    'aux collègues',
    'au jeune couple',
    'à mes amis',
    'à mon père',
    'aux visiteurs',
  ]
  return series(
    unit,
    'À qui ? Un nom au singulier • lui. Un nom au pluriel • leur. Je parle à mes amis. Je leur parle.',
    'Répondez avec lui ou leur.',
    items,
    (row, i) => {
      const [who, rest] = row.split('/')
      const person = to[i % to.length]
      const pr = i % 2 ? 'leur' : 'lui'
      const source = (who === 'Je' && vowel(rest) ? 'J’' : who + ' ') + rest + ' ' + person + '.'
      return task(
        who + ' [' + pr + '] ' + rest + '.',
        [pr === 'lui' ? 'leur' : 'lui', 'les'],
        source,
        'Remplacez « ' + person + ' » par un pronom.',
        source + ' Comment reprendre le destinataire ?',
        person,
        '« ' +
          person +
          ' » est au ' +
          (pr === 'lui' ? 'singulier' : 'pluriel') +
          '. Placez « ' +
          pr +
          ' » avant le verbe.',
      )
    },
  )
}
const jobs = lines(`
métiers/Je découvre/au salon|entreprises/Tu contactes/par semaine|stages/Il cherche/pour cet été|offres/Nous comparons/sur le site|salons/Vous visitez/avec un guide
candidatures/Elles envoient/avant midi|ateliers/On organise/pour les jeunes|conseils/Je demande/auprès de ma cheffe|références/Elle donne/dans son CV|certificats/Tu présentes/au directeur
postes/Le garage propose/en mécanique|lettres/Nous écrivons/à la main|adresses/Vous notez/pour plus tard|témoignages/Ils lisent/sur ce forum|examens/Je prépare/en candidat libre
formations/Mon voisin choisit/à distance|entretiens/Tu passes/dans la même journée|congés/Elle prend/avant son stage|contrats/On signe/pour la saison|documents/Je traduis/en allemand
annonces/Nous affichons/dans le hall|dossiers/Le conseiller vérifie/avec le candidat|rendez-vous/Vous fixez/par téléphone|journées de découverte/Elles réservent/en automne|candidats/La firme engage/sans expérience
compétences/Je développe/grâce au bénévolat|outils/Il achète/pour son atelier|portraits de professionnels/Tu regardes/avec ta classe|places/On crée/dans le canton|langues/Je parle/au travail
plans/Nous dessinons/sur ordinateur|écoles/Vous appelez/pour connaître les prix|machines/Elle essaie/à la ferme|employeurs/Ils rencontrent/au stand|demandes/Je dépose/au guichet
projets/Tu décris/pendant l’entretien|diplômes/Il apporte/en copie|réponses/Nous attendons/avant de décider|tests/Vous réussissez/du premier coup|collègues/On interroge/sur leur parcours
orientations/La conseillère suggère/après le bilan|séances/Je suis/en groupe|exemples/Elle cite/pour expliquer son parcours|questions/Tu prépares/pour la visite|spécialités/Le centre enseigne/en alternance
possibilités/Nous étudions/avec soin|visites/Vous prévoyez/dans les ateliers|journées de travail/Ils observent/avant de choisir|choix/Je garde/en réserve|équipes/Le chef forme/pour le nouveau chantier
`)
const course = lines(`
cours/Je suis/le jeudi soir|cahiers/Tu remplis/par semestre|exercices/Elle termine/avant la pause|chapitres/Nous révisons/à voix haute|leçons/Vous manquez/à cause du travail
textes/Ils corrigent/en petits groupes|mots/On apprend/chaque soir|pages/Je relis/dans le train|vidéos/La classe regarde/sur la santé|questions/Tu poses/en fin de séance
dictionnaires/Le prof prête/aux débutants|pauses/Nous faisons/par soirée|devoirs/Vous rendez/le lundi|tests/Elles passent/sur ordinateur|livres/Je commande/pour la rentrée
bus/Il prend/pour venir en cours|heures/Tu réserves/à la bibliothèque|feuilles/Elle imprime/en couleur|dates/On retient/pour les examens|modules/Je valide/par an
places/Nous gardons/au premier rang|inscriptions/Le centre confirme/par courriel|réductions/Vous obtenez/grâce à votre carte|nuits d’hôtel/Ils réservent/près du centre|groupes/La formatrice accompagne/à distance
messages/Je reçois/après le cours|fiches/Tu classes/par thème|chaises/Il range/contre le mur|salles/On ouvre/au sous-sol|absences/Je justifie/avec un certificat
règles/Nous appliquons/dans ce texte|dialogues/Vous jouez/devant la classe|erreurs/Elle repère/dans sa lettre|crayons/Ils distribuent/à chaque table|copies/Je rends/à la prof
formulaires/Tu signes/pour le stage|bilans/Le professeur prépare/avant les vacances|objectifs/Nous fixons/pour ce mois|adresses/Vous échangez/pendant la pause|affiches/On accroche/dans le couloir
ateliers/La bibliothèque propose/en hiver|exposés/Je prépare/sur mon quartier|cartes/Elle découpe/pour le jeu|tableaux/Tu complètes/sans aide|dossiers/La secrétaire reçoit/par jour
ordinateurs/Nous allumons/au début du cours|phrases/Vous traduisez/en espagnol|dessins/Ils choisissent/pour leur affiche|calculs/Je vérifie/avec ma voisine|attestations/Le directeur remet/à la cérémonie
`)
function quantity(unit: string, items: string[]) {
  return series(
    unit,
    'En remplace le nom. Le nombre reste après le verbe. Je lis deux livres. J’en lis deux.',
    'Répondez avec en. Gardez le nombre.',
    items,
    (row, i) => {
      const [name, phrase, detail] = row.split('/')
      const parts = phrase.split(' ')
      const verb = parts.pop()!
      const who = parts.join(' ')
      const number = ['deux', 'trois', 'quatre', 'cinq', 'plusieurs'][i % 5]
      const source =
        (who === 'Je' && vowel(verb) ? 'J’' : who + ' ') +
        verb +
        ' ' +
        number +
        ' ' +
        name +
        ' ' +
        detail +
        '.'
      const first = who === 'Je'
      const start = first ? '[J’en]' : who + ' [en]'
      return task(
        start + ' ' + verb + ' ' + number + ' ' + detail + '.',
        first ? ['J’y', 'Je les'] : ['y', 'les'],
        source,
        'Remplacez le nom. Gardez la quantité.',
        source + ' Comment éviter de répéter « ' + name + ' » ?',
        cap(name),
        'En reprend « ' + name + ' ». Gardez « ' + number + ' » après « ' + verb + ' ».',
      )
    },
  )
}
export const pronouns = [
  indirect('saladeA2', kitchen),
  indirect('a2-l13', calm),
  quantity('orientationA2', jobs),
  quantity('a2-l20', course),
]
