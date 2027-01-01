import lexique from '../../dossier/banques.json'
import type { BanquesA2, CasA2 } from './types'

// Chaque ligne est un cas autonome. L’ordre des étiquettes et les données d’un
// tableau ou d’un récit font partie de l’énoncé, même après un nouveau tirage.
function phrases(lignes:[string,string][]):CasA2[] {
  return lignes.map(([phrase,reponse])=>({phrase,reponse}))
}
function textes(lignes:[string,string][]):CasA2[] {
  return lignes.map(([support,reponse])=>({support,reponse}))
}

type AtelierPhoto='poterieA2'|'a2-l12'|'a2-l14'|'collecteA2'|'saladeA2'|'sentierA2'|'a2-l16'|'a2-l06'|'salsaA2'
function photo(unite:AtelierPhoto,mot:string,legende=mot){
  const objet=lexique[unite].find(carte=>carte.word===mot)!
  return {image:objet.image,alt:mot,legende}
}
function photos(unite:AtelierPhoto,...mots:string[]){
  return mots.map(mot=>photo(unite,mot))
}

export const suite:BanquesA2={
  // A2.9 · Une vente à la kermesse
  2231:{
    format:'etiquette',quantite:2,
    consigne:'Lisez la demande. Soulignez le type de livre et la partie qui le précise. Écrivez la lettre du bon article.',
    cas:[
      {support:'Je prends le roman qui coûte 5 francs.',cartes:['A · Roman, 5 francs','B · Atlas, 5 francs','C · Roman, 8 francs'],reponse:'A',explication:'Roman + qui coûte 5 francs.'},
      {support:'Je voudrais la bande dessinée que la librairie offre.',cartes:['A · Bande dessinée, 6 francs','B · Roman offert par la librairie','C · Bande dessinée offerte par la librairie'],reponse:'C',explication:'Bande dessinée + que la librairie offre.'},
      {support:'Je cherche le recueil qui contient des chansons.',cartes:['A · Recueil de poèmes','B · Recueil de chansons','C · Bande dessinée sur une chanteuse'],reponse:'B',explication:'Recueil + qui contient des chansons.'},
      {support:'Je récupère le dictionnaire que la classe a réservé.',cartes:['A · Dictionnaire réservé par la classe','B · Atlas réservé par la classe','C · Dictionnaire en vente libre'],reponse:'A',explication:'Dictionnaire + que la classe a réservé.'},
      {support:'Je choisis l’atlas qui montre les montagnes.',cartes:['A · Guide de montagne','B · Atlas des mers','C · Atlas des montagnes'],reponse:'C',explication:'Atlas + qui montre les montagnes.'},
    ],
  },
  2232:{
    format:'trous',consigne:'Au stand de livres, complétez la phrase avec « qui » ou « que ». Une forme peut servir deux fois.',
    cas:phrases([
      ['Le roman … coûte cinq francs est le roman … je cherche.','qui | que'],
      ['Le livre … tu poses à la caisse est celui … manque dans mon sac.','que | qui'],
      ['Voici la couverture … Max dessine pour le recueil … nous vendons.','que | que'],
      ['La libraire … tient le stand cherche un atlas … montre la Suisse.','qui | qui'],
      ['Le marque-page … dépasse du livre indique la page … tu dois lire.','qui | que'],
      ['Les journaux … la classe donne remplacent ceux … vous avez perdus.','que | que'],
      ['La bande dessinée … fait rire les enfants est celle … Léa conseille.','qui | que'],
      ['Les bénévoles … rangent les livres ferment la caisse … reste sur place.','qui | qui'],
      ['La personne … je vois près du stand est celle … organise la kermesse.','que | qui'],
      ['La caisse … vous portez contient les romans … nous gardons.','que | que'],
    ]),
  },
  2233:{
    format:'transformer',consigne:'Gardez le début de la première phrase. Ajoutez la seconde avec « qui » ou « que » sans répéter le nom.',
    cas:textes([
      ['Voici un atlas. Le bénévole vend cet atlas.','Voici un atlas que le bénévole vend.'],
      ['Je cherche une encyclopédie. Cette encyclopédie parle des animaux.','Je cherche une encyclopédie qui parle des animaux.'],
      ['Nous présentons les journaux. Les élèves écrivent ces journaux.','Nous présentons les journaux que les élèves écrivent.'],
      ['Il reste un recueil. Ce recueil contient dix histoires.','Il reste un recueil qui contient dix histoires.'],
      ['Regarde la couverture. Ma sœur dessine cette couverture.','Regarde la couverture que ma sœur dessine.'],
      ['La classe ouvre un stand. Ce stand vend des romans policiers.','La classe ouvre un stand qui vend des romans policiers.'],
      ['Voici le titre. Vous avez demandé ce titre.','Voici le titre que vous avez demandé.'],
      ['J’achète une bande dessinée. Cette bande dessinée raconte un voyage.','J’achète une bande dessinée qui raconte un voyage.'],
    ]),
  },
  2234:{
    format:'production',ouvert:true,quantite:1,
    consigne:'Au stand, faites deviner le livre. Dans une seule phrase, donnez les deux indices avec « qui » et « que ».',
    cas:textes([
      ['Une bande dessinée coûte 4 francs. Vous la vendez à la kermesse.','C’est une bande dessinée qui coûte 4 francs et que je vends à la kermesse.'],
      ['La classe cherche un atlas. Il montre les lacs du pays.','C’est un atlas que la classe cherche et qui montre les lacs du pays.'],
      ['Un roman se passe en montagne. Le libraire le recommande aux enfants.','C’est un roman qui se passe en montagne et que le libraire recommande aux enfants.'],
      ['Vous gardez une encyclopédie pour la fin. Elle pèse deux kilos.','C’est une encyclopédie que je garde pour la fin et qui pèse deux kilos.'],
      ['Un recueil réunit les textes des élèves. Les parents le reçoivent en cadeau.','Voici un recueil qui réunit les textes des élèves et que les parents reçoivent en cadeau.'],
    ]),
  },

  // A2.9 · À la permanence des devoirs
  2241:{
    format:'relier',quantite:2,consigne:'Reliez chaque début à la fin qui convient. Vérifiez le sens de la phrase et le nombre du verbe.',
    cas:[
      {paires:[['L’élève','qui arrive demande de l’aide.'],['Les cahiers','que je range sont verts.']],reponse:'« L’élève » va avec « arrive ». « Les cahiers » va avec « sont verts ».'},
      {paires:[['Les crayons','qui roulent tombent par terre.'],['La bénévole','que tu connais explique la règle.']],reponse:'Les crayons tombent. La bénévole explique.'},
      {paires:[['Le cartable','qu’Inès ouvre contient deux trousses.'],['Les élèves','qui entrent saluent le tuteur.']],reponse:'Inès ouvre le cartable. Les élèves entrent.'},
      {paires:[['Les exercices','que vous terminez restent sur les tables.'],['Le tuteur','qui aide la classe lit à voix haute.']],reponse:'Les élèves terminent les exercices. Le tuteur aide la classe.'},
      {paires:[['La gomme','qui manque était dans la trousse.'],['Les brouillons','qu’ils utilisent sont sur le bureau.']],reponse:'La gomme manque. Ils utilisent plusieurs brouillons.'},
      {paires:[['Les bénévoles','qui arrivent préparent les tables.'],['La consigne','que je relis explique le travail.']],reponse:'Les bénévoles arrivent. Je relis la consigne.'},
    ],
  },
  2242:{
    format:'trous',consigne:'Complétez avec « qui », « que » ou « qu’ ». Si le mot suivant est entre parenthèses, écrivez aussi ce mot sur le trait.',
    cas:[
      {phrase:'Voici le crayon … roule. Voici l’élève … (elle) aide. Voici le cahier … tu lis.',reponse:'qui | qu’elle | que'},
      ...phrases([
        ['Voici le compas … je prête à la classe.','que'],
        ['C’est la bénévole … arrive avec le matériel.','qui'],
        ['Où est la règle … (Ali) cherche ?','qu’Ali'],
        ['Je vois les élèves … entrent dans la salle.','qui'],
        ['Lisez le mot … (on) écrit au tableau.','qu’on'],
        ['Voici les devoirs … nous préparons ensemble.','que'],
        ['Le cahier … (il) apporte contient ses exercices.','qu’il'],
        ['La craie … est sur la table est neuve.','qui'],
        ['Tu connais le tuteur … (elles) attendent ?','qu’elles'],
      ]),
    ],
  },
  2243:{
    format:'corriger',consigne:'Le bénévole a fait deux erreurs avec « qui » et « que ». Réécrivez la phrase corrigée.',
    cas:textes([
      ['Le bénévole qu’arrive apporte l’exercice que Inès prépare.','Le bénévole qui arrive apporte l’exercice qu’Inès prépare.'],
      ['La règle que il cherche est dans la trousse qu’est ouverte.','La règle qu’il cherche est dans la trousse qui est ouverte.'],
      ['Les élèves qu’entrent lisent la consigne que on montre.','Les élèves qui entrent lisent la consigne qu’on montre.'],
      ['Le cartable que elle porte contient un cahier qu’appartient à Max.','Le cartable qu’elle porte contient un cahier qui appartient à Max.'],
      ['Voici le tuteur que explique le calcul qui tu trouves difficile.','Voici le tuteur qui explique le calcul que tu trouves difficile.'],
      ['Les crayons qui je ramasse sont ceux que Alice utilise.','Les crayons que je ramasse sont ceux qu’Alice utilise.'],
    ]),
  },
  2244:{
    format:'billet',consigne:'Pour le bénévole suivant, transmettez les deux informations en une phrase. Commencez par « Voici ».',
    cas:textes([
      ['Voici l’exercice. Ali ne comprend pas cet exercice.','Voici l’exercice qu’Ali ne comprend pas.'],
      ['Voici une élève. Elle a besoin d’une règle.','Voici une élève qui a besoin d’une règle.'],
      ['Voici le tableau. Nous devons nettoyer le tableau.','Voici le tableau que nous devons nettoyer.'],
      ['Voici le brouillon. Il faut garder ce brouillon.','Voici le brouillon qu’il faut garder.'],
      ['Voici les devoirs. Ces devoirs demandent un compas.','Voici les devoirs qui demandent un compas.'],
      ['Voici une consigne. Emma ne sait pas lire cette consigne.','Voici une consigne qu’Emma ne sait pas lire.'],
    ]),
  },

  // A2.10 · La collecte de vêtements
  2251:{
    format:'note',quantite:2,consigne:'Lisez les deux notes. Soulignez le nom de la personne ou du groupe qui a pris les renseignements demandés.',
    cas:[
      {titre:'Qui a demandé les tailles ?',support:'Nora et Inès se sont renseignées sur les tailles des vestes.\nLéo a classé les pulls.',reponse:'Nora et Inès'},
      {titre:'Qui a demandé le lieu de la collecte ?',support:'Les voisins ont apporté deux sacs de pantalons.\nMaya s’est renseignée sur le lieu de la collecte.',reponse:'Maya'},
      {titre:'Qui a demandé les horaires ?',support:'Paul s’est renseigné sur les heures de dépôt.\nLes élèves se sont renseignés sur les vêtements acceptés.',reponse:'Paul'},
      {titre:'Qui a demandé où laisser les bottes ?',support:'Salomé a nettoyé les bottes.\nLes bénévoles du matin se sont renseignés sur l’endroit où déposer les bottes.',reponse:'Les bénévoles du matin'},
      {titre:'Qui a posé une question sur les étiquettes ?',support:'Les deux sœurs se sont renseignées sur le prix des étiquettes.\nLes vendeurs ont inscrit les prix sur les manteaux.',reponse:'Les deux sœurs'},
    ],
  },
  2252:{
    format:'trous',consigne:'Complétez le bilan de la collecte avec « se renseigner » au passé composé. Accordez le participe passé.',
    cas:phrases([
      ['Nora et Inès … sur les tailles des pantalons.','se sont renseignées'],
      ['La bénévole … sur la date de la collecte.','s’est renseignée'],
      ['Les voisins … sur le prix des vestes.','se sont renseignés'],
      ['Paul, tu … sur le nombre de bonnets ?','t’es renseigné'],
      ['Nous, les vendeuses, nous … sur le stock de pulls.','nous sommes renseignées'],
      ['Je suis Lina. Je … sur les vêtements pour enfants.','me suis renseignée'],
      ['Max et Ali, vous … sur les gants de ski ?','vous êtes renseignés'],
      ['Le responsable … sur les dons de manteaux.','s’est renseigné'],
      ['Toi, Clara, tu … sur le tri des jupes ?','t’es renseignée'],
      ['Léa et Zoé, vous … sur les couleurs des étiquettes ?','vous êtes renseignées'],
    ]),
  },
  2253:{
    format:'transformer',consigne:'Faites parler les personnes indiquées ensemble. Remplacez « ils » ou « elles » par « nous » et gardez le passé composé.',
    cas:[
      {titre:'Nora et Inès',support:'Elles se sont renseignées sur les manteaux.',reponse:'Nous nous sommes renseignées sur les manteaux.'},
      {titre:'Tom et sa sœur',support:'Ils se sont renseignés sur les dons de bottes.',reponse:'Nous nous sommes renseignés sur les dons de bottes.'},
      {titre:'Les deux vendeuses',support:'Elles se sont renseignées sur les prix des pulls.',reponse:'Nous nous sommes renseignées sur les prix des pulls.'},
      {titre:'Les garçons de la classe',support:'Ils se sont renseignés sur le lieu de la collecte.',reponse:'Nous nous sommes renseignés sur le lieu de la collecte.'},
      {titre:'Les deux voisines',support:'Elles se sont renseignées sur les écharpes sans étiquette.',reponse:'Nous nous sommes renseignées sur les écharpes sans étiquette.'},
      {titre:'Le père et la mère de Léo',support:'Ils se sont renseignés sur les vêtements pour enfants.',reponse:'Nous nous sommes renseignés sur les vêtements pour enfants.'},
    ],
  },
  2254:{
    format:'choix',quantite:2,consigne:'Choisissez le schéma qui correspond à la phrase. La flèche → indique qui prête à qui. La double flèche ↔ indique un prêt dans chaque sens.',
    cas:[
      {support:'Nora et Inès se prêtent leurs pulls.',choix:['Nora → Inès','Nora ↔ Inès'],reponse:'Nora ↔ Inès',explication:'Chacune prête son pull à l’autre.'},
      {support:'Ali prête ses gants à son frère.',choix:['Ali → son frère','Ali ↔ son frère'],reponse:'Ali → son frère',explication:'Seul Ali prête quelque chose.'},
      {support:'La vendeuse et la cliente se prêtent leurs foulards.',choix:['Vendeuse ↔ Cliente','Vendeuse → Cliente'],reponse:'Vendeuse ↔ Cliente',explication:'Il y a un foulard dans chaque sens.'},
      {support:'Les élèves prêtent des bonnets aux bénévoles.',choix:['Élèves ↔ Bénévoles','Élèves → Bénévoles'],reponse:'Élèves → Bénévoles',explication:'Les bénévoles reçoivent les bonnets.'},
      {support:'Les deux clubs se prêtent des tee-shirts.',choix:['Club A → Club B','Club A ↔ Club B'],reponse:'Club A ↔ Club B',explication:'Les deux clubs prêtent des tee-shirts.'},
    ],
  },
  2255:{
    format:'production',quantite:2,ouvert:true,consigne:'Résumez les deux gestes au présent avec « ils se donnent » ou « elles se donnent ». Dites ce que les personnes échangent.',
    cas:[
      {photos:[photo('collecteA2','le pull','Ali donne un pull à Tom.'),photo('collecteA2','le bonnet','Tom donne un bonnet à Ali.')],reponse:'Ils se donnent des vêtements.'},
      {photos:[photo('collecteA2','la veste','Nora donne sa veste à Inès.'),photo('collecteA2','le manteau','Inès donne son manteau à Nora.')],reponse:'Elles se donnent des vêtements chauds.'},
      {photos:[photo('collecteA2','les gants','Eva donne ses gants à Léon.'),photo('collecteA2','l’écharpe','Léon donne son écharpe à Eva.')],reponse:'Ils se donnent des accessoires pour l’hiver.'},
      {photos:[photo('collecteA2','le foulard','Emma donne son foulard à sa voisine.'),photo('collecteA2','la casquette','Sa voisine donne sa casquette à Emma.')],reponse:'Elles se donnent des accessoires.'},
      {photos:[photo('collecteA2','le short','Le coach donne un short à Hugo.'),photo('collecteA2','le tee-shirt','Hugo donne un tee-shirt au coach.')],reponse:'Ils se donnent des vêtements de sport.'},
    ],
  },

  // A2.10 · Proposer des objets à une association
  2261:{
    format:'note',consigne:'Soulignez le groupe qui précise le sujet de la demande. Commencez par « sur ».',
    cas:textes([
      ['Lina s’est renseignée auprès de Jo sur le don de jouets.','sur le don de jouets'],
      ['Nous nous sommes renseignés sur les heures de dépôt auprès de Léa.','sur les heures de dépôt'],
      ['Hier, Ali s’est renseigné sur les vélos pour enfants.','sur les vélos pour enfants'],
      ['Vous vous êtes renseignées auprès de la mairie sur le point de collecte.','sur le point de collecte'],
      ['Les bénévoles se sont renseignés sur la vaisselle auprès de Karim.','sur la vaisselle'],
      ['Je me suis renseignée sur les conditions de transport des poussettes.','sur les conditions de transport des poussettes'],
    ]),
  },
  2262:{
    format:'trous',consigne:'Complétez chaque ligne du formulaire avec « sur » pour le sujet et « auprès de » pour la personne ou le service.',
    cas:phrases([
      ['Léo s’est renseigné … la responsable … le dépôt des poussettes.','auprès de | sur'],
      ['Les enfants se sont renseignés … les dons de jouets … la mairie.','sur | auprès de'],
      ['Vous vous êtes renseignés … la collecte de livres … Mme Rossi.','sur | auprès de'],
      ['Je me suis renseignée … Nadia … le transport des vélos.','auprès de | sur'],
      ['Nous nous sommes renseignées … la permanence … les couvertures de bébé.','auprès de | sur'],
      ['Tu t’es renseigné … le point de collecte … Luc.','sur | auprès de'],
      ['Les familles se sont renseignées … la secrétaire … les objets refusés.','auprès de | sur'],
      ['Elle s’est renseignée … les dons de vaisselle … mon voisin.','sur | auprès de'],
    ]),
  },
  2263:{
    format:'transformer',consigne:'Vous faites partie du groupe. Reprenez le compte rendu avec « nous ». Gardez la même information après « sur ».',
    cas:textes([
      ['Inès et Ali se sont renseignés sur les horaires de dépôt.','Nous nous sommes renseignés sur les horaires de dépôt.'],
      ['Ana et Léa se sont renseignées sur la collecte de vélos.','Nous nous sommes renseignées sur la collecte de vélos.'],
      ['Les voisines se sont renseignées sur le don de casseroles.','Nous nous sommes renseignées sur le don de casseroles.'],
      ['Le père et son fils se sont renseignés sur les objets acceptés.','Nous nous sommes renseignés sur les objets acceptés.'],
      ['Les deux amies se sont renseignées sur la collecte de jouets.','Nous nous sommes renseignées sur la collecte de jouets.'],
      ['Sami et ses amis se sont renseignés sur les dons de sacs à dos.','Nous nous sommes renseignés sur les dons de sacs à dos.'],
    ]),
  },
  2264:{
    format:'courriel',quantite:1,ouvert:true,consigne:'Au nom des deux personnes, écrivez au comité. Utilisez « se renseigner » au passé composé avec « nous » pour dire ce que vous avez demandé. Donnez la réponse obtenue.',
    cas:[
      {titre:'Ana et Léa',support:'Question au dépôt · Peut-on donner de la vaisselle ?\nRéponse · Oui, si elle est en bon état.',reponse:'Bonjour, nous nous sommes renseignées sur le don de vaisselle. Le dépôt accepte la vaisselle en bon état.'},
      {titre:'Louis et Éric',support:'Appel à la mairie · Où déposer les peluches ?\nRéponse · À la salle de sport.',reponse:'Bonjour, nous nous sommes renseignés sur le dépôt des peluches. Il faut les apporter à la salle de sport.'},
      {titre:'Nadia et son frère',support:'Question aux bénévoles · Qui vient chercher les vélos ?\nRéponse · Une équipe passe mercredi.',reponse:'Bonjour, nous nous sommes renseignés sur le transport des vélos. Une équipe viendra les chercher mercredi.'},
      {titre:'Elsa et sa voisine',support:'Visite du local · Acceptez-vous les poussettes ?\nRéponse · Non, le local est plein.',reponse:'Bonjour, nous nous sommes renseignées sur le don de poussettes. Le local est plein et les bénévoles ne les acceptent plus.'},
      {titre:'Maxime et sa sœur',support:'Question à la responsable · Quand apporter le carton de livres ?\nRéponse · À partir de mardi.',reponse:'Bonjour, nous nous sommes renseignés sur le dépôt des livres. Nous pouvons apporter le carton dès mardi.'},
    ],
  },

  // A2.11 · Les temps du service
  2271:{
    format:'frise',quantite:2,consigne:'Lisez la frise. Complétez avec « depuis » pour ce qui continue et « il y a » pour un fait passé.',
    cas:[
      {support:'11 h · Début du service\n12 h · Maintenant, une heure plus tard',phrase:'On sert … une heure. Le service a commencé … une heure.',reponse:'depuis | il y a'},
      {support:'12 h 10 · La serveuse prend la commande\n12 h 25 · Maintenant, quinze minutes plus tard',phrase:'La serveuse a noté la commande … quinze minutes. Nous attendons … quinze minutes.',reponse:'il y a | depuis'},
      {support:'10 h · Mise en route du four\n10 h 20 · Maintenant, vingt minutes plus tard',phrase:'Le four chauffe … vingt minutes. Le chef l’a allumé … vingt minutes.',reponse:'depuis | il y a'},
      {support:'11 h 30 · Arrivée du cuisinier\n13 h 30 · Maintenant, deux heures plus tard',phrase:'Le cuisinier est arrivé … deux heures. Il est en cuisine … deux heures.',reponse:'il y a | depuis'},
      {support:'Lundi · Nouveau menu végétarien\nMercredi · Maintenant, deux jours plus tard',phrase:'Le menu a changé … deux jours. Nous proposons la quiche … deux jours.',reponse:'il y a | depuis'},
    ],
  },
  2272:{
    format:'billet',consigne:'Lisez le bon. Annoncez au client le temps qui reste avec « dans » et la durée en toutes lettres.',
    cas:[
      {titre:'Gratin · Table 6',support:'Il est 12 h 20. Le gratin sera prêt à 12 h 30.',phrase:'On vous servira … .',reponse:'dans dix minutes'},
      {titre:'Salade composée · À emporter',support:'Préparation terminée à 13 h. Il est 12 h 55.',phrase:'Votre salade sera prête … .',reponse:'dans cinq minutes'},
      {titre:'Quiches pour le buffet',support:'Départ prévu à 11 h 30. Il est 11 h.',phrase:'La commande partira … .',reponse:'dans trente minutes',explication:'On peut aussi dire « dans une demi-heure ».'},
      {titre:'Menu du jour · Terrasse',support:'Le pain arrive à midi. Il est 11 h 45.',phrase:'Je vous apporterai le pain … .',reponse:'dans quinze minutes',explication:'On peut aussi dire « dans un quart d’heure ».'},
      {titre:'Menu de groupe · Samedi',support:'Commande du jeudi pour le samedi suivant.',phrase:'Nous livrerons votre repas … .',reponse:'dans deux jours'},
    ],
  },
  2273:{
    format:'billet',consigne:'La cuisson est terminée. Complétez avec « pendant » et la durée en toutes lettres.',
    cas:[
      {support:'Quiche aux légumes · Cuisson de 30 minutes',phrase:'La quiche a cuit … .',reponse:'pendant trente minutes'},
      {support:'Champignons à la poêle · Cuisson de 6 minutes',phrase:'Le cuisinier a fait revenir les champignons … .',reponse:'pendant six minutes'},
      {support:'Soupe du jour · Cuisson de 60 minutes',phrase:'Nous avons laissé cuire la soupe … .',reponse:'pendant une heure',explication:'On peut aussi écrire « pendant soixante minutes ».'},
      {support:'Pizza aux légumes · Cuisson de 12 minutes',phrase:'La pizza est restée au four … .',reponse:'pendant douze minutes'},
      {support:'Pâtes au brocoli · Cuisson de 9 minutes',phrase:'Les pâtes ont cuit … .',reponse:'pendant neuf minutes'},
      {support:'Omelette aux fines herbes · Cuisson de 4 minutes',phrase:'La cheffe a laissé la poêle sur le feu … .',reponse:'pendant quatre minutes'},
    ],
  },
  2274:{
    format:'note',quantite:2,consigne:'Complétez le carnet avec « en » pour le temps nécessaire, « pendant » pour la durée de l’action et « pour » pour la durée prévue. Utilisez chaque mot une fois.',
    cas:phrases([
      ['Soupe préparée … vingt minutes. Remuez … cinq minutes. Salle réservée … deux heures.','en | pendant | pour'],
      ['Four loué … trois jours. Pâte prête … dix minutes. Laissez reposer … une heure.','pour | en | pendant'],
      ['Mélangez … une minute. Serveur engagé … une semaine. Toutes les tables dressées … un quart d’heure.','pendant | pour | en'],
      ['Gardez les plats au chaud … dix minutes. Salade préparée … cinq minutes. Menu prévu … tout le mois.','pendant | en | pour'],
      ['Terrasse réservée … la soirée. Surveillez le gratin … vingt minutes. Service terminé … une heure.','pour | pendant | en'],
    ]),
  },
  2275:{
    format:'dialogue',quantite:2,ouvert:true,consigne:'Répondez au client en deux phrases. Dites ce qui se passe depuis un certain temps et ce qui arrivera dans quelques minutes.',
    cas:[
      {titre:'Pizza au four · 5 minutes déjà, 10 minutes encore',support:'Client · Ma pizza est au four ? Quand sera-t-elle prête ?',reponse:'Elle cuit depuis cinq minutes. Elle sera prête dans dix minutes.'},
      {titre:'Menu du midi · 40 minutes de service déjà, encore 20 minutes',support:'Cliente · Le service a commencé ? Il finit dans combien de temps ?',reponse:'Nous servons depuis quarante minutes. Le service finira dans vingt minutes.'},
      {titre:'Soupe sur le feu · 15 minutes déjà, 5 minutes encore',support:'Client · La soupe chauffe depuis longtemps ? Vous la servez bientôt ?',reponse:'Elle chauffe depuis quinze minutes. Je vous la servirai dans cinq minutes.'},
      {titre:'Terrasse · Pluie depuis 10 minutes, ouverture de la salle dans 2 minutes',support:'Cliente · Il pleut depuis longtemps ? Quand peut-on entrer ?',reponse:'Il pleut depuis dix minutes. On ouvrira la salle dans deux minutes.'},
      {titre:'Commande · En préparation depuis 8 minutes, départ du livreur dans 7 minutes',support:'Client · Vous préparez déjà mon repas ? Quand partira la commande ?',reponse:'Nous préparons votre repas depuis huit minutes. Le livreur partira dans sept minutes.'},
    ],
  },

  // A2.11 · La pause de midi
  2281:{
    format:'billet',consigne:'Lisez les heures sur le ticket. Choisissez la bonne expression pour situer l’événement.',
    cas:[
      {support:'Arrivée à midi · Maintenant 12 h 15',phrase:'Nous avons commandé à notre arrivée, … quinze minutes.',choix:['dans','il y a'],reponse:'il y a'},
      {support:'Maintenant 13 h 10 · Départ à 13 h 30',phrase:'Nous repartirons … vingt minutes.',choix:['dans','depuis'],reponse:'dans'},
      {support:'Accueil à 11 h 50 · Maintenant midi',phrase:'La table est occupée … dix minutes.',choix:['il y a','depuis'],reponse:'depuis'},
      {support:'Paiement à 12 h 42 · Maintenant 12 h 45',phrase:'J’ai payé l’addition … trois minutes.',choix:['il y a','dans'],reponse:'il y a'},
      {support:'Maintenant 12 h 15 · Plat du jour à 12 h 30',phrase:'Le plat du jour sera disponible … un quart d’heure.',choix:['depuis','dans'],reponse:'dans'},
      {support:'Ouverture à 11 h 30 · Maintenant midi',phrase:'Le restaurant est ouvert … une demi-heure.',choix:['depuis','dans'],reponse:'depuis'},
    ],
  },
  2282:{
    format:'agenda',quantite:2,consigne:'Comparez l’horloge et les horaires. Complétez le message envoyé du restaurant avec « dans » ou « depuis ».',
    cas:[
      {titre:'Il est 12 h 15',clock:'12:15',cartes:['12 h · Commande','12 h 20 · Service prévu'],phrase:'Nous attendons … quinze minutes. On nous servira … cinq minutes.',reponse:'depuis | dans'},
      {titre:'Il est 12 h 40',clock:'12:40',cartes:['12 h 30 · Début de la pause','13 h · Retour au bureau'],phrase:'Je rentrerai … vingt minutes. Je suis en pause … dix minutes.',reponse:'dans | depuis'},
      {titre:'Il est 13 h',clock:'13:00',cartes:['12 h 55 · Demande de l’addition','13 h 10 · Départ du bus'],phrase:'Le bus part … dix minutes et nous attendons l’addition … cinq minutes.',reponse:'dans | depuis'},
      {titre:'Il est 11 h 50',clock:'11:50',cartes:['11 h 30 · Arrivée au café','12 h · Arrivée des collègues'],phrase:'Je suis ici … vingt minutes. Les collègues arriveront … dix minutes.',reponse:'depuis | dans'},
      {titre:'Il est 12 h 25',clock:'12:25',cartes:['12 h · File devant le restaurant','12 h 30 · Ouverture des portes'],phrase:'Le restaurant ouvrira … cinq minutes. Je fais la queue … vingt-cinq minutes.',reponse:'dans | depuis'},
    ],
  },
  2283:{
    format:'message',consigne:'Lisez les indications et corrigez le repère de temps dans le message à votre collègue. Gardez le reste de la phrase.',
    cas:[
      {titre:'Commande passée · 10 minutes déjà',support:'Nous avons commandé dans dix minutes.',reponse:'Nous avons commandé il y a dix minutes.'},
      {titre:'La table se libère · Encore 5 minutes',support:'Notre table sera libre depuis cinq minutes.',reponse:'Notre table sera libre dans cinq minutes.'},
      {titre:'Arrivée au café à midi · Toujours sur place à 12 h 30',support:'Nous sommes au café il y a une demi-heure.',reponse:'Nous sommes au café depuis une demi-heure.'},
      {titre:'Dessert à 12 h 35 · Maintenant 12 h 40',support:'Le serveur a apporté le dessert depuis cinq minutes.',reponse:'Le serveur a apporté le dessert il y a cinq minutes.'},
      {titre:'Maintenant 13 h · Reprise à 13 h 15',support:'Je retourne au travail il y a un quart d’heure.',reponse:'Je retourne au travail dans un quart d’heure.'},
    ],
  },
  2284:{
    format:'frise',quantite:1,ouvert:true,consigne:'La pause est finie. Racontez-la en deux phrases au passé composé. Donnez une durée avec « pendant » et le temps nécessaire avec « en ».',
    cas:textes([
      ['Pause · 60 minutes\nTemps pour terminer le déjeuner · 30 minutes','Nous avons fait une pause pendant une heure. Nous avons déjeuné en trente minutes.'],
      ['Attente à la caisse · 10 minutes\nTemps pour payer par carte · 1 minute','J’ai attendu pendant dix minutes. J’ai payé par carte en une minute.'],
      ['Attente d’une table · 15 minutes\nTemps pour choisir le menu · 3 minutes','Nous avons attendu une table pendant quinze minutes. Nous avons choisi le menu en trois minutes.'],
      ['Discussion au café · 20 minutes\nTemps pour rentrer au bureau · 5 minutes','J’ai discuté au café pendant vingt minutes. Je suis rentré au bureau en cinq minutes.'],
      ['Lecture du journal · 10 minutes\nTemps pour finir un café · 2 minutes','J’ai lu le journal pendant dix minutes. J’ai fini mon café en deux minutes.'],
    ]),
  },

  // A2.12 · Les objets sur la table du potier
  2291:{
    format:'photo',quantite:2,consigne:'Regardez les deux objets. Cochez la lettre de celui que le pronom en gras remplace.',
    cas:[
      {photos:photos('poterieA2','l’éponge','le pot'),support:'Je **la** mouille.',choix:['A','B'],reponse:'A',explication:'La remplace l’éponge, un nom féminin.'},
      {photos:photos('poterieA2','le bol','la soucoupe'),support:'Je **la** place sous la tasse.',choix:['A','B'],reponse:'B',explication:'La soucoupe est un nom féminin.'},
      {photos:photos('poterieA2','l’argile','le seau'),support:'Je **le** remplis d’eau.',choix:['A','B'],reponse:'B',explication:'Le seau est un nom masculin.'},
      {photos:photos('poterieA2','le tablier','l’éponge'),support:'Je **le** porte pour travailler.',choix:['A','B'],reponse:'A',explication:'Le remplace le tablier.'},
      {photos:photos('poterieA2','le vase','l’argile'),support:'Je **la** travaille avec les mains.',choix:['A','B'],reponse:'B',explication:'L’argile est un nom féminin.'},
      {photos:photos('poterieA2','le pichet','la soucoupe'),support:'Je **le** pose à côté des verres.',choix:['A','B'],reponse:'A',explication:'Le remplace le pichet.'},
    ],
  },
  2292:{
    format:'trous',quantite:2,consigne:'Sur la table de travail, complétez les trois légendes avec « le », « la » ou « les ».',
    cas:phrases([
      ['Le vase, je … pose. La cruche, je … range. Les bols, je … lave.','le | la | les'],
      ['Les pots, tu … fermes. Le tablier, tu … plies. La soucoupe, tu … sèches.','les | le | la'],
      ['L’éponge, elle … mouille. Les outils, elle … nettoie. Le seau, elle … vide.','la | les | le'],
      ['Le pichet, nous … décorons. Les tasses, nous … peignons. L’argile, nous … gardons.','le | les | la'],
      ['La poterie, vous … montrez. Le dessin, vous … copiez. Les rouleaux, vous … partagez.','la | le | les'],
      ['Les vases, ils … déplacent. La cruche, ils … pèsent. Le bol, ils … mesurent.','les | la | le'],
    ]),
  },
  2293:{
    format:'dialogue',quantite:2,consigne:'Répondez oui aux deux questions avec « je ». Remplacez le nom de l’objet par un pronom. Attention au début du verbe.',
    cas:textes([
      ['Vous utilisez l’éponge ?\nVous rincez l’éponge ?','Oui, je l’utilise. Oui, je la rince.'],
      ['Vous prenez le vase ?\nVous emportez le vase ?','Oui, je le prends. Oui, je l’emporte.'],
      ['Vous ajoutez l’argile ?\nVous mélangez l’argile ?','Oui, je l’ajoute. Oui, je la mélange.'],
      ['Vous décorez la soucoupe ?\nVous exposez la soucoupe ?','Oui, je la décore. Oui, je l’expose.'],
      ['Vous ouvrez les pots ?\nVous alignez les pots ?','Oui, je les ouvre. Oui, je les aligne.'],
      ['Vous mettez le tablier ?\nVous attachez le tablier ?','Oui, je le mets. Oui, je l’attache.'],
    ]),
  },
  2294:{
    format:'frise',quantite:1,consigne:'Recopiez les quatre gestes dans l’ordre. Dans les phrases 2 et 4, remplacez le nom répété par le bon pronom.',
    cas:textes([
      ['Je prends le tablier.\nJe mets le tablier.\nJe prends les bols.\nJe pose les bols.','Je prends le tablier. Je le mets. Je prends les bols. Je les pose.'],
      ['Je sors l’argile.\nJe travaille l’argile.\nJe prends un rouleau.\nJe nettoie le rouleau.','Je sors l’argile. Je la travaille. Je prends un rouleau. Je le nettoie.'],
      ['Je tourne le vase.\nJe décore le vase.\nJe lave la table.\nJe sèche la table.','Je tourne le vase. Je le décore. Je lave la table. Je la sèche.'],
      ['Je remplis le seau.\nJe porte le seau.\nJe cherche l’éponge.\nJe mouille l’éponge.','Je remplis le seau. Je le porte. Je cherche l’éponge. Je la mouille.'],
      ['Je sors les soucoupes.\nJe range les soucoupes.\nJe décore la cruche.\nJe montre la cruche.','Je sors les soucoupes. Je les range. Je décore la cruche. Je la montre.'],
    ]),
  },

  // A2.12 · Les rappels de l’atelier de peinture
  2301:{
    format:'relier',quantite:2,consigne:'Reliez chaque objet à son rappel. Le pronom devant le verbe doit reprendre cet objet.',
    cas:[
      {paires:[['Le chevalet','le plier'],['La palette','la laver'],['Les feutres','les ranger']],reponse:'Chaque pronom indique le genre ou le nombre de l’objet.'},
      {paires:[['Les pinceaux','les rincer'],['Le cadre','le suspendre'],['La toile','la tendre']],reponse:'Les pinceaux sont au pluriel. Cadre est masculin. Toile est féminin.'},
      {paires:[['La gouache','la mélanger'],['Les tableaux','les transporter'],['Le pot','le fermer']],reponse:'La pour la gouache, les pour les tableaux et le pour le pot.'},
      {paires:[['Le fusain','le tailler'],['Les dessins','les montrer'],['La spatule','la nettoyer']],reponse:'Le fusain est masculin et la spatule est féminine. Dessins est au pluriel.'},
      {paires:[['La couleur','la choisir'],['Le pinceau','le tremper'],['Les tubes','les reboucher']],reponse:'La couleur, le pinceau et plusieurs tubes.'},
    ],
  },
  2302:{
    format:'transformer',consigne:'Le travail est prévu pour plus tard. Gardez le nom en tête de phrase et mettez le verbe au futur proche avec le pronom.',
    cas:textes([
      ['La palette, je la nettoie.','La palette, je vais la nettoyer.'],
      ['Les tableaux, tu les transportes.','Les tableaux, tu vas les transporter.'],
      ['Le fusain, il le range.','Le fusain, il va le ranger.'],
      ['La toile, nous l’accrochons.','La toile, nous allons l’accrocher.'],
      ['Les pots, vous les fermez.','Les pots, vous allez les fermer.'],
      ['Le chevalet, elles le plient.','Le chevalet, elles vont le plier.'],
      ['La gouache, on l’utilise.','La gouache, on va l’utiliser.'],
      ['Les feutres, je les essaie.','Les feutres, je vais les essayer.'],
    ]),
  },
  2303:{
    format:'trous',consigne:'Remplacez le nom en gras par un pronom. Sur le trait, écrivez le pronom et le verbe à l’infinitif indiqué entre parenthèses.',
    cas:phrases([
      ['Voici **la toile**. Je peux … (accrocher).','l’accrocher'],
      ['Voici **les pinceaux**. Nous allons … (rincer).','les rincer'],
      ['Voici **le dessin**. Tu dois … (terminer).','le terminer'],
      ['Voici **la palette**. Vous pouvez … (partager).','la partager'],
      ['Voici **le cadre**. Elles veulent … (installer).','l’installer'],
      ['Voici **les aquarelles**. Je vais … (exposer).','les exposer'],
      ['Voici **la spatule**. Il faut … (nettoyer).','la nettoyer'],
      ['Voici **le chevalet**. Je préfère … (laisser ici).','le laisser ici'],
    ]),
  },
  2304:{
    format:'panneau',quantite:1,consigne:'Avant de fermer l’atelier, écrivez deux rappels avec « Il faut ». Utilisez les verbes dans l’ordre et remplacez les noms par des pronoms.',
    cas:[
      {cartes:['Les pinceaux sont sales.','Les pots sont ouverts.'],indices:['laver','fermer'],reponse:'Il faut les laver. Il faut les fermer.'},
      {photos:photos('a2-l12','le chevalet','le feutre'),indices:['plier','ranger'],reponse:'Il faut le plier. Il faut le ranger.'},
      {cartes:['La palette est sur la table.','Le tableau est prêt.'],indices:['nettoyer','accrocher'],reponse:'Il faut la nettoyer. Il faut l’accrocher.'},
      {photos:photos('a2-l12','le fusain','l’encre'),indices:['mettre dans la boîte','ranger dans le placard'],reponse:'Il faut le mettre dans la boîte. Il faut la ranger dans le placard.'},
      {cartes:['Les dessins sont finis.','La toile est humide.'],indices:['emporter','laisser sécher'],reponse:'Il faut les emporter. Il faut la laisser sécher.'},
    ],
  },

  // A2.13 · Distribuer les ingrédients et le matériel
  2311:{
    format:'tableau',quantite:2,consigne:'Sur le plan de table, soulignez les personnes qui reçoivent ce que vous passez. Complétez votre phrase avec « lui » ou « leur ».',
    cas:[
      {colonnes:['Place 1','Place 2','Place 3'],lignes:[['Nora','Zoé','Sami']],support:'Je passe le sel aux personnes des places 1 et 3.',phrase:'Je … passe le sel.',reponse:'leur',explication:'Soulignez Nora et Sami.'},
      {colonnes:['Près du four','Près de la porte'],lignes:[['Luc et Yan','Emma']],support:'Je passe les cuillères à la personne près de la porte.',phrase:'Je … passe les cuillères.',reponse:'lui',explication:'Soulignez Emma. Une seule personne reçoit les cuillères.'},
      {colonnes:['À gauche','Au milieu','À droite'],lignes:[['Léa','Noé','Anna']],support:'Je passe le saladier à la personne du milieu.',phrase:'Je … passe le saladier.',reponse:'lui',explication:'Soulignez Noé.'},
      {colonnes:['Table du fond','Table près de la fenêtre'],lignes:[['Éric','Ali et Rose']],support:'Je passe le poivre aux personnes près de la fenêtre.',phrase:'Je … passe le poivre.',reponse:'leur',explication:'Soulignez Ali et Rose.'},
      {colonnes:['Place A','Place B','Place C'],lignes:[['Lina','Inès','Tom']],support:'Je passe les tomates à la personne de la place A.',phrase:'Je … passe les tomates.',reponse:'lui',explication:'Soulignez Lina. Le nombre de tomates ne change pas le pronom.'},
    ],
  },
  2312:{
    format:'etiquette',quantite:2,consigne:'Lisez les étiquettes. Complétez les deux phrases dans le même ordre avec « lui » ou « leur ».',
    cas:[
      {cartes:['Deux tomates pour Lina','Un citron pour Paul et Sam'],phrase:'Je … donne les tomates. Je … donne le citron.',reponse:'lui | leur'},
      {cartes:['Une planche pour les élèves','Deux couteaux pour le cuisinier'],phrase:'On … prête la planche. On … prête les couteaux.',reponse:'leur | lui'},
      {cartes:['Du vinaigre pour Max','Des oignons pour Eva'],phrase:'Nous … apportons le vinaigre. Nous … apportons les oignons.',reponse:'lui | lui'},
      {cartes:['Un plat pour les deux voisins','Une salade pour les enfants'],phrase:'Tu … sers le plat. Tu … sers la salade.',reponse:'leur | leur'},
      {cartes:['Des fourchettes pour le serveur','Un saladier pour les amies'],phrase:'Vous … passez les fourchettes. Vous … passez le saladier.',reponse:'lui | leur'},
      {cartes:['De l’ail pour les cuisiniers','Trois poivrons pour Jo'],phrase:'Elle … laisse l’ail. Elle … laisse les poivrons.',reponse:'leur | lui'},
    ],
  },
  2313:{
    format:'dialogue',consigne:'Reformulez la question du cuisinier. Remplacez seulement le groupe en gras par « lui » ou « leur ».',
    cas:textes([
      ['Vous passez le saladier **à Nora** ?','Vous lui passez le saladier ?'],
      ['Tu apportes les tomates **aux voisins** ?','Tu leur apportes les tomates ?'],
      ['Nous donnons la planche **à la cuisinière** ?','Nous lui donnons la planche ?'],
      ['On passe du citron **à Paul et Léa** ?','On leur passe du citron ?'],
      ['Vous prêtez vos couteaux **au chef** ?','Vous lui prêtez vos couteaux ?'],
      ['Je prépare une salade **aux deux enfants** ?','Je leur prépare une salade ?'],
      ['Elle montre la recette **aux invités** ?','Elle leur montre la recette ?'],
      ['Tu offres un tablier **à ton amie** ?','Tu lui offres un tablier ?'],
    ]),
  },
  2314:{
    format:'production',quantite:2,consigne:'Pour chaque image, écrivez une phrase avec « je » et le verbe « donner ». Remplacez les destinataires par « lui » ou « leur ».',
    cas:[
      {photos:[photo('saladeA2','l’huile','Ana · L’huile'),photo('saladeA2','la planche','Léa et Éric · La planche')],reponse:'Je lui donne l’huile. Je leur donne la planche.'},
      {photos:[photo('saladeA2','le vinaigre','Les deux cuisiniers · Le vinaigre'),photo('saladeA2','la cuillère','Le serveur · La cuillère')],reponse:'Je leur donne le vinaigre. Je lui donne la cuillère.'},
      {photos:[photo('saladeA2','le concombre','Les garçons · Le concombre'),photo('saladeA2','l’oignon','Les filles · L’oignon')],reponse:'Je leur donne le concombre. Je leur donne l’oignon.'},
      {photos:[photo('saladeA2','le poivron','La cheffe · Le poivron'),photo('saladeA2','le poivre','Son assistant · Le poivre')],reponse:'Je lui donne le poivron. Je lui donne le poivre.'},
      {photos:[photo('saladeA2','le citron','La voisine · Le citron'),photo('saladeA2','le saladier','Les enfants · Le saladier')],reponse:'Je lui donne le citron. Je leur donne le saladier.'},
    ],
  },

  // A2.13 · Choisir une sortie et écrire à quelqu’un
  2321:{
    format:'message',consigne:'Lisez les deux profils. En vous aidant de « lui » ou de « leur », écrivez à qui s’adresse la proposition.',
    cas:[
      {cartes:['Lou aime le théâtre.','Ses parents aiment marcher.'],phrase:'Je leur propose une promenade.',reponse:'Les parents de Lou.'},
      {cartes:['Les voisins préfèrent les concerts.','Eli aime jouer avec des cartes.'],phrase:'Je lui propose une partie de cartes.',reponse:'Eli.'},
      {cartes:['Ma tante joue de la flûte.','Mes cousins jouent au billard.'],phrase:'Je lui écris pour une répétition de musique.',reponse:'Ma tante.'},
      {cartes:['Noé et Lise aiment le tricot.','Jules fait du dessin.'],phrase:'Je leur propose un atelier avec de la laine.',reponse:'Noé et Lise.'},
      {cartes:['Oscar aime le jardinage.','Les enfants aiment la pêche.'],phrase:'Je leur propose une sortie avec des cannes à pêche.',reponse:'Les enfants.'},
      {cartes:['Lina adore les films.','Les amis de Lina aiment le piano.'],phrase:'Je lui propose d’aller au cinéma.',reponse:'Lina.'},
    ],
  },
  2322:{
    format:'message',quantite:2,consigne:'Remplacez le premier destinataire par celui du titre. Réécrivez le message entier en adaptant aussi le pronom.',
    cas:[
      {titre:'À ses parents',support:'J’écris à Léa. Je lui propose le cinéma.',reponse:'J’écris à ses parents. Je leur propose le cinéma.'},
      {titre:'Au voisin',support:'Je téléphone aux voisins. Je leur propose un concert de piano.',reponse:'Je téléphone au voisin. Je lui propose un concert de piano.'},
      {titre:'À mes cousines',support:'Je réponds à ma cousine. Je lui donne rendez-vous devant le théâtre.',reponse:'Je réponds à mes cousines. Je leur donne rendez-vous devant le théâtre.'},
      {titre:'À Nora',support:'J’écris aux membres du club. Je leur propose une promenade.',reponse:'J’écris à Nora. Je lui propose une promenade.'},
      {titre:'Aux enfants',support:'Je parle à Tom. Je lui propose un puzzle.',reponse:'Je parle aux enfants. Je leur propose un puzzle.'},
      {titre:'À ma sœur',support:'Je téléphone à mes frères. Je leur envoie le plan du jardin.',reponse:'Je téléphone à ma sœur. Je lui envoie le plan du jardin.'},
    ],
  },
  2323:{
    format:'corriger',consigne:'Vérifiez le nombre de destinataires. Réécrivez l’invitation avec le bon pronom.',
    cas:[
      {titre:'Léo écrit à ses deux voisins.',support:'Je lui propose un concert.',reponse:'Je leur propose un concert.'},
      {titre:'Eva écrit à son père.',support:'Je leur propose deux places de théâtre.',reponse:'Je lui propose deux places de théâtre.'},
      {titre:'Sami écrit aux élèves du cours.',support:'Je leurs propose une exposition de dessins.',reponse:'Je leur propose une exposition de dessins.'},
      {titre:'Zoé répond à sa tante.',support:'Je leur envoie les heures du film.',reponse:'Je lui envoie les heures du film.'},
      {titre:'Nina invite Léa et Ali.',support:'Je lui donne rendez-vous près du billard.',reponse:'Je leur donne rendez-vous près du billard.'},
      {titre:'Léon téléphone à la responsable du jardin.',support:'Je leur propose une visite samedi.',reponse:'Je lui propose une visite samedi.'},
    ],
  },
  2324:{
    format:'production',quantite:1,ouvert:true,consigne:'Annoncez en deux phrases ce que vous allez faire. Utilisez « proposer » et « écrire » au présent, une fois « lui » et une fois « leur ».',
    cas:textes([
      ['Proposer un atelier de tricot à Lina. Écrire aujourd’hui à ses amies.','Je lui propose un atelier de tricot. Je leur écris aujourd’hui.'],
      ['Écrire aux deux voisins. Proposer aussi une promenade à leur fille.','Je leur écris. Je lui propose aussi une promenade.'],
      ['Proposer un concert à vos collègues. Écrire au pianiste pour connaître le prix.','Je leur propose un concert. Je lui écris pour connaître le prix.'],
      ['Écrire au responsable du club. Proposer aux membres une soirée de jeux.','Je lui écris. Je leur propose une soirée de jeux.'],
      ['Proposer une sortie au musée à votre frère. Écrire à vos parents pour les inviter.','Je lui propose une sortie au musée. Je leur écris pour les inviter.'],
    ]),
  },

  // A2.14 · Du bateau au sentier
  2331:{
    format:'relier',quantite:1,consigne:'Lisez les deux itinéraires possibles. Reliez chaque condition à la suite prévue par le groupe.',
    cas:[
      {cartes:['Avant midi → forêt','Après midi → camping'],paires:[['Si nous arrivons à 11 h,','nous irons en forêt.'],['Si nous arrivons à 13 h,','nous irons au camping.']],reponse:'À 11 h, le groupe a le temps de rejoindre la forêt. À 13 h, il va au camping.'},
      {cartes:['Bateau complet → sentier du lac','Places libres → île'],paires:[['Si le bateau a encore des places,','nous visiterons l’île.'],['Si tous les billets sont vendus,','nous suivrons le sentier du lac.']],reponse:'Seuls les voyageurs avec un billet peuvent rejoindre l’île.'},
      {cartes:['Pont ouvert → cascade','Pont fermé → retour au ponton'],paires:[['Si nous pouvons traverser le pont,','nous verrons la cascade.'],['Si le passage est fermé,','nous retournerons au ponton.']],reponse:'Il faut franchir le pont pour voir la cascade.'},
      {cartes:['Au moins 2 h libres → randonnée','Moins de 2 h → visite du port'],paires:[['Si le bateau part dans une heure,','nous visiterons le port.'],['Si nous avons trois heures,','nous ferons une randonnée.']],reponse:'La randonnée demande plus de temps que la visite du port.'},
      {cartes:['Guide présent → grotte','Guide absent → plage'],paires:[['Si le guide vient,','nous entrerons dans la grotte.'],['Si le guide annule la visite,','nous irons à la plage.']],reponse:'Le groupe ne visite pas la grotte sans guide.'},
    ],
  },
  2332:{
    format:'trous',consigne:'Annoncez le trajet. Conjuguez le premier verbe au présent et le second au futur simple.',
    cas:phrases([
      ['Si le bateau … (arriver) tôt, nous … (prendre) le sentier.','arrive | prendrons'],
      ['Si vous … (manquer) le départ, vous … (attendre) au ponton.','manquez | attendrez'],
      ['Si les horaires … (changer), je … (prévenir) le groupe.','changent | préviendrai'],
      ['Si tu … (avoir) le temps, tu … (visiter) la grotte.','as | visiteras'],
      ['Si nous … (partir) à midi, nous … (voir) la cascade.','partons | verrons'],
      ['Si le lac … (être) calme, le bateau … (faire) le tour de l’île.','est | fera'],
      ['Si les enfants … (vouloir) marcher, ils … (suivre) le guide.','veulent | suivront'],
      ['Si je … (trouver) la boussole, je … (montrer) le nord.','trouve | montrerai'],
      ['Si le bateau … (revenir) avant le soir, on … (pouvoir) rentrer ensemble.','revient | pourra'],
      ['Si vous … (prendre) le bateau du matin, vous … (être) sur l’île à midi.','prenez | serez'],
    ]),
  },
  2333:{
    format:'corriger',consigne:'Le guide a mis les deux verbes au futur. Réécrivez la phrase en corrigeant uniquement le temps du verbe après « si ».',
    cas:textes([
      ['Si le sentier sera ouvert, nous visiterons la grotte.','Si le sentier est ouvert, nous visiterons la grotte.'],
      ['Si nous ferons le tour du lac, nous verrons le port.','Si nous faisons le tour du lac, nous verrons le port.'],
      ['Si vous partirez maintenant, vous aurez le dernier bateau.','Si vous partez maintenant, vous aurez le dernier bateau.'],
      ['Si la randonnée durera trois heures, le groupe rentrera tard.','Si la randonnée dure trois heures, le groupe rentrera tard.'],
      ['Si tu iras à la cascade, tu passeras devant le camping.','Si tu vas à la cascade, tu passeras devant le camping.'],
      ['Si les bateaux resteront au port, nous marcherons.','Si les bateaux restent au port, nous marcherons.'],
      ['Si la famille prendra ce sentier, elle arrivera à la rivière.','Si la famille prend ce sentier, elle arrivera à la rivière.'],
    ]),
  },
  2334:{
    format:'production',quantite:2,ouvert:true,consigne:'Écrivez le projet du groupe. Commencez par « si » avec le présent. Continuez avec « nous » au futur simple.',
    cas:[
      {photos:[photo('sentierA2','le lac','Lac calme'),photo('sentierA2','le bateau','Bateau → île')],reponse:'Si le lac est calme, nous prendrons le bateau pour l’île.'},
      {photos:[photo('sentierA2','le bateau','Bateau en retard'),photo('sentierA2','la forêt','Départ à pied → forêt')],reponse:'Si le bateau est en retard, nous partirons à pied vers la forêt.'},
      {photos:[photo('sentierA2','le ponton','Guide disponible au ponton'),photo('sentierA2','la grotte','Visite → grotte')],reponse:'Si le guide est disponible au ponton, nous visiterons la grotte.'},
      {photos:[photo('sentierA2','le sentier','Arrivée au sentier avant midi'),photo('sentierA2','la cascade','Pique-nique → cascade')],reponse:'Si nous arrivons au début du sentier avant midi, nous pique-niquerons à la cascade.'},
      {photos:[photo('sentierA2','le camping','Camping complet'),photo('sentierA2','la montagne','Départ → refuge de montagne')],reponse:'Si le camping est complet, nous partirons au refuge de montagne.'},
      {photos:[photo('sentierA2','le rocher','Passage près du rocher fermé'),photo('sentierA2','le lac','Détour → chemin du lac')],reponse:'Si le passage près du rocher est fermé, nous ferons un détour par le chemin du lac.'},
    ],
  },

  // A2.14 · Modifier le programme des vacances
  2341:{
    format:'photo',quantite:2,consigne:'Lisez le projet. Cochez le bulletin qui annule la sortie.',
    cas:[
      {support:'S’il pleut, nous n’irons pas à la plage.',photos:photos('a2-l14','le soleil','la pluie'),choix:['A','B'],reponse:'B',explication:'La pluie annule la sortie à la plage.'},
      {support:'S’il y a du brouillard, nous ne visiterons pas le phare.',photos:photos('a2-l14','le brouillard','le vent'),choix:['A','B'],reponse:'A',explication:'Le brouillard empêche la visite.'},
      {support:'S’il y a du vent, nous ne sortirons pas en bateau.',photos:photos('a2-l14','la pluie','le vent'),choix:['A','B'],reponse:'B',explication:'C’est le vent qui annule la sortie en bateau.'},
      {support:'S’il ne pleut pas, nous annulerons la visite du musée pour rester dehors.',photos:photos('a2-l14','le soleil','la pluie'),choix:['A','B'],reponse:'A',explication:'Sans pluie, la visite du musée est annulée.'},
      {support:'S’il y a de la grêle, nous ne ferons pas de vélo.',photos:photos('a2-l14','la grêle','le brouillard'),choix:['A','B'],reponse:'A',explication:'Le groupe annule la sortie à vélo en cas de grêle.'},
    ],
  },
  2342:{
    format:'ordre',consigne:'Remettez les groupes dans l’ordre. Commencez par la condition. Réunissez « si » et « il ». Ajoutez la ponctuation.',
    cas:[
      {indices:['nous','un parapluie','pleut','si','prendrons','il'],reponse:'S’il pleut, nous prendrons un parapluie.'},
      {indices:['il','la tente','du vent','nous','si','rangerons','y a'],reponse:'S’il y a du vent, nous rangerons la tente.'},
      {indices:['les enfants','fait','à la plage','il','iront','beau','si'],reponse:'S’il fait beau, les enfants iront à la plage.'},
      {indices:['ne pleut pas','il','nous','si','sortirons'],reponse:'S’il ne pleut pas, nous sortirons.'},
      {indices:['je','un orage','si','resterai','il','à l’abri','y a'],reponse:'S’il y a un orage, je resterai à l’abri.'},
      {indices:['il','vos imperméables','prendrez','froid','si','vous','fait'],reponse:'S’il fait froid, vous prendrez vos imperméables.'},
    ],
  },
  2343:{
    format:'transformer',consigne:'Mettez uniquement la condition à la forme négative. Ne changez pas le projet du groupe.',
    cas:textes([
      ['S’il y a du vent, nous irons à la plage.','S’il n’y a pas de vent, nous irons à la plage.'],
      ['S’il pleut, nous marcherons jusqu’au port.','S’il ne pleut pas, nous marcherons jusqu’au port.'],
      ['S’il fait chaud, nous déjeunerons dehors.','S’il ne fait pas chaud, nous déjeunerons dehors.'],
      ['S’il y a un orage, nous resterons au village.','S’il n’y a pas d’orage, nous resterons au village.'],
      ['S’il neige, nous partirons tôt.','S’il ne neige pas, nous partirons tôt.'],
      ['S’il y a du soleil, nous prendrons la tente.','S’il n’y a pas de soleil, nous prendrons la tente.'],
      ['S’il fait froid, nous visiterons le musée.','S’il ne fait pas froid, nous visiterons le musée.'],
    ]),
  },
  2344:{
    format:'transformer',consigne:'Commencez par « Nous ». Placez la condition après le projet et conservez les négations.',
    cas:textes([
      ['S’il pleut, nous n’irons pas à la plage.','Nous n’irons pas à la plage s’il pleut.'],
      ['S’il ne pleut pas, nous ferons du vélo.','Nous ferons du vélo s’il ne pleut pas.'],
      ['S’il y a un orage, nous annulerons la promenade.','Nous annulerons la promenade s’il y a un orage.'],
      ['S’il ne fait pas beau, nous ne sortirons pas en mer.','Nous ne sortirons pas en mer s’il ne fait pas beau.'],
      ['S’il y a du brouillard, nous prendrons le train.','Nous prendrons le train s’il y a du brouillard.'],
      ['S’il y a de la grêle, nous resterons à l’hôtel.','Nous resterons à l’hôtel s’il y a de la grêle.'],
    ]),
  },
  2345:{
    format:'message',quantite:1,ouvert:true,consigne:'Prévenez le groupe en deux phrases. Avec « si » et le futur simple, annoncez ce qui sera annulé. Proposez ensuite la solution prévue.',
    cas:textes([
      ['Orage possible · Promenade annulée en cas d’orage. Le groupe restera à l’abri.','S’il y a un orage, nous ne marcherons pas. Nous resterons à l’abri.'],
      ['Vent fort possible · Pas de sortie en mer en cas de vent fort. Visite de l’aquarium.','S’il y a du vent fort, nous ne sortirons pas en mer. Nous visiterons l’aquarium.'],
      ['Risque de pluie · Pas de match sur la plage sous la pluie. Jeux de société à l’hôtel.','S’il pleut, nous ne jouerons pas sur la plage. Nous ferons des jeux de société à l’hôtel.'],
      ['Brouillard possible · Si la vue est mauvaise, pas de visite du phare. Film au cinéma.','S’il y a du brouillard, nous ne visiterons pas le phare. Nous irons au cinéma.'],
      ['Risque de tempête · Pas de nuit sous la tente en cas de tempête. Chambre au village.','S’il y a une tempête, nous ne dormirons pas sous la tente. Nous prendrons une chambre au village.'],
    ]),
  },

  // A2.15 · Consignes administratives du cabinet de garde
  2351:{
    format:'dialogue',quantite:2,consigne:'Lisez le message du cabinet. Soulignez ce que le cabinet vous demande de faire, après « il faut que ».',
    cas:textes([
      ['Le cabinet ouvre à 8 h.\nIl faut que vous apportiez votre carte d’assurance.','vous apportiez votre carte d’assurance'],
      ['Il faut que vous veniez à la réception.\nLe médecin est encore en rendez-vous.','vous veniez à la réception'],
      ['L’hôpital est à côté du cabinet.\nIl faut que vous preniez l’entrée du cabinet de garde.','vous preniez l’entrée du cabinet de garde'],
      ['Il faut que vous complétiez le formulaire à l’accueil.\nLe stylo est sur la table.','vous complétiez le formulaire à l’accueil'],
      ['Le rendez-vous a changé.\nIl faut que vous confirmiez la nouvelle heure.','vous confirmiez la nouvelle heure'],
      ['Il faut que vous rappeliez le secrétariat avant midi.\nLa ligne sera fermée cet après-midi.','vous rappeliez le secrétariat avant midi'],
    ]),
  },
  2352:{
    format:'choix',consigne:'Entourez la forme correcte du verbe après « il faut que vous ».',
    cas:[
      {phrase:'Il faut que vous … au cabinet à midi.',choix:['venez','veniez'],reponse:'veniez'},
      {phrase:'Il faut que vous … votre carte d’assurance.',choix:['preniez','prenez'],reponse:'preniez'},
      {phrase:'Il faut que vous … à l’accueil avant 9 h.',choix:['êtes','soyez'],reponse:'soyez'},
      {phrase:'Il faut que vous … votre numéro de dossier.',choix:['ayez','avez'],reponse:'ayez'},
      {phrase:'Il faut que vous … une copie du formulaire.',choix:['fassiez','faites'],reponse:'fassiez'},
      {phrase:'Il faut que vous … le nom du médecin.',choix:['dites','disiez'],reponse:'disiez'},
      {phrase:'Il faut que vous … la nouvelle date.',choix:['notez','notiez'],reponse:'notiez'},
      {phrase:'Il faut que vous … par la porte du cabinet de garde.',choix:['entriez','entrez'],reponse:'entriez'},
    ],
  },
  2353:{
    format:'transformer',consigne:'Vous travaillez à l’accueil du cabinet. Reformulez chaque consigne en commençant par « Il faut que vous ».',
    cas:textes([
      ['Prenez votre carte d’assurance.','Il faut que vous preniez votre carte d’assurance.'],
      ['Venez au premier étage.','Il faut que vous veniez au premier étage.'],
      ['Signez la fiche du cabinet.','Il faut que vous signiez la fiche du cabinet.'],
      ['Faites une copie de votre attestation.','Il faut que vous fassiez une copie de votre attestation.'],
      ['Attendez votre tour dans la salle.','Il faut que vous attendiez votre tour dans la salle.'],
      ['Soyez à l’heure pour le rendez-vous.','Il faut que vous soyez à l’heure pour le rendez-vous.'],
      ['Écrivez le nom du médecin.','Il faut que vous écriviez le nom du médecin.'],
      ['Lisez les horaires du cabinet de garde.','Il faut que vous lisiez les horaires du cabinet de garde.'],
    ]),
  },
  2354:{
    format:'agenda',quantite:1,ouvert:true,consigne:'Écrivez un rappel au patient. Réunissez les deux indications avec « Il faut que vous » puis « et que vous ».',
    cas:[
      {titre:'Rendez-vous du matin',cartes:['Venir à 9 h','Apporter la carte d’assurance'],reponse:'Il faut que vous veniez à 9 h et que vous apportiez votre carte d’assurance.'},
      {titre:'Première visite',cartes:['Entrer par la cour','Donner son nom à l’accueil'],reponse:'Il faut que vous entriez par la cour et que vous donniez votre nom à l’accueil.'},
      {titre:'Nouvelle date',cartes:['Noter le rendez-vous de mardi','Confirmer par téléphone'],reponse:'Il faut que vous notiez le rendez-vous de mardi et que vous confirmiez par téléphone.'},
      {titre:'Dossier incomplet',cartes:['Faire une copie de la carte','Signer le formulaire'],reponse:'Il faut que vous fassiez une copie de la carte et que vous signiez le formulaire.'},
      {titre:'Cabinet de garde',cartes:['Prendre un ticket à la réception','Attendre son numéro'],reponse:'Il faut que vous preniez un ticket à la réception et que vous attendiez votre numéro.'},
    ],
  },

  // A2.15 · Le patient reprend la consigne du dentiste à son compte
  2361:{
    format:'relier',quantite:2,consigne:'La personne à la réception s’adresse au patient. Le patient répète la consigne pour lui-même. Reliez chaque phrase à son rôle.',
    cas:[
      {paires:[['Il faut que vous veniez au contrôle.','La réception'],['Il faut que je vienne au contrôle.','Le patient']],reponse:'Le patient dit « je vienne ».'},
      {paires:[['Il faut que j’apporte la radiographie.','Le patient'],['Il faut que vous apportiez la radiographie.','La réception']],reponse:'Le patient commence par « j’apporte » après « que ».'},
      {paires:[['Il faut que je confirme la date.','Le patient'],['Il faut que vous confirmiez la date.','La réception']],reponse:'La réception dit « vous confirmiez ».'},
      {paires:[['Il faut que vous preniez un rendez-vous.','La réception'],['Il faut que je prenne un rendez-vous.','Le patient']],reponse:'Le patient dit « je prenne ».'},
      {paires:[['Il faut que je reste dans la salle d’attente.','Le patient'],['Il faut que vous restiez dans la salle d’attente.','La réception']],reponse:'La réception dit « vous restiez ».'},
    ],
  },
  2362:{
    format:'choix',quantite:2,consigne:'Le patient répète ce que le cabinet dentaire lui a demandé. Cochez la consigne qui correspond exactement à sa phrase.',
    cas:[
      {support:'Il faut que je vienne à 15 h pour le contrôle.',choix:['Venez au contrôle à 15 h.','Venez à 15 h pour une radio.'],reponse:'Venez au contrôle à 15 h.'},
      {support:'Il faut que je rappelle le dentiste demain matin.',choix:['Revenez au cabinet demain matin.','Rappelez le dentiste demain matin.'],reponse:'Rappelez le dentiste demain matin.'},
      {support:'Il faut que j’apporte mon ancienne radiographie.',choix:['Apportez votre dernière facture.','Apportez votre ancienne radiographie.'],reponse:'Apportez votre ancienne radiographie.'},
      {support:'Il faut que je reste dans la salle d’attente.',choix:['Attendez dans la salle d’attente.','Attendez devant le cabinet.'],reponse:'Attendez dans la salle d’attente.'},
      {support:'Il faut que je confirme le rendez-vous par écrit.',choix:['Confirmez la visite par téléphone.','Confirmez la visite par écrit.'],reponse:'Confirmez la visite par écrit.'},
      {support:'Il faut que je demande une copie du dossier.',choix:['Demandez une copie du dossier.','Rapportez la copie du dossier.'],reponse:'Demandez une copie du dossier.'},
    ],
  },
  2363:{
    format:'dialogue',consigne:'Vous êtes le patient. Répétez la consigne de la réception en commençant par « Il faut que je vienne ». Gardez les précisions.',
    cas:textes([
      ['Il faut que vous veniez demain pour la radiographie.','Il faut que je vienne demain pour la radiographie.'],
      ['Il faut que vous veniez avec votre dossier.','Il faut que je vienne avec mon dossier.'],
      ['Il faut que vous veniez avant votre rendez-vous.','Il faut que je vienne avant mon rendez-vous.'],
      ['Il faut que vous veniez chercher la facture.','Il faut que je vienne chercher la facture.'],
      ['Il faut que vous veniez au cabinet de la gare.','Il faut que je vienne au cabinet de la gare.'],
      ['Il faut que vous veniez avec la date de votre dernier contrôle.','Il faut que je vienne avec la date de mon dernier contrôle.'],
    ]),
  },
  2364:{
    format:'message',quantite:1,ouvert:true,consigne:'Écrivez à un proche pour lui dire ce que le dentiste vous demande. Commencez la consigne par « Il faut que je » ou « Il faut que j’ ».',
    cas:textes([
      ['Le dentiste dit « Apportez la radiographie mardi. »','Il faut que j’apporte la radiographie mardi. Peux-tu me la laisser sur la table ?'],
      ['La dentiste dit « Prenez un rendez-vous pour le contrôle. »','Il faut que je prenne un rendez-vous pour le contrôle. Je vais appeler demain.'],
      ['Le dentiste dit « Soyez au cabinet à midi. »','Il faut que je sois au cabinet à midi. Je te retrouverai après.'],
      ['La dentiste dit « Écrivez votre adresse sur la fiche. »','Il faut que j’écrive mon adresse sur la fiche. Tu connais notre code postal ?'],
      ['Le dentiste dit « Revenez chercher votre dossier vendredi. »','Il faut que je revienne chercher mon dossier vendredi. Tu peux venir avec moi ?'],
    ]),
  },

  // A2.16 · Le carnet du coureur
  2371:{
    format:'recit',consigne:'Dans le carnet du coureur, soulignez uniquement les mots qui indiquent une habitude passée.',
    cas:textes([
      ['Chaque samedi, je courais au parc.\nUn jour, j’ai oublié mes baskets.','Chaque samedi'],
      ['Hier, nous avons changé de piste.\nAvant, nous faisions le même parcours tous les matins.','tous les matins'],
      ['Deux fois par semaine, Léa faisait son jogging.\nLundi dernier, elle a essayé le vélo.','Deux fois par semaine'],
      ['Une fois, mon chronomètre est tombé.\nD’habitude, je le gardais au poignet.','D’habitude'],
      ['À chaque course, nous portions le même survêtement.\nCe dimanche, nous avons changé de tenue.','À chaque course'],
      ['Un matin, Max a perdu sa gourde.\nIl la remplissait toujours avant de partir.','toujours'],
    ]),
  },
  2372:{
    format:'trous',quantite:2,consigne:'Retirez « -ons » au verbe au présent. Écrivez le radical seul, puis ajoutez « -ais » pour compléter le souvenir avec « je ».',
    cas:phrases([
      ['Nous courons. Radical … . Avant, je … au parc.','cour | courais'],
      ['Nous remplissons nos gourdes. Radical … . Avant, je … ma gourde à la fontaine.','rempliss | remplissais'],
      ['Nous prenons le chronomètre. Radical … . Avant, je … ma montre.','pren | prenais'],
      ['Nous faisons du jogging. Radical … . Avant, je … de la gymnastique.','fais | faisais'],
      ['Nous finissons la course. Radical … . Avant, je … le parcours à pied.','finiss | finissais'],
      ['Nous mettons nos baskets. Radical … . Avant, je … mes chaussures devant le parc.','mett | mettais'],
      ['Nous buvons de l’eau. Radical … . Avant, je … après la course.','buv | buvais'],
      ['Nous partons ensemble. Radical … . Avant, je … avec ma sœur.','part | partais'],
    ]),
  },
  2373:{
    format:'trous',consigne:'Complétez les souvenirs du parcours de santé. Conjuguez les deux verbes à l’imparfait.',
    cas:phrases([
      ['Avant chaque course, Léa … (remplir) sa gourde et … (attacher) ses chaussures.','remplissait | attachait'],
      ['Chaque dimanche, nous … (faire) un tour et nous … (courir) jusqu’au lac.','faisions | courions'],
      ['Avant le départ, tu … (mettre) tes baskets et tu … (chercher) ton chronomètre.','mettais | cherchais'],
      ['Les coureurs … (lever) les bras et … (plier) les genoux.','levaient | pliaient'],
      ['En hiver, je … (porter) un survêtement et je … (partir) plus tard.','portais | partais'],
      ['Après le jogging, vous … (boire) de l’eau et vous … (marcher) lentement.','buviez | marchiez'],
      ['Sur la piste, je … (compter) mes pas et je … (garder) le même rythme.','comptais | gardais'],
      ['À midi, on … (avoir) peu de temps et on … (finir) près de l’entrée du parc.','avait | finissait'],
      ['À chaque tour, mes amies … (prendre) une photo et … (noter) leur temps.','prenaient | notaient'],
    ]),
  },
  2374:{
    format:'frise',quantite:2,consigne:'Racontez avec « je ». Mettez l’action en cours à l’imparfait, puis ajoutez « quand » et l’événement soudain au passé composé.',
    cas:[
      {titre:'Léa raconte',support:'En cours · Courir au parc\nSoudain · Tomber',reponse:'Je courais au parc quand je suis tombée.'},
      {titre:'Marc raconte',support:'En cours · Remplir ma gourde\nSoudain · Entendre le départ',reponse:'Je remplissais ma gourde quand j’ai entendu le départ.'},
      {titre:'Inès raconte',support:'En cours · Marcher sur la piste\nSoudain · Perdre ma chaussure',reponse:'Je marchais sur la piste quand j’ai perdu ma chaussure.'},
      {titre:'Sami raconte',support:'En cours · Faire mon jogging\nSoudain · Glisser sur une feuille',reponse:'Je faisais mon jogging quand j’ai glissé sur une feuille.'},
      {titre:'Nora raconte',support:'En cours · Attendre les autres coureurs\nSoudain · Voir mon frère',reponse:'J’attendais les autres coureurs quand j’ai vu mon frère.'},
      {titre:'Léo raconte',support:'En cours · Regarder le chronomètre\nSoudain · Tomber sur le genou',reponse:'Je regardais le chronomètre quand je suis tombé sur le genou.'},
    ],
  },

  // A2.16 · Deux saisons sportives
  2381:{
    format:'classer',quantite:2,consigne:'Lisez les phrases. Indiquez la lettre de l’ancienne saison puis celle de la nouvelle. Observez les verbes.',
    cas:[
      {cartes:['A · Nous faisons du yoga.','B · Nous faisions du judo.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'B | A',explication:'Faisions est à l’imparfait. Faisons est au présent.'},
      {cartes:['A · Je jouais au rugby.','B · Je joue au tennis.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'A | B',explication:'Jouais indique une ancienne habitude.'},
      {cartes:['A · Vous allez au gymnase.','B · Vous alliez au stade.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'B | A',explication:'Alliez est ici à l’imparfait. Allez est au présent.'},
      {cartes:['A · Les enfants avaient une séance par semaine.','B · Ils ont deux séances.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'A | B',explication:'Avaient décrit la saison passée.'},
      {cartes:['A · Nous étions en salle.','B · Nous sommes à la piscine.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'A | B',explication:'Étions est à l’imparfait. Sommes est au présent.'},
      {cartes:['A · Tu pratiques le karaté.','B · Tu pratiquais la natation.'],phrase:'Ancienne saison … . Nouvelle saison … .',reponse:'B | A',explication:'Pratiquais montre que le sport a changé.'},
    ],
  },
  2382:{
    format:'trous',quantite:2,consigne:'Complétez avec le verbe « aller ». Choisissez l’imparfait ou le présent selon la période indiquée.',
    cas:[
      {photos:photos('a2-l16','le stade','la piscine'),phrase:'Avant, nous … au stade. Aujourd’hui, nous … à la piscine.',reponse:'allions | allons'},
      {photos:[photo('a2-l16','le gymnase'),photo('salsaA2','la salle de sport')],phrase:'Maintenant, tu … au gymnase. Avant, tu … à la salle de sport.',reponse:'vas | allais'},
      {photos:[photo('a2-l06','le parc'),photo('a2-l16','le stade')],phrase:'L’an passé, les joueurs … au parc. Cette saison, ils … au stade.',reponse:'allaient | vont'},
      {photos:[photo('a2-l16','le judo','La salle de judo'),photo('a2-l16','le tennis','Le club de tennis')],phrase:'Aujourd’hui, je … à la salle de judo. Avant, je … au club de tennis.',reponse:'vais | allais'},
      {photos:[photo('a2-l16','la piscine'),photo('sentierA2','le lac')],phrase:'Avant, vous … à la piscine. Désormais, vous … au lac.',reponse:'alliez | allez'},
      {photos:[photo('a2-l16','le football','Le club de football'),photo('a2-l16','le gymnase')],phrase:'Cette année, Léa … au club de football. Avant, elle … au gymnase.',reponse:'va | allait'},
      {photos:[photo('a2-l16','le basketball','Le terrain de basket'),photo('a2-l16','l’escalade','Le mur d’escalade')],phrase:'Avant, on … sur le terrain de basket. À présent, on … au mur d’escalade.',reponse:'allait | va'},
    ],
  },
  2383:{
    format:'transformer',quantite:2,consigne:'Le coach raconte la saison passée. Remplacez « nous » par « ils » dans les deux phrases. Gardez l’imparfait.',
    exemple:'Être → ét- · Nous étions au club. → Ils étaient au club.',
    cas:textes([
      ['Nous jouions au rugby le mercredi. Nous étions au stade.','Ils jouaient au rugby le mercredi. Ils étaient au stade.'],
      ['Nous suivions un cours de karaté. Nous portions une ceinture blanche.','Ils suivaient un cours de karaté. Ils portaient une ceinture blanche.'],
      ['Nous avions deux séances. Nous faisions du yoga le lundi.','Ils avaient deux séances. Ils faisaient du yoga le lundi.'],
      ['Nous allions à la patinoire. Nous prenions le bus ensemble.','Ils allaient à la patinoire. Ils prenaient le bus ensemble.'],
      ['Nous nagions le matin. Nous finissions avant le travail.','Ils nageaient le matin. Ils finissaient avant le travail.'],
      ['Nous étions dans la même équipe. Nous commencions par une partie de football.','Ils étaient dans la même équipe. Ils commençaient par une partie de football.'],
    ]),
  },
  2384:{
    format:'tableau',quantite:1,ouvert:true,consigne:'Lisez les deux horaires du club. Comparez les entraînements en deux phrases avec « nous ». Employez l’imparfait puis le présent.',
    cas:[
      {colonnes:['Avant','Maintenant'],lignes:[['Tennis le jeudi','Natation le lundi']],reponse:'Avant, nous jouions au tennis le jeudi. Maintenant, nous faisons de la natation le lundi.'},
      {colonnes:['Avant','Maintenant'],lignes:[['Yoga en salle à 18 h','Yoga au parc à midi']],reponse:'Nous faisions du yoga en salle à 18 h. Maintenant, nous faisons du yoga au parc à midi.'},
      {colonnes:['Avant','Maintenant'],lignes:[['Karaté deux fois par semaine','Judo une fois par semaine']],reponse:'Nous pratiquions le karaté deux fois par semaine. À présent, nous faisons du judo une fois par semaine.'},
      {colonnes:['Avant','Maintenant'],lignes:[['Rugby le dimanche au stade','Basket-ball le samedi au gymnase']],reponse:'Nous jouions au rugby le dimanche au stade. Maintenant, nous jouons au basket-ball le samedi au gymnase.'},
      {colonnes:['Avant','Maintenant'],lignes:[['Patinage le mercredi matin','Escalade le mercredi soir']],reponse:'Nous faisions du patinage le mercredi matin. Maintenant, nous faisons de l’escalade le mercredi soir.'},
    ],
  },
}
