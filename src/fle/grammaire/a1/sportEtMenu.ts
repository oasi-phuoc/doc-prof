import { makeBank } from '../model'
import { lines, task } from './support'

const sports=lines(`
Piste au bord du lac/Je/du vélo avec mon grand frère
Après les cours/Tu/de la natation le mardi soir
Au gymnase/La classe/de l’escalade sur le mur bleu
Au parc/Nous/du yoga sous les arbres
Départ du refuge/Vous/de la randonnée dans la vallée
Équipe du village/Les filles/du football avec leurs amies
Arts martiaux/Mon fils/du judo au club de quartier
Patinoire en plein air/Je/du patinage avant le souper
Nouveau groupe/Tu/du tennis avec une raquette légère
Vacances en montagne/Nous/du ski sur la piste verte
Sortie sur la rivière/Le guide/du kayak avec deux visiteurs
Loisirs en famille/Les parents/de la marche nordique le dimanche
Premier entraînement/Vous/du sport avec les débutants
Club régional/Elles/du cyclisme sur route
À la piscine/Je/des longueurs dans le grand bassin
Dans la cour/Tu/des passes avec le ballon rouge
Avant le match/Nous/des exercices pour les jambes
Centre de loisirs/Les enfants/de la gymnastique au sol
Sur la plage/Vous/du volley avec une autre famille
Nouveau cours/La monitrice/de la danse devant le miroir
Balade à cheval/Je/de l’équitation pendant les vacances
Tour du quartier/Ils/de la course à pied après le travail
Sur la neige/Tu/de la luge avec tes cousins
Festival sportif/Les élèves/du basket dans la salle voisine
Au bord de l’eau/Nous/de la voile sur un petit bateau
Fin de journée/Il/du vélo pour rentrer chez lui
Devant la classe/Vous/une démonstration de karaté
Sur la terrasse/Ma voisine/du yoga sur son tapis violet
Gymnastique douce/Je/des mouvements lents avec les bras
Matinée au stade/Tu/du saut en hauteur avec le groupe
Club du mercredi/Les amis/du badminton dans le préau
En montagne/Nous/du ski de fond sur la boucle facile
Centre nautique/La famille/du canoë sur le lac
Projet de la classe/Vous/un parcours avec des obstacles
Après le travail/Mes collègues/de la boxe dans un club
Tournoi de quartier/Je/du tennis de table avec mon voisin
Sur la glace/Tu/du hockey à la patinoire de la ville
Rendez-vous du soir/Elles/une promenade après le repas
Équipe de l’école/Nous/de la course sur la piste rouge
Séance du matin/Mon frère/des exercices sur le tapis
Jeux de ballon/Vous/du handball le vendredi
Vacances au soleil/Les touristes/de la plongée près de la plage
Sortie du week-end/Je/de la marche avec le chien
École de cirque/Elle/des figures avec un ruban
Pratique en salle/Tu/de l’escrime avec un masque
À la campagne/Nous/du VTT dans la forêt
Club de sport/Vous/du tir à l’arc en été
Heure libre/Les garçons/du roller dans le parc
Répétition du spectacle/La danseuse/un tour sur un pied
Préparation de la course/Je/un échauffement sur le terrain`)

const sport=makeBank('faireA1',
  'Je fais, tu fais, elle fait, nous faisons, vous faites, ils font.',
  'Présentez le sport ou le geste avec faire au présent.',
  sports.map((row,i)=>{
    const [situation,sujet,suite]=row.split('/')
    const forme=sujet==='Je'||sujet==='Tu'?'fais':sujet==='Nous'?'faisons':sujet==='Vous'?'faites':
      /^(Les |Mes |Ils|Elles)/.test(sujet)?'font':'fait'
    const autres=['fais','fait','faisons','faites','font'].filter(v=>v!==forme)
    const source=sujet+' (faire) '+suite+'.'
    return task(sujet+' ['+forme+'] '+suite+'.',[autres[i%4],autres[(i+1)%4]],source,
      'Conjuguez faire au présent.',situation+' • '+source+' Comment présenter cette activité ?',situation,
      'Avec « '+sujet+' », écrivez « '+forme+' ».')
  }),2)

