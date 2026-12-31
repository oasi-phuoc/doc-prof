import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// À midi, les notes de la cuisine et du service donnent une heure réelle.
// L’écart en minutes appartient aux données du cas, le mot choisi dépend
// du sens de la situation et non du numéro de la question.
const menu=lines(`
Le gratin est encore dans le four./depuis/11:35/Le gratin cuit
La serveuse a fini de couper le chou./pendant/11:15-11:25/Elle a coupé le chou
La soupe est prête./il y a/11:55/Le cuisinier a terminé la soupe
Le four est occupé./dans/12:10/Nous enfournerons la pizza
Les champignons sont déjà dans la poêle./depuis/11:50/Les champignons dorent
Les premiers clients ont le menu./il y a/11:57/Le serveur a distribué les menus
La pâte de la quiche est prête./pendant/11:00-11:30/La pâte a reposé
Le plat du jour manque sur la carte./dans/12:05/La cheffe annoncera le plat végétarien
Les légumes sont toujours dans l’eau./depuis/11:40/Les brocolis cuisent
Une forte odeur vient de la cuisine./il y a/11:58/La cheffe a sorti le gratin du four
La salade composée est presque prête./dans/12:03/Le serveur apportera la salade composée
Le feu est éteint./pendant/11:52-11:56/Nous avons fait cuire l’omelette
Le personnel attend la nouvelle livraison./depuis/11:30/Les employés attendent le livreur
La marmite est hors du feu./pendant/11:00-11:45/La soupe a mijoté
Le premier saladier est vide./il y a/11:48/Une cliente a pris la dernière portion de salade
Les pâtes sont encore fermes./dans/12:04/Je sortirai les pâtes de l’eau
La cheffe ne trouve pas la louche./depuis/11:53/Elle cherche la louche
Les étiquettes du buffet sont à jour./il y a/11:40/Le serveur a ajouté la mention végétarienne
La poêle est enfin chaude./dans/12:02/Tu verseras les œufs dans la poêle
Le colis de légumes est déballé./pendant/11:10-11:25/Les apprentis ont trié les légumes
Le groupe compare encore les plats./depuis/11:52/Les clients hésitent entre la quiche et la pizza
La sauce est prête à servir./pendant/11:48-11:58/Le cuisinier a remué la sauce
Les assiettes chaudes arrivent./dans/12:08/Vous goûterez la purée de brocoli
La réserve de pommes de terre est vide./il y a/11:25/Nous avons préparé la dernière purée
Le four chauffe toujours./depuis/11:45/Le four chauffe à deux cents degrés
Le menu du soir est décidé./il y a/11:20/La cheffe a choisi une soupe aux champignons
Les premiers clients ont déjà mangé./pendant/11:20-11:50/Le groupe a partagé plusieurs pizzas
Les assiettes sont presque pleines./dans/12:01/Je passerai à table
Les cuisiniers préparent encore la garniture./depuis/11:38/Nous préparons la garniture de la pizza
Le plat de légumes revient au menu./dans/12:30/Le restaurant servira le gratin de courgettes
Un mélange de légumes est prêt./pendant/11:30-11:42/Nous avons fait revenir les champignons
La carte propose un nouveau plat./il y a/11:35/Le patron a affiché le menu du jour
Le fromage attend sur la table./depuis/11:42/Le fromage est à température ambiante
La deuxième cuisson est terminée./pendant/11:30-11:55/Le brocoli a cuit à la vapeur
La salade a besoin de sauce./dans/12:06/La cuisinière ajoutera la vinaigrette
Le client a choisi son repas./il y a/11:56/Il a commandé une omelette nature
La quiche refroidit encore./depuis/11:48/La quiche repose sur la grille
Le grand bol est presque vide./il y a/11:51/Tu as servi la soupe avec une louche
Le personnel a fini de suivre la recette./pendant/11:40-11:55/Vous avez mélangé la purée à la main
La commande est en cuisine./dans/12:15/Les enfants recevront leurs pâtes au fromage
Les apprentis sont toujours occupés./depuis/11:25/Ils épluchent les pommes de terre
Le chou est maintenant froid./pendant/11:05-11:35/Le chou a refroidi dans le saladier
La table demande une autre portion./dans/12:07/Le serveur reviendra avec les légumes
La poêle est vide./il y a/11:59/La cheffe a plié la dernière omelette
La carte des allergènes est sur la table./depuis/11:54/Une cliente lit la liste des ingrédients
Les produits frais sont rangés./il y a/11:15/Nous avons reçu les légumes de la ferme
Les parts sont maintenant sur le comptoir./pendant/11:50-11:55/Les vendeurs ont coupé la pizza en parts
La file au buffet avance./dans/12:12/Nous choisirons notre entrée
Le plat du soir est au frais./depuis/11:10/La salade de chou est au réfrigérateur
Le menu de demain est encore ouvert./dans/12:20/Les élèves voteront pour leur plat préféré
`)
const midi=lines(`
La pause a commencé à la sortie du cours./depuis/11:55/Nous sommes en pause
Le groupe vient d’entrer./il y a/11:58/Le serveur a placé les élèves près de la fenêtre
Le service du midi va commencer./dans/12:05/Le restaurant ouvrira la terrasse
Le client a déjà choisi./pendant/11:45-11:50/Il a consulté la carte
Le plateau est toujours au comptoir./depuis/11:57/Mon plateau attend à la caisse
La carafe d’eau est sur la table./il y a/11:59/Un apprenti a rempli la carafe
La commande reste en attente./dans/12:08/La serveuse prendra notre commande
Le groupe a trouvé une table./pendant/11:36-11:48/Les clients ont attendu dehors
Le saumon est encore sur le gril./depuis/11:48/Le cuisinier prépare le saumon
Le client est reparti./il y a/11:50/Il a payé l’addition
Le plat principal est presque prêt./dans/12:04/Je déposerai les assiettes sur le plateau
Le premier service est fini./pendant/11:10-11:55/Nous avons servi les ouvriers
La file ne bouge plus./depuis/11:51/Tu attends devant les boissons
Une boisson a été renversée./il y a/11:53/Une cliente a demandé une serviette
Le groupe a fini de manger./pendant/11:15-11:45/Les apprentis ont déjeuné sur la terrasse
Le patron arrive avec un plateau./dans/12:02/Vous recevrez les cafés au lait
Les frites sont encore dans l’huile./depuis/11:56/Les frites cuisent
Le serveur a reçu une nouvelle commande./dans/12:10/La cuisine enverra deux plats du jour
Le café est maintenant tiède./il y a/11:47/Le patron a servi mon expresso
Le livreur est sorti de la cuisine./pendant/11:25-11:35/Le livreur a déchargé les boissons
Le buffet est ouvert./depuis/11:30/On peut choisir les entrées au buffet
La terrasse est rangée./pendant/11:00-11:25/Deux employés ont installé les tables
Le chef doit bientôt partir./dans/12:25/Le second remplacera le chef
Le restaurant vient de recevoir des nouvelles./il y a/11:54/Une famille a annulé sa réservation
La table de six est encore occupée./depuis/11:20/Les collègues déjeunent ensemble
Le dernier plat a été choisi./il y a/11:45/Tu as choisi le poisson grillé
Les clients ont déjà eu leur monnaie./pendant/11:54-11:57/Le caissier a vérifié le total
Les cours reprennent cet après-midi./dans/13:00/La pause de midi finira
L’addition est toujours sur la table./depuis/11:49/J’attends la monnaie
Une grande commande arrive./dans/12:15/Le groupe de vingt personnes s’installera en salle
La chaise haute est libre./il y a/11:52/Les parents ont quitté la table
Les serveurs ont fini leurs préparatifs./pendant/11:10-11:30/Vous avez plié les serviettes
Le restaurant accueille encore les enfants./depuis/11:35/Le menu enfant est disponible
Le serveur prépare le café./dans/12:03/Il apportera deux expressos
Les frites ont été remplacées./il y a/11:42/La cuisine a refait une assiette
La salle est propre./pendant/11:00-11:35/Le personnel a nettoyé le restaurant
La machine refuse toujours de démarrer./depuis/11:44/La machine à café est en panne
La personne à la caisse revient bientôt./dans/12:06/Je réglerai mon déjeuner
La commande a été corrigée./il y a/11:39/Nous avons changé la garniture du saumon
Le rendez-vous est terminé./pendant/11:20-11:58/Les collègues ont discuté du planning
Nous avons encore le temps./dans/12:40/Le bus de retour passera devant le restaurant
Le responsable est toujours près du comptoir./depuis/11:46/Il explique le plat du jour aux nouveaux clients
La salle vient de se remplir./il y a/11:57/Nous avons pris la dernière place
La carafe vide est retournée en cuisine./pendant/11:50-11:56/La serveuse a débarrassé les grandes tables
Le magasin voisin ouvre bientôt./dans/12:30/Nous achèterons un dessert après le déjeuner
Le chef cherche encore une assiette./depuis/11:52/Le personnel cherche la vaisselle du groupe
Le café a changé de prix./il y a/11:30/Le serveur a corrigé le tarif des boissons
Le service des petits plats est terminé./pendant/11:30-11:50/Nous avons distribué les entrées
Le chauffeur reste à table./depuis/11:40/Il mange avec les collègues de son équipe
La dernière table est réservée./dans/12:45/Les prochains clients arriveront pour le repas
`)

