import type { BanquesA2, CasA2 } from './types'

// A2.18. Les deux chiffres indiquent des durées totales, attente comprise.
function trajets(a:string, minutesA:number, b:string, minutesB:number):CasA2 {
  const duree=(nom:string,n:number)=>[nom,'▬'.repeat(n/5)+'  '+n+' min']
  return {
    colonnes:['Trajet','Durée totale'],lignes:[duree(a,minutesA),duree(b,minutesB)],
    phrase:'Le trajet '+a+' est … long que le trajet '+b+'.',
    reponse:minutesA===minutesB?'aussi':minutesA>minutesB?'plus':'moins',
  }
}

// A2.23. Chaque vignette montre le matériau, l’outil ou le résultat évoqué.
const atelier={
  dessin:['acm/dessin-vetement-coutures-plis/etape-03','Le contour du vêtement sans boutons'],
  plis:['acm/dessin-vetement-coutures-plis/etape-04','Un vêtement dessiné avec des plis'],
  boutons:['acm/dessin-vetement-coutures-plis/etape-06','Le dessin terminé avec des boutons'],
  carton:['acm/tissage-et-tressage-tissu-metier-carton/etape-01','Un carton découpé sur deux bords'],
  vertical:['acm/tissage-et-tressage-tissu-metier-carton/etape-02','Des fils blancs fixés sur le carton'],
  bleu:['acm/tissage-et-tressage-tissu-metier-carton/etape-03','Un fil bleu entre les fils blancs'],
  tissage:['acm/tissage-et-tressage-tissu-metier-carton/etape-06','Le tissu coloré séparé du carton'],
  machine:['vocabulaire/loisirs/couture','Une machine à coudre'],
  robe:['grammaire/fle/parcours/a2-mot-robe','Une robe sur un cintre'],
  chemise:['grammaire/fle/parcours/a2-mot-chemise','Une chemise à rayures'],
  couture:['grammaire/fle/parcours/a2-mot-couture','Un couturier à la machine'],
  coton:['grammaire/fle/lexique/coton','Du coton blanc'],
  laine:['grammaire/fle/lexique/laine','Une pelote de laine et deux aiguilles à tricoter'],
  velours:['grammaire/fle/lexique/velours','Du velours rouge'],
  tissu:['vocabulaire/materiaux/tissu','Du tissu à carreaux bleus'],
  dentelle:['vocabulaire/materiaux/dentelle','Un rond en dentelle'],
  ciseaux:['grammaire/fle/parcours/a2-mot-ciseaux','Des ciseaux de couture'],
  fil:['vocabulaire/objets/bobine','Une bobine de fil rouge'],
  bouton:['grammaire/fle/parcours/a2-mot-bouton','Un bouton bleu'],
}
function photo(mot:keyof typeof atelier,legende:string) {
  const [chemin,alt]=atelier[mot]
  return {image:'/lib/images/'+chemin+'.webp',alt,legende}
}

