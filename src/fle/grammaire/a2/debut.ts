import type { BanquesA2, CasA2 } from './types'

const mot = (nom:string, alt:string, legende?:string) => ({
  image:'/lib/images/grammaire/fle/parcours/a2-mot-'+nom+'.webp', alt, legende,
})
const image = (fichier:string, alt:string) => ({image:'/lib/images/'+fichier+'.webp', alt})
const colis = (nom:string, legende:string) => ({
  image:'/lib/images/grammaire/fle/colis-a2/'+nom+'.svg', alt:legende, legende,
})
const texte = (support:string, reponse:string):CasA2 => ({support,reponse})
const trous = (phrase:string, reponse:string):CasA2 => ({phrase,reponse})
const relier = (...paires:[string,string][]):CasA2 => ({
  paires, reponse:paires.map(([a,b])=>a+' → '+b).join(' • '),
})
const prix = (francs:number, indices:string[], reponse:string) => ({titre:francs+' CHF',indices,reponse})
const vente = (a:string,b:string,reponse:string) => ({cartes:['A · '+a,'B · '+b],reponse})
const ordre = (indices:string[],reponse:string) => ({indices,reponse})
const choix = (support:string,options:string[],correct:number,explication?:string):CasA2 =>
  ({support,choix:options,reponse:options[correct],explication})
const forme = (phrase:string,options:string[],correct:number):CasA2 =>
  ({phrase,choix:options,reponse:options[correct]})