const restaurant=lines(`
la salade composée/Je prends/pour commencer/Entrée végétarienne
le fromage de chèvre/La cuisinière ajoute/sur les tartines/Pain grillé
l’omelette/Nous partageons/aux fines herbes/Repas à deux
les frites/Vous servez/avec le plat du jour/Menu de midi
le gratin/Je préfère/avec une sauce légère/Carte du soir
la soupe de légumes/Le serveur apporte/dans un bol/Restaurant du quartier
les champignons/On met/dans la quiche/Recette du chef
la purée/Tu demandes/avec les légumes/Repas des enfants
le brocoli/Mon voisin aime manger/avec du beurre/Choix du voisin
l’eau/La cliente commande/pour toute la table/Boissons
le jambon/Il y a/dans ce sandwich/Question sur la viande
la quiche/Je voudrais/aux épinards/Part du jour
les olives/Notre amie apporte/pour l’apéritif/Avant le repas
l’huile/Vous versez/sur la salade/Assaisonnement
la salade/Le restaurant propose/avec le fromage/Accompagnement
le riz/Nous choisissons/au lieu des pâtes/Plat sans viande
les tomates/La serveuse coupe/pour la salade/Préparation en salle
le pain complet/J’achète/pour les sandwichs/Pique-nique
la saucisse/Ton plat contient/de la région/À vérifier avant de commander
l’ail/Le chef utilise/pour la sauce/Saveur du jour
les pois chiches/Elles font cuire/pour le buffet/Plat chaud
le poisson/Vous mangez/le vendredi/Menu de la semaine
la farine/La pâte contient/de blé/Ingrédients
l’ananas/Elle commande/pour son dessert/Fruit frais
le chocolat/On râpe/sur la glace/Décoration du dessert
les noix/Je trouve/dans cette tarte/Dessert maison
la crème/Le pâtissier fouette/pour le gâteau/Fin du repas
les légumes grillés/Tu ajoutes/dans ton assiette/Buffet en libre-service
le sel/Un client demande/au serveur/Sur la table
l’oignon/Nous coupons/pour la soupe/Entrée chaude
la mozzarella/Le cuisinier pose/sur la pizza/Four à bois
le lait/Je bois/au petit déjeuner/Boisson du matin
les pommes de terre/Le chef prépare/au four/Plat de saison
l’orange/On met/dans la salade de fruits/Dessert léger
le miel/Elle mélange/avec le yaourt/Petit déjeuner au café
la glace/Le garçon sert/dans une coupe/Dessert froid
les carottes râpées/Les clients prennent/pour commencer/Buffet des entrées
la confiture/Tu étales/sur ta tartine/À la cafétéria
le beurre/Nous faisons fondre/dans la poêle/Cuisine ouverte
l’eau gazeuse/Je choisis/avec une tranche de citron/Commande au bar
la sauce/L’équipe prépare/pour le gratin/Service de midi
les épinards/Je mange/avec un œuf dur/Assiette végétarienne
le tofu/La carte propose/à la place du poulet/Alternative à la viande
les lentilles/Mes voisins de table choisissent/avec du riz/À deux au restaurant
la moutarde/Vous préférez/dans la vinaigrette/Choix de la sauce
le thé/Après le dessert, je prends/à la menthe/Boisson chaude
l’huile d’olive/Le restaurant offre/avec le pain/Accueil des clients
la soupe de courge/Il reste/dans la casserole/En fin de service
le sucre/Mon frère rajoute/dans son café/Au café
les fruits frais/Nous servons/pour finir le repas/Menu de saison`)

const menu=makeBank('partitifsA1',
  'Pour une quantité non précisée, dites du riz, de la soupe, de l’eau ou des fruits.',
  'Complétez la commande avec du, de la, de l’ ou des.',
  restaurant.map((row,i)=>{
    const [aliment,debut,suite,repere]=row.split('/')
    const article=aliment.match(/^(le |la |l’|les )/)![0]
    const nom=aliment.slice(article.length)
    const forme=['du','de la','de l’','des'][['le ','la ','l’','les '].indexOf(article)]
    const autres=['du','de la','des'].filter(v=>v!==forme)
    const source=debut+' • '+aliment+' • '+suite
    return task(debut+' ['+forme+']'+(article==='l’'?'':' ')+nom+' '+suite+'.',
      [autres[i%autres.length],autres[(i+1)%autres.length]],source,
      'Utilisez un article qui indique une quantité non précisée.',repere+' • '+source+'. Comment nommer ce produit ?',
      repere+' • '+aliment,'Pour « '+aliment+' », écrivez « '+forme+(article==='l’'?'':' ')+nom+' ».')
  }),2)

export const activitesEtMenu=[sport,menu]
