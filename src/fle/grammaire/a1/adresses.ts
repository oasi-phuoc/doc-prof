import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// Une première visite introduit un logement. La visite des pièces et le
// passage du facteur font reprendre un nom connu à l’aide de l’article défini.
const logements=lines(`
Nous quittons notre petit studio./Nous cherchons/une/maison avec un jardin
Léa travaille au centre de Genève./Elle visite/un/appartement près de la gare
Tu commences tes études./Tu loues/un/studio pour une personne
Le quartier est récent./On construit/des/pavillons derrière la poste
Les enfants aiment les arbres./Leur père prépare/une/cabane dans le jardin
Mon oncle élève des vaches./Il habite/une/ferme dans le Jura
La ville grandit très vite./La commune annonce/un/gratte-ciel près du lac
Ils changent de camping chaque été./Ils achètent/une/caravane à deux places
Nous dormons dehors ce soir./Je monte/une/tente au bord du lac
La famille visite la région./Le guide propose/un/château à visiter
Le plan indique la nouvelle école./On voit/un/bâtiment près du parc
Il neige dans la vallée./Mes amis réservent/un/chalet pour la semaine
Vous aimez les grandes pièces./L’agence propose/une/villa avec six chambres
La toiture est en paille./Le dessinateur représente/une/chaumière au bord du bois
La neige est assez dure./Le groupe construit/un/igloo pour deux personnes
Nous venons d’arriver au village./Nous découvrons/des/maisons en pierre
L’ascenseur monte au dernier étage./Il dessert/des/appartements avec balcon
Le propriétaire divise la maison./Il prépare/des/studios pour les étudiants
La rue est très calme./Ma tante visite/un/pavillon de plain-pied
Le camp ouvre en juillet./Les moniteurs installent/des/cabanes en bois
La route longe les champs./Nous dépassons/des/fermes avec des vaches
Plusieurs tours accueillent ces bureaux./Les employés travaillent dans/des/gratte-ciel en verre
Le camping accepte les véhicules./Vous apercevez/des/caravanes près des arbres
L’orage arrive./On range/des/tentes avant la pluie
Le guide parle du Moyen Âge./Il montre/des/châteaux sur une carte
Le chantier est presque terminé./Les ouvriers finissent/des/bâtiments pour les familles
Le village accueille des skieurs./La commune propose/des/chalets à louer
Le chemin descend vers la plage./Les touristes admirent/des/villas au bord de l’eau
Le livre décrit la vie autrefois./Il présente/des/chaumières sans électricité
Les élèves jouent dans la neige./Ils dessinent/des/igloos sur une affiche
Mon ami a trois enfants./Il demande/une/maison avec quatre chambres
Le loyer de ma chambre augmente./Je cherche/un/appartement à partager
Elle vit seule avec son chat./La régie lui trouve/un/studio au rez-de-chaussée
Le parc ouvre ses portes./Nous entrons dans/un/pavillon en bois
Il pleut dans la forêt./Les promeneurs cherchent/une/cabane pour la nuit
Paul veut vivre à la campagne./Sa famille achète/une/ferme à rénover
Le bureau est au vingtième étage./La société occupe/un/gratte-ciel moderne
Vous voyagez sur les routes suisses./Le garage loue/une/caravane équipée
Les randonneurs partent à pied./Ils emportent/une/tente légère
Le mariage a lieu samedi./Les mariés réservent/un/château pour la fête
La bibliothèque change de place./Elle occupe/un/bâtiment très ancien
Nous allons à la montagne./Un voisin nous prête/un/chalet avec une cheminée
La famille aime nager./Elle choisit/une/villa avec piscine
Le toit est couvert de roseaux./On photographie/une/chaumière dans le village
La visite commence sur la neige./Le guide ouvre/un/igloo aux visiteurs
Les terrains sont en vente./Le quartier accueille/des/maisons avec terrasse
Les étudiants veulent vivre ensemble./Ils comparent/des/appartements près de l’école
L’agence prépare le mois de septembre./Elle annonce/des/studios libres à Lausanne
Vous préférez les logements en bois./Vous choisissez/un/chalet dans les Alpes
Le bus s’arrête à la campagne./Les enfants visitent/une/ferme avec leur classe
`)