export const debut:BanquesA2 = {
  // A2.1.1 · Comparer deux offres
  2001:{format:'annonces',consigne:'Retrouvez le modèle demandé. Soulignez les deux adjectifs dans son annonce et notez la lettre.',cas:[
    {titre:'Un appareil blanc de petite taille',...vente('Un grand frigo blanc','Un petit four blanc','B'),explication:'Petit et blanc décrivent le four.'},
    {titre:'Un appareil noir de grande taille',...vente('Une grande télévision noire','Une petite télévision noire','A'),explication:'Grande et noire décrivent la télévision.'},
    {titre:'Des appareils de petite taille, de couleur grise',...vente('Deux petits ventilateurs gris','Deux petits ventilateurs bleus','A'),explication:'Petits et gris décrivent les ventilateurs.'},
    {titre:'Une paire de grands appareils rouges',...vente('Deux grandes cafetières vertes','Deux grandes bouilloires rouges','B'),explication:'Grandes et rouges décrivent les bouilloires.'},
    {titre:'Un modèle de petite taille, en bleu',...vente('Un petit mixeur vert','Un petit grille-pain bleu','B'),explication:'Petit et bleu décrivent le grille-pain.'},
    {titre:'Un grand modèle blanc',...vente('Un grand lave-linge blanc','Un grand lave-vaisselle gris','A'),explication:'Grand et blanc décrivent le lave-linge.'},
  ]},
  2002:{format:'etiquette',consigne:'Recomposez chaque étiquette. Placez la taille avant le nom et la couleur après. Faites les accords.',cas:[
    prix(20,['deux','cafetières','blanc','petit'],'Deux petites cafetières blanches.'),
    prix(60,['frigo','gris','un','grand'],'Un grand frigo gris.'),
    prix(42,['vert','petit','une','bouilloire'],'Une petite bouilloire verte.'),
    prix(90,['grand','noir','trois','fours'],'Trois grands fours noirs.'),
    prix(75,['une','bleu','télévision','grand'],'Une grande télévision bleue.'),
    prix(18,['mixeurs','petit','blanc','deux'],'Deux petits mixeurs blancs.'),
    prix(110,['un','rouge','petit','lave-linge'],'Un petit lave-linge rouge.'),
    prix(36,['trois','grand','bouilloires','gris'],'Trois grandes bouilloires grises.'),
  ]},
  2003:{format:'photo',quantite:2,consigne:'Corrigez le nombre et les accords dans la légende. Gardez les deux adjectifs. La photo montre un seul exemplaire du lot.',cas:[
    {...mot('bouilloire','Une bouilloire avec une poignée bleue.'),titre:'Lot de trois • poignées bleues',support:'Une petite bouilloire bleue.',reponse:'Trois petites bouilloires bleues.'},
    {...mot('lave-linge','Un lave-linge blanc.'),titre:'Lot de deux • blanc',support:'Un grand lave-linge blanc.',reponse:'Deux grands lave-linge blancs.'},
    {...mot('television','Une télévision au cadre noir.'),titre:'Une seule télévision • cadre noir',support:'Deux grandes télévisions noires.',reponse:'Une grande télévision noire.'},
    {...mot('ventilateur','Un ventilateur aux pales bleues.'),titre:'Lot de quatre • bleu',support:'Un petit ventilateur bleu.',reponse:'Quatre petits ventilateurs bleus.'},
    {...mot('cafetiere','Une cafetière bleue et métallique.'),titre:'Lot de deux • bleu',support:'Une grande cafetière bleue.',reponse:'Deux grandes cafetières bleues.'},
  ]},
  2004:{format:'annonces',ouvert:true,quantite:1,consigne:'Rédigez une annonce pour le lot B sans citer sa lettre. Précisez la quantité, la taille, la couleur et le prix total.',cas:[
    vente('Un grand four gris • 55 CHF','Fours × 2 • petit • gris • 40 CHF le lot','Je vends deux petits fours gris pour 40 CHF.'),
    vente('Cafetière blanche • 25 CHF','Bouilloire × 1 • grand • blanc • 18 CHF','À vendre, une grande bouilloire blanche à 18 CHF.'),
    vente('Deux ventilateurs gris • 24 CHF','Ventilateurs × 3 • petit • noir • 30 CHF le lot','Je propose trois petits ventilateurs noirs pour 30 CHF.'),
    vente('Lave-linge gris • 90 CHF','Frigo × 1 • grand • rouge • 120 CHF','Je vends un grand frigo rouge à 120 CHF.'),
    vente('Une télévision noire • 60 CHF','Télévisions × 2 • petit • gris • 95 CHF le lot','Deux petites télévisions grises à vendre pour 95 CHF.'),
  ]},

  // A2.1.2 · Acheter en magasin
  2011:{format:'tableau',quantite:2,consigne:'Repérez le rayon de l’article. Complétez la demande avec la couleur indiquée, puis le numéro du rayon.',cas:[
    {colonnes:['Lieu','Article'],lignes:[['Vitrine','Un sac'],['Rayon 3','Deux lampes']],titre:'Bleu',...trous('Je voudrais les deux lampes … du rayon ….','bleues | 3')},
    {colonnes:['Lieu','Article'],lignes:[['Rayon 5','Une veste'],['Rayon 2','Un portefeuille']],titre:'Vert',...trous('Je cherche la veste … du rayon ….','verte | 5')},
    {colonnes:['Lieu','Article'],lignes:[['Rayon 1','Un sac'],['Rayon 4','Deux sacs']],titre:'Noir',...trous('Pouvez-vous me montrer les sacs … du rayon … ?','noirs | 4')},
    {colonnes:['Lieu','Article'],lignes:[['Rayon 6','Une table'],['Réserve','Deux chaises']],titre:'Blanc',...trous('Je prends la table … du rayon ….','blanche | 6')},
    {colonnes:['Lieu','Article'],lignes:[['Rayon 8','Des lampes'],['Rayon 7','Des ampoules']],titre:'Gris',...trous('Avez-vous encore les ampoules … du rayon … ?','grises | 7')},
  ]},
  2012:{format:'relier',quantite:2,consigne:'Reliez chaque article à son étiquette de couleur. Vérifiez le genre et le nombre.',cas:[
    relier(['Un chariot','noir'],['Une lampe','noire'],['Des ampoules','noires']),
    relier(['Des sacs','bleus'],['Une table','bleue'],['Un portefeuille','bleu']),
    relier(['Une veste','verte'],['Des étiquettes','vertes'],['Deux vélos','verts']),
    relier(['Des tickets','blancs'],['Des caisses','blanches'],['Une carte','blanche']),
    relier(['Un panier','gris'],['Deux lampes','grises'],['Une chaise','grise']),
  ]},
  2013:{format:'transformer',consigne:'Commandez deux articles identiques. Gardez la même demande et accordez la couleur.',cas:[
    texte('Je voudrais une lampe verte.','Je voudrais deux lampes vertes.'),
    texte('Je prends un sac noir.','Je prends deux sacs noirs.'),
    texte('Pouvez-vous réserver une veste blanche ?','Pouvez-vous réserver deux vestes blanches ?'),
    texte('Je cherche un vélo bleu.','Je cherche deux vélos bleus.'),
    texte('Il me faut une ampoule jaune.','Il me faut deux ampoules jaunes.'),
    texte('Ajoutez une table grise à ma commande.','Ajoutez deux tables grises à ma commande.'),
    texte('Je souhaite acheter un portefeuille rouge.','Je souhaite acheter deux portefeuilles rouges.'),
    texte('Mettez de côté une chaise noire.','Mettez de côté deux chaises noires.'),
  ]},
  2014:{format:'billet',quantite:1,ouvert:true,consigne:'À la caisse, signalez l’erreur en deux phrases. Rappelez ce qui figure sur le ticket, puis votre commande avec la bonne couleur.',cas:[
    texte('Ticket • Deux lampes noires\nCommande • deux lampes, vert','Le ticket indique deux lampes noires. Je voudrais deux lampes vertes.'),
    texte('Ticket • Un sac bleu\nCommande • deux sacs, gris','Un sac bleu figure sur le ticket. J’ai demandé deux sacs gris.'),
    texte('Ticket • Une veste rouge\nCommande • une veste, blanc','Vous avez noté une veste rouge. Je souhaite une veste blanche.'),
    texte('Ticket • Deux vélos verts\nCommande • un vélo, noir','Le ticket indique deux vélos verts. Je prends un vélo noir.'),
    texte('Ticket • Des ampoules jaunes\nCommande • trois ampoules, bleu','Vous avez compté des ampoules jaunes. Je veux trois ampoules bleues.'),
  ]},
// A2.1.3 · Choisir un moyen de paiement
  2021:{format:'billet',consigne:'Soulignez le groupe qui indique la somme avec son montant. Entourez le type de carte.',cas:[
    texte('Reçu 18\nPetite somme de 4 CHF réglée par carte bancaire.','Petite somme de 4 CHF • carte bancaire'),
    texte('Librairie\nPaiement par carte de crédit pour un petit montant de 9 CHF.','un petit montant de 9 CHF • carte de crédit'),
    texte('Facture 302\nUne grosse somme de 950 CHF a été réglée par carte de débit.','Une grosse somme de 950 CHF • carte de débit'),
    texte('Magasin de meubles\nCarte bancaire acceptée pour ce gros montant de 1 400 CHF.','ce gros montant de 1 400 CHF • Carte bancaire'),
    texte('Ticket 12\nUn petit montant de 6 CHF a été payé avec une carte prépayée.','Un petit montant de 6 CHF • carte prépayée'),
  ]},
  2022:{format:'ordre',quantite:2,consigne:'Remettez les groupes de chaque ligne dans l’ordre. Écrivez les deux phrases que vous dites à la caisse.',cas:[
    texte('pièces. / Je voudrais / de petites\nbancaire. / par carte / Je paie','Je voudrais de petites pièces. Je paie par carte bancaire.'),
    texte('un gros / Je n’ai qu’ / billet.\nla monnaie / Vous avez / sur cent francs ?','Je n’ai qu’un gros billet. Vous avez la monnaie sur cent francs ?'),
    texte('somme. / C’est / une petite\nen espèces. / la régler / Je peux','C’est une petite somme. Je peux la régler en espèces.'),
    texte('de crédit ? / Acceptez-vous / la carte\nun gros / à régler. / J’ai / montant','Acceptez-vous la carte de crédit ? J’ai un gros montant à régler.'),
    texte('sur le reçu ? / ce petit / Vous voyez / montant\ndébité / deux fois. / Il est','Vous voyez ce petit montant sur le reçu ? Il est débité deux fois.'),
  ]},
  2023:{format:'transformer',consigne:'Remplacez « montant » par « somme ». Adaptez le déterminant et l’adjectif, sans changer la valeur.',cas:[
    texte('C’est un petit montant.','C’est une petite somme.'),
    texte('Je paie ce gros montant par carte.','Je paie cette grosse somme par carte.'),
    texte('Le petit montant figure sur le reçu.','La petite somme figure sur le reçu.'),
    texte('Vous avez retiré un gros montant.','Vous avez retiré une grosse somme.'),
    texte('Il reste ce petit montant à régler.','Il reste cette petite somme à régler.'),
    texte('Je vérifie le gros montant sur la facture.','Je vérifie la grosse somme sur la facture.'),
  ]},
  2024:{format:'panneau',quantite:1,ouvert:true,consigne:'Expliquez le problème à la caisse. Proposez un autre moyen de paiement en utilisant les mots indiqués.',cas:[
    {indices:['petit','montant'],...texte('Terminal en panne • 5 CHF • carte refusée • espèces disponibles','Ma carte bancaire ne passe pas. Pour ce petit montant, je peux payer en espèces.')},
    {indices:['gros','somme'],...texte('Terminal hors service • 700 CHF • paiement possible sur facture','Je n’ai pas cette grosse somme sur moi. Pouvez-vous m’envoyer une facture ?')},
    {indices:['petit','pièces'],...texte('Lecteur de cartes bloqué • 3 CHF • monnaie dans votre poche','Le lecteur ne fonctionne pas. Je vais payer avec de petites pièces.')},
    {indices:['gros','billet'],...texte('Carte refusée • vous avez 100 CHF en espèces • achat de 28 CHF','La carte est refusée. Acceptez-vous un gros billet de cent francs ?')},
  ]},

  // A2.1.4 · Recevoir un colis
  2031:{format:'photo',quantite:2,consigne:'Choisissez le colis qui correspond aux deux indications. Cochez sa lettre.',cas:[
    {titre:'Un petit colis abîmé',photos:[colis('petit-intact','Petit format, sans défaut'),colis('grand-dechire','Grand format, carton fendu'),colis('petit-ecrase','Petit format, dessus enfoncé')],choix:['A','B','C'],reponse:'C',explication:'Le colis C est petit et son couvercle est écrasé.'},
    {titre:'Une grande boîte fermée et intacte',photos:[colis('grand-intact','Grande taille, sans défaut'),colis('petit-intact','Petite taille, sans défaut'),colis('grand-ouvert','Grande taille, rabats levés')],choix:['A','B','C'],reponse:'A',explication:'La boîte A est grande, fermée et en bon état.'},
    {titre:'Un petit paquet ouvert',photos:[colis('grand-ouvert','Grand format, rabats levés'),colis('petit-ouvert','Petit format, rabats levés'),colis('petit-dechire','Petit format, carton fendu')],choix:['A','B','C'],reponse:'B',explication:'Seul le petit paquet B a les rabats levés.'},
    {titre:'Un grand carton déchiré',photos:[colis('petit-dechire','Petit format, carton fendu'),colis('grand-ecrase','Grand format, dessus enfoncé'),colis('grand-dechire','Grand format, carton fendu')],choix:['A','B','C'],reponse:'C',explication:'Le carton A est aussi déchiré, mais il est petit.'},
  ]},
  2032:{format:'formulaire',consigne:'Complétez les deux lignes du bordereau avec les adjectifs indiqués. Accordez chaque adjectif avec le nom.',cas:[
    {titre:'Petit • abîmé',...trous('Deux … boîtes …\nUn … paquet …','petites | abîmées | petit | abîmé')},
    {titre:'Grand • ouvert',...trous('Une … enveloppe …\nTrois … cartons …','grande | ouverte | grands | ouverts')},
    {titre:'Gros • intact',...trous('Un … colis …\nDeux … boîtes …','gros | intact | grosses | intactes')},
    {titre:'Petit • déchiré',...trous('Quatre … enveloppes …\nUne … boîte …','petites | déchirées | petite | déchirée')},
    {titre:'Grand • écrasé',...trous('Deux … paquets …\nUne … caisse …','grands | écrasés | grande | écrasée')},
    {titre:'Gros • mouillé',...trous('Une … enveloppe …\nDeux … colis …','grosse | mouillée | gros | mouillés')},
  ]},
  2033:{format:'photo',quantite:2,consigne:'Corrigez la description d’après l’image et la note de réception. Gardez la taille et changez l’état.',cas:[
    {...colis('enveloppe','Grande enveloppe ouverte.'),...texte('Une grande enveloppe déchirée.\nRabat levé, aucune déchirure. Utilisez « ouvert ».','Une grande enveloppe ouverte.')},
    {...colis('petit-ecrase','Petit carton écrasé.'),...texte('Un petit carton intact.\nLe dessus est enfoncé. Utilisez « écrasé ».','Un petit carton écrasé.')},
    {...colis('grand-dechire','Grande boîte déchirée.'),...texte('Une grande boîte ouverte.\nLe côté est déchiré. Les rabats sont fermés.','Une grande boîte déchirée.')},
    {...colis('petit-intact','Petite boîte fermée sans défaut.'),...texte('Une petite boîte abîmée.\nAucun défaut. Utilisez « intact ».','Une petite boîte intacte.')},
  ]},
  2034:{format:'photo',quantite:1,ouvert:true,consigne:'Dictez puis écrivez une observation par lot. Indiquez le nombre, la taille et l’état avec le verbe être.',cas:[
    {photos:[colis('petit-ecrase','Deux colis • petit • abîmé'),colis('grand-intact','Une boîte • grand • intact')],reponse:'Deux petits colis sont abîmés. Une grande boîte est intacte.'},
    {photos:[colis('grand-ouvert','Trois cartons • grand • ouvert'),colis('petit-dechire','Deux boîtes • petit • déchiré')],reponse:'Trois grands cartons sont ouverts. Deux petites boîtes sont déchirées.'},
    {photos:[colis('enveloppe','Une enveloppe • grand • ouvert'),colis('petit-intact','Un paquet • petit • intact')],reponse:'Une grande enveloppe est ouverte. Un petit paquet est intact.'},
    {photos:[colis('grand-ecrase','Deux caisses • gros • écrasé'),colis('petit-ouvert','Un carton • petit • ouvert')],reponse:'Deux grosses caisses sont écrasées. Un petit carton est ouvert.'},
  ]},

  // A2.1.5 · Faire réparer ou retourner un achat
  2041:{format:'classer',quantite:2,consigne:'Classez les trois articles dans l’ordre « nouveau », « nouvel », « nouvelle ». Recopiez les groupes complets.',exemple:'Un téléphone → un nouveau téléphone.',cas:[
    texte('Un chargeur • une télécommande • un écran','Un nouveau chargeur, un nouvel écran, une nouvelle télécommande.'),
    texte('Une pile • un appareil • un câble','Un nouveau câble, un nouvel appareil, une nouvelle pile.'),
    texte('Un ordinateur • une facture • un clavier','Un nouveau clavier, un nouvel ordinateur, une nouvelle facture.'),
    texte('Un reçu • un adaptateur • une batterie','Un nouveau reçu, un nouvel adaptateur, une nouvelle batterie.'),
    texte('Une imprimante • un emballage • un formulaire','Un nouveau formulaire, un nouvel emballage, une nouvelle imprimante.'),
  ]},
  2042:{format:'ordre',consigne:'Remettez les groupes dans l’ordre pour décrire la panne ou l’état de l’objet.',cas:[
    ordre(['cassé','un','écran','petit'],'Un petit écran cassé.'),
    ordre(['une','télécommande','neuve','petite'],'Une petite télécommande neuve.'),
    ordre(['abîmés','deux','câbles','grands'],'Deux grands câbles abîmés.'),
    ordre(['défectueuse','petite','une','pile'],'Une petite pile défectueuse.'),
    ordre(['un','clavier','petit','bloqué'],'Un petit clavier bloqué.'),
    ordre(['imprimantes','rayées','deux','grandes'],'Deux grandes imprimantes rayées.'),
  ]},
  2043:{format:'formulaire',consigne:'Complétez le bon d’échange avec « nouveau », « nouvel » ou « nouvelle ».',cas:[
    trous('J’ai besoin d’un … écran et d’une … pile.','nouvel | nouvelle'),
    trous('Donnez-moi un … câble et un … adaptateur.','nouveau | nouvel'),
    trous('La vendeuse prépare une … facture pour mon … téléphone.','nouvelle | nouveau'),
    trous('J’échange mon ordinateur contre un … ordinateur et un … clavier.','nouvel | nouveau'),
    trous('Il me faut une … télécommande et une … batterie.','nouvelle | nouvelle'),
    trous('Puis-je recevoir un … appareil avec une … garantie ?','nouvel | nouvelle'),
    trous('Le magasin demande un … emballage et un … envoi.','nouvel | nouvel'),
    trous('Je signe un … formulaire pour obtenir un … chargeur.','nouveau | nouveau'),
  ]},
  2044:{format:'annonces',quantite:2,consigne:'Cochez la paire de remplacements possibles. Vérifiez quel objet on vous promet.',cas:[
    {cartes:['A · Un écran neuf','B · Un écran d’occasion','C · Une pile neuve'],...choix('On vous propose un nouvel écran.',['A et C','A et B','B et C'],1,'Nouvel indique un remplacement. Les deux écrans conviennent.')},
    {cartes:['A · Un câble d’occasion','B · Un chargeur neuf','C · Un câble neuf'],...choix('Vous recevrez un nouveau câble.',['A et C','A et B','B et C'],0,'Le chargeur est un autre objet. Le câble peut avoir déjà servi.')},
    {cartes:['A · Une pile neuve','B · Une télécommande neuve','C · Une télécommande d’occasion'],...choix('Le magasin offre une nouvelle télécommande.',['A et B','A et C','B et C'],2,'La télécommande peut être neuve ou d’occasion.')},
    {cartes:['A · Un ordinateur réparé pour la revente','B · Un ordinateur neuf','C · Un écran neuf'],...choix('Le vendeur a promis un nouvel ordinateur.',['B et C','A et C','A et B'],2,'Un nouvel ordinateur peut être un appareil déjà utilisé.')},
  ]},
  2045:{format:'message',ouvert:true,quantite:1,consigne:'Écrivez au vendeur pour demander le remplacement des deux objets en panne. Adaptez « nouveau » devant chaque nom.',cas:[
    {photos:[mot('cable','Un câble.'),mot('telecommande','Une télécommande.')],reponse:'Je voudrais un nouveau câble et une nouvelle télécommande.'},
    {photos:[mot('ecran','Un écran.'),mot('clavier','Un clavier.')],reponse:'Pouvez-vous me donner un nouvel écran et un nouveau clavier ?'},
    {photos:[mot('imprimante','Une imprimante.'),mot('ordinateur','Un ordinateur.')],reponse:'J’ai besoin d’une nouvelle imprimante et d’un nouvel ordinateur.'},
    {photos:[mot('chargeur','Un chargeur.'),mot('pile','Une pile.')],reponse:'Je voudrais un nouveau chargeur et une nouvelle pile.'},
  ]},


// A2.2.1 · Se déplacer en voiture
  2051:{format:'photo',quantite:2,consigne:'Suivez le trajet de gauche à droite. Entourez l’annonce du dernier mouvement de la voiture.',cas:[
    {photos:[mot('pont','Un pont.','Sur le pont'),mot('voiture','Une voiture.','Devant le tunnel'),mot('tunnel','Un tunnel.','Maintenant à l’intérieur')],choix:['Elle vient de sortir du tunnel.','Elle vient d’entrer dans le tunnel.'],reponse:'Elle vient d’entrer dans le tunnel.'},
    {photos:[mot('garage','Un garage.','Au garage'),mot('station-service','Une station-service.','À la pompe'),mot('parking','Un parking.','Maintenant garée')],choix:['Elle vient de se garer.','Elle vient de quitter le parking.'],reponse:'Elle vient de se garer.'},
    {photos:[mot('parking','Un parking.','Au parking'),mot('pont','Un pont.','Sur le pont'),mot('station-service','Une station-service.','Maintenant à la pompe')],choix:['Elle vient d’arriver à la station.','Elle vient de quitter la station.'],reponse:'Elle vient d’arriver à la station.'},
    {photos:[mot('tunnel','Un tunnel.','Dans le tunnel'),mot('pont','Un pont.','Sur le pont'),mot('garage','Un garage.','Maintenant au garage')],choix:['Elle vient de quitter le garage.','Elle vient de traverser le pont.'],reponse:'Elle vient de traverser le pont.',explication:'Le garage est son point d’arrivée. Elle a traversé le pont juste avant.'},
  ]},
  2052:{format:'choix',consigne:'Observez la situation et entourez la forme du verbe qui convient après « vient de » ou « vient d’ ».',cas:[
    {...image('grammaire/fle/lexique/feu-rouge','Feu de circulation rouge.'),support:'Le feu passe au rouge.',...forme('La voiture vient de ….',['freine','freiner','freiné'],1)},
    {...mot('tunnel','Un tunnel.'),support:'La voiture est maintenant à l’intérieur.',...forme('Elle vient d’… dans le tunnel.',['entré','entre','entrer'],2)},
    {...mot('garage','Un garage.'),support:'Le pneu est comme neuf.',...forme('La mécanicienne vient de … le pneu.',['réparer','réparé','répare'],0)},
    {...mot('parking','Un parking.'),support:'Une nouvelle place est libre.',...forme('Le chauffeur vient de … sa place.',['quitté','quitter','quitte'],1)},
    {...mot('voiture','Une voiture.'),support:'Le moteur tourne.',...forme('Le conducteur vient de ….',['démarrer','démarré','démarre'],0)},
    {...mot('pont','Un pont.'),support:'La voiture est de l’autre côté de la rivière.',...forme('Elle vient de … le pont.',['traverse','traversé','traverser'],2)},
  ]},
  2053:{format:'trous',consigne:'Complétez les deux phrases avec « de » ou « d’ ». Observez le début de l’infinitif.',cas:[
    trous('La voiture vient …entrer dans le parking.\nElle vient … passer la barrière.','d’ | de'),
    trous('Yasmine vient … garer la voiture.\nElle vient …ouvrir le coffre.','de | d’'),
    trous('Le conducteur vient …attacher sa ceinture.\nIl vient …allumer ses phares.','d’ | d’'),
    trous('Le camion vient … tourner à droite.\nIl vient … quitter la rue.','de | de'),
    trous('Je viens …arriver au péage.\nJe viens … payer le passage.','d’ | de'),
    trous('Nous venons … changer la roue.\nNous venons …essayer le nouveau pneu.','de | d’'),
  ]},
  2054:{format:'message',consigne:'Soulignez le message qui raconte une action tout juste terminée. Recopiez-le.',cas:[
    {cartes:['Je viens du garage.','Je viens de garer la voiture.'],reponse:'Je viens de garer la voiture.',explication:'« Du garage » indique un lieu de départ.'},
    {cartes:['Nous venons d’attacher nos ceintures.','Nous venons de la gare.'],reponse:'Nous venons d’attacher nos ceintures.',explication:'« Attacher » est un infinitif.'},
    {cartes:['La camionnette vient de Genève.','La camionnette vient de tourner.'],reponse:'La camionnette vient de tourner.',explication:'Genève est la ville de départ.'},
    {cartes:['Tu viens de quitter le pont.','Tu viens du parking.'],reponse:'Tu viens de quitter le pont.',explication:'« Quitter » indique l’action récente.'},
    {cartes:['Les camions viennent d’Italie.','Les camions viennent d’entrer dans le tunnel.'],reponse:'Les camions viennent d’entrer dans le tunnel.',explication:'« D’Italie » indique un pays de départ.'},
  ]},
  2055:{format:'message',quantite:1,ouvert:true,consigne:'Vous êtes à l’arrêt. Envoyez deux phrases à un proche. Utilisez « je viens de » ou « je viens d’ » puis précisez où vous attendez.',cas:[
    texte('À l’instant • sortir du tunnel\nRendez-vous • parking Sud','Je viens de sortir du tunnel. Je suis au parking Sud.'),
    texte('À l’instant • traverser le pont\nAttente • devant le garage','Je viens de traverser le pont. Je t’attends devant le garage.'),
    texte('À l’instant • arriver en ville\nVoiture garée • derrière la gare','Je viens d’arriver en ville. Je t’attends derrière la gare.'),
    texte('À l’instant • changer le pneu\nPause • station-service du lac','Je viens de changer le pneu. Je suis à la station-service du lac.'),
    texte('À l’instant • quitter l’autoroute\nArrêt • parking du stade','Je viens de quitter l’autoroute. Je t’attends au parking du stade.'),
  ]},

  // A2.2.2 · Les transports en commun
  2061:{format:'panneau',quantite:2,consigne:'Comparez l’heure actuelle et les deux annonces datées. Cochez la phrase qui annonce le départ le plus récent.',cas:[
    {titre:'Aujourd’hui • 10 h',cartes:['Tram 2 • hier à 19 h','Tram 4 • aujourd’hui à 9 h 59 min 50 s'],choix:['Le tram 2 vient de partir.','Le tram 4 vient de partir.'],reponse:'Le tram 4 vient de partir.'},
    {titre:'Mardi • 13 h 10',cartes:['Bus 6 • mardi à 13 h 09','Bus 8 • mardi à 8 h 20'],choix:['Le bus 6 vient de partir.','Le bus 8 vient de partir.'],reponse:'Le bus 6 vient de partir.'},
    {titre:'Ce matin • 8 h 45',cartes:['Train de Berne • aujourd’hui à 7 h','Train de Sion • aujourd’hui à 8 h 44'],choix:['Le train de Sion vient de partir.','Le train de Berne vient de partir.'],reponse:'Le train de Sion vient de partir.'},
    {titre:'Dimanche • 17 h 30',cartes:['Navette du port • dimanche à 17 h 29','Navette du lac • samedi à 17 h 30'],choix:['La navette du lac vient de partir.','La navette du port vient de partir.'],reponse:'La navette du port vient de partir.'},
  ]},
  2062:{format:'relier',quantite:2,consigne:'Reliez chaque sujet à la fin de son message. Vérifiez la forme du verbe venir.',cas:[
    relier(['Nous','venons de partir.'],['Vous','venez de descendre.'],['Les touristes','viennent de monter.']),
    relier(['Je','viens de rater mon bus.'],['Le contrôleur','vient de vérifier les billets.'],['Mes amis','viennent de rejoindre le quai.']),
    relier(['Ma sœur et moi','venons de monter dans le tram.'],['Ta mère et toi','venez de changer de train.'],['La navette','vient de passer.']),
    relier(['Tu','viens d’acheter un ticket.'],['Les voyageurs','viennent de sortir du métro.'],['La conductrice','vient de fermer les portes.']),
    relier(['Mes voisins et moi','venons d’arriver en gare.'],['Mes parents','viennent de trouver deux places.'],['Vous','venez d’annoncer le départ.']),
  ]},
  2063:{format:'transformer',consigne:'Écrivez le même message pour tout le groupe. Commencez par « Nous ». Adaptez les mots qui changent.',cas:[
    texte('Je viens de rater le tram.','Nous venons de rater le tram.'),
    texte('Je viens de monter dans le train.','Nous venons de monter dans le train.'),
    texte('Je viens d’arriver sur le quai.','Nous venons d’arriver sur le quai.'),
    texte('Je viens de prendre ma valise.','Nous venons de prendre nos valises.'),
    texte('Je viens de montrer mon ticket.','Nous venons de montrer nos tickets.'),
    texte('Je viens de descendre à la gare.','Nous venons de descendre à la gare.'),
    texte('Je viens d’apprendre le retard du bus.','Nous venons d’apprendre le retard du bus.'),
    texte('Je viens de retrouver mes amis.','Nous venons de retrouver nos amis.'),
  ]},
  2064:{format:'tableau',quantite:2,consigne:'Les deux départs ont eu lieu à l’instant. Annoncez-les en une phrase avec « venir de » et les mots indiqués.',cas:[
    {titre:'9 h • quitter la gare',colonnes:['Navette','Départ'],lignes:[['A','8 h 59 min 30 s'],['B','8 h 59 min 30 s']],reponse:'Les navettes A et B viennent de quitter la gare.'},
    {titre:'14 h 12 • partir',colonnes:['Bus','Départ'],lignes:[['12','14 h 11'],['17','14 h 11']],reponse:'Les bus 12 et 17 viennent de partir.'},
    {titre:'18 h 30 • quitter le terminus',colonnes:['Tram','Départ'],lignes:[['2','18 h 29'],['5','18 h 29']],reponse:'Les trams 2 et 5 viennent de quitter le terminus.'},
    {titre:'7 h 40 • quitter le port',colonnes:['Bateau','Départ'],lignes:[['Léman','7 h 39'],['Rhône','7 h 39']],reponse:'Les bateaux Léman et Rhône viennent de quitter le port.'},
  ]},

  // A2.2.3 · Louer un véhicule
  2071:{format:'frise',quantite:2,consigne:'Lisez le message et situez « maintenant » sur la frise. Cochez entre quelles étapes se trouve le client.',cas:[
    choix('1 · Présenter le permis\n2 · Signer le contrat\n3 · Prendre la clé\n**Je viens de signer. Je vais prendre la clé.**',['Entre 1 et 2','Entre 2 et 3'],1),
    choix('1 · Garer la voiture\n2 · Vider le coffre\n3 · Rendre la clé\n**Je viens de me garer. Je vais vider le coffre.**',['Entre 1 et 2','Entre 2 et 3'],0),
    choix('1 · Vérifier le prix\n2 · Payer la location\n3 · Rejoindre le parking\n**Je viens de payer. Je vais rejoindre le parking.**',['Entre 1 et 2','Entre 2 et 3'],1),
    choix('1 · Ouvrir la camionnette\n2 · Charger les valises\n3 · Fermer le coffre\n**Je viens d’ouvrir la camionnette. Je vais charger les valises.**',['Entre 1 et 2','Entre 2 et 3'],0),
  ]},
  2072:{format:'frise',quantite:2,consigne:'Lisez l’heure actuelle. Complétez avec « venons de », « venons d’ » ou « allons » selon le moment de chaque action.',cas:[
    {titre:'Il est 10 h.',support:'9 h 59 • signature\n10 h 05 • départ',...trous('Nous … signer et nous … partir.','venons de | allons')},
    {titre:'Il est 15 h.',support:'14 h 59 • arrivée au parking\n15 h 10 • remise de la clé',...trous('Nous … rendre la clé. Nous …arriver au parking.','allons | venons d’')},
    {titre:'Il est 8 h 20.',support:'8 h 19 • contrôle des pneus\n8 h 30 • chargement',...trous('Nous … vérifier les pneus. Nous … charger la voiture.','venons de | allons')},
    {titre:'Il est midi.',support:'11 h 59 • paiement de la location\n12 h 05 • départ pour la gare',...trous('Nous … rejoindre la gare. Nous … payer la location.','allons | venons de')},
    {titre:'Il est 17 h.',support:'16 h 59 • appel à l’agence\n17 h 15 • retour du véhicule',...trous('Nous …appeler l’agence et nous … ramener la voiture.','venons d’ | allons')},
  ]},
  2073:{format:'corriger',consigne:'Corrigez le message de retour du véhicule. Utilisez « venir de » pour l’action terminée ou « aller » pour l’action prévue.',cas:[
    texte('16 h 01 • clés rendues à 16 h\nJe vais rapporter les clés.','Je viens de rapporter les clés.'),
    texte('18 h • véhicule encore chez le client • retour prévu à 18 h 30\nNous venons de rendre la camionnette.','Nous allons rendre la camionnette.'),
    texte('14 h 30 • facture payée à 14 h 29\nLa cliente va payer sa facture.','La cliente vient de payer sa facture.'),
    texte('9 h • contrôle des pneus prévu à 9 h 15\nLe loueur vient de vérifier les pneus.','Le loueur va vérifier les pneus.'),
    texte('12 h 11 • arrivée au guichet à 12 h 10\nLes clients vont arriver au guichet.','Les clients viennent d’arriver au guichet.'),
  ]},
  2074:{format:'formulaire',quantite:1,ouvert:true,consigne:'Écrivez deux phrases avec « je » à partir du contrat. Utilisez « venir de » pour la première étape et « aller » pour la prochaine. Indiquez l’heure prévue.',cas:[
    texte('Il est 9 h.\n8 h 59 • prendre le scooter\n11 h • rendre le scooter','Je viens de prendre le scooter. Je vais le rendre à 11 h.'),
    texte('Il est 16 h.\n15 h 59 • garer la voiture\n16 h 10 • donner les clés','Je viens de garer la voiture. Je vais donner les clés à 16 h 10.'),
    texte('Il est 7 h 40.\n7 h 39 • présenter le permis\n7 h 45 • signer le contrat','Je viens de présenter mon permis. Je vais signer le contrat à 7 h 45.'),
    texte('Il est 13 h.\n12 h 59 • ouvrir le coffre\n13 h 05 • charger les bagages','Je viens d’ouvrir le coffre. Je vais charger les bagages à 13 h 05.'),
  ]},

// A2.3.1 · Trouver une location
  2081:{format:'annonces',consigne:'Comparez l’annonce et le message. Soulignez le projet formulé au futur proche et recopiez-le.',cas:[
    {cartes:['Annonce • Attestation obligatoire.','Message • Je vais visiter le studio demain.'],reponse:'Je vais visiter le studio demain.'},
    {cartes:['Message • La visite est complète.','Annonce • Nous allons proposer une seconde visite.'],reponse:'Nous allons proposer une seconde visite.'},
    {cartes:['Annonce • La maison est libre en mars.','Message • Mes amis vont déposer un dossier.'],reponse:'Mes amis vont déposer un dossier.'},
    {cartes:['Annonce • La régie va publier les photos.','Message • Je connais déjà le prix.'],reponse:'La régie va publier les photos.'},
    {cartes:['Message • Vous allez recevoir mon attestation ce soir.','Annonce • Le dossier doit être complet.'],reponse:'Vous allez recevoir mon attestation ce soir.'},
  ]},
  2082:{format:'relier',quantite:2,consigne:'Reliez les personnes à leur prochaine démarche. Vérifiez l’accord du verbe aller.',cas:[
    relier(['Nous','allons remplir le formulaire.'],['La régie','va préparer le bail.'],['Les locataires','vont rendre les clés.']),
    relier(['Vous','allez signer ce soir.'],['Je','vais déposer ma demande.'],['Le propriétaire','va confirmer le prix.']),
    relier(['Sam et moi','allons demander une visite.'],['Tu','vas prendre une photo.'],['Vos voisins','vont quitter leur studio.']),
    relier(['Ma sœur','va choisir une date.'],['Ses amis','vont visiter la maison.'],['Ton frère et toi','allez appeler la régie.']),
    relier(['Tu','vas apporter ta carte.'],['Nous','allons faire les photocopies.'],['La secrétaire','va classer le dossier.']),
  ]},
  2083:{format:'note',consigne:'Transformez les notes en une phrase au futur proche. Gardez le sujet et le moment indiqués.',cas:[
    texte('Lina et Sami • déposer le dossier • demain','Lina et Sami vont déposer le dossier demain.'),
    texte('La régie • ouvrir les inscriptions • lundi','La régie va ouvrir les inscriptions lundi.'),
    texte('Je • demander une attestation • ce matin','Je vais demander une attestation ce matin.'),
    texte('Vous • visiter le studio • à 18 h','Vous allez visiter le studio à 18 h.'),
    texte('Nous • signer le bail • jeudi','Nous allons signer le bail jeudi.'),
    texte('Tu • vérifier le prix • avant la visite','Tu vas vérifier le prix avant la visite.'),
    texte('Ma sœur • apporter la photocopie • après le travail','Ma sœur va apporter la photocopie après le travail.'),
    texte('Les propriétaires • choisir un locataire • vendredi','Les propriétaires vont choisir un locataire vendredi.'),
  ]},
  2084:{format:'agenda',quantite:1,ouvert:true,consigne:'Informez un proche de vos deux prochaines démarches. Faites deux phrases au futur proche avec « je » et indiquez les moments.',cas:[
    texte('Aujourd’hui • appel à la régie\nDemain • visite de l’appartement','Je vais appeler la régie aujourd’hui. Je vais visiter l’appartement demain.'),
    texte('À 9 h • photocopie du passeport\nÀ midi • dépôt du dossier','Je vais photocopier mon passeport à 9 h. À midi, je vais déposer le dossier.'),
    texte('Mardi • signature du bail\nVendredi • remise des clés par la régie','Mardi, je vais signer le bail. Vendredi, je vais recevoir les clés.'),
    texte('Ce soir • comparaison des deux loyers\nDemain matin • réponse au propriétaire','Ce soir, je vais comparer les deux loyers. Je vais répondre au propriétaire demain matin.'),
  ]},

  // A2.3.2 · Visiter un appartement
  2091:{format:'tableau',quantite:2,consigne:'Lisez le plan des travaux. Complétez les deux réponses avec les noms des pièces et les articles.',cas:[
    {colonnes:['Pièce','Travaux'],lignes:[['Cuisine','Changer la prise'],['Salon','Peindre le mur']],...trous('Où va-t-on changer la prise ? Dans ….\nOù va-t-on peindre le mur ? Dans ….','la cuisine | le salon')},
    {colonnes:['Pièce','Travaux'],lignes:[['Chambre','Réparer le volet'],['Couloir','Poser un placard']],...trous('Où va-t-on poser le placard ? Dans ….\nOù va-t-on réparer le volet ? Dans ….','le couloir | la chambre')},
    {colonnes:['Pièce','Travaux'],lignes:[['Cave','Changer la serrure'],['Garage','Repeindre la porte']],...trous('Où va-t-on repeindre la porte ? Dans ….\nOù va-t-on changer la serrure ? Dans ….','le garage | la cave')},
    {colonnes:['Pièce','Travaux'],lignes:[['Entrée','Installer une lampe'],['Bureau','Réparer le radiateur']],...trous('Où va-t-on installer la lampe ? Dans ….\nOù va-t-on réparer le radiateur ? Dans ….','l’entrée | le bureau')},
  ]},
  2092:{format:'classer',quantite:2,consigne:'Classez les questions selon la réponse attendue. Donnez les lettres dans cet ordre, « oui ou non », « moment », « lieu ».',cas:[
    texte('A • Est-ce que vous allez réparer le radiateur ?\nB • Quand allez-vous le réparer ?\nC • Où allez-vous travailler ?','Oui ou non • A. Moment • B. Lieu • C.'),
    texte('A • Dans quelle pièce allez-vous poser le placard ?\nB • Est-ce que la porte va changer ?\nC • Quel jour les travaux vont-ils commencer ?','Oui ou non • B. Moment • C. Lieu • A.'),
    texte('A • À quelle heure allez-vous venir ?\nB • Où va-t-on installer la prise ?\nC • Allez-vous changer la serrure ?','Oui ou non • C. Moment • A. Lieu • B.'),
    texte('A • Où allez-vous ranger les outils ?\nB • Quand va-t-on peindre le balcon ?\nC • Est-ce que les ouvriers vont revenir ?','Oui ou non • C. Moment • B. Lieu • A.'),
  ]},
  2093:{format:'question',ouvert:true,consigne:'Demandez le moment avec « quand ». Gardez le sujet et le futur proche. Ne donnez pas la date dans la question.',cas:[
    {...texte('La régie va changer la serrure mardi.','Quand est-ce que la régie va changer la serrure ?'),explication:'« La régie va changer la serrure quand ? » est aussi possible à l’oral.'},
    texte('Le peintre va refaire le salon vendredi.','Quand est-ce que le peintre va refaire le salon ?'),
    texte('Les ouvriers vont remplacer la fenêtre demain.','Quand est-ce que les ouvriers vont remplacer la fenêtre ?'),
    texte('Vous allez livrer le radiateur jeudi matin.','Quand allez-vous livrer le radiateur ?'),
    texte('La propriétaire va ouvrir le garage lundi.','Quand est-ce que la propriétaire va ouvrir le garage ?'),
    texte('Le menuisier va réparer le plancher la semaine prochaine.','Quand est-ce que le menuisier va réparer le plancher ?'),
  ]},
  2094:{format:'note',ouvert:true,quantite:1,consigne:'Vous revenez à l’appartement. Posez deux questions au futur proche à la personne de la régie. Demandez une confirmation, puis le moment.',cas:[
    texte('Balcon • confirmer la réparation\nTravaux • date de début','Est-ce que vous allez réparer le balcon ? Quand vont commencer les travaux ?'),
    texte('Cuisine • confirmer le changement de la prise\nÉlectricien • heure de passage','Est-ce que vous allez changer la prise de la cuisine ? À quelle heure l’électricien va-t-il passer ?'),
    texte('Salon • confirmer la peinture des murs\nPeintre • jour de sa venue','Allez-vous peindre les murs du salon ? Quel jour le peintre va-t-il venir ?'),
    texte('Entrée • confirmer le remplacement de la serrure\nClés • date de remise','Est-ce que vous allez remplacer la serrure de l’entrée ? Quand allez-vous remettre les clés ?'),
  ]},

  // A2.3.3 · Organiser un déménagement
  2101:{format:'liste',quantite:2,consigne:'Comparez l’inventaire et les deux annonces. Barrez la phrase contraire à l’inventaire et réécrivez-la à la forme négative.',cas:[
    {titre:'Emporter le lit • laisser l’armoire',cartes:['A · On va emporter le lit.','B · On va emporter l’armoire.'],reponse:'B. On ne va pas emporter l’armoire.'},
    {titre:'Garder la table • donner les chaises',cartes:['A · Nous allons donner la table.','B · Nous allons donner les chaises.'],reponse:'A. Nous n’allons pas donner la table.'},
    {titre:'Charger les cartons • laisser la commode',cartes:['A · Ils vont charger la commode.','B · Ils vont charger les cartons.'],reponse:'A. Ils ne vont pas charger la commode.'},
    {titre:'Démonter le bureau • garder le lit entier',cartes:['A · Vous allez démonter le bureau.','B · Vous allez démonter le lit.'],reponse:'B. Vous n’allez pas démonter le lit.'},
  ]},
  2102:{format:'panneau',consigne:'Lisez l’avis. Annulez le projet en gras avec « ne … pas » ou « n’ … pas » au futur proche.',cas:[
    texte('Ascenseur en panne.\n**Nous allons utiliser l’ascenseur.**','Nous n’allons pas utiliser l’ascenseur.'),
    texte('Camionnette au garage.\n**Ils vont prendre la camionnette.**','Ils ne vont pas prendre la camionnette.'),
    texte('La clé ne tourne plus.\n**Je vais ouvrir la cave.**','Je ne vais pas ouvrir la cave.'),
    texte('Le miroir est cassé.\n**Tu vas accrocher le miroir.**','Tu ne vas pas accrocher le miroir.'),
    texte('Escalier fermé pour travaux.\n**Vous allez passer par l’escalier.**','Vous n’allez pas passer par l’escalier.'),
    texte('Porte du garage bloquée.\n**On va garer le camion dans le garage.**','On ne va pas garer le camion dans le garage.'),
  ]},
  2103:{format:'corriger',consigne:'Déplacez « pas » pour encadrer le verbe aller avec la négation. Réécrivez la phrase entière.',cas:[
    texte('Ils ne vont charger pas le canapé.','Ils ne vont pas charger le canapé.'),
    texte('Nous n’allons démonter pas le lit.','Nous n’allons pas démonter le lit.'),
    texte('Je ne vais fermer pas les cartons.','Je ne vais pas fermer les cartons.'),
    texte('Vous n’allez jeter pas le miroir.','Vous n’allez pas jeter le miroir.'),
    texte('On ne va rendre pas la clé ce soir.','On ne va pas rendre la clé ce soir.'),
    texte('Tu ne vas déplacer pas la commode seul.','Tu ne vas pas déplacer la commode seul.'),
  ]},
  2104:{format:'note',quantite:1,ouvert:true,consigne:'Écrivez à votre équipe avec « nous ». Répétez « emporter » au futur proche, d’abord à la forme négative, puis à la forme affirmative.',cas:[
    texte('À laisser • le miroir\nÀ prendre • les cartons','Nous n’allons pas emporter le miroir. Nous allons emporter les cartons.'),
    texte('Dans l’ancien logement • la table\nDans le camion • les chaises','Nous n’allons pas emporter la table. Nous allons emporter les chaises.'),
    texte('Le lit reste ici. La commode part dans la camionnette.','Nous n’allons pas emporter le lit. Nous allons emporter la commode.'),
    texte('Les fauteuils sont pour les voisins. Le canapé part avec nous.','Nous n’allons pas emporter les fauteuils. Nous allons emporter le canapé.'),
  ]},

// A2.4.1 · Annoncer son arrivée à la commune
  2111:{format:'formulaire',quantite:2,consigne:'Lisez les mentions du dossier. Cochez uniquement la démarche déjà terminée.',cas:[
    choix('Sam • adresse vérifiée • signature demain',['Sam a vérifié son adresse.','Sam a signé le formulaire.'],0,'La signature est prévue demain.'),
    choix('Sara • dossier déposé à 9 h • attestation à demander lundi',['Sara a demandé une attestation.','Sara a déposé son dossier.'],1,'La demande d’attestation reste à faire.'),
    choix('Guichet • j’ai encore la photo à coller • passeport déjà présenté',['J’ai collé ma photo.','J’ai présenté mon passeport.'],1),
    choix('Nous • photocopies préparées hier • rendez-vous à confirmer',['Nous avons préparé les photocopies.','Nous avons confirmé le rendez-vous.'],0),
    choix('Deux employés • date notée • document à tamponner après le contrôle',['Ils ont tamponné le document.','Ils ont noté la date.'],1),
    choix('Vous • taxe réglée ce matin • justificatif à apporter demain',['Vous avez réglé la taxe.','Vous avez apporté le justificatif.'],0),
  ]},
  2112:{format:'billet',consigne:'Entourez la bonne forme après le verbe avoir sur chaque ligne du reçu. Recopiez les deux participes passés.',cas:[
    texte('Vous avez [ signer / signé ] le formulaire.\nVous avez [ présenter / présenté ] votre carte.','signé et présenté'),
    texte('Nous avons [ payé / payer ] la taxe.\nNous avons [ garder / gardé ] le reçu.','payé et gardé'),
    texte('J’ai [ noter / noté ] mon adresse.\nJ’ai [ daté / dater ] la déclaration.','noté et daté'),
    texte('Le secrétariat a [ tamponné / tamponner ] la copie.\nIl a [ classé / classer ] le dossier.','tamponné et classé'),
    texte('Les nouveaux habitants ont [ donner / donné ] leur numéro.\nIls ont [ confirmé / confirmer ] leur arrivée.','donné et confirmé'),
    texte('Tu as [ montré / montrer ] ton passeport.\nTu as [ demander / demandé ] une attestation.','montré et demandé'),
  ]},
  2113:{format:'note',quantite:2,consigne:'Racontez les deux actions au passé composé. Gardez les sujets indiqués.',cas:[
    {cartes:['Nous • présenter nos cartes','L’employée • noter notre adresse'],reponse:'Nous avons présenté nos cartes. L’employée a noté notre adresse.'},
    {cartes:['Je • signer la déclaration','Le secrétaire • tamponner ma copie'],reponse:'J’ai signé la déclaration. Le secrétaire a tamponné ma copie.'},
    {cartes:['Les voisins • annoncer leur arrivée','La commune • enregistrer leur dossier'],reponse:'Les voisins ont annoncé leur arrivée. La commune a enregistré leur dossier.'},
    {cartes:['Vous • déposer le formulaire','Nous • vérifier la signature'],reponse:'Vous avez déposé le formulaire. Nous avons vérifié la signature.'},
    {cartes:['Tu • demander un reçu','L’employé • imprimer le reçu'],reponse:'Tu as demandé un reçu. L’employé a imprimé le reçu.'},
  ]},
  2114:{format:'note',quantite:1,ouvert:true,consigne:'Vous revenez de la commune. Racontez vos deux démarches terminées. Commencez chaque phrase par « j’ai ».',cas:[
    texte('Carte d’identité • montrer\nNuméro de téléphone • donner','J’ai montré ma carte d’identité. J’ai donné mon numéro de téléphone.'),
    texte('Formulaire • compléter\nPhotocopie du passeport • apporter','J’ai complété le formulaire. J’ai apporté une photocopie de mon passeport.'),
    texte('Dossier • déposer au guichet\nAttestation • demander','J’ai déposé le dossier au guichet. J’ai demandé une attestation.'),
    texte('Taxe • payer sur place\nReçu • ranger avec les documents','J’ai payé la taxe sur place. J’ai rangé le reçu avec mes documents.'),
  ]},

  // A2.4.2 · Renouveler un titre de séjour
  2121:{format:'billet',consigne:'Lisez chaque enveloppe livrée. Complétez les phrases avec les noms de la personne ou du service qui envoie et qui reçoit.',cas:[
    {titre:'Envoi livré',support:'Expéditeur • la commune\nDestinataire • Lila',...trous('… a envoyé la lettre.\n… a reçu la lettre.','La commune | Lila')},
    {titre:'Avis de livraison',support:'Expéditeur • Kofi\nDestinataire • le service des permis',...trous('… a reçu le dossier.\n… a envoyé le dossier.','Le service des permis | Kofi')},
    {titre:'Courrier distribué',support:'À • Madame Costa\nDe • la mairie',...trous('… a envoyé le formulaire.\n… a reçu le formulaire.','La mairie | Madame Costa')},
    {titre:'Photographies livrées',support:'Destinataire • le bureau des étrangers\nDe • Nadia',...trous('… a envoyé les photos.\n… a reçu les photos.','Nadia | Le bureau des étrangers')},
    {titre:'Pièce jointe reçue',support:'Expéditeur • le secrétariat\nPour • Ana',...trous('… a reçu le calendrier.\n… a envoyé le calendrier.','Ana | Le secrétariat')},
  ]},
  2122:{format:'relier',quantite:2,consigne:'Reliez chaque justificatif à l’action que la personne a terminée pour son permis de séjour.',cas:[
    {titre:'Lila',...relier(['Portrait du photomaton','Elle a pris une photo.'],['Reçu postal du dossier expédié','Elle a envoyé son dossier.'])},
    {titre:'Mehdi',...relier(['Confirmation du rendez-vous','Il a pris rendez-vous.'],['Nouvelle carte livrée à son nom','Il a reçu son permis.'])},
    {titre:'Noémie',...relier(['Copie de sa demande signée','Elle a fait sa demande.'],['Avis reçu dans sa boîte','Elle a reçu une réponse.'])},
    {titre:'Victor',...relier(['Courrier expédié avec les photos','Il a envoyé ses photos.'],['Double du passeport à la photocopieuse','Il a fait une photocopie.'])},
    {titre:'Aya',...relier(['Photo du reçu sur son téléphone','Elle a pris le reçu en photo.'],['Confirmation d’envoi du formulaire','Elle a envoyé le formulaire.'])},
  ]},
  2123:{format:'agenda',consigne:'Conjuguez au passé composé les deux verbes indiqués, dans l’ordre du journal.',cas:[
    {indices:['faire','prendre'],...trous('Lundi, j’… ma demande.\nMardi, j’… rendez-vous.','ai fait | ai pris')},
    {indices:['recevoir','envoyer'],...trous('Le 5, nous … le rappel.\nLe 7, nous … les documents.','avons reçu | avons envoyé')},
    {indices:['prendre','faire'],...trous('Mercredi, tu … une photo.\nJeudi, tu … une copie du passeport.','as pris | as fait')},
    {indices:['envoyer','recevoir'],...trous('Le 9, vous … le dossier.\nLe 15, vous … la réponse.','avez envoyé | avez reçu')},
    {indices:['faire','recevoir'],...trous('Lundi, les deux étudiants … la demande.\nVendredi, ils … le permis.','ont fait | ont reçu')},
    {indices:['prendre','envoyer'],...trous('Hier, la secrétaire … les photos.\nCe matin, elle … la demande.','a pris | a envoyé')},
  ]},
  2124:{format:'transformer',consigne:'Le courrier est arrivé. Racontez la livraison du côté du destinataire. Utilisez « recevoir » au passé composé et précisez l’expéditeur.',cas:[
    texte('Lila a envoyé le formulaire à la commune.\nCommencez par « La commune ».','La commune a reçu le formulaire de Lila.'),
    texte('Le secrétariat a envoyé le permis à Carlos.\nCommencez par « Carlos ».','Carlos a reçu le permis du secrétariat.'),
    texte('Madame Legrand a envoyé ses photos au service des permis.\nCommencez par « Le service des permis ».','Le service des permis a reçu les photos de Madame Legrand.'),
    texte('La mairie a envoyé une lettre à Paul et à Eva.\nCommencez par « Paul et Eva ».','Paul et Eva ont reçu une lettre de la mairie.'),
    texte('La conseillère a envoyé la réponse aux étudiants.\nCommencez par « Les étudiants ».','Les étudiants ont reçu la réponse de la conseillère.'),
  ]},

  // A2.4.3 · Ouvrir et utiliser un compte
  2131:{format:'tableau',quantite:2,consigne:'Lisez les deux opérations sur le relevé. Cochez la seule phrase négative qui correspond aux faits.',cas:[
    {colonnes:['Opération','État'],lignes:[['Retrait','Annulé'],['Virement','Effectué']],choix:['Je n’ai pas fait le virement.','Je n’ai pas fait le retrait.'],reponse:'Je n’ai pas fait le retrait.'},
    {colonnes:['Opération','État'],lignes:[['Dépôt','Refusé'],['Paiement','Accepté']],choix:['Nous n’avons pas déposé l’argent.','Nous n’avons pas payé.'],reponse:'Nous n’avons pas déposé l’argent.'},
    {colonnes:['Opération','État'],lignes:[['Carte','Activée'],['Code','Inchangé']],choix:['Tu n’as pas activé ta carte.','Tu n’as pas changé ton code.'],reponse:'Tu n’as pas changé ton code.'},
    {colonnes:['Opération','État'],lignes:[['Facture de téléphone','Payée'],['Facture d’eau','Non payée']],choix:['Vous n’avez pas payé l’eau.','Vous n’avez pas payé le téléphone.'],reponse:'Vous n’avez pas payé l’eau.'},
    {colonnes:['Opération','État'],lignes:[['Compte privé','Ouvert'],['Compte épargne','Ouverture annulée']],choix:['Elle n’a pas ouvert le compte privé.','Elle n’a pas ouvert le compte épargne.'],reponse:'Elle n’a pas ouvert le compte épargne.'},
  ]},
  2132:{format:'billet',consigne:'Le reçu contredit la déclaration. Réécrivez la phrase au passé composé avec « ne … pas » ou « n’ … pas ».',cas:[
    texte('Retrait annulé\nJ’ai retiré 50 francs.','Je n’ai pas retiré 50 francs.'),
    texte('Paiement refusé\nNous avons payé la facture.','Nous n’avons pas payé la facture.'),
    texte('Demande de carte annulée\nVous avez commandé la carte.','Vous n’avez pas commandé la carte.'),
    texte('Dépôt impossible\nTu as déposé les billets au guichet.','Tu n’as pas déposé les billets au guichet.'),
    texte('Virement annulé\nIls ont envoyé les 120 francs.','Ils n’ont pas envoyé les 120 francs.'),
    texte('Aucun reçu imprimé\nLa conseillère a imprimé le reçu.','La conseillère n’a pas imprimé le reçu.'),
  ]},
  2133:{format:'ordre',consigne:'Remettez les groupes dans l’ordre pour écrire un message négatif. Placez « n’ » juste avant l’auxiliaire.',cas:[
    ordre(['pas','le virement.','Nous','effectué','n’','avons'],'Nous n’avons pas effectué le virement.'),
    ordre(['ai','le code.','n’','Je','oublié','pas'],'Je n’ai pas oublié le code.'),
    ordre(['rendu','pas','la carte.','Le distributeur','n’','a'],'Le distributeur n’a pas rendu la carte.'),
    ordre(['avez','n’','signé','pas','Vous','votre formulaire ?'],'Vous n’avez pas signé votre formulaire ?'),
    ordre(['leur compte.','fermé','ont','Les clients','pas','n’'],'Les clients n’ont pas fermé leur compte.'),
    ordre(['Tu','vu','le reçu.','pas','n’','as'],'Tu n’as pas vu le reçu.'),
  ]},
  2134:{format:'message',quantite:1,ouvert:true,consigne:'Écrivez à votre conseiller avec « je ». Donnez les deux résultats au passé composé, une phrase affirmative et une phrase négative.',cas:[
    texte('Virement effectué • retrait annulé\nUtilisez effectuer et retirer.','J’ai effectué le virement. Je n’ai pas retiré d’argent.'),
    texte('Carte reçue • code non reçu\nUtilisez recevoir deux fois.','J’ai reçu ma carte. Je n’ai pas reçu mon code.'),
    texte('Formulaire signé • document non envoyé\nUtilisez signer et envoyer.','J’ai signé le formulaire. Je n’ai pas envoyé le document.'),
    texte('Facture de téléphone impayée • loyer versé\nUtilisez payer et verser.','Je n’ai pas payé la facture de téléphone. J’ai versé le loyer.'),
    texte('Compte ouvert • carte non commandée\nUtilisez ouvrir et commander.','J’ai ouvert le compte. Je n’ai pas commandé de carte.'),
  ]},

  // A2.4.4 · Choisir un abonnement de téléphone
  2141:{format:'message',quantite:2,consigne:'Numérotez les trois messages du premier au dernier. Notez leurs lettres dans l’ordre chronologique.',cas:[
    {cartes:['A · 14 h\nJ’ai activé ma carte SIM.','B · 9 h\nJ’ai lu les offres.','C · 10 h\nJ’ai choisi mon forfait.'],reponse:'1 B • 2 C • 3 A'},
    {cartes:['A · 12 h\nJ’ai payé la facture.','B · 15 h\nJ’ai vérifié le reçu.','C · 11 h\nJ’ai ouvert le courrier.'],reponse:'1 C • 2 A • 3 B'},
    {cartes:['A · Lundi\nJ’ai comparé les prix.','B · Jeudi\nJ’ai reçu ma carte.','C · Mardi\nJ’ai signé en magasin.'],reponse:'1 A • 2 C • 3 B'},
    {cartes:['A · 18 h 45\nJ’ai appelé le magasin.','B · 18 h 30\nJ’ai essayé le téléphone.','C · 19 h\nJ’ai changé le câble.'],reponse:'1 B • 2 A • 3 C'},
  ]},
  2142:{format:'relier',quantite:2,consigne:'Reliez chaque confirmation reçue à la phrase qui raconte votre démarche au passé composé.',cas:[
    relier(['Forfait sélectionné','J’ai choisi le forfait.'],['Facture réglée','J’ai payé la facture.']),
    relier(['Contrat avec ma signature','J’ai signé le contrat.'],['Nouvelle carte en service','J’ai activé ma carte SIM.']),
    relier(['Prix comparés en magasin','J’ai comparé les offres.'],['Ancien abonnement arrêté','J’ai quitté mon ancien forfait.']),
    relier(['Recharge de 20 CHF achetée','J’ai acheté du crédit.'],['Numéro identique après le changement','J’ai gardé mon numéro.']),
    relier(['Copie de la carte envoyée','J’ai envoyé le justificatif.'],['Rendez-vous confirmé pour vendredi','J’ai pris rendez-vous.']),
  ]},
  2143:{format:'frise',quantite:1,ouvert:true,consigne:'Racontez les trois étapes avec « je » au passé composé. Commencez par « D’abord », continuez avec « Puis » et terminez par « Enfin ».',cas:[
    texte('9 h • lire les offres\n10 h • choisir le forfait\n14 h • activer la carte SIM','D’abord, j’ai lu les offres. Puis j’ai choisi le forfait. Enfin, j’ai activé la carte SIM.'),
    texte('Lundi • comparer les prix\nMardi • appeler le magasin\nSamedi • signer le contrat','D’abord, j’ai comparé les prix. Puis j’ai appelé le magasin. Enfin, j’ai signé le contrat.'),
    texte('8 h • recevoir la facture\n8 h 30 • vérifier la somme\n9 h • payer par carte','D’abord, j’ai reçu la facture. Puis j’ai vérifié la somme. Enfin, j’ai payé par carte.'),
    texte('12 h • montrer la carte d’identité\n12 h 10 • demander le transfert du numéro\n16 h • tester la ligne','D’abord, j’ai montré ma carte d’identité. Puis j’ai demandé le transfert de mon numéro. Enfin, j’ai testé la ligne.'),
  ]},
  2144:{format:'note',quantite:1,ouvert:true,consigne:'Rédigez la note de dépannage au passé composé. Gardez le sujet et utilisez « D’abord » puis « Ensuite ».',cas:[
    texte('Nous\n15 h • redémarrer le téléphone\n15 h 05 • tester la connexion','D’abord, nous avons redémarré le téléphone. Ensuite, nous avons testé la connexion.'),
    texte('Le technicien\n10 h • retirer la carte SIM\n10 h 10 • installer la nouvelle carte','D’abord, le technicien a retiré la carte SIM. Ensuite, il a installé la nouvelle carte.'),
    texte('Vous\n8 h • vérifier le câble\n8 h 15 • changer le chargeur','D’abord, vous avez vérifié le câble. Ensuite, vous avez changé le chargeur.'),
    texte('Les clientes\n17 h • activer les données mobiles\n17 h 05 • ouvrir une page web','D’abord, les clientes ont activé les données mobiles. Ensuite, elles ont ouvert une page web.'),
  ]},

// A2.5.1 · Le reportage au marché
  2151:{format:'relier',quantite:1,consigne:'Observez les deux étapes du reportage. Reliez chaque image à la phrase qui raconte le déplacement.',cas:[
    {photos:[mot('radio','Une radio.','Léa quitte la radio.'),mot('marche','Un marché.','Elle rejoint le marché.')],...relier(['A','Elle est partie de la radio.'],['B','Elle est arrivée au marché.'])},
    {photos:[mot('fontaine','Une fontaine.','Hugo rejoint la fontaine.'),mot('boulangerie','Une boulangerie.','Il entre chez le boulanger.')],...relier(['A','Il est arrivé à la fontaine.'],['B','Il est entré dans la boulangerie.'])},
    {photos:[mot('mairie','Une mairie.','Nora quitte la mairie.'),mot('gare','Une gare.','Elle rejoint le quai.')],...relier(['A','Elle est partie de la mairie.'],['B','Elle est arrivée à la gare.'])},
    {photos:[mot('marche','Un stand de marché.','Le photographe sort du marché.'),mot('parc','Un parc.','Il rejoint les musiciens au parc.')],...relier(['A','Il est sorti du marché.'],['B','Il est allé au parc.'])},
  ]},
  2152:{format:'choix',consigne:'Lisez le badge. Entourez le participe passé qui convient à la personne.',cas:[
    {titre:'Hugo • il • photographe',...forme('Hugo est … au marché.',['venu','venue'],0)},
    {titre:'Léa • elle • journaliste',...forme('Léa est … au stand de fromages.',['allé','allée'],1)},
    {titre:'Maya • elle • vendeuse',...forme('Maya est … la première au marché.',['arrivée','arrivé'],0)},
    {titre:'Ali • il • boulanger',...forme('Ali est … avant la fin du reportage.',['partie','parti'],1)},
    {titre:'Inès • elle • cliente',...forme('Inès est … acheter des pommes.',['venu','venue'],1)},
    {titre:'Paul • il • technicien',...forme('Paul est … à la radio avec le micro.',['retourné','retournée'],0)},
    {titre:'Zoé • elle • photographe',...forme('Zoé est … avec sa caméra.',['partie','parti'],0)},
    {titre:'Max • il • producteur',...forme('Max est … au studio à midi.',['arrivée','arrivé'],1)},
  ]},
  2153:{format:'photo',quantite:2,consigne:'Légendez l’image au passé composé. Nommez la personne, indiquez le déplacement et précisez l’heure.',cas:[
    {...mot('marche','Un stand de fruits et légumes.'),...texte('8 h • Léa (elle) • arriver au marché','Léa est arrivée au marché à 8 h.')},
    {...mot('photographie','Un photographe en action.'),...texte('9 h 15 • Sami (il) • venir prendre des photos','Sami est venu prendre des photos à 9 h 15.')},
    {...mot('boulangerie','Une boulangerie.'),...texte('7 h 30 • la boulangère (elle) • partir de la boulangerie','La boulangère est partie de la boulangerie à 7 h 30.')},
    {...mot('fontaine','Une fontaine en pierre.'),...texte('10 h • Karim (il) • aller à la fontaine','Karim est allé à la fontaine à 10 h.')},
    {...mot('journaliste','Une journaliste avec son micro près de la caméra.'),...texte('12 h • Nora (elle) • venir pour le journal','Nora est venue pour le journal à 12 h.')},
  ]},
  2154:{format:'production',quantite:1,ouvert:true,consigne:'À la radio, annoncez les deux déplacements du reportage au passé composé. Respectez les verbes de la fiche.',cas:[
    texte('Léa (elle) • aller au marché\nPaul (il) • partir du studio','Léa est allée au marché. Paul est parti du studio.'),
    texte('Le marchand (il) • arriver avant 7 h\nLa journaliste (elle) • venir à l’ouverture','Le marchand est arrivé avant 7 h. La journaliste est venue à l’ouverture.'),
    texte('Chloé (elle) • partir avec la caméra\nLouis (il) • aller au stand des fleurs','Chloé est partie avec la caméra. Louis est allé au stand des fleurs.'),
    texte('La cliente (elle) • arriver près de la fontaine\nLe photographe (il) • venir avec son appareil','La cliente est arrivée près de la fontaine. Le photographe est venu avec son appareil.'),
  ]},

  // A2.5.2 · L’exposition déplacée
  2161:{format:'panneau',quantite:2,consigne:'Lisez le changement de programme. Cochez la légende où le participe passé s’accorde avec le sujet.',cas:[
    choix('Salle 3 • les visiteuses sont déjà sur place.',['Elles sont arrivés en salle 3.','Elles sont arrivées en salle 3.'],1,'« Elles » demande le féminin pluriel.'),
    choix('Château • les visiteurs ont quitté la gare.',['Ils sont partis de la gare.','Ils sont parties de la gare.'],0,'« Ils » demande le masculin pluriel.'),
    choix('Galerie • le groupe est maintenant devant les photos.',['Le groupe est entrés dans la galerie.','Le groupe est entré dans la galerie.'],1,'Le nom « groupe » est au singulier.'),
    choix('Bibliothèque • les deux artistes, Ana et Ève, sont ici.',['Elles sont venues à la bibliothèque.','Elles sont venue à la bibliothèque.'],0,'Les deux artistes sont des femmes.'),
    choix('Musée • Milo (il) et Zoé (elle) y sont ensemble.',['Milo et Zoé sont allées au musée.','Milo et Zoé sont allés au musée.'],1,'Milo et Zoé forment un groupe mixte.'),
  ]},
  2162:{format:'tableau',quantite:2,consigne:'Suivez les deux itinéraires. Écrivez deux phrases avec « aller » au passé composé. Gardez les sujets indiqués.',cas:[
    {colonnes:['Groupe','Destination'],lignes:[['Les visiteurs (ils)','La galerie'],['Les visiteuses (elles)','Le château']],reponse:'Les visiteurs sont allés à la galerie. Les visiteuses sont allées au château.'},
    {colonnes:['Groupe','Destination'],lignes:[['Les élèves (elles)','La bibliothèque'],['Les professeurs (ils)','Le musée']],reponse:'Les élèves sont allées à la bibliothèque. Les professeurs sont allés au musée.'},
    {colonnes:['Groupe','Destination'],lignes:[['Le groupe (il)','La gare'],['Les guides (elles)','L’exposition']],reponse:'Le groupe est allé à la gare. Les guides sont allées à l’exposition.'},
    {colonnes:['Groupe','Destination'],lignes:[['Tom et Lina (ils)','Le parc'],['Iris et Sara (elles)','La fontaine']],reponse:'Tom et Lina sont allés au parc. Iris et Sara sont allées à la fontaine.'},
  ]},
  2163:{format:'photo',quantite:2,consigne:'La deuxième visiteuse accompagne la première. Réécrivez la phrase avec les deux prénoms et accordez le participe passé.',cas:[
    {photos:[{...image('grammaire/fle/famille/ines','Portrait d’Inès.'),legende:'Inès'},{...image('grammaire/fle/famille/ana','Portrait d’Ana.'),legende:'Ana'}],...texte('Inès est partie du musée.','Inès et Ana sont parties du musée.')},
    {photos:[{...image('grammaire/fle/famille/emma','Portrait d’Emma.'),legende:'Emma'},{...image('grammaire/fle/famille/nina','Portrait de Nina.'),legende:'Nina'}],...texte('Emma est entrée dans la galerie.','Emma et Nina sont entrées dans la galerie.')},
    {photos:[{...image('grammaire/fle/famille/claire','Portrait de Claire.'),legende:'Claire'},{...image('grammaire/fle/famille/mila','Portrait de Mila.'),legende:'Mila'}],...texte('Claire est venue pour les photos.','Claire et Mila sont venues pour les photos.')},
    {photos:[{...image('grammaire/fle/famille/nina','Portrait de Nina.'),legende:'Nina'},{...image('grammaire/fle/famille/ines','Portrait d’Inès.'),legende:'Inès'}],...texte('Nina est arrivée au château.','Nina et Inès sont arrivées au château.')},
  ]},
  2164:{format:'corriger',quantite:2,consigne:'Corrigez les deux erreurs d’accord dans la note du guide. Recopiez les phrases au passé composé.',cas:[
    texte('Les visiteuses sont entrés dans la salle. Le groupe est arrivés à midi.','Les visiteuses sont entrées dans la salle. Le groupe est arrivé à midi.'),
    texte('Les deux guides, Jean et Paul, sont parties. La classe est resté au musée.','Les deux guides, Jean et Paul, sont partis. La classe est restée au musée.'),
    texte('Ana et Inès sont allé à la bibliothèque. Les visiteurs sont revenu en tram.','Ana et Inès sont allées à la bibliothèque. Les visiteurs sont revenus en tram.'),
    texte('Le gardien est arrivée. Les deux photographes, Sara et Zoé, sont entrés ensemble.','Le gardien est arrivé. Les deux photographes, Sara et Zoé, sont entrées ensemble.'),
    texte('Une famille est venus voir les statues. Les enfants sont monté au premier étage.','Une famille est venue voir les statues. Les enfants sont montés au premier étage.'),
  ]},

// A2.6.1 · Pique-nique entre amis
  2171:{format:'dialogue',consigne:'Soulignez la proposition de sortie et recopiez-la. Indiquez qui invite qui.',cas:[
    texte('Inès — Ça te dit de faire un pique-nique ?\nTom — Oui, où ça ?','Inès invite Tom. Ça te dit de faire un pique-nique ?'),
    texte('Nora — Tu es libre dimanche ?\nPaul — Oui ! Ça te dit de manger près du pont ?','Paul invite Nora. Ça te dit de manger près du pont ?'),
    texte('Léo — Sara, Zoé, ça vous dit de venir au barbecue ?\nSara et Zoé — Oui, on apporte du jus.','Léo invite Sara et Zoé. Ça vous dit de venir au barbecue ?'),
    texte('Sami — Le parc est ouvert ?\nMia — Oui. Ça te dit d’y goûter avec moi ?','Mia invite Sami. Ça te dit d’y goûter avec moi ?'),
    texte('Éva et Ali — Qu’est-ce que tu fais demain ?\nNoé — Ça vous dit de passer la journée à la rivière ?','Noé invite Éva et Ali. Ça vous dit de passer la journée à la rivière ?'),
  ]},
  2172:{format:'message',consigne:'Complétez chaque invitation avec « de » ou « d’ » devant l’infinitif.',cas:[
    trous('Ça te dit …apporter le panier ?\nÇa te dit … venir au pont ?','d’ | de'),
    trous('Ça vous dit … manger au parc ?\nÇa vous dit …acheter le pain ?','de | d’'),
    trous('Ça te dit …organiser le goûter ?\nÇa te dit …inviter la voisine ?','d’ | d’'),
    trous('Ça vous dit … faire une salade ?\nÇa vous dit … partager le gâteau ?','de | de'),
    trous('Ça te dit …essayer ma limonade ?\nÇa te dit … goûter le fromage ?','d’ | de'),
    trous('Ça vous dit … venir sur ma terrasse ?\nÇa vous dit …installer le barbecue ?','de | d’'),
  ]},
  2173:{format:'photo',quantite:2,consigne:'Demandez à votre ami Sami d’apporter ce que vous voyez. Commencez par « Tu peux ».',ouvert:true,cas:[
    {...image('vocabulaire/cuisine/nappe','Une nappe à carreaux rouges et blancs.'),reponse:'Tu peux apporter la nappe ?'},
    {...mot('panier','Un panier en osier.'),reponse:'Tu peux apporter le panier ?'},
    {...mot('couverture','Une couverture pliée.'),reponse:'Tu peux apporter la couverture ?'},
    {...mot('gateau','Un gâteau aux fruits.'),reponse:'Tu peux apporter le gâteau ?'},
    {...mot('jus-dorange','Un verre de jus d’orange et une orange.'),reponse:'Tu peux apporter du jus d’orange ?'},
    {...mot('limonade','Une bouteille de limonade et un verre.'),reponse:'Tu peux apporter de la limonade ?'},
  ]},
  2174:{format:'transformer',consigne:'Adressez la même demande à deux amis. Commencez par « Vous pouvez ». Adaptez les autres mots si nécessaire.',cas:[
    texte('Tu peux apporter les sandwichs ?','Vous pouvez apporter les sandwichs ?'),
    texte('Tu peux installer la table près du pont ?','Vous pouvez installer la table près du pont ?'),
    texte('Tu peux me rejoindre au parc ?','Vous pouvez me rejoindre au parc ?'),
    texte('Tu peux prendre ton panier ?','Vous pouvez prendre votre panier ?'),
    texte('Tu peux préparer ta salade de pâtes ?','Vous pouvez préparer votre salade de pâtes ?'),
    texte('Tu peux mettre tes verres dans le sac ?','Vous pouvez mettre vos verres dans le sac ?'),
    texte('Tu peux prévenir les voisins du changement ?','Vous pouvez prévenir les voisins du changement ?'),
    texte('Tu peux garder une place sur la terrasse ?','Vous pouvez garder une place sur la terrasse ?'),
  ]},
  2175:{format:'message',ouvert:true,quantite:1,consigne:'Invitez une amie avec « Ça te dit ». Fixez le rendez-vous en précisant le jour, l’heure et le lieu.',cas:[
    texte('Pique-nique • dimanche • midi • près du pont','Ça te dit de faire un pique-nique dimanche ? Rendez-vous à midi près du pont.'),
    texte('Goûter • mercredi • 16 h • entrée du parc','Ça te dit de goûter ensemble mercredi ? On se retrouve à 16 h à l’entrée du parc.'),
    texte('Barbecue • vendredi • 19 h • terrasse de Léa','Ça te dit de venir au barbecue vendredi ? Je t’attends à 19 h sur la terrasse de Léa.'),
    texte('Promenade • samedi • 10 h • au bord de la rivière','Ça te dit de faire une promenade samedi ? Retrouvons-nous à 10 h au bord de la rivière.'),
  ]},

  // A2.6.2 · Répondre au comité
  2181:{format:'panneau',quantite:2,consigne:'Lisez l’avis du comité. Choisissez la question qui porte sur l’information manquante.',cas:[
    choix('Fête du quartier • samedi au parc',['Quel jour a lieu la fête ?','À quelle heure la fête commence-t-elle ?'],1,'Le jour et le lieu sont déjà indiqués.'),
    choix('Repas des voisins • dimanche à midi • entrée libre',['Où le repas aura-t-il lieu ?','Combien coûte l’entrée ?'],0,'L’entrée est gratuite. Le lieu manque.'),
    choix('Atelier citronnade • salle du comité • adultes uniquement',['Les enfants peuvent-ils venir ?','Quelle est la date de l’atelier ?'],1,'Seuls les adultes sont invités.'),
    choix('Bal du samedi • 20 h • terrasse • annulé en cas de pluie',['Faut-il réserver une place ?','Le bal est-il maintenu sous la pluie ?'],0,'L’avis ne parle pas de réservation.'),
    choix('Goûter • parc des Lilas • chacun apporte un gâteau • boissons fournies',['Faut-il apporter une boisson ?','À qui dois-je confirmer ma venue ?'],1,'Le comité fournit les boissons.'),
  ]},
  2182:{format:'transformer',consigne:'Adressez la demande à la responsable du comité. Vouvoyez-la et commencez par « Est-ce que ».',cas:[
    texte('Tu peux réserver une place ?','Est-ce que vous pouvez réserver une place ?'),
    texte('Tu peux me donner l’adresse du jardin ?','Est-ce que vous pouvez me donner l’adresse du jardin ?'),
    texte('Tu peux confirmer ton horaire ?','Est-ce que vous pouvez confirmer votre horaire ?'),
    texte('Tu peux m’envoyer le menu ?','Est-ce que vous pouvez m’envoyer le menu ?'),
    texte('Tu peux ajouter mon fils à ta liste ?','Est-ce que vous pouvez ajouter mon fils à votre liste ?'),
    texte('Tu peux garder deux chaises près de la porte ?','Est-ce que vous pouvez garder deux chaises près de la porte ?'),
  ]},
  2183:{format:'courriel',quantite:2,consigne:'Relisez le courriel au comité et corrigez le verbe pouvoir. Gardez le vouvoiement.',cas:[
    texte('Madame, est-ce que vous peux confirmer mon inscription ?','Madame, est-ce que vous pouvez confirmer mon inscription ?'),
    texte('Bonjour, est-ce que vous peut nous envoyer le programme ?','Bonjour, est-ce que vous pouvez nous envoyer le programme ?'),
    texte('Monsieur, est-ce que vous pouvons nous indiquer l’accès pour les poussettes ?','Monsieur, est-ce que vous pouvez nous indiquer l’accès pour les poussettes ?'),
    texte('Bonjour Madame, est-ce que vous peuvent préciser le prix du repas ?','Bonjour Madame, est-ce que vous pouvez préciser le prix du repas ?'),
    texte('Bonjour, peut-vous me dire où déposer les gâteaux ?','Bonjour, pouvez-vous me dire où déposer les gâteaux ?'),
    texte('Monsieur, peux-vous garder une table pour notre groupe ?','Monsieur, pouvez-vous garder une table pour notre groupe ?'),
  ]},
  2184:{format:'courriel',ouvert:true,quantite:1,consigne:'Avant de confirmer votre présence, posez une question polie au comité avec « vous ». Demandez le renseignement qui vous manque.',cas:[
    texte('Objet • Barbecue du comité\nVous voulez venir avec votre fils. L’invitation ne parle pas des enfants.','Bonjour, pouvez-vous me dire si les enfants peuvent venir au barbecue ?'),
    texte('Objet • Goûter dans le jardin\nOn annonce de la pluie. Vous cherchez le lieu de secours.','Bonjour, est-ce que vous pouvez me dire où aura lieu le goûter en cas de pluie ?'),
    texte('Objet • Repas du dimanche\nVous ne mangez pas de viande et souhaitez connaître le menu.','Bonjour, pouvez-vous me dire si un plat sans viande est prévu ?'),
    texte('Objet • Soirée du comité\nVotre train arrive tard. Vous souhaitez entrer après 20 h.','Bonjour, pourriez-vous me confirmer que je peux entrer après 20 h ?'),
    texte('Objet • Fête des voisins\nVous voulez venir en fauteuil roulant. L’entrée du parc a des marches.','Bonjour, pouvez-vous m’indiquer une entrée accessible en fauteuil roulant ?'),
  ]},

// A2.7.1 · Premiers pas de salsa
  2191:{format:'annonces',consigne:'Lisez les deux phrases de chaque paire. Soulignez le lieu repris par « y » et recopiez-le avec sa préposition.',cas:[
    {cartes:['Le couple monte sur scène.','Il y danse la salsa.'],reponse:'sur scène'},
    {cartes:['Les élèves arrivent dans la salle de sport.','Ils y retrouvent leur professeur.'],reponse:'dans la salle de sport'},
    {cartes:['Je vais au parc après le travail.','J’y apprends de nouveaux pas.'],reponse:'au parc'},
    {cartes:['Tu entres dans les vestiaires.','Tu y changes de chaussures.'],reponse:'dans les vestiaires'},
    {cartes:['Nous allons à la fête du quartier.','Nous y écoutons le groupe de salsa.'],reponse:'à la fête du quartier'},
    {cartes:['Elle s’installe près de la scène.','Elle y attend ses amis.'],reponse:'près de la scène'},
  ]},
  2192:{format:'transformer',consigne:'Remplacez le lieu en gras par « y ». Réécrivez la phrase au présent.',cas:[
    texte('Nous apprenons les pas **dans la salle de danse**.','Nous y apprenons les pas.'),
    texte('Je danse **sur la scène**.','J’y danse.'),
    texte('Les élèves répètent **au parc**.','Les élèves y répètent.'),
    texte('Tu poses tes chaussures **dans le vestiaire**.','Tu y poses tes chaussures.'),
    texte('Vous allez **au concert de salsa**.','Vous y allez.'),
    texte('La chanteuse rejoint les musiciens **sur scène**.','La chanteuse y rejoint les musiciens.'),
    texte('On écoute la musique **dans la cour**.','On y écoute la musique.'),
    texte('Je retrouve mon partenaire **à l’entrée du studio**.','J’y retrouve mon partenaire.'),
  ]},
  2193:{format:'agenda',quantite:2,consigne:'Répondez pour le groupe d’après le programme. Utilisez « nous » et « y » avec le verbe de la question.',cas:[
    texte('Aujourd’hui • danse en salle uniquement\nVous dansez sur scène ?','Non, nous n’y dansons pas.'),
    texte('Vendredi • répétition au parc\nVendredi, vous répétez au parc ?','Oui, nous y répétons.'),
    texte('Ce soir • concert dans la cour uniquement\nVous jouez sur la terrasse ce soir ?','Non, nous n’y jouons pas.'),
    texte('Samedi • rendez-vous au studio à 10 h\nVous allez au studio samedi ?','Oui, nous y allons.'),
    texte('Pause • boissons au bar du théâtre uniquement\nVous prenez un verre au café de la gare ?','Non, nous n’y prenons pas de verre.'),
    texte('Après le cours • rangement des instruments dans la réserve\nVous rangez les instruments dans la réserve ?','Oui, nous y rangeons les instruments.'),
  ]},
  2194:{format:'photo',quantite:1,ouvert:true,consigne:'Présentez le lieu avec « Voici ». Décrivez ensuite les deux activités avec « on » et « y », sans répéter le lieu.',cas:[
    {...mot('danse','Deux personnes dansent la salsa.'),...texte('La salle de danse • écouter la musique • apprendre la salsa','Voici la salle de danse. On y écoute la musique et on y apprend la salsa.')},
    {...mot('scene','Une scène avec des rideaux rouges.'),...texte('La scène • répéter les pas • présenter le spectacle','Voici la scène. On y répète les pas et on y présente le spectacle.')},
    {...mot('parc','Un parc avec des arbres et un banc.'),...texte('Le parc • danser en été • rencontrer des amis','Voici le parc. On y danse en été et on y rencontre des amis.')},
    {...mot('terrasse','Deux tables sous un parasol.'),...texte('La terrasse • faire une pause • boire un jus','Voici la terrasse. On y fait une pause et on y boit un jus.')},
  ]},

  // A2.7.2 · Le café des langues
  2201:{format:'classer',quantite:2,consigne:'Classez les messages du café des langues. Notez la lettre de la rencontre passée, puis celle du projet.',cas:[
    {cartes:['A · Nous allons y discuter.','B · Nous y avons discuté.'],reponse:'Rencontre passée • B. Projet • A.'},
    {cartes:['A · J’y ai lu le journal.','B · Je vais y lire un magazine.'],reponse:'Rencontre passée • A. Projet • B.'},
    {cartes:['A · Elles vont y jouer aux cartes.','B · Elles y ont joué aux échecs.'],reponse:'Rencontre passée • B. Projet • A.'},
    {cartes:['A · Vous y avez parlé français.','B · Vous allez y parler italien.'],reponse:'Rencontre passée • A. Projet • B.'},
    {cartes:['A · Tu y as retrouvé tes amis.','B · Tu vas y rencontrer une étudiante.'],reponse:'Rencontre passée • A. Projet • B.'},
  ]},
  2202:{format:'transformer',consigne:'Remplacez le lieu en gras par « y ». Gardez le passé composé et le reste de la phrase.',cas:[
    texte('Tu as consulté le dictionnaire **à la bibliothèque**.','Tu y as consulté le dictionnaire.'),
    texte('J’ai bu une tasse de thé **au café des langues**.','J’y ai bu une tasse de thé.'),
    texte('Nous avons joué aux cartes **dans la grande salle**.','Nous y avons joué aux cartes.'),
    texte('Les étudiants ont préparé le débat **à la bibliothèque**.','Les étudiants y ont préparé le débat.'),
    texte('Vous avez lu un article **sur la terrasse**.','Vous y avez lu un article.'),
    texte('Emma a oublié son livre **au café**.','Emma y a oublié son livre.'),
    texte('Ils ont rangé les magazines **dans le placard**.','Ils y ont rangé les magazines.'),
    texte('J’ai entendu un poème **dans la cour**.','J’y ai entendu un poème.'),
  ]},
  2203:{format:'transformer',consigne:'Transformez chaque souvenir en projet au futur proche. Gardez « y » et placez-le devant l’infinitif.',cas:[
    texte('Nous y avons joué aux cartes.','Nous allons y jouer aux cartes.'),
    texte('J’y ai pris un café.','Je vais y prendre un café.'),
    texte('Vous y avez discuté du journal.','Vous allez y discuter du journal.'),
    texte('Lina y a présenté son pays.','Lina va y présenter son pays.'),
    texte('Tu y as écrit une histoire.','Tu vas y écrire une histoire.'),
    texte('Mes amis y ont rencontré le groupe.','Mes amis vont y rencontrer le groupe.'),
    texte('On y a lu une recette.','On va y lire une recette.'),
    texte('Les bénévoles y ont installé des tables.','Les bénévoles vont y installer des tables.'),
  ]},
  2204:{format:'dialogue',quantite:2,consigne:'Répondez oui aux deux questions avec « je » et « y ». Gardez le temps de chaque question.',cas:[
    texte('Hier, tu as lu au café ?\nDemain, tu vas lire au café ?','Oui, j’y ai lu. Oui, je vais y lire.'),
    texte('Tu as joué aux cartes à la bibliothèque ?\nTu vas retourner à la bibliothèque ?','Oui, j’y ai joué aux cartes. Oui, je vais y retourner.'),
    texte('Tu as bu un thé sur la terrasse ?\nTu vas manger sur la terrasse ?','Oui, j’y ai bu un thé. Oui, je vais y manger.'),
    texte('Tu as parlé français au club ?\nTu vas présenter ton livre au club ?','Oui, j’y ai parlé français. Oui, je vais y présenter mon livre.'),
    texte('Tu as cherché ton journal dans la salle ?\nTu vas retourner dans la salle ?','Oui, j’y ai cherché mon journal. Oui, je vais y retourner.'),
  ]},

  // A2.8.1 · Préparer la fête
  2211:{format:'relier',quantite:2,consigne:'Reliez chaque sujet à sa tâche. Repérez la terminaison du futur simple.',cas:[
    relier(['Nous','gonflerons les ballons.'],['Vous','préparerez le gâteau.'],['Elles','installeront le karaoké.']),
    relier(['Tu','décoreras la table.'],['Je','porterai les boissons.'],['La voisine','apportera des bougies.']),
    relier(['Les musiciens','joueront sur la terrasse.'],['Votre frère et vous','ouvrirez la salle.'],['Le cuisinier','préparera les salades.']),
    relier(['Léa et moi','placerons les chaises.'],['Les enfants','distribueront les invitations.'],['Tu','prendras les photos.']),
    relier(['Je','fermerai la porte.'],['Toi et tes amis','rangerez le jardin.'],['Nous','nettoierons la cuisine.']),
  ]},
  2212:{format:'agenda',consigne:'Ajoutez la terminaison du futur simple aux radicaux indiqués. Observez les sujets.',exemple:'Léa accrochera une guirlande.',cas:[
    trous('Tu préparer… les cadeaux.\nPaul et Sam ranger… les rubans.','as | ont'),
    trous('Nous installer… la table.\nVous apporter… la salade.','ons | ez'),
    trous('Je distribuer… les invitations.\nLa fête commencer… à 18 h.','ai | a'),
    trous('Les artistes jouer… du piano.\nTu chanter… avec eux.','ont | as'),
    trous('Vous décorer… la terrasse.\nJe gonfler… les ballons.','ez | ai'),
    trous('Le groupe répéter… sur scène.\nNous fermer… les fenêtres.','a | ons'),
    trous('Ma sœur et moi préparer… le jus.\nMes frères couper… les fruits.','ons | ont'),
    trous('La pluie arriver… ce soir.\nVous rentrer… les chaises.','a | ez'),
  ]},
  2213:{format:'transformer',quantite:2,consigne:'Pour le programme imprimé, passez les deux phrases du futur proche au futur simple. Gardez les sujets et les horaires.',cas:[
    texte('Nous allons décorer la salle.\nLe spectacle va commencer à 19 h.','Nous décorerons la salle. Le spectacle commencera à 19 h.'),
    texte('Tu vas présenter le groupe.\nLes musiciens vont jouer à 20 h.','Tu présenteras le groupe. Les musiciens joueront à 20 h.'),
    texte('Je vais ouvrir le jardin à midi.\nVous allez installer le barbecue.','J’ouvrirai le jardin à midi. Vous installerez le barbecue.'),
    texte('Les enfants vont accrocher les dessins.\nNora va prendre les photos.','Les enfants accrocheront les dessins. Nora prendra les photos.'),
    texte('Le repas va finir à 21 h.\nNous allons ranger les tables.','Le repas finira à 21 h. Nous rangerons les tables.'),
    texte('Vous allez accueillir les invités.\nLa chanteuse va arriver à 18 h.','Vous accueillerez les invités. La chanteuse arrivera à 18 h.'),
  ]},
  2214:{format:'message',quantite:2,consigne:'Préparez votre message vocal. Reformulez les deux annonces au futur proche sans changer les personnes.',cas:[
    texte('Je préparerai le dessert.\nVous apporterez les bougies.','Je vais préparer le dessert. Vous allez apporter les bougies.'),
    texte('Nous inviterons les voisins.\nTu confirmeras la date.','Nous allons inviter les voisins. Tu vas confirmer la date.'),
    texte('Léa jouera du violon.\nSes amis chanteront.','Léa va jouer du violon. Ses amis vont chanter.'),
    texte('Vous fermerez la porte.\nJe vérifierai les fenêtres.','Vous allez fermer la porte. Je vais vérifier les fenêtres.'),
    texte('Les bénévoles serviront le thé.\nOn partagera le gâteau.','Les bénévoles vont servir le thé. On va partager le gâteau.'),
    texte('Tu prépareras la terrasse.\nNous déplacerons le piano.','Tu vas préparer la terrasse. Nous allons déplacer le piano.'),
  ]},

  // A2.8.2 · Réserver une salle
  2221:{format:'relier',quantite:1,consigne:'Comparez les deux devis. Reliez chaque devis à la promesse correspondante au futur simple.',cas:[
    {cartes:['A · Salle avec terrasse','B · Salle avec vestiaire'],...relier(['Devis A','La terrasse sera ouverte.'],['Devis B','Vous aurez un vestiaire.'])},
    {cartes:['A · Tables et chaises pour trente personnes','B · Scène et micro sans mobilier'],...relier(['Devis A','Trente invités auront une place assise.'],['Devis B','La scène sera équipée d’un micro.'])},
    {cartes:['A · Cuisine libre pour votre équipe','B · Repas préparé par le traiteur'],...relier(['Devis A','Vous ferez le repas vous-mêmes.'],['Devis B','Le traiteur fera le repas.'])},
    {cartes:['A · Clé remise vendredi','B · Salle accessible seulement dimanche'],...relier(['Devis A','Vous aurez la clé avant le week-end.'],['Devis B','La salle sera libre dimanche seulement.'])},
  ]},
  2222:{format:'formulaire',quantite:2,consigne:'Complétez les trois lignes du contrat avec les verbes entre parenthèses au futur simple.',cas:[
    trous('Nous … vingt chaises (avoir).\nLa salle … libre (être).\nLe traiteur … le repas (faire).','aurons | sera | fera'),
    trous('Vous … la clé vendredi (avoir).\nLes portes … ouvertes (être).\nNous … le ménage (faire).','aurez | seront | ferons'),
    trous('Je … la réservation (faire).\nTu … le reçu (avoir).\nNous … trente (être).','ferai | auras | serons'),
    trous('Les invités … des verres (avoir).\nVous … à l’abri (être).\nLes enfants … un spectacle (faire).','auront | serez | feront'),
    trous('Tu … responsable du matériel (être).\nJe … les clés (avoir).\nVous … les achats (faire).','seras | aurai | ferez'),
    trous('Le groupe … une scène (avoir).\nTu … la décoration (faire).\nJe … à l’accueil (être).','aura | feras | serai'),
  ]},
  2223:{format:'transformer',consigne:'Les deux bénévoles parlent ensemble. Commencez par « Nous » et conjuguez les deux verbes au futur simple.',cas:[
    texte('Je ferai la réservation et j’aurai les clés.','Nous ferons la réservation et nous aurons les clés.'),
    texte('Je serai à l’accueil et je ferai les inscriptions.','Nous serons à l’accueil et nous ferons les inscriptions.'),
    texte('J’aurai la liste et je serai près de la porte.','Nous aurons la liste et nous serons près de la porte.'),
    texte('Je ferai le ménage et je serai sur place à midi.','Nous ferons le ménage et nous serons sur place à midi.'),
    texte('Je serai dans la cuisine et j’aurai les verres.','Nous serons dans la cuisine et nous aurons les verres.'),
    texte('J’aurai le reçu et je ferai une copie.','Nous aurons le reçu et nous ferons une copie.'),
  ]},
  2224:{format:'production',quantite:1,ouvert:true,consigne:'Le devis est accepté. Annoncez au groupe les deux informations utiles avec « être » et « avoir » au futur simple.',cas:[
    texte('Samedi • terrasse fermée • un micro pour le groupe','Samedi, la terrasse sera fermée. Nous aurons un micro.'),
    texte('Vendredi • cuisine disponible • trente verres pour les invités','Vendredi, la cuisine sera disponible. Les invités auront trente verres.'),
    texte('Dimanche • tables déjà installées • une clé par bénévole','Dimanche, les tables seront déjà installées. Chaque bénévole aura une clé.'),
    texte('Après 18 h • scène libre • deux instruments pour les enfants','Après 18 h, la scène sera libre. Les enfants auront deux instruments.'),
    texte('Dès midi • vestiaire ouvert • un casier par personne','Dès midi, le vestiaire sera ouvert. Chaque personne aura un casier.'),
  ]},
}
