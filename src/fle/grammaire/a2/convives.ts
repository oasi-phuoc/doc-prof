import {makeBank} from '../model'
import {lines,task} from '../a1/support'

// Le lien avec l’interlocuteur fixe le registre. L’intention précise le
// verbe à reprendre même dans les exercices sans choix proposés.
const picnic=lines(`
Un ami cherche le chemin. • tu/aller/passer sous le pont
Deux collègues viennent pour la première fois. • vous/vouloir/partager notre pique-nique
Ton voisin de classe hésite. • tu/préférer/manger près de la rivière
Ta sœur prépare le repas. • tu/pouvoir/mettre le poulet au frais
La boulangère prend la commande du groupe. • vous/conditionnel/couper les sandwichs en deux
Ton meilleur ami apporte les boissons. • tu/avoir/prévu du jus d’orange
Ton cousin termine un cours à midi. • tu/aller/arriver avant les autres
Les voisins arrivent en voiture. • vous/pouvoir/prendre le gros panier
Une nouvelle collègue choisit sa boisson. • vous/préférer/boire de la limonade
Ton frère aide à préparer le pique-nique. • tu/conditionnel/laver les pommes pour la salade de fruits
Un ami a oublié sa gourde. • tu/vouloir/partager ma bouteille d’eau
Deux amis montent la pente. • vous/avoir/besoin d’une pause
Ta cousine a trouvé un coin d’ombre. • tu/pouvoir/étendre la nappe sous le chêne
Une amie attend à la gare. • tu/aller/prendre le bus du lac
Un couple pose ses affaires. • vous/vouloir/vous installer sur la couverture
Un camarade vide son sac. • tu/avoir/apporté les biscuits au chocolat
Ta tante apporte les boissons. • tu/préférer/garder l’eau gazeuse pour le dessert
Ton ami va faire les courses. • tu/conditionnel/ajouter un paquet de chips
Une passante connaît le quartier. • vous/conditionnel/indiquer le chemin de la rivière
Ton frère organise le retour. • tu/aller/attendre la fin du repas
Le petit groupe cherche une table. • vous/pouvoir/porter les plateaux jusque-là
Un voisin proche accompagne son enfant. • tu/vouloir/rester pour le dessert
Ton amie ne mange pas de viande. • tu/préférer/goûter la tarte aux légumes
Les grands-parents préparent le trajet. • vous/aller/venir à vélo
Un ami s’occupe de la musique. • tu/pouvoir/baisser un peu le son
Une amie regarde les assiettes. • tu/avoir/assez de couverts pour tout le monde
Les nouveaux arrivants ouvrent leur sac. • vous/avoir/apporté un jeu de cartes
Ton cousin veut se rafraîchir. • tu/vouloir/tremper tes pieds dans l’eau
Un camarade cherche une place. • tu/préférer/t’asseoir sur le banc
L’employé du kiosque range la terrasse. • vous/conditionnel/remplir ma gourde
Ta sœur termine la salade. • tu/aller/ajouter des feuilles de menthe
Un ami prépare la sortie. • tu/pouvoir/vérifier la météo du dimanche
La responsable du parc fait sa tournée. • vous/pouvoir/ouvrir le robinet de la fontaine
Ton frère surveille le sac de sport. • tu/avoir/vu mon ballon rouge
Une amie propose une promenade. • tu/vouloir/longer la rivière à pied
Les invités discutent d’un jeu. • vous/préférer/jouer au ballon ou aux cartes
Le gardien annonce la fermeture. • vous/aller/fermer les grilles à dix-huit heures
Ton copain rassemble les sacs. • tu/conditionnel/garder les restes au frais
Une amie a renversé du jus. • tu/avoir/besoin d’une serviette
Les deux conductrices font le point. • vous/aller/déposer les enfants à la maison
Ton voisin de table coupe le pain. • tu/pouvoir/me passer la dernière tranche
Les hôtes préparent le café. • vous/vouloir/utiliser nos tasses
Ta meilleure amie se sert. • tu/préférer/finir les fraises ou les cerises
Le père d’un camarade repart. • vous/conditionnel/laisser un siège libre dans la voiture
Tes amis font une photo de groupe. • vous/pouvoir/attendre mon frère
Un ami ramasse les déchets. • tu/aller/trier les bouteilles vides
Ta cousine replie la couverture. • tu/conditionnel/secouer les miettes sur l’herbe
Un agent du parc contrôle les lieux. • vous/avoir/trouvé une clé près du pont
Ton frère enlève ses chaussures. • tu/vouloir/faire une dernière partie
Deux amies fixent un autre rendez-vous. • vous/préférer/revenir ici en semaine
`)
const fete=lines(`
La date manque sur l’invitation. • vous/conditionnel/confirmer le jour de la fête
Le comité prépare les inscriptions. • vous/avoir/encore une place pour un bénévole
Le règlement du parc a changé. • vous/pouvoir/expliquer les nouvelles règles
Ton voisin proche te parle du barbecue. • tu/vouloir/apporter du charbon
Le programme annonce un concert. • vous/aller/installer la scène près de la fontaine
Un seul banc est disponible. • vous/avoir/prévu des chaises pour les invités
La réponse doit partir rapidement. • vous/préférer/recevoir ma réponse par courriel
Ton amie prépare la citronnade. • tu/pouvoir/garder une bouteille sans sucre
Les bénévoles attendent des nouvelles. • vous/conditionnel/envoyer les horaires par message
Les invitations sont prêtes. • vous/vouloir/joindre un plan du parc
La piscine ouvre à midi. • vous/aller/proposer une activité dans l’eau
Le nouveau voisin propose son aide. • vous/vouloir/tenir le stand de sirop
Ton cousin participe au tournoi. • tu/avoir/ton maillot de bain dans ton sac
La fête a lieu un soir de semaine. • vous/pouvoir/annoncer l’heure de fin
On attend une forte pluie. • vous/avoir/une solution en cas de mauvais temps
Le comité veut limiter les déchets. • vous/préférer/utiliser des verres lavables
La responsable du repas prend des notes. • vous/conditionnel/indiquer les plats sans viande
Ton ami distribue des affiches. • tu/aller/en donner une à chaque voisin
La mairie prête une salle. • vous/avoir/reçu les clés de la salle
Le local ferme à quatre heures. • vous/pouvoir/récupérer le matériel avant seize heures
Les enfants souhaitent chanter. • vous/aller/préparer un micro pour les enfants
Deux parents cherchent une tâche. • vous/vouloir/décorer les tables
La liste des invités est complète. • vous/conditionnel/mettre mon nom sur la liste d’attente
Ta sœur connaît les musiciens. • tu/conditionnel/leur demander une chanson pour les enfants
Le gardien installe des barrières. • vous/aller/laisser un passage pour les fauteuils roulants
Le comité ouvre un concours. • vous/pouvoir/préciser l’âge minimum
Une bénévole dispose de deux heures. • vous/préférer/aider en cuisine ou à l’entrée
Le quartier organise un défilé. • vous/avoir/choisi le point de départ
Ton meilleur ami habite à côté. • tu/vouloir/m’accompagner à la réunion
Les riverains se plaignent du bruit. • vous/conditionnel/réduire le volume après vingt heures
Le comité prépare un discours. • vous/aller/remercier les voisins au micro
Le marchand de fruits propose des citrons. • vous/pouvoir/livrer les fruits samedi matin
Le comité choisit une couleur. • vous/préférer/porter un badge vert ou bleu
Une bénévole rend la monnaie. • vous/avoir/une pièce de deux francs
La responsable du bar propose une pause. • vous/vouloir/goûter notre sirop de menthe
Un camarade connaît le quartier. • tu/pouvoir/montrer le chemin du retour
Le stand de la fontaine change de lieu. • vous/conditionnel/modifier le plan à l’entrée
Les pompiers passent dans le parc. • vous/avoir/une autorisation pour le barbecue
Le comité prépare une surprise. • vous/aller/annoncer le gagnant ce soir
Des bénévoles rangent les jeux. • vous/pouvoir/compter les ballons
Ton ami prend des notes. • tu/avoir/les coordonnées de la présidente
Le comité veut connaître notre avis. • vous/préférer/lire nos idées avant la réunion
La secrétaire vérifie les frais. • vous/conditionnel/conserver la facture des boissons
La fête touche à sa fin. • vous/vouloir/faire une photo des bénévoles
Ton frère repart à pied. • tu/aller/raccompagner la voisine
Le matériel doit être rendu demain. • vous/pouvoir/rapporter les tables à la commune
Les comptes ne sont pas complets. • vous/avoir/gardé le ticket de la boulangerie
Le comité prépare une autre fête. • vous/aller/refaire la fête au même endroit
La présidente contacte les absents. • vous/conditionnel/transmettre mes excuses
Ton amie veut rejoindre le comité. • tu/préférer/commencer par la décoration
`)