const repere:Record<string,string>={depuis:'Ça continue',pendant:'Durée terminée','il y a':'Moment passé',dans:'Moment à venir'}
function minutes(heure:string) {
  const [h,m]=heure.split(':').map(Number)
  return h*60+m
}
function dejeuner(unit:string,rows:string[]){
  return makeBank(unit,'Depuis indique une durée qui continue. Pendant indique la durée d’une action. Il y a situe un fait passé. Dans annonce un fait à venir.',
    'Indiquez le moment ou la durée avec depuis, pendant, il y a ou dans.',rows.map((row,i)=>{
      const [fait,choix,horaires,phrase]=row.split('/')
      const [debut,fin]=horaires.split('-')
      const duree=fin?minutes(fin)-minutes(debut):Math.abs(12*60-minutes(debut))
      if(duree<=0 || !!fin!==(choix==='pendant') || (choix==='dans')!==(minutes(debut)>12*60)) throw Error(row)
      const intervalle=duree===1?'une minute':duree===60?'une heure':duree+' minutes'
      const repereTemps=repere[choix]
      const moment=fin?'De '+debut+' à '+fin:choix==='depuis'?'Début à '+debut:'À '+debut
      const source=phrase+'. '+repereTemps+' • '+intervalle+'.'
      const autres=Object.keys(repere).filter(x=>x!==choix)
      return task(phrase+' ['+choix+'] '+intervalle+'.',[autres[i%3],autres[(i+1)%3]],source,
        'Ajoutez le repère de temps qui convient.','Il est midi. '+fait+' '+moment+'. '+phrase+' • '+intervalle+'. Quel repère de temps utilisez-vous ?',
        repereTemps,repereTemps+'. Écrivez « '+choix+' '+intervalle+' ».')
    }),2)
}
export const horaires=[dejeuner('menuVegetarienA2',menu),dejeuner('a2-l11',midi)]
