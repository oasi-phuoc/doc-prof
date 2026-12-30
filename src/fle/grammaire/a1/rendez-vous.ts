import {makeBank, type ExerciseCase} from '../model'

const semaine=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'] as const
type Jour = (typeof semaine)[number]
type Agenda = [phrase:string,jour:Jour,repere:'habitude'|'fois'|'apres'|'avant'|number]

// Les habitudes et les rendez-vous isolés ne portent pas le même article.
// Un numéro de date complète le nom du jour dans la dernière variante.
const agenda:Agenda[]=[
  ['Le cours de français commence','lundi','fois'],
  ['La bibliothèque ferme','mardi','habitude'],
  ['Je garde mon petit frère','jeudi','apres'],
  ['Le dentiste reçoit Lina','mercredi',14],
  ['La fête du quartier a lieu','samedi','avant'],
  ['Nous invitons nos voisins','dimanche','fois'],
  ['Le facteur livre les colis','vendredi','habitude'],
  ['Tu visites le musée','lundi','avant'],
  ['Les enfants vont à la piscine','mercredi','habitude'],
  ['Le départ du car est prévu','samedi',19],
  ['Sara commence son stage','mardi','apres'],
  ['Le boulanger prépare des tresses','dimanche','habitude'],
  ['Je prends le train pour Sion','jeudi',8],
  ['On répare la porte du garage','vendredi','fois'],
  ['Le cinéma propose un tarif réduit','lundi','habitude'],
  ['Nous cherchons les billets','mercredi','avant'],
  ['La salle de sport ouvre','mardi',12],
  ['La famille rend visite à Paul','samedi','fois'],
  ['Le dernier bus part plus tôt','dimanche','habitude'],
  ['Vous passez votre examen','jeudi','avant'],
  ['Le marché accueille les producteurs','vendredi','habitude'],
  ['Mon rendez-vous tombe','lundi',3],
  ['Elle donne un cours de dessin','mardi','habitude'],
  ['La nouvelle école ouvre ses portes','mercredi','fois'],
  ['Le mariage de ma sœur a lieu','samedi','apres'],
  ['Le tournoi de football se termine','dimanche',15],
  ['Nous répétons avec le groupe','jeudi','habitude'],
  ['La classe prépare une sortie','vendredi','apres'],
  ['Le mécanicien contrôle la voiture','lundi','apres'],
  ['Le colis arrive chez moi','mardi','fois'],
  ['Les magasins ferment à midi','samedi','habitude'],
  ['Tu rends les livres','mercredi','apres'],
  ['Le spectacle de danse est prévu','vendredi',21],
  ['Le concierge sort les poubelles','jeudi','habitude'],
  ['La chorale chante à l’église','dimanche','avant'],
  ['Nous déménageons à Lausanne','lundi',28],
  ['La salle est libre','mardi','avant'],
  ['Le bébé commence la crèche','mercredi',1],
  ['Je retrouve mes collègues','vendredi','avant'],
  ['La pharmacienne travaille de nuit','samedi','habitude'],
  ['Un ami vient dormir ici','jeudi','fois'],
  ['Le pique-nique des familles est prévu','dimanche',27],
  ['Les ouvriers nettoient la place','lundi','habitude'],
  ['On choisit le menu','mardi',5],
  ['Le centre propose des jeux','mercredi','habitude'],
  ['La vente de gâteaux commence','samedi',6],
  ['Le chef distribue les horaires','vendredi','habitude'],
  ['Le club organise une randonnée','dimanche','apres'],
  ['Les cours du soir reprennent','jeudi',23],
  ['Je signe le nouveau contrat','lundi','fois'],
]

function jour([phrase,day,repere]:Agenda):ExerciseCase {
  const pos=semaine.indexOf(day)
  const suivant=semaine[(pos+1)%7]
  const veille=semaine[(pos+6)%7]
  const habitude=repere==='habitude'
  const date=typeof repere==='number'
  const nombre=date ? repere===1?'premier':String(repere) : ''
  const indice=date ? day+' '+(repere===1?'1er':nombre) : habitude ? 'Chaque semaine · '+day
    : repere==='avant' ? 'La veille de '+suivant : repere==='apres' ? 'Le lendemain de '+veille : 'Cette semaine · '+day
  const answer=date ? 'le '+day+' '+nombre : habitude ? 'le '+day : day
  const erreur=date ? day+' '+nombre : habitude ? day : 'le '+day
  const autre=date ? 'le '+suivant+' '+nombre : habitude ? 'le '+veille : suivant
  const explication=date ? 'Utilisez le devant la date entière.'+(repere===1?' Lisez 1er « premier ».':'')
    : habitude ? 'Pour une habitude, écrivez « le '+day+' ».'
    : (repere==='avant' ? day+' vient avant '+suivant+'. ' : repere==='apres' ? day+' vient après '+veille+'. ' : '')
      + 'Pour cette seule fois, écrivez « '+day+' » sans article.'
  const source=phrase+'. '+indice+'.'
  return [indice+'. '+phrase+'. Que notez-vous dans votre agenda ?',phrase+' ['+answer+'].',erreur,autre,
    source,'Ajoutez le jour à la fin. Mettez le si nécessaire.',indice,explication.charAt(0).toUpperCase()+explication.slice(1)]
}
export const jours=makeBank('dateInvitation',
  'Une seule fois, dites « Je viens lundi ». Chaque semaine, dites « Je viens le lundi ». Pour une date précise, dites « Je viens le lundi 3 ».',
  'Écrivez une phrase avec le jour ou la date. Indiquez si c’est une habitude.',agenda.map(jour),2)

