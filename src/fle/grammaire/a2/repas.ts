import { lines, series, task } from '../a1/support'

// + indique un but (infinitif). = introduit la conséquence (phrase).
const family = lines(`
Je lis les prix+respecter le budget|On reçoit deux amis=nous achetons quatre steaks|Tu prends un panier+porter les fruits|Le frigo est vide=je fais les courses|Nous pesons les carottes+vérifier la quantité
Mon fils ne mange pas de viande=je prépare des lentilles|On compare les formats+payer moins cher|La boulangerie ferme tôt=tu passes avant midi|Vous notez les menus+prévoir les repas|Le pain est dur=on fait du pain perdu
Elle coupe le melon+faire quatre parts|Les pommes sont locales=je choisis cette variété|Il garde les restes+préparer une soupe|Le sac est lourd=nous prenons le bus|Nous achetons des œufs+faire une omelette
La caisse est fermée=on change de file|Je prends une glacière+garder le lait au frais|Le paquet contient deux yaourts=il faut deux paquets|On vérifie la date+éviter le gaspillage|Le fromage est cher=elle demande une tranche fine
Tu utilises une liste+ne rien oublier|Le bébé dort=je commande en ligne|Il achète de la farine+cuire une tarte|On manque de temps=vous choisissez un plat simple|Nous lisons les étiquettes+repérer le sucre
Les invités ont soif=tu ajoutes du jus|Vous partagez les frais+aider la famille|Les fraises sont mûres=on les mange ce soir|Je prends ma carte+profiter du rabais|Le marché est fermé=il reste le supermarché
Nous choisissons du riz+accompagner les légumes|Le repas est prévu demain=je prépare les sauces ce soir|On apporte des bocaux+acheter en vrac|Il reste des pâtes=elle ne prend pas de riz|Je consulte le ticket+repérer une erreur
La bouteille fuit=il demande un échange|Tu prends quatre bols+servir le potage|Il fait très chaud=nous évitons le chocolat|On garde la monnaie+utiliser le chariot|Le beurre est en promotion=je prends deux paquets
Ils vont à la ferme+acheter du lait frais|Mon père est absent=on garde sa part|Je réserve le poulet+connaître le poids|Le repas coûte trop cher=tu changes le dessert|Nous rangeons le poisson en premier+respecter la chaîne du froid
Les enfants font du sport=je prévois un goûter|Vous demandez conseil+choisir une huile|La soupe est salée=on ajoute de l’eau|Elle prend des serviettes+préparer le pique-nique|Les boîtes sont lourdes=ils font deux voyages
`)
const restaurant = lines(`
Je demande la carte+voir les allergènes|La sauce contient du lait=elle prend le plat nature|Tu appelles le serveur+signaler une allergie|Le pain contient du blé=je demande une galette de riz|On lit la recette+vérifier les épices
Le poisson est cru=je préfère les légumes|Le chef change de poêle+éviter un contact avec les noix|Le menu est en italien=nous demandons une traduction|Elle parle au cuisinier+connaître la garniture|Le dessert est très sucré=on le partage
Vous ouvrez le sachet+lire la liste au dos|Il manque la liste=tu poses la question|Je demande un bol à part+choisir la quantité de sauce|La soupe contient du lard=ils commandent une salade|Nous réservons la veille+préciser nos besoins
Le lait pose problème=le café arrive sans crème|Elle apporte son ordonnance+expliquer son régime|Il y a du beurre=je demande une autre cuisson|Tu montres la photo+identifier le fruit|La carte a changé=on vérifie de nouveau
On appelle le restaurant+annoncer un groupe végétarien|Le plat contient des œufs=ma sœur change de menu|Je pose une question+comprendre le dessin|Les frites sont épicées=les enfants prennent du riz|Nous comparons les boissons+éviter la caféine
La salade contient du thon=il choisit une autre entrée|Le serveur retourne en cuisine+demander le nom du fromage|Le gâteau contient des amandes=vous préférez un sorbet|Elle garde la boîte+montrer la composition|Le plat est froid=je demande de le réchauffer
Tu commandes de l’eau+remplacer le soda|La vinaigrette contient du miel=on la sert à part|Je consulte le site+préparer ma visite|Les pâtes sont fraîches=je vérifie la présence d’œufs|Ils demandent une petite portion+goûter le plat
Le jus est acide=tu préfères une tisane|Nous choisissons la terrasse+parler au calme|Le serveur ne sait pas=il appelle la responsable|Vous notez le numéro du plat+éviter une confusion|Le pain manque=elle apporte une corbeille
On regarde le buffet+trouver une option sans viande|La boisson contient du café=il évite ce choix le soir|Je demande un emballage+emporter les restes|Le fromage est très salé=nous en prenons peu|Le chef utilise une cuillère propre+goûter la soupe
La table est loin du menu=on apporte la carte|Elle vérifie le prix+connaître le supplément|Les légumes sont grillés=tu demandes quelle huile est utilisée|Nous montrons la carte du médecin+expliquer le risque|Il y a de la moutarde=je refuse cette sauce
`)
function logic(unit: string, rows: string[]) {
  return series(
    unit,
    'Pour annonce le but. Je sors pour courir. Donc annonce une conséquence. Il pleut, donc je rentre.',
    'Reliez les deux idées avec pour ou donc.',
    rows,
    (row) => {
      const goal = row.includes('+')
      const [a, b] = row.split(/[+=]/)
      const hint = goal ? 'But' : 'Conséquence'
      const source = a + '. ' + hint + ' • ' + b + '.'
      return task(
        a + (goal ? ' [pour]' : ', [donc]') + ' ' + b + '.',
        [goal ? 'donc' : 'pour', 'malgré'],
        source,
        'Reliez les idées. Utilisez pour ou donc.',
        source + (goal ? ' Quel est le but ?' : ' Que se passe-t-il alors ?'),
        hint,
        goal
          ? '« ' + b.split(' ')[0] + ' » est un verbe à l’infinitif. Pour indique le but.'
          : 'La deuxième partie donne le résultat. Utilisez donc.',
      )
    },
  )
}
export const food = [logic('coursesA2', family), logic('a2-l17', restaurant)]