const pieces=lines(`
On entre dans un salon./Je photographie/le/salon
La maison a une chambre./Le soleil éclaire/la/chambre
Une cuisine donne sur le jardin./Nous visitons/la/cuisine
Je vois une salle de bains./Tu mesures/la/salle de bains
Le logement possède un balcon./On ouvre la porte qui donne sur/le/balcon
Une famille entretient un jardin./Les enfants arrosent/le/jardin
La visite continue dans une salle à manger./Nous découvrons/la/salle à manger
Le chalet a un sous-sol./Le propriétaire montre/le/sous-sol
Des toilettes sont libres près de la sortie./Une flèche indique/les/toilettes
Un voisin range des outils dans une cave./Il ferme/la/cave
Un escalier monte dans un grenier./Nous explorons/le/grenier
Il y a une terrasse devant la maison./Le chat dort sur/la/terrasse
Une fenêtre donne sur un toit./La pluie tombe sur/le/toit
Une cheminée chauffe la pièce./Le maçon vérifie/la/cheminée
Une clôture protège un potager./Les voisins regardent/le/potager
Nous voyons un escalier près du hall./Tu prends/l’/escalier
La résidence a un ascenseur./J’appelle/l’/ascenseur
Une porte marque une entrée./La gardienne nettoie/l’/entrée
Le salon a des fenêtres./Vous ouvrez/les/fenêtres du salon
Mon appartement a deux chambres./Nous peignons/les/chambres en blanc
Une table est dans une cuisine./Les invités traversent/la/cuisine
Le plan indique deux salles de bains./Le plombier contrôle/les/salles de bains
Des balcons donnent sur la place./Les fleurs décorent/les/balcons
Deux jardins sont ouverts au public./Les touristes visitent/les/jardins
Le buffet est dans une salle à manger./Je prépare/la/salle à manger pour ce soir
Un garage occupe un sous-sol./Le gardien inspecte/le/sous-sol
Des toilettes se trouvent à droite./Les élèves trouvent/les/toilettes
La régie loue des caves./Nous comparons/les/caves disponibles
Une trappe mène dans un grenier./Le vent traverse/le/grenier
On marche vers deux terrasses./Des stores protègent/les/terrasses du soleil
Des oiseaux se posent sur un toit./Un chat surveille/le/toit
Une équipe installe une cheminée./Vous admirez/la/cheminée en pierre
Un mur sépare deux potagers./La grêle abîme/les/potagers
Une lampe éclaire un escalier./Les enfants descendent/l’/escalier
Le technicien répare un ascenseur./Nous essayons/l’/ascenseur
Une famille aménage une entrée./Elle décore/l’/entrée avec des fleurs
Le vendeur annonce un salon clair./Nous mesurons/le/salon pour le canapé
Un bébé dort dans une chambre./Je ferme doucement/la/chambre
Le cuisinier utilise une cuisine ouverte./Il range/la/cuisine après le service
Deux enfants jouent dans une salle de bains./Ils quittent/la/salle de bains
Nous louons un balcon pour le défilé./Vous décorez/le/balcon avec des drapeaux
Je dessine un jardin./Mon frère colorie/le/jardin en vert
Un restaurant possède deux salles à manger./La serveuse prépare/les/salles à manger
Une porte donne sur un sous-sol./Le concierge ouvre/le/sous-sol
Le plan indique des toilettes à gauche./On répare/les/toilettes ce matin
La maison possède une cave fraîche./Je visite/la/cave en dernier
Le propriétaire vide un grenier./Il transforme/le/grenier en chambre
Nous cherchons une terrasse au bord du lac./Un serveur montre/la/terrasse libre
Une famille prépare un potager./Le père aménage/le/potager avec les enfants
J’aperçois une entrée près de la rue./Le vélo bloque/l’/entrée
`)

