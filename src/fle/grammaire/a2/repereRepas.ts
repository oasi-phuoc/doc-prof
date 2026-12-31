import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// La virgule de la conséquence fait partie du corrigé. La fiche élève
// affiche les deux idées sans ce signe afin de ne pas donner la réponse.
const panier=lines(`
Je compte les carottes+préparer quatre portions
Les poireaux sont en promotion=nous achetons une botte
Tu choisis des bananes bien mûres+faire un gâteau
Les poires sont encore dures=on attendra avant de les manger
Nous partageons la grappe de raisin+servir chaque enfant
Le magasin ferme bientôt=je vais directement au rayon des fruits
Vous comparez les oranges+trouver les plus juteuses
La mangue est trop petite=il en faut une deuxième
La famille achète des abricots+cuire une tarte dimanche
Une courgette suffit pour deux=nous en prenons deux
Le vendeur pèse les aubergines+calculer le prix du sac
Le supermarché est loin=les voisins prennent le bus
Tu ranges les kiwis au fond du panier+garder de la place pour le pain
Le melon est très gros=on le partage en quatre
Je vérifie le prix des cerises+respecter mon budget
Les ananas sont vendus à la pièce=tu choisis le plus grand
Nous prenons un petit chariot+faire les courses de la semaine
La liste est sur mon téléphone=je laisse le carnet à la maison
Le marchand coupe le melon+montrer sa couleur au client
Le rayon des fruits est vide=ma sœur ira au marché
Vous gardez le ticket+vérifier le total à la maison
Mon frère a déjà acheté les légumes=je cherche seulement les fruits
Les enfants lavent les fraises+préparer la salade de fruits
Le panier est trop lourd=tu demandes un deuxième sac
J’écris les quantités+éviter les achats inutiles
La recette demande trois poireaux=nous laissons le reste du paquet au voisin
Le client apporte ses sacs+éviter les emballages en plastique
Les cerises coûtent cher=on en prend une petite barquette
Tu presses les oranges+servir du jus frais aux invités
Le dessert doit être prêt ce soir=je choisis une mangue mûre
On garde quelques carottes+préparer la soupe du lendemain
Les abricots sont fragiles=le vendeur les pose sur le dessus
La vendeuse ouvre une autre caisse+réduire le temps d’attente
La balance est en panne=vous pesez le raisin à la caisse
Je coupe les courgettes en rondelles+les faire cuire à la poêle
Le panier contient déjà des poires=les enfants reposent les bananes
Nous consultons les offres du magasin+choisir les légumes de saison
Les kiwis sont en sachets de quatre=un sachet suffit pour la famille
Mon père achète quatre petites aubergines+préparer des légumes farcis
Le rayon des ananas est fermé=les clients prennent du melon
Tu prends un sac en tissu+rapporter les fruits du marché
Une invitée apporte le dessert=on retire les cerises de la liste
Les parents notent les prix au kilo+comparer les deux supermarchés
La carte du magasin donne une réduction=je la présente à la caissière
Nous séparons les fruits fragiles+éviter de les écraser
Le marchand attend la livraison des mangues=nous reviendrons demain
Je garde une orange+décorer le plat
La recette demande un citron=tu ajoutes un citron au panier
Vous demandez une caisse en carton+transporter les légumes en voiture
Les quatre sacs sont prêts=les enfants aident à charger la voiture
`)
const ingredients=lines(`
Je lis la carte+connaître les ingrédients de la salade
Le riz est servi avec du beurre=la cliente demande une autre garniture
Le cuisinier garde les emballages+vérifier la composition des produits
Le dessert contient des fraises=mon ami préfère un café
Tu demandes la recette du pain+identifier la farine utilisée
La sauce contient du lait=le serveur prévient le client
Nous appelons le cuisinier+poser une question sur les œufs
Le café est déjà sucré=je laisse le sucre sur la table
Vous lisez la mention sur les noix+préciser votre demande au serveur
Le beurre manque en cuisine=la cheffe change le menu
J’annonce mon allergie+prévenir le personnel
Le plat contient de la viande=les deux végétariens choisissent la soupe
La cliente demande le nom du poisson+compléter sa commande
Le chocolat est réservé au gâteau=le chef retire la mousse du menu
L’apprenti vérifie les yaourts+connaître leur date de fabrication
La liste des ingrédients est incomplète=le serveur appelle la cuisine
Le restaurant imprime les allergènes sur la carte+informer les clients
Un client pose une question sur le lait=je consulte l’étiquette de la bouteille
Tu gardes les noix dans leur sachet+montrer la marque à la responsable
La recette du jour a changé=la serveuse corrige le tableau
Le chef goûte le riz+vérifier la cuisson
Le restaurant propose deux desserts sans œuf=nous demandons leurs noms
La famille prévient le restaurant avant la visite+signaler une allergie
La glace à la fraise est épuisée=le serveur propose un sorbet au citron
Je demande la sauce à part+choisir la quantité dans mon assiette
Le biscuit contient des noix=mon frère refuse le biscuit
Vous montrez le menu à la traductrice+comprendre le nom des plats
Le poisson vient du lac=la carte précise son origine
Nous demandons la liste des boissons+choisir un jus sans sucre ajouté
Le sandwich du jour contient du thon=la cliente prend une salade de légumes
Une employée note les questions+transmettre la demande au cuisinier
Les ingrédients de la sauce sont inconnus=je demande une confirmation au chef
L’apprenti sépare les deux commandes+éviter une erreur de table
Le yaourt est trop sucré=les enfants préfèrent des fruits
Tu appelles le restaurant+vérifier le menu de demain
Le paquet de farine porte une nouvelle étiquette=le pâtissier relit la composition
Les serveurs répètent les demandes+confirmer les choix des clients
La soupe contient du fromage=mes amis commandent du riz
Je compare les deux chocolats+repérer la présence de lait
Le groupe a des besoins différents=le restaurant prépare plusieurs plats
La cliente demande un stylo+écrire le nom de son allergie
Le menu enfant est imprimé en petit=le père demande une carte plus lisible
Nous lisons la fiche de la vinaigrette+identifier les huiles utilisées
La cuisine a reçu la réponse du fournisseur=la serveuse revient à notre table
Vous vérifiez le prix du supplément+calculer le total du repas
Le restaurant ne sert plus de viande=le cuisinier propose des légumes grillés
Le gérant met les cartes à jour+indiquer les nouveaux ingrédients
Le dessert au chocolat est très demandé=la pâtissière prépare une deuxième série
On consulte la fiche du plat+répondre à la question sur le poisson
Le serveur a fini ses explications=les clients peuvent commander
`)
function decisions(unit:string,rows:string[]) {
  return makeBank(unit,'Pour indique le but et précède un infinitif. Donc introduit une conséquence. Devant donc, séparez les deux propositions par une virgule.',
    'Reliez les idées avec pour ou donc.',rows.map(row=>{
      const [depart,suite]=row.split(/[+=]/)
      const but=row.includes('+')
      const repere=but?'But':'Conséquence'
      const source=depart+'. '+repere+' • '+suite+'.'
      return task(depart+(but?' [pour] ':', [donc] ')+suite+'.',[but?'donc':'pour','de'],source,
        'Reliez les deux idées avec pour ou donc.',source+' Quel lien exprimez-vous ?',repere,
        but?'Le but commence par un infinitif. Utilisez « pour ».':'La décision est une conséquence. Écrivez une virgule puis « donc ».')
    }),2)
}
export const repereRepas=[decisions('coursesA2',panier),decisions('a2-l17',ingredients)]