export const fin:BanquesA2={
  // A2.17 · Faire les courses pour quatre
  2391:{format:'liste',consigne:'Comparez la recette et le panier. Cochez la conclusion logique.',cas:[
    {cartes:['**Soupe**\nPoireaux et carottes','**Panier**\nTrois poireaux'],support:'Il manque un légume. Que faites-vous ?',choix:['J’achète donc des carottes.','J’achète donc des kiwis.'],reponse:'J’achète donc des carottes.'},
    {cartes:['**Salade de fruits**\nDeux poires, deux bananes, une orange','**Panier**\nUne orange et deux bananes'],choix:['Il manque deux fruits, donc je prends deux abricots.','Il manque deux fruits, donc je prends deux poires.'],reponse:'Il manque deux fruits, donc je prends deux poires.'},
    {cartes:['**Gratin**\nQuatre pommes de terre et une courgette','**Panier**\nUne courgette et trois pommes de terre'],choix:['Je reprends donc une courgette.','Je prends donc encore une pomme de terre.'],reponse:'Je prends donc encore une pomme de terre.'},
    {cartes:['**Dessert**\nUn melon et une grappe de raisin','**Panier**\nUne grappe de raisin et un melon'],choix:['J’ai tout, donc je passe à la caisse.','Il manque le raisin, donc je retourne au rayon des fruits.'],reponse:'J’ai tout, donc je passe à la caisse.'},
    {cartes:['**Légumes au four**\nDeux aubergines, une courgette et un poireau','**Panier**\nUn poireau et deux aubergines'],choix:['Je vais donc chercher une troisième aubergine.','Je vais donc chercher une courgette.'],reponse:'Je vais donc chercher une courgette.'},
  ]},
  2392:{format:'transformer',consigne:'Réunissez les deux phrases. Placez « donc » après la virgule.',cas:[
    {support:'Nous sommes quatre. Je prends quatre poires.',reponse:'Nous sommes quatre, donc je prends quatre poires.'},
    {support:'Le raisin est trop cher. Nous choisissons des bananes.',reponse:'Le raisin est trop cher, donc nous choisissons des bananes.'},
    {support:'Tu as déjà acheté les carottes. Je les enlève de la liste.',reponse:'Tu as déjà acheté les carottes, donc je les enlève de la liste.'},
    {support:'Il reste de la soupe. Nous n’achetons rien pour ce soir.',reponse:'Il reste de la soupe, donc nous n’achetons rien pour ce soir.'},
    {support:'Le supermarché ferme à midi. Les voisins partent maintenant.',reponse:'Le supermarché ferme à midi, donc les voisins partent maintenant.'},
    {support:'Les abricots sont très mûrs. On les mange en premier.',reponse:'Les abricots sont très mûrs, donc on les mange en premier.'},
  ]},
  2393:{format:'trous',consigne:'Indiquez le but du déplacement avec « pour » et le verbe à l’infinitif. Reprenez les mots de la note.',cas:[
    {support:'Objectif · acheter des courgettes',phrase:'Je vais au supermarché ….',reponse:'pour acheter des courgettes'},
    {support:'Objectif · comparer le prix des cerises',phrase:'Nous passons devant les deux stands ….',reponse:'pour comparer le prix des cerises'},
    {support:'Objectif · peser les oranges',phrase:'Tu vas à la balance ….',reponse:'pour peser les oranges'},
    {support:'Objectif · éviter la file à la caisse',phrase:'Vous partez tôt ….',reponse:'pour éviter la file à la caisse'},
    {support:'Objectif · prendre un autre panier',phrase:'Il retourne à l’entrée ….',reponse:'pour prendre un autre panier'},
  ]},
  2394:{format:'production',quantite:1,ouvert:true,consigne:'Justifiez votre déplacement en une phrase avec « donc » et « pour ». Utilisez les trois notes.',cas:[
    {indices:['Carottes manquantes','Retour au magasin','Acheter des carottes'],reponse:'Il manque des carottes, donc je retourne au magasin pour en acheter.',explication:'« Pour acheter des carottes » convient aussi.'},
    {indices:['Melon abîmé','Retour au rayon des fruits','Échanger le melon'],reponse:'Mon melon est abîmé, donc je retourne au rayon des fruits pour le changer.'},
    {indices:['Un invité de plus','Passage au marché','Prendre une poire de plus'],reponse:'Nous avons un invité de plus, donc je passe au marché pour acheter une poire de plus.'},
    {indices:['Prix des kiwis absent','Aller à l’accueil','Demander le prix'],reponse:'Le prix des kiwis manque, donc je vais à l’accueil pour demander le prix.'},
  ]},

  // A2.17 · Vérifier les ingrédients
  2401:{format:'annonces',consigne:'Lisez la carte. Choisissez la suite logique pour le client.',cas:[
    {titre:'Gâteau du jour',support:'Liste des ingrédients indisponible. Je dois éviter le lait.',choix:['Donc je demande la liste au cuisinier.','Donc je sais que le gâteau est sans lait.'],reponse:'Donc je demande la liste au cuisinier.',explication:'La carte ne précise pas la composition du gâteau.'},
    {titre:'Salade maison',support:'Tomates, riz, noix et sauce. Je suis allergique aux noix.',choix:['Donc je commande cette salade.','Donc je demande un autre plat.'],reponse:'Donc je demande un autre plat.',explication:'Les noix font partie de la recette.'},
    {titre:'Poisson du lac',support:'Sauce au choix. Je cherche une sauce sans beurre. La carte ne décrit pas les sauces.',choix:['Donc je me renseigne avant de choisir.','Donc toutes les sauces sont sans beurre.'],reponse:'Donc je me renseigne avant de choisir.'},
    {titre:'Desserts',support:'Yaourt nature épuisé. Il reste du riz au lait. Je souhaite uniquement un yaourt.',choix:['Donc je vais recevoir un yaourt.','Donc je ne prends pas de dessert.'],reponse:'Donc je ne prends pas de dessert.'},
    {titre:'Pain du buffet',support:'Farine, eau, sel, levure. Je veux savoir quelle farine est utilisée.',choix:['Donc je connais déjà le type de farine.','Donc je pose la question à la cuisinière.'],reponse:'Donc je pose la question à la cuisinière.'},
  ]},
  2402:{format:'choix',consigne:'Entourez la forme correcte dans chaque parenthèse.',cas:[
    {support:'J’ai une allergie, donc je (parler / parle) au serveur pour (vérifier / vérifie) la recette.',reponse:'parle / vérifier',explication:'Avec « je », le premier verbe est conjugué. « Pour » est suivi de l’infinitif.'},
    {support:'Nous évitons les œufs, donc nous (lisons / lire) la liste pour (connaissons / connaître) les ingrédients.',reponse:'lisons / connaître'},
    {support:'Tu n’aimes pas le poisson, donc tu (chercher / cherches) la carte pour (choisis / choisir) un autre plat.',reponse:'cherches / choisir'},
    {support:'Le menu a changé, donc vous (appelez / appeler) la cuisine pour (demander / demandez) des précisions.',reponse:'appelez / demander'},
    {support:'La farine manque, donc les cuisiniers (sortent / sortir) pour (achètent / acheter) un paquet.',reponse:'sortent / acheter'},
  ]},
  2403:{format:'trous',consigne:'Complétez chaque phrase avec « donc » et « pour ». Utilisez chaque mot une fois.',cas:[
    {phrase:'La liste manque, … je parle au cuisinier … vérifier la recette.',reponse:'donc | pour'},
    {phrase:'Je lis l’emballage … vérifier la quantité de sucre. Le texte est petit, … je prends mes lunettes.',reponse:'pour | donc'},
    {phrase:'Il reste du lait, … nous en utilisons … préparer le dessert.',reponse:'donc | pour'},
    {phrase:'Vous appelez la serveuse … demander le menu. Elle est occupée, … vous attendez.',reponse:'pour | donc'},
    {phrase:'Le chocolat est amer, … tu ajoutes une banane … adoucir le goût.',reponse:'donc | pour'},
  ]},
  2404:{format:'dialogue',quantite:1,ouvert:true,consigne:'Répondez au serveur. Expliquez votre décision avec « donc » et « pour », puis posez une question précise.',cas:[
    {titre:'Allergie aux noix · gâteau sans liste',support:'Le serveur — Vous voulez un morceau de gâteau ?',reponse:'Je suis allergique aux noix, donc je préfère vous poser une question pour vérifier. Est-ce que ce gâteau contient des noix ?'},
    {titre:'Repas sans viande · composition du bouillon inconnue',support:'Le serveur — Je vous apporte la soupe ?',reponse:'Je ne mange pas de viande, donc je vous appelle pour connaître la recette. Est-ce un bouillon de légumes ou de viande ?'},
    {titre:'Votre enfant ne boit pas de lait · chocolat chaud',support:'La serveuse — Une boisson pour votre enfant ?',reponse:'Il ne boit pas de lait, donc je me renseigne pour choisir sa boisson. Préparez-vous le chocolat avec du lait ?'},
    {titre:'Salade · sauce servie à part souhaitée',support:'La serveuse — Vous avez choisi votre entrée ?',reponse:'Je ne connais pas cette sauce, donc je souhaite la goûter pour me décider. Pouvez-vous la servir à part ?'},
  ]},

  // A2.18 · Loyers, quantités et qualité du chauffage
  2411:{format:'annonces',quantite:2,consigne:'Comparez les loyers mensuels avec « plus élevé que ». Les charges sont identiques pour les deux logements.',cas:[
    {cartes:['**A · Studio au centre**\n950 francs','**B · Studio au parc**\n800 francs'],reponse:'Le loyer de A est plus élevé que celui de B.'},
    {cartes:['**Le Lac**\nDeux pièces au rez-de-chaussée\n1 050 francs','**Le Port**\nDeux pièces au dernier étage\n1 150 francs'],reponse:'Le loyer du Port est plus élevé que celui du Lac.'},
    {cartes:['**Appartement avec jardin**\n1 280 francs','**Appartement sans jardin**\n1 275 francs'],reponse:'Le loyer de l’appartement avec jardin est plus élevé que celui de l’appartement sans jardin.'},
    {cartes:['**Maison du village**\n1 400 francs','**Chalet**\n1 600 francs'],reponse:'Le loyer du chalet est plus élevé que celui de la maison du village.'},
  ]},
  2412:{format:'transformer',consigne:'Inversez la comparaison. Commencez par le groupe indiqué et utilisez « moins élevé que ».',cas:[
    {support:'Le loyer de A est plus élevé que celui de B.',indices:['Le loyer de B'],reponse:'Le loyer de B est moins élevé que celui de A.'},
    {support:'Le loyer du chalet est plus élevé que celui du studio.',indices:['Le loyer du studio'],reponse:'Le loyer du studio est moins élevé que celui du chalet.'},
    {support:'Le loyer de mon frère est plus élevé que le mien.',indices:['Mon loyer'],reponse:'Mon loyer est moins élevé que celui de mon frère.'},
    {support:'Le loyer actuel est plus élevé que le loyer de janvier.',indices:['Le loyer de janvier'],reponse:'Le loyer de janvier est moins élevé que le loyer actuel.'},
    {support:'Le loyer du dernier étage est plus élevé que celui du rez-de-chaussée.',indices:['Le loyer du rez-de-chaussée'],reponse:'Le loyer du rez-de-chaussée est moins élevé que celui du dernier étage.'},
  ]},
  2413:{format:'tableau',consigne:'Comparez les deux bâtiments avec « plus de » et « que ». Nommez ce que vous comptez.',cas:[
    {colonnes:['Immeuble','Logements'],lignes:[['A','10'],['B','6']],reponse:'L’immeuble A compte plus de logements que l’immeuble B.'},
    {colonnes:['Maison','Salles de bains'],lignes:[['Maison du haut','1'],['Maison du bas','2']],reponse:'La maison du bas a plus de salles de bains que la maison du haut.'},
    {colonnes:['Bâtiment','Places dans le garage à vélos'],lignes:[['Bâtiment nord','18'],['Bâtiment sud','24']],reponse:'Le bâtiment sud a plus de places dans le garage à vélos que le bâtiment nord.'},
    {colonnes:['Résidence','Étages'],lignes:[['Les Pins','7'],['Les Chênes','3']],reponse:'La résidence Les Pins compte plus d’étages que la résidence Les Chênes.',explication:'Devant « étages », « de » devient « d’ ».'},
  ]},
  2414:{format:'tableau',quantite:2,consigne:'Comparez les biens de même surface. Complétez avec « aussi » et « autant de ».',cas:[
    {colonnes:['Appartement','Surface','Pièces'],lignes:[['A','48 m²','2'],['B','48 m²','2']],phrase:'A est … grand que B. A a … pièces que B.',reponse:'aussi | autant de'},
    {colonnes:['Maison','Surface','Chambres'],lignes:[['Est','125 m²','4'],['Ouest','125 m²','4']],phrase:'La maison Est compte … chambres que la maison Ouest et elle est … grande que celle-ci.',reponse:'autant de | aussi'},
    {colonnes:['Garage','Surface','Places pour vélos'],lignes:[['Rue','30 m²','14'],['Cour','30 m²','14']],phrase:'Le garage de la cour est … spacieux que celui de la rue. Il offre … places que celui de la rue.',reponse:'aussi | autant de'},
    {colonnes:['Immeuble','Surface totale','Logements'],lignes:[['1','600 m²','8'],['2','600 m²','8']],phrase:'L’immeuble 2 propose … logements que le 1. Il est … grand que le 1.',reponse:'autant de | aussi'},
  ]},
  2415:{format:'note',consigne:'Lisez le rapport. Complétez avec « meilleur » et « mieux ».',cas:[
    {titre:'Chauffage · test des deux logements',support:'A atteint 20 degrés plus vite et garde la chaleur plus longtemps.',phrase:'Le chauffage de A est …. Il fonctionne ….',reponse:'meilleur | mieux',explication:'« Meilleur » décrit le chauffage. « Mieux » précise comment il fonctionne.'},
    {titre:'Test des fenêtres',support:'Dans le studio du haut, on entend moins la rue.',phrase:'Les fenêtres du haut protègent … du bruit. Le confort est … dans ce studio.',reponse:'mieux | meilleur'},
    {titre:'Garage à vélos · nouveau toit',support:'Depuis les travaux, la pluie n’entre plus et le sol reste sec.',phrase:'Le nouveau toit est …. Il protège … les vélos.',reponse:'meilleur | mieux'},
    {titre:'Visite de la salle de bains',support:'Le ventilateur neuf enlève la buée en deux minutes. L’ancien prenait dix minutes.',phrase:'La pièce sèche …. Le résultat est ….',reponse:'mieux | meilleur'},
  ]},
  2416:{format:'production',quantite:1,ouvert:true,consigne:'Choisissez un logement et justifiez votre décision en comparant les loyers. Les charges sont identiques.',cas:[
    {support:'Vous cherchez le loyer le plus bas.',cartes:['**A** · 950 francs','**B** · 800 francs'],reponse:'Je choisis B car son loyer est moins élevé que celui de A.'},
    {support:'Vous travaillez de nuit et vous voulez un logement au calme, même si vous payez davantage.',cartes:['**Côté cour** · calme · 1 200 francs','**Côté rue** · bruyant · 990 francs'],reponse:'Je prends le logement côté cour. Son loyer est plus élevé que celui du logement côté rue, mais il est calme.'},
    {support:'Vous avez un vélo. Vous préférez le logement qui dispose d’un garage.',cartes:['**Le Parc** · garage à vélos · 1 080 francs','**Les Lilas** · sans garage · 1 080 francs'],reponse:'Je choisis le Parc. Le loyer est aussi élevé qu’aux Lilas et il y a un garage à vélos.'},
    {support:'Votre budget pour le loyer est de 1 300 francs au maximum.',cartes:['**Appartement avec grenier** · 1 270 francs','**Maison avec jardin** · 1 350 francs'],reponse:'Je choisis l’appartement. Son loyer est moins élevé que celui de la maison et il respecte mon budget.'},
  ]},

  // A2.18 · Le temps de trajet
  2421:{format:'tableau',quantite:2,consigne:'Comparez les durées, attente comprise. Complétez avec « plus », « moins » ou « aussi ».',cas:[
    trajets('en bus',20,'en train',20),
    trajets('en taxi',15,'en tram',30),
    trajets('à pied',35,'à vélo',10),
    trajets('en train direct',25,'avec une correspondance',40),
    trajets('par l’autoroute',45,'par la ville',45),
    trajets('en bus',30,'à pied',25),
  ]},
  2422:{format:'transformer',consigne:'Inversez la comparaison. Gardez « long » et commencez par le trajet indiqué.',cas:[
    {support:'Le trajet en bus est plus long que le trajet en taxi.',indices:['Le trajet en taxi'],reponse:'Le trajet en taxi est moins long que le trajet en bus.'},
    {support:'Le trajet à vélo est moins long que le trajet à pied.',indices:['Le trajet à pied'],reponse:'Le trajet à pied est plus long que le trajet à vélo.'},
    {support:'Le trajet de nuit est aussi long que le trajet de jour.',indices:['Le trajet de jour'],reponse:'Le trajet de jour est aussi long que le trajet de nuit.'},
    {support:'Le trajet par la gare est moins long que le trajet par le centre.',indices:['Le trajet par le centre'],reponse:'Le trajet par le centre est plus long que le trajet par la gare.'},
    {support:'Le trajet avec deux correspondances est plus long que le trajet direct.',indices:['Le trajet direct'],reponse:'Le trajet direct est moins long que le trajet avec deux correspondances.'},
  ]},
  2423:{format:'corriger',quantite:2,consigne:'Les durées ont changé. Corrigez un seul mot de chaque annonce puis recopiez la phrase. L’attente est comprise.',cas:[
    {cartes:['**Train retardé** · 35 min','**Bus** · 25 min'],phrase:'Le trajet en train est moins long que le trajet en bus.',reponse:'Le trajet en train est plus long que le trajet en bus.'},
    {cartes:['**Taxi** · 30 min avec les bouchons','**Tram** · 30 min'],phrase:'Le trajet en taxi est plus long que le trajet en tram.',reponse:'Le trajet en taxi est aussi long que le trajet en tram.'},
    {cartes:['**Nouvelle piste cyclable** · 12 min','**Route** · 19 min'],phrase:'Le trajet par la piste cyclable est aussi long que le trajet par la route.',reponse:'Le trajet par la piste cyclable est moins long que le trajet par la route.'},
    {cartes:['**Départ de 8 h** · 48 min','**Départ de 9 h** · 42 min'],phrase:'Le trajet de 9 h est plus long que le trajet de 8 h.',reponse:'Le trajet de 9 h est moins long que le trajet de 8 h.'},
  ]},
  2424:{format:'message',quantite:2,ouvert:true,consigne:'Conseillez le trajet le plus court avec « plus rapide que ». Tenez compte du temps total indiqué.',cas:[
    {support:'Je dois arriver à la gare au plus vite. Quel transport me conseillez-vous ?',indices:['Train · 15 min','Bus · 25 min'],reponse:'Prenez le train. Il est plus rapide que le bus.'},
    {support:'Mon cours commence dans vingt minutes. J’hésite entre le vélo et le tram.',indices:['Vélo · 14 min','Tram · 22 min'],reponse:'Allez-y à vélo. Le vélo est plus rapide que le tram.'},
    {support:'Je vais à l’hôpital. Le taxi est déjà là. Dois-je attendre le bus ?',indices:['Taxi · 9 min','Bus · 18 min'],reponse:'Prenez le taxi, il est plus rapide que le bus.'},
    {support:'Pour aller au stade, je passe par le parc ou par le pont ?',indices:['Pont · 24 min','Parc · 17 min'],reponse:'Passez par le parc. Ce chemin est plus rapide que celui du pont.'},
  ]},

  // A2.19 · Une pause avant de parler
  2431:{format:'relier',quantite:2,consigne:'Reliez chaque début de phrase à sa suite. Vérifiez la préposition.',cas:[
    {titre:'Pendant la discussion',paires:[['J’apprends','à faire une pause.'],['J’essaie','de parler doucement.']],reponse:'Apprendre à faire une pause. Essayer de parler doucement.'},
    {titre:'Au milieu du bruit',paires:[['Nous essayons','d’écouter la consigne.'],['Nous apprenons','à garder le silence.']],reponse:'Essayer d’écouter. Apprendre à garder le silence.'},
    {titre:'Un signal de la main',paires:[['Tu apprends','à demander la parole.'],['Tu essaies','de lever la main sans crier.']],reponse:'Apprendre à demander. Essayer de lever la main.'},
    {titre:'Avant la présentation',paires:[['Mila essaie','de ralentir sa respiration.'],['Mila apprend','à poser sa voix.']],reponse:'Essayer de ralentir. Apprendre à poser sa voix.'},
    {titre:'À la fin du débat',paires:[['Les élèves apprennent','à reconnaître la colère.'],['Les élèves essaient','d’attendre leur tour.']],reponse:'Apprendre à reconnaître. Essayer d’attendre.'},
  ]},
  2432:{format:'trous',consigne:'Complétez les paroles avec « à », « de » ou « d’ ».',cas:[
    {titre:'Lina',phrase:'J’apprends … respirer. J’essaie …écouter. J’essaie … rester calme.',reponse:'à | d’ | de'},
    {titre:'Deux amis',phrase:'Nous essayons … nous comprendre. Nous apprenons … attendre. Nous essayons …éviter les cris.',reponse:'de | à | d’'},
    {titre:'Le professeur',phrase:'Vous essayez …expliquer votre idée. Vous essayez … baisser la voix. Vous apprenez … parler devant le groupe.',reponse:'d’ | de | à'},
    {titre:'Un collègue',phrase:'Tu essaies … sourire. Tu apprends … fermer les yeux. Tu essaies …oublier le bruit.',reponse:'de | à | d’'},
    {titre:'Une comédienne',phrase:'J’essaie …exprimer la joie. J’apprends … montrer la peur. J’essaie … changer de voix.',reponse:'d’ | à | de'},
  ]},
  2433:{format:'transformer',consigne:'Remplacez « apprendre » par « essayer » au présent. Adaptez la préposition.',cas:[
    {support:'Lina apprend à attendre en silence.',reponse:'Lina essaie d’attendre en silence.',explication:'« Essaye » convient aussi. Devant une voyelle, « de » devient « d’ ».'},
    {support:'J’apprends à parler moins vite.',reponse:'J’essaie de parler moins vite.',explication:'On accepte aussi « J’essaye ».'},
    {support:'Nous apprenons à écouter le silence.',reponse:'Nous essayons d’écouter le silence.'},
    {support:'Vous apprenez à faire un geste de la main.',reponse:'Vous essayez de faire un geste de la main.'},
    {support:'Les enfants apprennent à exprimer leur tristesse.',reponse:'Les enfants essaient d’exprimer leur tristesse.',explication:'« Essayent » convient aussi.'},
    {support:'Tu apprends à sourire avant de répondre.',reponse:'Tu essaies de sourire avant de répondre.',explication:'« Essayes » convient aussi.'},
  ]},
  2434:{format:'production',quantite:2,ouvert:true,consigne:'Décrivez les efforts du personnage ou du groupe. Écrivez deux phrases au présent avec « apprendre » puis « essayer ».',cas:[
    {titre:'Paul · avant de répondre',cartes:['Baisser la voix','Écouter les autres'],reponse:'Paul apprend à baisser la voix. Il essaie d’écouter les autres.'},
    {titre:'Les deux sœurs · une dispute',cartes:['Reconnaître la colère','Faire une pause'],reponse:'Les deux sœurs apprennent à reconnaître la colère. Elles essaient de faire une pause.'},
    {titre:'Amel · au téléphone',cartes:['Contrôler sa respiration','Expliquer le problème'],reponse:'Amel apprend à contrôler sa respiration. Elle essaie d’expliquer le problème.'},
    {titre:'Les musiciens · pendant une répétition',cartes:['Observer les gestes du chef','Garder le silence'],reponse:'Les musiciens apprennent à observer les gestes du chef. Ils essaient de garder le silence.'},
  ]},

  // A2.19 · Demander un lieu calme
  2441:{format:'panneau',quantite:2,consigne:'Choisissez la salle qui convient et complétez le besoin. Écrivez la lettre et le mot manquant.',cas:[
    {cartes:['**A · Couloir**\nPassages bruyants','**B · Cour**\nSalle au calme'],phrase:'Je choisis la salle …. J’ai besoin … travailler en silence.',reponse:'B | de'},
    {cartes:['**A · Bureau fermé**\nTéléphone autorisé','**B · Salle de lecture**\nAppels interdits'],phrase:'Je choisis la salle …. J’ai besoin … passer un appel.',reponse:'A | de'},
    {cartes:['**A · Salle libre**\nCasques audio disponibles','**B · Atelier**\nPas de casque'],phrase:'Je choisis la salle …. J’ai besoin …écouter un enregistrement au casque.',reponse:'A | d’'},
    {cartes:['**A · Poste de travail partagé**\nSans séparation','**B · Bureau individuel**\nParavent et porte fermée'],phrase:'Je choisis la salle …. J’ai besoin … m’isoler pour écrire.',reponse:'B | de'},
  ]},
  2442:{format:'classer',quantite:2,consigne:'Classez les deux phrases. Écrivez la lettre qui exprime le besoin et celle qui présente la demande.',cas:[
    {cartes:['**A** Je demande à utiliser le bureau.','**B** J’ai besoin de téléphoner.'],phrase:'Besoin … · Demande …',reponse:'B | A'},
    {cartes:['**A** Nous avons besoin de nous concentrer.','**B** Nous demandons à fermer la porte.'],phrase:'Besoin … · Demande …',reponse:'A | B'},
    {cartes:['**A** Elle a besoin de s’asseoir au calme.','**B** Elle demande à prendre le fauteuil libre.'],phrase:'Besoin … · Demande …',reponse:'A | B'},
    {cartes:['**A** Ils demandent à installer une cloison.','**B** Ils ont besoin de séparer les deux postes de travail.'],phrase:'Besoin … · Demande …',reponse:'B | A'},
  ]},
  2443:{format:'transformer',consigne:'Reformulez le besoin en demande. Commencez par « Je demande » et gardez le même verbe à l’infinitif.',cas:[
    {support:'J’ai besoin de changer de poste de travail.',reponse:'Je demande à changer de poste de travail.'},
    {support:'J’ai besoin d’utiliser la salle libre.',reponse:'Je demande à utiliser la salle libre.'},
    {support:'J’ai besoin de régler la lumière du bureau.',reponse:'Je demande à régler la lumière du bureau.'},
    {support:'J’ai besoin d’emprunter un casque audio.',reponse:'Je demande à emprunter un casque audio.'},
    {support:'J’ai besoin de m’installer derrière le paravent.',reponse:'Je demande à m’installer derrière le paravent.'},
  ]},
  2444:{format:'message',quantite:1,ouvert:true,consigne:'Écrivez au responsable à la place de la personne indiquée. Expliquez son besoin avec « J’ai besoin » puis faites sa demande avec « Je demande ».',cas:[
    {titre:'Nora',support:'Le bruit du couloir gêne sa concentration. La salle du fond est libre.',reponse:'J’ai besoin de me concentrer. Je demande à utiliser la salle du fond.'},
    {titre:'Marc',support:'Il doit écouter une leçon sans déranger la classe. Un casque est disponible.',reponse:'J’ai besoin d’écouter une leçon. Je demande à emprunter le casque.'},
    {titre:'Sofia',support:'Elle n’arrive pas à lire. Son bureau est loin de la fenêtre. Un autre poste est près de la fenêtre.',reponse:'J’ai besoin de lire à la lumière du jour. Je demande à changer de poste de travail.'},
    {titre:'Karim',support:'Il attend un appel personnel. La pièce voisine est vide et sa porte ferme bien.',reponse:'J’ai besoin de téléphoner en privé. Je demande à passer mon appel dans la pièce voisine.'},
  ]},

  // A2.20 · Changer de métier
  2451:{format:'formulaire',consigne:'Répondez pour la personne interrogée. Commencez par « J’en ai » et indiquez le nombre en lettres.',cas:[
    {titre:'Kim · mécanique',support:'Diplômes obtenus · 2',phrase:'Vous avez combien de diplômes ?',reponse:'J’en ai deux.'},
    {titre:'Luca · jardinage',support:'Formations courtes · 1',phrase:'Combien de formations courtes avez-vous ?',reponse:'J’en ai une.'},
    {titre:'Jo · soins infirmiers',support:'Années d’expérience · 5',phrase:'Vous avez combien d’années d’expérience ?',reponse:'J’en ai cinq.'},
    {titre:'Mina · menuiserie',support:'Certificats · 1',phrase:'Combien de certificats avez-vous ?',reponse:'J’en ai un.'},
    {titre:'Yann · couture',support:'Spécialités · 3',phrase:'Vous avez combien de spécialités ?',reponse:'J’en ai trois.'},
    {titre:'Salma · peinture',support:'Exemples de réalisations · 4',phrase:'Combien d’exemples avez-vous ?',reponse:'J’en ai quatre.'},
  ]},
  2452:{format:'relier',quantite:2,consigne:'Lisez les paroles du candidat. Reliez chaque pronom au groupe de mots qu’il remplace.',cas:[
    {support:'L’entretien se passe à l’hôtel. J’**y** vais avec mon diplôme. Je **le** présente.',paires:[['y','à l’hôtel'],['le','mon diplôme']],reponse:'« Y » situe l’entretien. « Le » reprend le document.'},
    {support:'On propose des formations au centre. J’**en** choisis deux. J’**y** retourne mardi.',paires:[['en','des formations'],['y','au centre']],reponse:'On choisit deux formations. On retourne au centre.'},
    {support:'J’ai des certificats. J’**en** joins deux à mon dossier. Je **le** dépose ce matin.',paires:[['en','des certificats'],['le','mon dossier']],reponse:'On joint deux certificats et on dépose le dossier.'},
    {support:'J’ai rendez-vous dans un garage. J’**y** apporte mon CV et je **le** laisse au mécanicien.',paires:[['y','dans un garage'],['le','mon CV']],reponse:'Le garage est le lieu. Le CV est le document remis au mécanicien.'},
  ]},
  2453:{format:'transformer',quantite:2,consigne:'Remplacez les deux groupes en gras par « y » pour le lieu et « le » ou « l’ » pour l’objet. Écrivez les deux phrases.',cas:[
    {support:'Tu vas **à l’hôtel**. Tu présentes **ton diplôme**.',reponse:'Tu y vas. Tu le présentes.'},
    {support:'Je retourne **dans l’atelier de couture**. Je montre **mon travail**.',reponse:'J’y retourne. Je le montre.'},
    {support:'Nous travaillons **à la pharmacie**. Nous utilisons **ce logiciel**.',reponse:'Nous y travaillons. Nous l’utilisons.'},
    {support:'Elle entre **dans le salon de coiffure**. Elle donne **son CV**.',reponse:'Elle y entre. Elle le donne.'},
    {support:'Vous arrivez **au centre de formation**. Vous remplissez **le formulaire**.',reponse:'Vous y arrivez. Vous le remplissez.'},
  ]},
  2454:{format:'dialogue',quantite:1,consigne:'Confirmez les trois informations avec « je ». Utilisez « en », puis « y », puis « le ». Gardez le nombre.',cas:[
    {titre:'Entretien à l’hôtel',support:'Vous avez une formation ?\nVous allez à l’hôtel ?\nVous donnez le dossier ?',reponse:'Oui, j’en ai une. Oui, j’y vais. Oui, je le donne.'},
    {titre:'Stage en mécanique',support:'Vous cherchez deux stages ?\nVous passez au garage ?\nVous montrez le certificat ?',reponse:'Oui, j’en cherche deux. Oui, j’y passe. Oui, je le montre.'},
    {titre:'École de jardinage',support:'Vous préparez un diplôme ?\nVous étudiez à l’école ?\nVous connaissez le programme ?',reponse:'Oui, j’en prépare un. Oui, j’y étudie. Oui, je le connais.'},
    {titre:'Reconversion en pâtisserie',support:'Vous suivez trois cours ?\nVous retournez au centre ?\nVous prenez le matériel ?',reponse:'Oui, j’en suis trois. Oui, j’y retourne. Oui, je le prends.'},
  ]},

  // A2.20 · Une formation du soir
  2461:{format:'agenda',quantite:2,consigne:'Comptez les séances restantes et répondez avec « Il en reste ». Écrivez le nombre en lettres.',cas:[
    {titre:'Anglais · dates à venir',indices:['6 mai','13 mai','20 mai'],phrase:'Combien de séances reste-t-il ?',reponse:'Il en reste trois.'},
    {titre:'Salle informatique',support:'Lundi · cours terminé\nMercredi · cours à venir',phrase:'Combien de séances reste-t-il ?',reponse:'Il en reste une.'},
    {titre:'Préparation à l’examen',support:'Il reste deux semaines. Il y a une séance le mardi et une le jeudi chaque semaine.',phrase:'Combien de séances reste-t-il ?',reponse:'Il en reste quatre.'},
    {titre:'Atelier de lecture · programme à venir',indices:['Mardi · texte 1','Jeudi · annulé','Vendredi · texte 2'],phrase:'Combien de séances reste-t-il ?',reponse:'Il en reste deux.'},
    {titre:'Université · cours du soir',support:'Sur huit séances, les trois premières sont terminées.',phrase:'Combien de séances reste-t-il ?',reponse:'Il en reste cinq.'},
  ]},
  2462:{format:'choix',consigne:'Entourez la quantité qui convient. Vérifiez le nom repris par « en ».',cas:[
    {titre:'18 h · anglais',support:'Vous réservez une séance ?',phrase:'Oui, j’en réserve ….',choix:['un','une'],reponse:'une'},
    {titre:'19 h · accueil',support:'Vous prenez un carnet ?',phrase:'Oui, j’en prends ….',choix:['un','une'],reponse:'un'},
    {titre:'17 h · inscriptions',support:'Il reste une place ?',phrase:'Oui, il en reste ….',choix:['une','un'],reponse:'une'},
    {titre:'20 h · examen',support:'Vous passez un examen ce soir ?',phrase:'Oui, j’en passe ….',choix:['une','un'],reponse:'un'},
    {titre:'18 h 30 · informatique',support:'Vous empruntez une souris ?',phrase:'Oui, j’en emprunte ….',choix:['un','une'],reponse:'une'},
    {titre:'19 h 15 · lecture',support:'On étudie un texte ?',phrase:'Oui, on en étudie ….',choix:['un','une'],reponse:'un'},
  ]},
  2463:{format:'transformer',consigne:'Passez au futur proche avec « aller ». Gardez le pronom « en » et la quantité.',cas:[
    {titre:'Les cours',support:'J’en choisis deux.',reponse:'Je vais en choisir deux.'},
    {titre:'Les inscriptions',support:'Nous en confirmons trois.',reponse:'Nous allons en confirmer trois.'},
    {titre:'Les leçons du soir',support:'Tu en réserves une.',reponse:'Tu vas en réserver une.'},
    {titre:'Les polycopiés',support:'Elle en distribue dix.',reponse:'Elle va en distribuer dix.'},
    {titre:'Les examens',support:'Vous en passez un.',reponse:'Vous allez en passer un.'},
    {titre:'Les ordinateurs',support:'Ils en installent six.',reponse:'Ils vont en installer six.'},
  ]},
  2464:{format:'courriel',quantite:1,consigne:'Répondez au secrétariat en une phrase au futur proche. Utilisez « en » pour chaque nom et gardez les deux quantités.',cas:[
    {titre:'Objet · Votre inscription',support:'Bonjour,\nVous allez choisir deux cours et passer un examen ?\nLe secrétariat',reponse:'Oui, je vais en choisir deux et en passer un.'},
    {titre:'Objet · Matériel à retirer',support:'Bonsoir,\nVous allez prendre un carnet et emprunter deux marqueurs ?\nLe secrétariat',reponse:'Oui, je vais en prendre un et en emprunter deux.'},
    {titre:'Objet · Changement de programme',support:'Bonjour,\nVous allez annuler une séance et ajouter trois leçons ?\nLe secrétariat',reponse:'Oui, je vais en annuler une et en ajouter trois.'},
    {titre:'Objet · Salle informatique',support:'Bonjour,\nVous allez réserver quatre ordinateurs et demander une clé ?\nLe secrétariat',reponse:'Oui, je vais en réserver quatre et en demander une.'},
  ]},

  // A2.21 · Un stage en boulangerie
  2471:{format:'relier',quantite:2,consigne:'Lisez le relevé. Reliez chaque fait au mot qui complète la négation. Distinguez l’exception, la tâche arrêtée et l’absence d’expérience.',cas:[
    {titre:'Première semaine',paires:[['Repos exceptionnel ce matin','pas'],['Fin du travail le soir','plus'],['Aucune tarte préparée à ce jour','jamais']],reponse:'Je ne travaille pas ce matin. Je ne travaille plus le soir. Je n’ai jamais préparé de tarte.'},
    {titre:'Au fournil',paires:[['Première utilisation du four prévue demain','jamais'],['Nettoyage du batteur confié à quelqu’un d’autre depuis lundi','plus'],['Absence exceptionnelle au fournil cet après-midi','pas']],reponse:'Je n’ai jamais utilisé le four. Je ne nettoie plus le batteur. Je ne suis pas au fournil cet après-midi.'},
    {titre:'À la vente',paires:[['Arrêt des livraisons à domicile','plus'],['Première vente de macarons prévue samedi','jamais'],['Travail en cuisine ce vendredi seulement, à la place de la caisse','pas']],reponse:'Je ne livre plus à domicile. Je n’ai jamais vendu de macarons. Je ne tiens pas la caisse ce vendredi.'},
    {titre:'La production du matin',paires:[['Aucun chausson aux pommes réalisé depuis mes débuts','jamais'],['Brioche remplacée par une galette aujourd’hui seulement','pas'],['Fin de ma mission au rayon des pains','plus']],reponse:'Je n’ai jamais fait de chausson aux pommes. Je ne fais pas de brioche aujourd’hui. Je ne travaille plus au rayon des pains.'},
  ]},
  2472:{format:'transformer',consigne:'Écrivez ce qui a changé. Reprenez le sujet et le verbe de la première phrase au présent avec « ne… plus ».',cas:[
    {support:'Avant, je préparais les baguettes. Cette tâche est terminée pour moi.',reponse:'Je ne prépare plus les baguettes.'},
    {support:'Avant, nous ouvrions la boulangerie à six heures. L’ouverture est maintenant à sept heures.',reponse:'Nous n’ouvrons plus la boulangerie à six heures.'},
    {support:'Avant, tu utilisais le grand batteur. Il a été retiré de l’atelier.',reponse:'Tu n’utilises plus le grand batteur.'},
    {support:'Avant, les stagiaires servaient les clients. Cette tâche est maintenant réservée à la vendeuse.',reponse:'Les stagiaires ne servent plus les clients.'},
    {support:'Avant, Inès travaillait le dimanche. Elle est libre tous les dimanches depuis mai.',reponse:'Inès ne travaille plus le dimanche.'},
  ]},
  2473:{format:'corriger',consigne:'Replacez « jamais » dans chaque phrase du carnet. Recopiez la phrase correcte.',cas:[
    {support:'Je n’ai préparé jamais de croissants.',reponse:'Je n’ai jamais préparé de croissants.',explication:'Au passé composé, « jamais » se place entre l’auxiliaire et le participe passé.'},
    {support:'Nous n’avons allumé jamais le four seuls.',reponse:'Nous n’avons jamais allumé le four seuls.'},
    {support:'La boulangère n’a oublié jamais sa commande de farine.',reponse:'La boulangère n’a jamais oublié sa commande de farine.'},
    {support:'Tu n’as goûté jamais cette confiture.',reponse:'Tu n’as jamais goûté cette confiture.'},
    {support:'Mes collègues n’ont vendu jamais autant de brioches.',reponse:'Mes collègues n’ont jamais vendu autant de brioches.'},
  ]},
  2474:{format:'dialogue',consigne:'Répondez à la place du stagiaire avec « Non » puis « ne… jamais » au passé composé. Reprenez le verbe de la question.',cas:[
    {titre:'Hugo utilisera le batteur pour la première fois demain.',support:'La boulangère — Tu as déjà utilisé le batteur ?',reponse:'Non, je n’ai jamais utilisé le batteur.'},
    {titre:'Sara va faire sa première tarte aux poires.',support:'Le chef — Tu as déjà fait une tarte aux poires ?',reponse:'Non, je n’ai jamais fait de tarte aux poires.'},
    {titre:'Deux apprentis vont livrer le pain ensemble pour la première fois.',support:'La responsable — Vous avez déjà livré le pain ensemble ?',reponse:'Non, nous n’avons jamais livré le pain ensemble.'},
    {titre:'Lina découvre la vente de viennoiseries.',support:'Un collègue — Tu as déjà vendu des viennoiseries ?',reponse:'Non, je n’ai jamais vendu de viennoiseries.'},
    {titre:'Les deux stagiaires vont passer à la caisse pour la première fois en tant que vendeurs.',support:'Le boulanger — Vous avez déjà tenu la caisse ?',reponse:'Non, nous n’avons jamais tenu la caisse.'},
  ]},

  // A2.21 · Une offre pour débuter
  2481:{format:'choix',quantite:2,consigne:'Lisez le profil. Cochez la phrase qui correspond exactement à l’expérience de la personne.',cas:[
    {titre:'Léa · atelier de réparation',support:'Elle a travaillé dans cet atelier de janvier à mai et l’a quitté en juin.',choix:['Elle n’y travaille plus.','Elle n’y a jamais travaillé.'],reponse:'Elle n’y travaille plus.',explication:'Léa a travaillé à l’atelier pendant cinq mois.'},
    {titre:'Paul · emploi sur chantier',support:'Il a fait un stage en usine. Il cherche sa première expérience sur un chantier.',choix:['Il n’a jamais fait de stage.','Il n’a jamais travaillé sur un chantier.'],reponse:'Il n’a jamais travaillé sur un chantier.'},
    {titre:'Iris · caisse du magasin',support:'Elle tient la caisse toute la semaine sauf aujourd’hui. Elle reprend demain.',choix:['Elle ne tient plus la caisse.','Elle ne tient pas la caisse aujourd’hui.'],reponse:'Elle ne tient pas la caisse aujourd’hui.'},
    {titre:'Mehdi · conducteur',support:'Il a conduit des taxis pendant trois ans. Il va apprendre à conduire un bus pour la première fois.',choix:['Il n’a jamais conduit de bus.','Il ne conduit plus de bus.'],reponse:'Il n’a jamais conduit de bus.'},
    {titre:'Camille · garage',support:'Son stage est fini. Le garage vient de lui proposer un contrat de travail.',choix:['On ne lui propose pas de contrat.','Camille n’est plus en stage.'],reponse:'Camille n’est plus en stage.'},
  ]},
  2482:{format:'transformer',consigne:'Exprimez l’absence d’expérience avec « Je n’ai jamais » et le verbe proposé. Adaptez l’article si nécessaire.',cas:[
    {support:'Ce sera mon premier entretien d’embauche.',indices:['passer'],reponse:'Je n’ai jamais passé d’entretien d’embauche.'},
    {support:'Ce sera mon premier contrat de travail.',indices:['signer'],reponse:'Je n’ai jamais signé de contrat de travail.'},
    {support:'Demain, je vais travailler en usine pour la première fois.',indices:['travailler'],reponse:'Je n’ai jamais travaillé en usine.'},
    {support:'Je cherche mon premier stage.',indices:['faire'],reponse:'Je n’ai jamais fait de stage.'},
    {support:'Pour la première fois, je vais répondre à une offre d’emploi.',indices:['répondre'],reponse:'Je n’ai jamais répondu à une offre d’emploi.'},
  ]},
  2483:{format:'dialogue',quantite:2,ouvert:true,consigne:'Le recruteur se trompe. Répondez en deux phrases avec « je ». Donnez une expérience réelle et précisez ce qui manque.',cas:[
    {titre:'Sam · trois stages, aucun diplôme',support:'Le recruteur — Vous n’avez jamais fait de stage.',reponse:'J’ai fait trois stages. Je n’ai pas de diplôme.'},
    {titre:'Julie · deux ans au garage, aucune expérience en usine',support:'Le recruteur — Vous débutez dans le monde du travail.',reponse:'J’ai travaillé deux ans au garage. Je n’ai jamais travaillé en usine.'},
    {titre:'Noé · un entretien hier, aucune réponse reçue',support:'La recruteuse — Vous attendez encore votre premier entretien.',reponse:'J’ai passé un entretien hier. Je n’ai pas encore reçu de réponse.'},
    {titre:'Amal · six mois en entreprise, contrat terminé vendredi',support:'La recruteuse — Vous êtes toujours sous contrat.',reponse:'J’ai travaillé six mois dans cette entreprise. Je n’ai plus de contrat.'},
  ]},
  2484:{format:'dialogue',quantite:2,consigne:'Répondez pour le candidat. Faites deux phrases avec « je ». Utilisez « ne… plus » au présent et « ne… jamais » au passé composé.',cas:[
    {titre:'Ana · a quitté l’usine, aucun emploi sur un chantier',support:'Vous travaillez encore en usine ?\nVous avez déjà travaillé sur un chantier ?',reponse:'Je ne travaille plus en usine. Je n’ai jamais travaillé sur un chantier.'},
    {titre:'Max · a arrêté les livraisons, aucune expérience du bus',support:'Vous faites toujours des livraisons ?\nVous avez déjà conduit un bus ?',reponse:'Je ne fais plus de livraisons. Je n’ai jamais conduit de bus.'},
    {titre:'Alba · stage terminé, aucun contrat de travail signé',support:'Vous êtes encore en stage ?\nVous avez déjà signé un contrat de travail ?',reponse:'Je ne suis plus en stage. Je n’ai jamais signé de contrat de travail.'},
    {titre:'Omar · ancien caissier, aucun poste de responsable',support:'Vous tenez toujours la caisse ?\nVous avez déjà dirigé une équipe ?',reponse:'Je ne tiens plus la caisse. Je n’ai jamais dirigé d’équipe.'},
  ]},

  // A2.22 · Envoyer son CV
  2491:{format:'courriel',consigne:'Soulignez la cause de l’échec dans chaque avis. Incluez les mots qui introduisent la cause.',cas:[
    {titre:'Envoi impossible',support:'Votre courriel n’est pas parti parce que le fichier est trop lourd.',reponse:'parce que le fichier est trop lourd'},
    {titre:'Destinataire inconnu',support:'À cause de cette erreur dans l’adresse, votre message n’a pas été remis.',reponse:'À cause de cette erreur dans l’adresse'},
    {titre:'Pièce jointe refusée',support:'Le CV ne peut pas être ouvert parce que le format est inconnu.',reponse:'parce que le format est inconnu'},
    {titre:'Dossier en attente',support:'Votre candidature reste en attente à cause de la lettre de motivation manquante.',reponse:'à cause de la lettre de motivation manquante'},
    {titre:'Connexion interrompue',support:'Parce que la connexion a été coupée, la copie de votre fichier a échoué.',reponse:'Parce que la connexion a été coupée'},
  ]},
  2492:{format:'trous',consigne:'Complétez avec « parce que » et « à cause de ». Utilisez chaque expression une fois.',cas:[
    {phrase:'Je renvoie mon CV … la pièce jointe manque. Je réécris … cet oubli.',reponse:'parce que | à cause de',explication:'« La pièce jointe manque » contient un verbe conjugué. « Cet oubli » est un groupe nominal.'},
    {phrase:'Mon dossier est bloqué … la panne. Je téléphone … le délai se termine ce soir.',reponse:'à cause de | parce que'},
    {phrase:'Je ne peux pas imprimer … le bac est vide. L’envoi par poste est retardé … ce problème.',reponse:'parce que | à cause de'},
    {phrase:'La lettre est illisible … ces taches. Je la réimprime … le recruteur en a besoin.',reponse:'à cause de | parce que'},
    {phrase:'Je corrige mon adresse … je me suis trompé. Le message est revenu … cette erreur.',reponse:'parce que | à cause de'},
  ]},
  2493:{format:'transformer',consigne:'Gardez le début de la phrase. Remplacez « parce que » et sa suite par « à cause de » et le groupe proposé.',cas:[
    {support:'Je renvoie le dossier parce que j’ai oublié la pièce jointe.',indices:['cet oubli'],reponse:'Je renvoie le dossier à cause de cet oubli.'},
    {support:'Le CV arrive en retard parce que mon ordinateur est en panne.',indices:['la panne de mon ordinateur'],reponse:'Le CV arrive en retard à cause de la panne de mon ordinateur.'},
    {support:'Nous changeons de clé USB parce que la première est cassée.',indices:['ce problème de matériel'],reponse:'Nous changeons de clé USB à cause de ce problème de matériel.'},
    {support:'Votre candidature est incomplète parce que la lettre manque.',indices:['la lettre manquante'],reponse:'Votre candidature est incomplète à cause de la lettre manquante.'},
    {support:'Elle vérifie son fichier parce que plusieurs dates sont fausses.',indices:['ces erreurs de date'],reponse:'Elle vérifie son fichier à cause de ces erreurs de date.'},
  ]},
  2494:{format:'courriel',quantite:1,ouvert:true,consigne:'Vous renvoyez votre candidature. Écrivez une phrase à l’employeur avec « parce que ». Reprenez seulement la raison indiquée.',cas:[
    {titre:'Objet · Nouvelle copie du CV',support:'Message reçu hier\n« Le fichier de votre CV est illisible. »',reponse:'Je vous renvoie mon CV parce que le premier fichier était illisible.'},
    {titre:'Objet · Lettre de motivation',support:'Message du secrétariat\n« Votre lettre de motivation manque dans la pièce jointe. »',reponse:'Je joins ma lettre de motivation à ce courriel parce que je ne l’ai pas envoyée avec mon CV.'},
    {titre:'Objet · Envoi à la bonne adresse',support:'Note du service du personnel\n« Vous avez envoyé le dossier à la comptabilité par erreur. »',reponse:'Je vous transmets ma candidature parce que je l’ai envoyée à la comptabilité par erreur.'},
    {titre:'Objet · Numéro de téléphone corrigé',support:'Vous venez de remarquer un chiffre en trop dans votre numéro de téléphone sur le CV envoyé ce matin.',reponse:'Je vous adresse un CV corrigé parce que mon numéro de téléphone avait un chiffre en trop.'},
  ]},

  // A2.22 · Postuler à l’accueil
  2501:{format:'classer',quantite:2,consigne:'Classez les explications. Écrivez la lettre de la motivation et celle de l’obstacle.',cas:[
    {cartes:['**A** Je viens parce que le poste me plaît.','**B** J’attends à cause de la fermeture de l’accueil.'],phrase:'Motivation … · Obstacle …',reponse:'A | B'},
    {cartes:['**A** Je ne trouve pas le bureau parce que le panneau manque.','**B** Je postule parce que j’aime renseigner les visiteurs.'],phrase:'Motivation … · Obstacle …',reponse:'B | A'},
    {cartes:['**A** Je suis en retard à cause de la grève des bus.','**B** Ce travail m’intéresse parce que je parle trois langues.'],phrase:'Motivation … · Obstacle …',reponse:'B | A'},
    {cartes:['**A** J’aimerais travailler ici parce que je connais bien le quartier.','**B** Je ne peux pas déposer mon dossier parce que la réception est fermée.'],phrase:'Motivation … · Obstacle …',reponse:'A | B'},
  ]},
  2502:{format:'trous',consigne:'Complétez chaque phrase avec « à cause de » ou « parce que ». Regardez les mots qui suivent.',cas:[
    {phrase:'J’attends dehors … la fermeture de l’accueil. Je postule … j’aime parler aux clients.',reponse:'à cause de | parce que'},
    {phrase:'Le visiteur hésite … le hall est vide. La réception a déménagé … ces travaux.',reponse:'parce que | à cause de'},
    {phrase:'La réceptionniste ne m’entend pas … la sonnette est cassée. Je patiente … cette panne.',reponse:'parce que | à cause de'},
    {phrase:'Je reviens demain … la fermeture exceptionnelle de ce matin. Je choisis cet hôtel … le poste me plaît.',reponse:'à cause de | parce que'},
    {phrase:'Elle ne peut pas voir la responsable … la réunion. Elle prend une carte de visite … le numéro du bureau est indiqué dessus.',reponse:'à cause de | parce que'},
  ]},
  2503:{format:'transformer',consigne:'Réécrivez la phrase avec « parce que ». Utilisez les mots proposés au présent.',cas:[
    {support:'J’attends à cause de la fermeture de l’accueil.',indices:['l’accueil','être fermé'],reponse:'J’attends parce que l’accueil est fermé.'},
    {support:'Je suis en retard à cause de la panne du bus.',indices:['le bus','être en panne'],reponse:'Je suis en retard parce que le bus est en panne.'},
    {support:'La visite commence en retard à cause de l’absence de la responsable.',indices:['la responsable','être absente'],reponse:'La visite commence en retard parce que la responsable est absente.'},
    {support:'Nous changeons de salle à cause du bruit dans le hall.',indices:['il','y avoir du bruit dans le hall'],reponse:'Nous changeons de salle parce qu’il y a du bruit dans le hall.',explication:'Devant « il », on écrit « parce qu’il ».'},
    {support:'Je reviens demain à cause de la perte de mon dossier.',indices:['mon dossier','être perdu'],reponse:'Je reviens demain parce que mon dossier est perdu.'},
  ]},
  2504:{format:'annonces',quantite:1,ouvert:true,consigne:'Écrivez à l’employeur. Indiquez le poste et justifiez votre candidature avec « parce que ».',cas:[
    {titre:'Hôtel du Lac · réception',support:'Nous cherchons une personne pour accueillir les clients étrangers.\n**Votre motivation** · Vous aimez parler plusieurs langues.',reponse:'Je postule à la réception parce que j’aime parler plusieurs langues avec les clients.'},
    {titre:'Musée municipal · accueil des groupes',support:'Poste le week-end. Vous indiquez les salles aux visiteurs.\n**Votre motivation** · Vous aimez guider les groupes.',reponse:'Je propose ma candidature à l’accueil du musée parce que j’aime guider les groupes.'},
    {titre:'Centre de formation · secrétariat',support:'Nous recrutons pour les inscriptions et le classement des dossiers.\n**Votre motivation** · Vous aimez organiser les documents.',reponse:'Je souhaite travailler au secrétariat parce que j’aime organiser les documents.'},
    {titre:'Salle de sport · accueil du soir',support:'Vous présentez les activités aux nouveaux membres.\n**Votre motivation** · Vous connaissez les activités du club.',reponse:'Je postule à l’accueil du soir parce que je connais bien les activités du club.'},
  ]},

  // A2.23 · Présenter une création
  2511:{format:'photo',quantite:1,consigne:'Lisez le récit. Numérotez les trois images de 1 à 3 dans l’ordre des gestes.',cas:[
    {support:'Léo choisit le tissu à carreaux avant de le couper. Il assemble ensuite les morceaux à la machine.',
      photos:[photo('couture','Assemblage'),photo('tissu','Choix du tissu'),photo('ciseaux','Découpe')],reponse:'A · 3, B · 1, C · 2'},
    {support:'Pour réparer sa chemise, Aline choisit un bouton bleu, cherche le fil rouge, puis coupe le fil à la bonne longueur.',
      photos:[photo('fil','Recherche du fil'),photo('ciseaux','Découpe du fil'),photo('bouton','Choix du bouton')],reponse:'A · 2, B · 3, C · 1'},
    {support:'Yves prépare le coton. Il le passe à la machine. À la fin, il présente sa chemise à rayures.',
      photos:[photo('coton','Préparation du coton'),photo('chemise','Présentation de la chemise'),photo('couture','Couture à la machine')],reponse:'A · 1, B · 3, C · 2'},
    {support:'Salomé coupe la dentelle avec les ciseaux. Elle vérifie la forme ronde du motif, puis elle sort son bouton pour décorer le centre.',
      photos:[photo('bouton','Décoration du centre'),photo('dentelle','Contrôle du motif'),photo('ciseaux','Découpe de la dentelle')],reponse:'A · 3, B · 2, C · 1'},
    {support:'Pour son nouveau modèle, Ana trace le contour du vêtement. Elle dessine les plis avant d’ajouter les boutons.',
      photos:[photo('boutons','Boutons'),photo('dessin','Contour'),photo('plis','Plis')],reponse:'A · 3, B · 1, C · 2'},
    {support:'Nina découpe de petites fentes dans le carton, puis installe les fils blancs. Elle passe le fil bleu entre ces fils.',
      photos:[photo('vertical','Fils blancs'),photo('carton','Préparation du carton'),photo('bleu','Fil bleu')],reponse:'A · 2, B · 1, C · 3'},
  ]},
  2512:{format:'frise',quantite:2,consigne:'Complétez les trois légendes avec « D’abord », « Ensuite » et « Enfin », dans cet ordre.',cas:[
    {titre:'La robe',phrase:'…, je pose le patron.\n…, je coupe le tissu.\n…, je couds la robe.',reponse:'D’abord | Ensuite | Enfin'},
    {titre:'La réparation',phrase:'…, je cherche le bouton perdu.\n…, je passe le fil dans l’aiguille.\n…, je fixe le bouton.',reponse:'D’abord | Ensuite | Enfin'},
    {titre:'La poche',phrase:'…, nous mesurons la poche.\n…, nous découpons un carré de coton.\n…, nous le cousons sur la chemise.',reponse:'D’abord | Ensuite | Enfin'},
    {titre:'La présentation du modèle',phrase:'…, Lina montre le dessin.\n…, elle présente le velours.\n…, elle fait essayer la veste.',reponse:'D’abord | Ensuite | Enfin'},
  ]},
  2513:{format:'choix',consigne:'Cochez la suite que vous pouvez reformuler avec « après avoir » sans changer la personne qui fait les deux gestes.',cas:[
    {choix:['Je coupe le tissu, puis je couds.','Je coupe le tissu, puis Omar coud.'],reponse:'Je coupe le tissu, puis je couds.',explication:'La même personne coupe et coud.'},
    {choix:['Nora prend le fil, puis je répare la robe.','Nora prend le fil, puis elle répare la robe.'],reponse:'Nora prend le fil, puis elle répare la robe.',explication:'« Elle » reprend Nora.'},
    {choix:['Nous finissons le patron, puis Lina trace les lignes.','Nous finissons le patron, puis nous traçons les lignes.'],reponse:'Nous finissons le patron, puis nous traçons les lignes.'},
    {choix:['Tu mesures la manche, puis tu la raccourcis.','Je mesure la manche, puis tu la raccourcis.'],reponse:'Tu mesures la manche, puis tu la raccourcis.'},
    {choix:['Mon collègue montre la laine, puis je choisis le modèle.','Mon collègue montre la laine, puis il choisit le modèle.'],reponse:'Mon collègue montre la laine, puis il choisit le modèle.'},
  ]},
  2514:{format:'transformer',consigne:'Réunissez les deux phrases. Commencez par « Après avoir » et gardez les actions dans le même ordre.',exemple:'prendre → pris · faire → fait · coudre → cousu',cas:[
    {support:'J’ai choisi le coton. J’ai cousu la chemise.',reponse:'Après avoir choisi le coton, j’ai cousu la chemise.'},
    {support:'Léo a pris les mesures. Il a dessiné le patron.',reponse:'Après avoir pris les mesures, Léo a dessiné le patron.'},
    {support:'Nous avons fait un essai. Nous avons changé de tissu.',reponse:'Après avoir fait un essai, nous avons changé de tissu.'},
    {support:'Tu as cousu la poche. Tu as coupé le fil.',reponse:'Après avoir cousu la poche, tu as coupé le fil.'},
    {support:'Vous avez lavé le tissu. Vous avez repassé les morceaux.',reponse:'Après avoir lavé le tissu, vous avez repassé les morceaux.'},
  ]},
  2515:{format:'photo',quantite:1,ouvert:true,consigne:'Présentez les deux gestes dans l’ordre des images. Commencez par « Après avoir » et nommez la personne dans la suite de la phrase.',cas:[
    {titre:'Lina · création d’une robe',photos:[photo('ciseaux','Couper le tissu'),photo('robe','Coudre la robe')],reponse:'Après avoir coupé le tissu, Lina a cousu la robe.'},
    {titre:'Arthur · un détail sur la chemise',photos:[photo('bouton','Choisir un bouton'),photo('chemise','Fixer le bouton au col')],reponse:'Après avoir choisi un bouton, Arthur l’a fixé au col de la chemise.'},
    {titre:'Lou · nouveau projet',photos:[photo('laine','Ranger la laine'),photo('velours','Sortir le velours')],reponse:'Après avoir rangé la laine, Lou a sorti le velours.'},
    {titre:'Amir · finition à la machine',photos:[photo('fil','Changer le fil'),photo('machine','Terminer la couture à la machine')],reponse:'Après avoir changé le fil, Amir a terminé la couture à la machine.'},
    {titre:'Hana · échantillon de tissu',photos:[photo('vertical','Installer les fils blancs'),photo('tissage','Tisser un carré de couleur')],reponse:'Après avoir installé les fils blancs, Hana a tissé un carré de couleur.'},
    {titre:'Emil · croquis de chemise',photos:[photo('dessin','Tracer le contour'),photo('boutons','Dessiner les boutons')],reponse:'Après avoir tracé le contour de la chemise, Emil a dessiné les boutons.'},
  ]},

  // A2.23 · Comprendre son salaire
  2521:{format:'tableau',quantite:2,consigne:'Suivez les consignes. Sur chaque fiche de paie fictive, soulignez la première donnée à contrôler et indiquez sa valeur.',cas:[
    {support:'D’abord, je lis le mois. Ensuite, je contrôle la prime.',colonnes:['Mois','Prime','Montant net'],lignes:[['Juin','80 francs','3 240 francs']],reponse:'Le mois · juin.'},
    {support:'D’abord, je vérifie les heures supplémentaires. Ensuite, je lis le montant net.',colonnes:['Mois','Heures supplémentaires','Montant net'],lignes:[['Mars','5 h','3 490 francs']],reponse:'Les heures supplémentaires · 5 h.'},
    {support:'Je contrôle la cotisation avant de lire la prime.',colonnes:['Mois','Prime','Cotisation'],lignes:[['Avril','120 francs','75 francs']],reponse:'La cotisation · 75 francs.'},
    {support:'Je compare d’abord le montant net à mon versement. Puis je lis la ligne des impôts.',colonnes:['Mois','Impôts','Montant net'],lignes:[['Septembre','280 francs','3 610 francs']],reponse:'Le montant net · 3 610 francs.'},
    {support:'Avant de vérifier les heures, je contrôle l’année.',colonnes:['Mois','Année','Heures supplémentaires'],lignes:[['Décembre','2025','3 h']],reponse:'L’année · 2025.'},
  ]},
  2522:{format:'relier',quantite:2,consigne:'Reliez chaque contrôle numéroté au mot qui indique sa place dans la procédure.',cas:[
    {titre:'Sur le relevé mensuel',paires:[['1 · Le mois','D’abord'],['2 · Les heures supplémentaires','Ensuite'],['3 · Le montant net','Enfin']],reponse:'D’abord le mois, ensuite les heures supplémentaires, enfin le montant net.'},
    {titre:'Avant de contacter le comptable',paires:[['2 · Comparer les primes','Ensuite'],['3 · Noter la différence','Enfin'],['1 · Retrouver les deux fiches','D’abord']],reponse:'Retrouver les fiches → comparer les primes → noter la différence.'},
    {titre:'Pour contrôler le versement',paires:[['3 · Comparer les sommes','Enfin'],['1 · Lire la fiche de paie','D’abord'],['2 · Ouvrir le relevé bancaire','Ensuite']],reponse:'Lire la fiche → ouvrir le relevé → comparer les sommes.'},
    {titre:'Pour vérifier le temps de travail',paires:[['1 · Choisir la semaine','D’abord'],['3 · Vérifier le total','Enfin'],['2 · Lire le relevé d’heures','Ensuite']],reponse:'Choisir la semaine → lire le relevé → vérifier le total.'},
  ]},
  2523:{format:'note',quantite:2,ouvert:true,consigne:'Lisez la procédure. Rédigez la phrase manquante en commençant par « Ensuite ».',cas:[
    {indices:['1 · Mois','2 · Heures','3 · Versement'],support:'D’abord, je lis le mois.\n**Étape manquante**\nEnfin, je vérifie le versement.',reponse:'Ensuite, je contrôle les heures.'},
    {indices:['1 · Contrat','2 · Prime prévue','3 · Prime versée'],support:'D’abord, je sors mon contrat.\n**Étape manquante**\nEnfin, je vérifie la prime versée.',reponse:'Ensuite, je cherche le montant de la prime prévue.'},
    {indices:['1 · Date','2 · Montant net','3 · Comparaison avec la banque'],support:'D’abord, je vérifie la date.\n**Étape manquante**\nEnfin, je compare ce montant au versement de la banque.',reponse:'Ensuite, je lis le montant net.'},
    {indices:['1 · Relevé d’heures','2 · Erreur à noter','3 · Envoi au comptable'],support:'D’abord, je relis le relevé d’heures.\n**Étape manquante**\nEnfin, j’envoie ma note au comptable.',reponse:'Ensuite, je note l’erreur.'},
  ]},
  2524:{format:'production',quantite:1,ouvert:true,consigne:'Guidez votre nouveau collègue en trois phrases. Vouvoyez-le. Utilisez « D’abord », « Ensuite » et « Enfin ». Aucun calcul n’est demandé.',cas:[
    {titre:'Fiche de paie du mois',indices:['1 · Mois','2 · Prime','3 · Montant net'],reponse:'D’abord, lisez le mois. Ensuite, contrôlez la prime. Enfin, vérifiez le montant net.'},
    {titre:'Avant de classer la fiche',indices:['1 · Nom','2 · Année','3 · Dossier du mois'],reponse:'D’abord, vérifiez votre nom. Ensuite, regardez l’année. Enfin, rangez la fiche dans le dossier du mois.'},
    {titre:'Heures supplémentaires',indices:['1 · Relevé d’heures','2 · Fiche de paie','3 · Comparaison'],reponse:'D’abord, prenez votre relevé d’heures. Ensuite, cherchez la ligne des heures supplémentaires sur la fiche de paie. Enfin, comparez les deux nombres.'},
    {titre:'Versement différent du montant net',indices:['1 · Vérification de la date','2 · Copie des documents','3 · Message au comptable'],reponse:'D’abord, vérifiez la date. Ensuite, faites une copie des documents. Enfin, écrivez au comptable.'},
  ]},

  // A2.24 · Premier jour au dépôt
  2531:{format:'panneau',quantite:2,consigne:'Lisez le plan des accès de cette entreprise fictive. Soulignez la limite qui suit « mais ».',cas:[
    {colonnes:['Lieu','Bureau','Dépôt','Quai'],lignes:[['Badge bleu','Autorisé','Autorisé','Interdit']],support:'Ce badge donne accès au dépôt, mais il ne permet pas d’entrer sur le quai.',reponse:'il ne permet pas d’entrer sur le quai'},
    {colonnes:['Lieu','Accueil','Hangar'],lignes:[['Visiteur seul','Autorisé','Interdit']],support:'Un visiteur peut attendre seul à l’accueil, mais il ne peut pas entrer seul dans le hangar.',reponse:'il ne peut pas entrer seul dans le hangar'},
    {colonnes:['Lieu','Cour','Quai'],lignes:[['Fourgon','Autorisé','Interdit']],support:'Le fourgon peut entrer dans la cour, mais il reste à l’extérieur du quai.',reponse:'il reste à l’extérieur du quai'},
    {colonnes:['Lieu','Réserve','Atelier'],lignes:[['Badge provisoire','Autorisé','Interdit']],support:'Le badge provisoire ouvre la réserve, mais la porte de l’atelier reste fermée.',reponse:'la porte de l’atelier reste fermée'},
  ]},
  2532:{format:'transformer',consigne:'Reliez les deux phrases du règlement fictif. Placez « mais » après une virgule.',cas:[
    {support:'Le badge ouvre le bureau. Il ne donne pas accès au quai.',reponse:'Le badge ouvre le bureau, mais il ne donne pas accès au quai.'},
    {support:'Le chariot entre dans le hangar. Il reste hors de la zone des visiteurs.',reponse:'Le chariot entre dans le hangar, mais il reste hors de la zone des visiteurs.'},
    {support:'Vous avez un gilet. Vous devez aussi mettre vos chaussures de sécurité.',reponse:'Vous avez un gilet, mais vous devez aussi mettre vos chaussures de sécurité.'},
    {support:'Nous avons le droit de déplacer cette palette. Nous devons laisser le passage libre.',reponse:'Nous avons le droit de déplacer cette palette, mais nous devons laisser le passage libre.'},
    {support:'La porte du dépôt est ouverte. L’entrée reste réservée au personnel.',reponse:'La porte du dépôt est ouverte, mais l’entrée reste réservée au personnel.'},
  ]},
  2533:{format:'transformer',quantite:2,consigne:'Transformez chaque phrase en deux phrases. Commencez la seconde par « En revanche, ».',cas:[
    {support:'Le fourgon entre dans le dépôt, mais il reste hors du hangar.',reponse:'Le fourgon entre dans le dépôt. En revanche, il reste hors du hangar.'},
    {support:'Les visiteurs attendent dans le hall, mais les chauffeurs passent au quai.',reponse:'Les visiteurs attendent dans le hall. En revanche, les chauffeurs passent au quai.'},
    {support:'Ce badge est valable en semaine, mais il ne fonctionne pas le dimanche.',reponse:'Ce badge est valable en semaine. En revanche, il ne fonctionne pas le dimanche.'},
    {support:'Tu peux emprunter un diable, mais tu dois réserver le chariot.',reponse:'Tu peux emprunter un diable. En revanche, tu dois réserver le chariot.'},
    {support:'Je peux ouvrir le local du matériel, mais je ne peux pas ouvrir le bureau.',reponse:'Je peux ouvrir le local du matériel. En revanche, je ne peux pas ouvrir le bureau.'},
  ]},
  2534:{format:'etiquette',quantite:1,ouvert:true,consigne:'Expliquez le règlement fictif à votre nouvelle collègue. Utilisez « vous » et opposez les deux droits avec « mais ».',cas:[
    {titre:'Badge de l’équipe du matin',cartes:['**Autorisé** · bureau','**Interdit** · hangar'],reponse:'Vous pouvez entrer dans le bureau, mais vous ne pouvez pas entrer dans le hangar.'},
    {titre:'Carte de stationnement',cartes:['**Autorisé** · laisser le fourgon dans la cour','**Interdit** · stationner sur le quai'],reponse:'Vous pouvez laisser le fourgon dans la cour, mais vous ne pouvez pas stationner sur le quai.'},
    {titre:'Matériel à emprunter',cartes:['**Autorisé** · prendre le diable','**Interdit** · utiliser le chariot'],reponse:'Vous pouvez prendre le diable, mais vous ne pouvez pas utiliser le chariot.'},
    {titre:'Badge de remplacement',cartes:['**Autorisé** · accès au dépôt le matin','**Interdit** · accès au dépôt le soir'],reponse:'Vous avez accès au dépôt le matin, mais vous ne pouvez pas y entrer le soir.'},
  ]},

  // A2.24 · Échanger un horaire
  2541:{format:'agenda',quantite:2,consigne:'Croisez les deux agendas. Cochez la seule proposition possible pour les deux collègues.',cas:[
    {colonnes:['Équipe','Mardi','Mercredi'],lignes:[['Lina','Réunion','Libre'],['Max','Libre','Libre']],choix:['Pas mercredi, mais mardi.','Pas mardi, mais mercredi.'],reponse:'Pas mardi, mais mercredi.',explication:'Les deux collègues sont libres mercredi.'},
    {colonnes:['Équipe','Jeudi matin','Jeudi soir'],lignes:[['Anne','Libre','Libre'],['Rui','Libre','En poste']],choix:['Pas jeudi soir, mais jeudi matin.','Pas jeudi matin, mais jeudi soir.'],reponse:'Pas jeudi soir, mais jeudi matin.'},
    {colonnes:['Équipe','8 h','9 h','10 h'],lignes:[['Léo','Trajet','Libre','Libre'],['Sara','Libre','Libre','Réunion']],choix:['Pas à 8 h, mais à 10 h.','Pas à 10 h, mais à 9 h.'],reponse:'Pas à 10 h, mais à 9 h.'},
    {colonnes:['Équipe','Lundi','Vendredi','Samedi'],lignes:[['Noé','Libre','Réunion','En poste'],['Awa','Libre','Libre','Formation']],choix:['Pas samedi, mais lundi.','Pas lundi, mais samedi.'],reponse:'Pas samedi, mais lundi.',explication:'Le samedi, les deux collègues sont occupés.'},
  ]},
  2542:{format:'message',quantite:2,ouvert:true,consigne:'Complétez le refus avec « mais ». Proposez le créneau libre indiqué dans l’agenda.',cas:[
    {cartes:['**Mardi matin** · réunion','**Mercredi matin** · libre'],phrase:'Je ne peux pas mardi matin, ….',reponse:'mais je peux mercredi matin'},
    {cartes:['**Lundi à 14 h** · formation','**Lundi à 16 h** · libre'],phrase:'Je ne suis pas disponible à 14 h, ….',reponse:'mais je suis libre lundi à 16 h'},
    {cartes:['**Jeudi** · libre','**Vendredi** · visite au dépôt'],phrase:'Je ne peux pas vous remplacer vendredi, ….',reponse:'mais je peux vous remplacer jeudi'},
    {cartes:['**Ce soir** · libre','**Demain soir** · trajet en train'],phrase:'Je ne pourrai pas venir demain soir, ….',reponse:'mais je peux venir ce soir'},
    {cartes:['**Cette semaine** · inventaire','**Semaine prochaine** · libre'],phrase:'Mon équipe est occupée cette semaine, ….',reponse:'mais elle est libre la semaine prochaine'},
  ]},
  2543:{format:'transformer',quantite:2,consigne:'Coupez le message en deux phrases. Remplacez « mais » par « En revanche, » au début de la seconde phrase.',cas:[
    {support:'Je ne suis pas libre le soir, mais je peux venir à midi.',reponse:'Je ne suis pas libre le soir. En revanche, je peux venir à midi.'},
    {support:'Nous terminons tard lundi, mais nous pouvons vous aider mardi matin.',reponse:'Nous terminons tard lundi. En revanche, nous pouvons vous aider mardi matin.'},
    {support:'La secrétaire est en réunion à 10 h, mais elle est disponible à 11 h.',reponse:'La secrétaire est en réunion à 10 h. En revanche, elle est disponible à 11 h.'},
    {support:'Tu ne peux pas échanger ton samedi, mais tu peux prendre mon vendredi.',reponse:'Tu ne peux pas échanger ton samedi. En revanche, tu peux prendre mon vendredi.'},
    {support:'Le chef refuse le changement de semaine, mais il accepte un échange de matinées.',reponse:'Le chef refuse le changement de semaine. En revanche, il accepte un échange de matinées.'},
  ]},
  2544:{format:'dialogue',quantite:1,ouvert:true,consigne:'Écrivez les deux répliques. A refuse et propose le créneau libre avec « mais ». B accepte et répète le jour et l’heure.',cas:[
    {titre:'Changement de service',support:'A · Lundi impossible. Jeudi à 9 h, libre.\nB · Jeudi à 9 h, libre.',reponse:'A — Lundi, je ne peux pas, mais je suis libre jeudi à 9 h.\nB — D’accord pour jeudi à 9 h.'},
    {titre:'Réunion de l’équipe',support:'A · Mercredi en formation. Mardi à 15 h, libre.\nB · Mardi après-midi, libre.',reponse:'A — Mercredi, je suis en formation, mais je peux venir mardi à 15 h.\nB — Mardi à 15 h, très bien.'},
    {titre:'Remplacement au dépôt',support:'A · Vendredi en congé. Samedi à 7 h, disponible.\nB · Besoin d’aide samedi à 7 h.',reponse:'A — Je ne peux pas te remplacer vendredi, mais je peux samedi à 7 h.\nB — Merci, je confirme samedi à 7 h.'},
    {titre:'Accueil des nouveaux',support:'A · Mardi à 8 h, rendez-vous médical. Mardi à 10 h, libre.\nB · Disponible mardi de 9 h à midi.',reponse:'A — Je ne peux pas venir mardi à 8 h, mais je suis libre mardi à 10 h.\nB — C’est noté pour mardi à 10 h.'},
  ]},
}
