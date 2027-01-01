import { makeBank } from '../model'
import { lines, task, place, join } from './support'

// Chaque panneau est associé à une destination, un voyageur et une action.
const destinations=lines(`
Je/à la gare pour rejoindre mes amis/Train de Genève
Tu/au marché du samedi avec ta mère/Pommes du verger
Le premier bus/au centre-ville sans arrêt/Service direct
Nous/à la piscine pour le cours de natation/Sport du mercredi
Vous/au terminus de la ligne bleue/Fin du trajet
Les navettes/à l’aéroport dès cinq heures/Vol du matin
Je/à l’arrêt de bus devant la poste/Départ du quartier
La ligne verte/au parc par la rue du Lac/Sortie au soleil
Les touristes/au musée en bus électrique/Visite guidée
Nous/à la gare routière en tram/Car pour Lyon
Tu/au stade après l’école avec tes voisins/Match de foot
Vous/à l’hôpital par le pont neuf/Visite à un ami
La navette/à la station de ski le dimanche/Sports d’hiver
Les derniers bus/au dépôt après minuit/Fin du service
Je/à la bibliothèque en passant par le parc/Livre à rendre
Vous/au marché couvert pour acheter du fromage/Courses du matin
Nous/à l’arrêt devant le bâtiment jaune/Bus de remplacement
Les enfants/à l’école dans le bus du village/Transport scolaire
Mon père/au centre commercial à pied/Cadeau à acheter
Tu/à la poste par la ligne du centre/Colis à envoyer
Nous/au bord du lac avec nos vélos/Pique-nique
Le bus rouge/à la place du Marché par le port/Trajet du dimanche
Vous/à la mairie avec vos papiers/Nouvelle adresse
Je/au théâtre pour le spectacle du soir/Billet de sortie
Ils/à la piscine en passant par le tunnel/Club de plongée
Cette ligne/à l’université en dix minutes/Cours du soir
Tu/au cinéma avec le dernier tram/Séance de nuit
Nous/au terminus pour changer de ligne/Correspondance
Je/à la patinoire avec mon sac de sport/Entraînement
Les deux cars/au zoo pour la sortie de classe/Visite des animaux
Vous/à l’hôtel en taxi depuis la gare/Retour de voyage
Elle/au guichet pour demander un plan du réseau/Première visite
Tu/à la plage par le chemin du port/Promenade au soleil
Mes collègues/au bureau en bus le lundi/Reprise du travail
Nous/à la station près de la tour/Rendez-vous du groupe
La petite navette/à la clinique toutes les heures/Transport des visiteurs
Je/au supermarché après mon cours/Repas à préparer
Vous/à l’arrêt en face de la fontaine/Bus du centre
Elles/au parc pour voir les fleurs/Photo de printemps
Tu/à la gare avec une grande valise/Train de nuit
Le tram/à la frontière par la grande avenue/Ligne internationale
Nous/au jardin botanique pour la fête des plantes/Sortie de mai
Les voyageurs/à la station de métro sous la place/Changement de transport
Vous/au restaurant en bus ce soir/Repas en ville
Ma sœur/au collège avec ses copines/Rentrée des classes
Je/à la banque avant la fermeture/Argent à retirer
Tu/à l’arrêt du stade pour prendre la navette/Retour du match
Les bus de nuit/au centre après le concert/Service spécial
Vous/à la fête du quartier en famille/Animation du samedi
Nous/au port pour le premier bateau/Traversée du lac`)

const formes=['vais','vas','va','allons','allez','vont']
export const bus=makeBank('a1-l15',
  'Aller au présent change avec le sujet. Un bus va à la gare. Les bus vont à la gare.',
  'Indiquez la destination avec aller au présent.',
  destinations.map((row,i)=>{
    const [sujet,destination,contexte]=row.split('/')
    const rang=sujet==='Je'?0:sujet==='Tu'?1:sujet==='Nous'?3:sujet==='Vous'?4:/^(Les |Mes |Ils|Elles)/.test(sujet)?5:2
    const verbe=formes[rang]
    const autres=formes.filter(v=>v!==verbe)
    const trajet=sujet+' (aller) '+destination+'.'
    return task(sujet+' ['+verbe+'] '+destination+'.',[autres[i%5],autres[(i+2)%5]],
      trajet,'Remplacez aller par la forme du présent.',
      contexte+' • '+trajet+' Comment annoncer la destination ?',contexte,
      'Avec « '+sujet+' », écrivez « '+verbe+' ». La destination ne change pas le verbe.')
  }),2)