const debuts:Record<string,string[]>={
  pouvoir:['Tu peux','Pouvez-vous','pouvoir au présent'],
  aller:['Tu vas','Allez-vous','aller au présent'],
  vouloir:['Tu veux','Voulez-vous','vouloir au présent'],
  préférer:['Tu préfères','Préférez-vous','préférer au présent'],
  avoir:['Tu as','Avez-vous','avoir au présent'],
  conditionnel:['Tu pourrais','Pourriez-vous','pouvoir au conditionnel'],
}
function invitation(unit:string,rows:string[]) {
  return makeBank(unit,'Avec un proche, commencez par tu puis le verbe. Avec vous, mettez le verbe devant le pronom et ajoutez un trait d’union.',
    unit==='piqueNiqueA2'?'Écrivez une question adaptée à la personne invitée.':'Rédigez la question pour préparer la fête.',
    rows.map(row=>{
      const [indice,action]=row.split(' • ')
      const [pronom,verbe,fin]=action.split('/')
      const [tu,vous,temps]=debuts[verbe]
      const formel=pronom==='vous'
      const reponse=formel?vous:tu
      const autre=formel?tu:vous
      const erreur=formel?tu[3].toUpperCase()+tu.slice(4)+'-vous':'Tu '+vous.split('-')[0].toLowerCase()
      const demande=formel?'Placez le verbe avant « vous ».':'Commencez par « tu ».'
      const aide=pronom+' • '+temps
      // Le changement d’interlocuteur porte aussi sur les possessifs et les pronoms.
      const texteSource=formel?fin.replace(/^vous /,'t’'):fin.replace(/^t’/,'vous ').replace(/\bton /g,'votre ').replace(/\btes /g,'vos ')
      const source=autre+' '+texteSource+' ?'
      return task('['+reponse+'] '+fin+' ?',[autre,erreur],source,demande+' Gardez le même verbe et adaptez le reste de la phrase.',
        indice+' '+aide+' • '+fin+'. Quelle question posez-vous ?',aide,
        formel?'Avec « vous », écrivez « '+reponse+' ». Le trait d’union relie le verbe et le pronom.':
          'Commencez par « tu » et ajoutez « '+tu.slice(3)+' ».')
    }),2)
}
export const convives=[invitation('piqueNiqueA2',picnic),invitation('a2-l06',fete)]
