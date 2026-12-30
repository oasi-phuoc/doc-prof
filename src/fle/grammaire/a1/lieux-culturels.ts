import { makeBank, type ExerciseCase } from '../model'
import { cap, vowel } from './support'

// Le démonstratif désigne un endroit précis du plan ou un repère sur place.
// La phrase de départ nomme le lieu. La question ouverte donne la fonction.
type Etape = [repere:string, phrase:string]
const etapes:Etape[]=[
  ['Le cinéma de la gare passe un film en français. Quel cinéma choisir ?', '[Ce] cinéma passe un film en français.'],
  ['Deux groupes cherchent la salle de concert. Où faut-il attendre les musiciens ?', 'Les musiciens arrivent dans [cette] salle de concert.'],
  ['Au théâtre, le balcon est fermé. Quels sièges sont encore libres ?', '[Ces] sièges du premier rang sont libres.'],
  ['Le musée a deux étages. Où sont les photos de la ville ?', 'Les photos de la ville sont à [cet] étage.'],
  ['Un spectacle commence dans l’arène à midi. Quelle arène faut-il montrer aux enfants ?', '[Cette] arène accueille les enfants à midi.'],
  ['Le plan indique deux parcs. Lequel possède un grand manège ?', 'Le grand manège se trouve dans [ce] parc.'],
  ['Le zoo ouvre exceptionnellement le soir. Comment signaler le bon zoo à une famille ?', '[Ce] zoo ouvre aussi le soir.'],
  ['L’entrée près du café est réservée aux groupes. Par où entre la classe ?', 'La classe entre par [cette] porte près du café.'],
  ['Un escalier conduit aux loges. Quel passage indiquer à la chanteuse ?', '[Cet] escalier mène aux loges.'],
  ['Le public sort par deux portes rouges. Quelles portes montrer à la fin du spectacle ?', 'À la fin, utilisez [ces] portes rouges.'],
  ['Le théâtre prête des costumes. Où votre amie peut-elle demander une robe ?', 'On prête des costumes dans [ce] théâtre.'],
  ['La patinoire est gratuite le mercredi. Quelle patinoire proposez-vous à vos amis ?', '[Cette] patinoire est gratuite le mercredi.'],
  ['Le stade reçoit une équipe de Genève. Où se joue le match ?', 'Le match se joue dans [ce] stade.'],
  ['Le cirque fait une pause devant le lac. Le chapiteau est bleu. Quel cirque montrer ?', '[Ce] cirque a un chapiteau bleu.'],
  ['Un enfant cherche le départ du petit train. Quel endroit faut-il lui montrer ?', 'Le petit train part de [cet] endroit.'],
  ['Deux caisses acceptent les cartes bancaires. Où peut-on payer par carte ?', '[Ces] caisses acceptent les cartes bancaires.'],
  ['Une exposition commence lundi au palais. Quel bâtiment se visite dès lundi ?', '[Ce] palais ouvre au public lundi.'],
  ['Le bateau de la fête part du port de Lausanne. Quel port est sur la photo ?', 'Le bateau part de [ce] port.'],
  ['La discothèque refuse les grands sacs. Où faut-il laisser son sac au vestiaire ?', 'Dans [cette] discothèque, les grands sacs restent au vestiaire.'],
  ['Un atelier accueille les peintres débutants. Où apprendre à peindre ?', '[Cet] atelier propose des cours de peinture.'],
  ['Des marches sont glissantes devant la scène. De quoi faut-il prévenir le groupe ?', 'Attention, [ces] marches sont glissantes.'],
  ['La scène près de la fontaine accueille la chorale. Où chante le chœur ce soir ?', 'Ce soir, le chœur chante sur [cette] scène.'],
  ['Un ascenseur va jusqu’à la terrasse. Comment indiquer le chemin accessible ?', 'Prenez [cet] ascenseur pour monter à la terrasse.'],
  ['Le cinéma en plein air prête des couvertures. Où regarder le film dehors ?', 'On regarde le film dans [ce] cinéma en plein air.'],
  ['La place de spectacle est au premier rang. Quelle place gardez-vous pour un ami ?', 'Je garde [cette] place de spectacle pour toi.'],
  ['La bibliothèque ferme pendant les travaux. Quel lieu sera fermé demain ?', 'Demain, [cette] bibliothèque reste fermée.'],
  ['Des bancs font face au manège. Où les parents peuvent-ils s’asseoir ?', 'Les parents attendent sur [ces] bancs.'],
  ['Le parc d’attractions propose un billet de famille. Quel parc conseillez-vous ?', 'Je conseille [ce] parc d’attractions aux familles.'],
  ['L’auditorium reçoit un orchestre à cordes. Quel lieu montrer aux élèves ?', 'Un orchestre joue dans [cet] auditorium.'],
  ['La galerie présente des dessins de quartier. Où emmener vos voisins ?', '[Cette] galerie présente les dessins du quartier.'],
  ['Le guichet de gauche vend les billets de groupe. Où acheter les billets de la classe ?', 'Achetez les billets à [ce] guichet.'],
  ['Un hôtel expose des tableaux. La visite est gratuite. Quel lieu recommander ?', 'La visite de [cet] hôtel est gratuite.'],
  ['Les couloirs du musée sont étroits. Où marcher en file ?', 'Dans [ces] couloirs, marchez en file.'],
  ['La visite commence dans la cour. Où se trouve le premier point de rencontre ?', 'Nous commençons la visite dans [cette] cour.'],
  ['Un ancien moulin est devenu un musée. Quel bâtiment donne sur la rivière ?', '[Cet] ancien moulin donne sur la rivière.'],
  ['Les salles du haut sont silencieuses. Où peut-on étudier au calme ?', 'Vous pouvez étudier dans [ces] salles.'],
  ['Le nouveau manège tourne doucement. Quelle attraction convient aux petits ?', '[Ce] manège convient aux petits.'],
  ['Une passerelle relie les deux salles. Comment rejoindre la seconde salle ?', 'Il faut traverser [cette] passerelle.'],
  ['Un écran affiche le programme de la soirée. Où lire les horaires ?', 'Les horaires apparaissent sur [cet] écran.'],
  ['Les arrêts de bus se trouvent devant le zoo. Où descendre pour visiter le zoo ?', 'Descendez à un de [ces] arrêts de bus.'],
  ['La salle du fond est pleine. Dans quelle salle faut-il éviter d’entrer ?', '[Cette] salle est déjà pleine.'],
  ['Le vestiaire garde les manteaux. Où déposer votre veste ?', 'Je dépose ma veste à [ce] vestiaire.'],
  ['Un espace est réservé aux poussettes. Quelle zone montrer aux familles ?', '[Cet] espace est réservé aux poussettes.'],
  ['Des allées traversent le jardin du palais. Par où rejoindre la fontaine ?', 'Suivez [ces] allées pour rejoindre la fontaine.'],
  ['La piste est vide avant le spectacle. Où se placent les artistes de cirque ?', 'Les artistes se placent sur [cette] piste.'],
  ['Un amphithéâtre accueille le débat du festival. Quel lieu choisir pour la discussion ?', 'Le débat a lieu dans [cet] amphithéâtre.'],
  ['La piscine accueille un spectacle sur l’eau. Quel endroit présentez-vous sur le plan ?', 'Je montre [cette] piscine sur le plan.'],
  ['Des gradins donnent sur le terrain. Où les supporters prennent-ils place ?', 'Les supporters montent sur [ces] gradins.'],
  ['Un office du tourisme distribue les plans du festival. Où trouver un plan ?', 'Demandez le plan à [cet] office du tourisme.'],
  ['La file des abonnés avance plus vite. Où aller avec un abonnement ?', 'Avec un abonnement, choisissez [cette] file.'],
]