const activites=lines(`
la mairie/Je vais/déclarer ma nouvelle adresse
la poste/Tu vas/envoyer une lettre à ta sœur
la banque/Le client va/ouvrir un compte
la librairie/Nous allons/commander un livre de cuisine
le supermarché/Vous allez/faire les courses du samedi
la boucherie/Ils vont/acheter de la viande hachée
la poissonnerie/Je vais/choisir une truite du lac
l’église/Elle va/écouter le concert de Noël
le commissariat/Il va/signaler le vol de son vélo
le salon de coiffure/Tu vas/te faire couper les cheveux
l’épicerie/On va/chercher du lait frais
le tribunal/Nous allons/assister à un procès
la boutique/Elles vont/essayer des robes de fête
la papeterie/Vous allez/acheter des enveloppes
la mosquée/Ma voisine va/prier le vendredi
les boutiques du musée/Je vais/comparer les prix des chaussures
la mairie/Le couple va/préparer son mariage
la poste/Je vais/retirer un colis avec ma carte
le supermarché/On va/rapporter les bouteilles vides
l’épicerie/Vous allez/demander un peu de farine
le commissariat/Nous allons/déposer un portefeuille trouvé
la banque/Elles vont/changer des francs en euros
la librairie/Tu vas/rencontrer un auteur
le salon de coiffure/Je vais/changer la date du rendez-vous
les librairies du centre/Les étudiants vont/chercher des livres en français
la papeterie/Elle va/imprimer son dossier
la poissonnerie/Nous allons/réserver des crevettes fraîches
le tribunal/Le témoin va/répondre aux questions du juge
la boucherie/Vous allez/commander le poulet du dimanche
l’église/Les touristes vont/voir les vitraux
la boutique/Tu vas/échanger ton pull trop grand
la mosquée/La classe va/visiter le bâtiment avec un guide
les supermarchés du quartier/Mes parents vont/regarder les offres de la semaine
la poste/Nous allons/faire suivre notre courrier
la mairie/Vous allez/demander un document officiel
l’épicerie/Il va/acheter des fruits avant le travail
le commissariat/Ma sœur va/récupérer ses clés
la banque/Je vais/retirer des billets au guichet
le salon de coiffure/Les garçons vont/changer de coupe
la papeterie/Nous allons/trouver du papier de couleur
la librairie/Vous allez/choisir une carte de la Suisse
les épiceries du marché/Tu vas/chercher les épices de ta recette
la boucherie/Mon frère va/prendre sa commande
la poissonnerie/La cuisinière va/acheter le poisson du jour
l’église/Je vais/voir le mariage de mes amis
le tribunal/Vous allez/rencontrer votre avocate
la mosquée/Nous allons/retrouver nos voisins après la prière
la boutique/Elle va/acheter un foulard rouge
les papeteries de la ville/Je vais/chercher un stylo spécial
la mairie/La famille va/inscrire ses enfants à la cantine`)

const demarches=makeBank('lieuxVille',
  'Devant un lieu, à et le donnent au. Gardez à la ou à l’. Pour les lieux au pluriel, écrivez aux.',
  'Dites où la personne va faire sa démarche.',
  activites.map((row,i)=>{
    const [lieu,debut,but]=row.split('/')
    const article=lieu.match(/^(le |la |l’|les )/)![0]
    const nom=lieu.slice(article.length)
    const forme=place[['le ','la ','les ','l’'].indexOf(article)]
    const autres=place.filter(v=>v!==forme && v!=='à l’')
    const source=debut+' • '+lieu+' • '+but
    return task(debut+' ['+forme+']'+join(forme,nom).slice(forme.length)+' pour '+but+'.',
      [autres[i%autres.length],autres[(i+1)%autres.length]],source,'Reliez la démarche au lieu avec à.',
      source+'. Où et pourquoi se déplacer ?',lieu,
      'Devant « '+lieu+' », écrivez « '+join(forme,nom)+' ».')
  }),2)

export const busEtVille=[bus,demarches]
