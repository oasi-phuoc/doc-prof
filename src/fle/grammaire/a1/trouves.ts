import {makeBank, type ExerciseCase} from '../model'

// Objets trouvés. L’indice distingue l’objet, sa provenance ou la personne
// qui le réclame. Le déterminant est choisi d’après le nom qui le suit.
type Depot=[indice:string,phrase:string]
const objets:Depot[]=[
  ['Le chauffeur retrouve un sac à main dans son bus. Que remet-il à la gare ?','Le chauffeur rapporte [ce] sac à main.'],
  ['Une cliente reconnaît la montre au bracelet vert. À qui est la montre ?','[Cette] montre est à la cliente.'],
  ['Les lunettes du cycliste sont sur le banc. Que lui rendez-vous ?','Je vous rends [ces] lunettes de soleil.'],
  ['Un étui à lunettes est tombé sous le siège. Que montrez-vous au voyageur ?','Regardez [cet] étui sous le siège.'],
  ['Vous avez perdu un parapluie dans le train de Berne. Comment le signaler ?','J’ai oublié [ce] parapluie dans le train de Berne.'],
  ['Une bague brille au fond du sac à main. Que voit la propriétaire ?','Elle voit [cette] bague dans son sac.'],
  ['Un père récupère les chaussures de son fils au vestiaire. Que prend-il ?','Il reprend [ces] chaussures pour son fils.'],
  ['Un anneau en argent manque à votre bracelet. Quelle pièce cherchez-vous ?','Je cherche [cet] anneau en argent.'],
  ['Un sac à dos contient un cahier avec un prénom. Quel indice avez-vous ?','Il y a un prénom dans [ce] sac à dos.'],
  ['Le guichet garde une casquette avec le numéro du club. Que montre la vendeuse ?','[Cette] casquette porte le numéro du club.'],
  ['Une paire de gants attend son propriétaire depuis lundi. Où sont les gants ?','[Ces] gants attendent au bureau depuis lundi.'],
  ['Un ancien collier est sur la photo de votre mère. Comment le reconnaître ?','Ma mère porte [cet] ancien collier sur la photo.'],
  ['Le foulard à rayures sent le parfum de votre amie. Que dites-vous à l’employé ?','Je reconnais [ce] foulard à rayures.'],
  ['Une ceinture trouvée dans une cabine est trop longue pour vous. Pourquoi la laissez-vous ?','[Cette] ceinture est trop longue pour moi.'],
  ['Deux voyageurs ont échangé leurs sacs bleus. Que proposez-vous de vérifier ?','Vérifions les étiquettes sur [ces] sacs bleus.'],
  ['Un enfant réclame sa casquette au guichet. À qui faut-il la rendre ?','La casquette est à [cet] enfant.'],
  ['Un bracelet porte la date de votre mariage. Qu’est-ce qui vous aide à le reconnaître ?','Sur [ce] bracelet, on lit la date de mon mariage.'],
  ['Une boucle d’oreille est restée dans le taxi. Que signalez-vous à la compagnie ?','J’ai perdu [cette] boucle d’oreille dans le taxi.'],
  ['Des clés sont tombées de votre porte-monnaie. Quels objets vous manquent ?','[Ces] clés viennent de mon porte-monnaie.'],
  ['Un objet noir ressemble à votre étui de montre. Comment demander à le voir ?','Je voudrais voir [cet] objet noir.'],
  ['Un collier est cassé près de la fermeture. Quel défaut montrez-vous ?','La fermeture de [ce] collier est cassée.'],
  ['Deux femmes cherchent une cravate bleue pour un collègue. Que présentent-elles au guichet ?','Elles montrent la photo de [cette] cravate bleue.'],
  ['Les boucles d’oreilles de votre amie sont en or. Comment le confirmer ?','[Ces] boucles d’oreilles sont en or.'],
  ['Un homme attend son parapluie à la réception. Qui attend à l’entrée ?','[Cet] homme attend son parapluie.'],
  ['Le porte-monnaie brun est vide. Qu’indiquez-vous sur la fiche ?','[Ce] porte-monnaie brun est vide.'],
  ['Une écharpe est accrochée au dossier de la chaise. Que remarquez-vous en partant ?','Je vois [cette] écharpe sur la chaise.'],
  ['Un sac contient des photos de famille. Que demandez-vous de garder au bureau ?','Gardez [ces] photos avec le sac.'],
  ['Un étudiant téléphone pour décrire ses lunettes. Qui donne une description ?','[Cet] étudiant décrit ses lunettes par téléphone.'],
  ['Un chapeau avec une plume est posé près de la fenêtre. Où cherchez-vous la plume ?','La plume est sur [ce] chapeau.'],
  ['Vous vérifiez une montre qui ne donne plus l’heure. Où est le problème ?','[Cette] montre ne marche plus.'],
  ['Vous avez oublié vos gants dans la cabine de ski. Quel endroit indiquez-vous ?','J’ai laissé [ces] gants dans la cabine de ski.'],
  ['Votre bracelet est dans un étui rouge de petite taille. Que doit ouvrir l’employée ?','Ouvrez [cet] étui rouge, s’il vous plaît.'],
  ['Dans votre sac vert, il manque une poche. Que montrez-vous au responsable ?','Il manque une poche à [ce] sac vert.'],
  ['Vous avez le ticket de la bague perdue. À quoi correspond le ticket ?','Voici le ticket pour [cette] bague.'],
  ['Vos lunettes sont trop grandes pour le petit étui. Pourquoi demander un autre étui ?','[Ces] lunettes sont trop grandes.'],
  ['Un agent du train garde les sacs sans étiquette. Qui peut vous aider ?','Demandez votre sac à [cet] agent.'],
  ['Un parapluie mouillé est au pied de l’escalier. Que proposez-vous de faire ?','On peut sécher [ce] parapluie.'],
  ['Les joueurs ont signé la casquette de votre équipe. Que veulent vérifier vos amis ?','Mes amis cherchent les signatures sur [cette] casquette.'],
  ['Les chaussures de l’enfant sont pleines de sable. Que nettoyez-vous avant de les rendre ?','Je vide le sable de [ces] chaussures.'],
  ['Un anneau tient les clés du sac de sport. Où sont les clés ?','Les clés sont sur [cet] anneau.'],
  ['Le vendeur a une copie du reçu de votre bracelet. À quel accessoire correspond le reçu ?','Le reçu correspond à [ce] bracelet.'],
  ['Une seule des deux boucles a été retrouvée. Que laissez-vous en attendant la seconde ?','Je laisse [cette] boucle au guichet.'],
  ['Deux foulards à pois ont été déposés dans une enveloppe. Que contient-elle ?','L’enveloppe contient [ces] foulards à pois.'],
  ['Une élève a oublié un sac dans un hôtel près de la gare. Où faut-il appeler ?','Il faut appeler [cet] hôtel pour le sac.'],
  ['Un sac isotherme contient le repas de midi de votre enfant. Quel sac doit rester au frais ?','[Ce] sac contient le repas de mon enfant.'],
  ['La ceinture en cuir a un trou en plus. Quel détail indiquez-vous à la réception ?','Il y a un trou en plus sur [cette] ceinture.'],
  ['Les parents réclament quatre casquettes à la fin de la sortie. À qui les rendez-vous ?','Je rends [ces] casquettes aux parents.'],
  ['Un inconnu apporte votre porte-monnaie à la gare. Qui remerciez-vous ?','Je remercie [cet] inconnu pour mon porte-monnaie.'],
  ['Un bagagiste prend votre sac à dos pour le mauvais train. Quel ordre lui donnez-vous ?','Ne chargez pas [ce] sac à dos.'],
  ['Un nom est écrit à l’intérieur d’une cravate. Où regardez-vous ?','Je lis le nom à l’intérieur de [cette] cravate.'],
]
const alternatives={
  ce:['cette','cet','Le nom est masculin singulier et commence par une consonne.'],
  cette:['ce','ces','Le nom est féminin singulier.'],
  cet:['ce','cette','Le masculin singulier devant une voyelle ou un h muet prend cet.'],
  ces:['ce','cette','Au pluriel, le démonstratif est ces.'],
} as const
function montrer([indice,phrase]:Depot):ExerciseCase {
  const mot=phrase.match(/\[(\w+)\]/)![1].toLowerCase() as keyof typeof alternatives
  const [a,b,reason]=alternatives[mot]
  const capital=(word:string)=>phrase.startsWith('[')?word[0].toUpperCase()+word.slice(1):word
  const source=phrase.replace(/\[\w+\]/,capital(mot==='ces'?'des':mot==='cette'?'une':'un'))
    .replace(/ de (une? )/, ' d’$1').replace(' de des ', ' des ')
  return [indice,phrase,capital(a),capital(b),source,'Montrez précisément la personne ou l’objet avec un démonstratif.',undefined,reason]
}
export const trouves=makeBank('accessoires',
  'Pour montrer, dites ce sac, cette montre, cet étui ou ces lunettes. Vérifiez le genre, le nombre et le début du mot.',
  'Écrivez une phrase avec ce, cette, cet ou ces pour les objets trouvés.',objets.map(montrer),2)