const heures=['minuit','une heure','deux heures','trois heures','quatre heures','cinq heures','six heures',
  'sept heures','huit heures','neuf heures','dix heures','onze heures','midi']
type Moment=[phrase:string,heure:number,minute:number]
const programme:Moment[]=[
  ['Le concert commence',10,0],
  ['Nous retirons les billets',9,45],
  ['Le train arrive',8,15],
  ['La répétition se termine',2,30],
  ['Le bus part',5,10],
  ['Je déjeune avec mes parents',12,0],
  ['La dernière séance finit',0,0],
  ['La visite commence',1,0],
  ['Vous ouvrez la salle',7,30],
  ['Le livreur passe',11,45],
  ['Le café ouvre',6,15],
  ['Mon frère téléphone',4,20],
  ['Les spectateurs entrent',9,30],
  ['Le groupe se retrouve',1,15],
  ['Le magasin ferme',6,45],
  ['La pièce commence',8,0],
  ['Le petit déjeuner est servi',7,10],
  ['Ma sœur prend sa pause',12,30],
  ['Je retrouve le guide',3,45],
  ['Le réveil sonne',5,30],
  ['Nous quittons la maison',6,0],
  ['Tu joues ton match',3,15],
  ['Le médecin me rappelle',11,30],
  ['Le bateau quitte le port',9,5],
  ['Les lumières de la ville s’éteignent',0,15],
  ['La banque ferme ses portes',4,45],
  ['Les enfants sortent de l’école',3,30],
  ['Le spectacle de marionnettes commence',2,15],
  ['L’atelier de cuisine ouvre',10,20],
  ['Le gardien ferme la grille',8,45],
  ['Le car de nuit démarre',0,30],
  ['Le déjeuner finit',1,30],
  ['La chorale répète',7,15],
  ['La voisine vient nous chercher',5,45],
  ['On coupe le gâteau',4,0],
  ['Le cours de conduite commence',8,30],
  ['La navette passe devant la gare',6,10],
  ['La fête se termine',11,15],
  ['Le petit train repart',1,45],
  ['Les joueurs arrivent au stade',2,0],
  ['Mes collègues font une pause',10,15],
  ['Nous installons les tables',11,0],
  ['Tu prends le premier tram',5,5],
  ['Le dentiste me reçoit',2,45],
  ['On sert le dessert',12,15],
  ['Les élèves vont en classe',7,45],
  ['Le musée ouvre au public',9,0],
  ['Je rends les clés',10,30],
  ['Les invités arrivent au parc',4,15],
  ['Le dernier métro part',0,45],
]

function horaire([phrase,h,m]:Moment):ExerciseCase {
  const prochain=(h+1)%12 || 12
  const affiche=h+' h'+(m?' '+String(m).padStart(2,'0'):'')
  const heure=m===45 ? heures[prochain] : heures[h]
  const minutes=m===45?' moins le quart':m===30?(h%12?' et demie':' et demi'):m===15?' et quart'
    :m===5?' cinq':m===10?' dix':m===20?' vingt':''
  const answer='à '+heure+minutes
  const wrong=m===45?'à '+heures[h]+' moins le quart':m===30?'à '+heure+(h%12?' et demi':' et demie')
    :m===15?'à '+heure+' moins le quart':'à '+heures[prochain]+minutes
  const other='il est '+heure+minutes
  const reason=m===45?'La grande aiguille est sur le 9. Prenez l’heure suivante et dites « moins le quart ».'
    :m===30?'La grande aiguille est sur le 6. '+(h%12?'Avec heure, écrivez « et demie ».':'Avec midi ou minuit, écrivez « et demi ».')
    :m===15?'La grande aiguille est sur le 3. Ajoutez « et quart ».'
    :m?'Comptez de cinq en cinq depuis le 12. La grande aiguille indique '+m+' minutes.'
    :'La grande aiguille est sur le 12. Dites « '+heure+' ».'
  const indication=m===45?'Utilisez « moins le quart ».':m===30?'Utilisez « et demi » ou « et demie ».'
    :m===15?'Utilisez « et quart ».':'Écrivez l’heure en lettres.'
  return [phrase+' · '+affiche+'. Comment annoncer cet horaire ?',phrase+' ['+answer+'].',wrong,other,
    phrase+' à '+affiche+'.',indication,affiche,reason+' À indique l’heure du rendez-vous.']
}
export const horaires=makeBank('heureInvitation',
  'Il est huit heures. Le cours commence à huit heures. Sur le cadran, le 3 indique « et quart », le 6 « et demie » et le 9 « moins le quart ».',
  'Donnez l’heure de l’activité dans une phrase avec à.',programme.map(horaire),2)