function lieu([repere,marked]:Etape):ExerciseCase {
  const [,form,name]=marked.match(/\[(\w+)\] ((?:ancien )?[\p{L}’]+)/u)!
  const demo=form.toLowerCase()
  const prefix=(word:string)=>marked.startsWith('[')?cap(word):word
  const article=demo==='ces'?'les ':vowel(name)?'l’':demo==='cette'?'la ':'le '
  const source=marked.replace('['+form+'] ',prefix(article))
    .replace(' à le ', ' au ').replace(' de le ', ' du ').replace(' de les ', ' des ')
  const wrong=demo==='cet'?'ce':demo==='ce'?'cet':demo==='cette'?'ces':'cette'
  const other=demo==='ces'||demo==='cette'?(vowel(name)?'cet':'ce'):'cette'
  const rule=demo==='ces'?'Le nom est au pluriel.':demo==='cette'?'Le nom est féminin singulier.':
    demo==='cet'?'Le groupe masculin singulier commence par une voyelle ou un h muet.':
    'Le nom masculin singulier commence par une consonne.'
  return [repere,marked,prefix(wrong),prefix(other),source,
    'Montrez « '+article+name+' » avec un démonstratif.',undefined,rule+' On écrit « '+demo+' '+name+' ».']
}

export const lieuxCulturels=makeBank('lieuxCulturels',
  'Ce cinéma, cet atelier, cette salle ou ces places. Regardez le genre, le nombre et le début du mot.',
  'Montrez le lieu avec ce, cet, cette ou ces.',etapes.map(lieu),2)