const courrier=lines(`
Le plan montre une rue près du lac./Je traverse/la/rue
Une ville apparaît sur le panneau./Nous cherchons/la/ville sur la carte
Le facteur apporte une enveloppe./Tu ouvres/l’/enveloppe
Un colis attend à la poste./Je retire/le/colis
Une sonnette se trouve près de la porte./Elle appuie sur/la/sonnette
La lettre indique un étage./Il vérifie/l’/étage
Le train traverse un village./Je reconnais/le/village
Le bureau occupe un rez-de-chaussée./Le facteur cherche/le/rez-de-chaussée
J’achète un timbre./Je colle/le/timbre sur la carte
Le guide présente un quartier ancien./Nous visitons/le/quartier
La route passe par un hameau./Ils quittent/le/hameau
Un facteur arrive à vélo./Le chien regarde/le/facteur
On me donne un numéro de rue./Je copie/le/numéro de rue
Il manque un code postal./Nous demandons/le/code postal
Une commune change de nom./Les habitants contactent/la/commune
Il y a deux rues du même nom./Le livreur compare/les/rues
Le courrier part vers trois villes./Elle note/les/villes dans un carnet
Le bureau reçoit des enveloppes jaunes./Je trie/les/enveloppes par taille
Deux colis arrivent ensemble./Le gardien prend/les/colis
La porte a deux sonnettes./Vous testez/les/sonnettes
Le bâtiment a six étages./Le livreur compte/les/étages
La tournée passe par deux villages./Le facteur connaît/les/villages
On livre dans un rez-de-chaussée./Un panneau indique/le/rez-de-chaussée
Mon grand-père collectionne des timbres./Il classe/les/timbres par pays
La tournée couvre deux quartiers./Le chauffeur relie/les/quartiers
Le bus dessert trois hameaux./Le plan situe/les/hameaux
Deux facteurs travaillent ici./Vous saluez/les/facteurs
Il y a plusieurs numéros de rue sur la liste./Je lis/les/numéros de rue
Chaque village a un code postal./La mairie confirme/le/code postal du village
Deux communes partagent une poste./Le journal présente/les/communes
Je cherche une rue très courte./Une dame m’indique/la/rue
Mon amie habite dans une ville suisse./Je découvre/la/ville sur sa carte
Un avis se trouve dans une enveloppe./Nous gardons/l’/enveloppe avec son adresse
Le client attend un colis./Le chauffeur livre/le/colis à midi
Une maison a une sonnette bleue./Le technicien répare/la/sonnette
Le gardien me donne un étage./Je sélectionne/l’/étage dans la cabine
Nous habitons un village en montagne./La neige isole/le/village
Le magasin loue un rez-de-chaussée./Un déménageur visite/le/rez-de-chaussée
La vendeuse propose un timbre suisse./Le client choisit/le/timbre rouge
Une nouvelle ligne dessert un quartier./Le bus traverse/le/quartier
Il reste un hameau à visiter./Nous rejoignons/le/hameau à pied
Un facteur attend à la porte./La voisine remercie/le/facteur
La mairie attribue un numéro de rue./Nous écrivons/le/numéro de rue sur la boîte
Je reçois un code postal par message./Je recopie/le/code postal sur le paquet
Le courrier vient d’une commune voisine./Nous appelons/la/commune pour répondre
Une enveloppe dépasse de la boîte./La concierge retire/l’/enveloppe avec soin
Un timbre se décolle./Tu replaces/le/timbre dans le coin
Le guichet vend une enveloppe verte./Je ferme/l’/enveloppe devant la vendeuse
Le livreur demande un étage./La cliente précise/l’/étage au téléphone
Une famille attend deux colis fragiles./Nous déposons/les/colis à la porte
`)

function articles(unit:string,rows:string[]){
  const nouveau=unit==='logements'
  const choix=nouveau?['un','une','des']:['le','la','l’','les']
  return makeBank(unit,nouveau?'Pour présenter un logement, utilisez un au masculin, une au féminin et des au pluriel.':
    'Pour reprendre un nom connu, utilisez le, la ou les. Devant une voyelle au singulier, utilisez l’.',
    nouveau?'Présentez un logement pour la première fois.':'Reprenez le nom déjà cité.',rows.map(row=>{
      const [repere,avant,article,nom]=row.split('/')
      const source=avant+' • '+nom
      const geste=nouveau?'Présentez le logement avec un, une ou des.':'Complétez avec le, la, l’ ou les.'
      const indice=article==='des'||article==='les'?'Plusieurs':article==='l’'?'Voyelle':article==='un'||article==='le'?'Masculin singulier':'Féminin singulier'
      return task(avant+' ['+article+']'+(article==='l’'?'':' ')+nom+'.',choix.filter(c=>c!==article).slice(0,2),
        source,geste,repere+' '+source+'. Quel article faut-il ?',indice,
        indice+' → « '+article+(article==='l’'?'':' ')+nom+' ».')
    }),2)
}
export const logement=articles('logements',logements)
export const adresses=[logement,articles('a1-l04',pieces),articles('adresse',courrier)]
