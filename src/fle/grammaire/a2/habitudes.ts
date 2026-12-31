import {makeBank} from '../model'
import {lines,task,vowel} from '../a1/support'

// La première colonne donne la pratique actuelle, l’autre rappelle la
// routine passée de la même personne. Les activités changent réellement.
const parc=lines(`
Je fais du vélo./je/courir/courais/au parc tous les matins
Tu pars directement du travail./tu/mettre/mettais/tes baskets à la maison
Le club a changé de lieu./le groupe/démarrer/démarrait/devant le pont
Nous suivons un autre parcours./nous/longer/longions/le lac chaque dimanche
Vous avez une montre de sport./vous/utiliser/utilisiez/un chronomètre à la main
Les deux amies s’entraînent seules./elles/suivre/suivaient/un coureur du quartier
Le stade est bien éclairé./on/porter/portait/une petite lampe en hiver
J’ai un nouveau sac de sport./je/tenir/tenais/ma gourde à la main
Le matin est réservé aux cours./tu/faire/faisais/un jogging avant les cours
L’équipe travaille la vitesse./elle/privilégier/privilégiait/les longues distances
Nous avons appris une autre technique./nous/lever/levions/les genoux bien haut
Le vestiaire est à côté du terrain./vous/garder/gardiez/le survêtement pendant la course
Les amis se retrouvent le soir./ils/venir/venaient/au parc à midi
Le circuit évite les escaliers./les coureurs/monter/montaient/les marches deux par deux
La fontaine est fermée./je/remplir/remplissais/ma gourde près du kiosque
Tu préfères courir sans musique./tu/écouter/écoutais/la radio en courant
La marche remplace la course./mon frère/participer/participait/au concours du parc
Nous avons gagné en endurance./nous/manquer/manquions/de souffle après la côte
Vous arrivez à vélo./vous/rejoindre/rejoigniez/le parc à pied
La piste a un nouveau revêtement./les athlètes/choisir/choisissaient/des chaussures pour le gravier
Le parc a un terrain de sport./les voisines/faire/faisaient/de la gymnastique sur la pelouse
La sortie commence par une marche./je/bouger/bougeais/les bras pour le premier exercice
Tu connais les autres sportifs./tu/rester/restais/près du guide sportif
Le parcours fait trois kilomètres./il/mesurer/mesurait/deux kilomètres seulement
Nous utilisons maintenant un banc./nous/étirer/étirions/les jambes contre un arbre
Votre équipe est plus nombreuse./vous/courir/couriez/à trois le samedi
Le chronomètre est automatique./un bénévole/noter/notait/les temps sur une feuille
Je préfère les chemins plats./je/descendre/descendais/la pente au pas de course
Les adultes proposent une sortie familiale./ils/pousser/poussaient/les poussettes sur le chemin
Les chaussures restent sèches./on/rentrer/rentrait/avec les pieds mouillés
Tu as une seule paire de baskets./tu/changer/changeais/de chaussures selon la météo
Le groupe utilise une application./nous/dessiner/dessinions/le parcours sur une carte
Vous vous entraînez le mercredi./vous/réserver/réserviez/le vendredi pour le jogging
Les débutants viennent maintenant au parc./ils/découvrir/découvraient/le sport à l’école
Mon genou va mieux./je/marcher/marchais/pendant les pauses du groupe
La nouvelle routine dure dix minutes./elle/durer/durait/une demi-heure
Les coureurs passent par le tunnel./ils/traverser/traversaient/la route devant la gare
Le coach propose une nouvelle série./nous/tourner/tournions/les chevilles au début de la séance
Tes sorties sont régulières./tu/attendre/attendais/les vacances pour courir
Vous avez des casiers./vous/poser/posiez/vos sacs derrière la grille
Je prépare mes affaires le soir./je/chercher/cherchais/mes chaussures au dernier moment
L’entraîneuse donne le départ./le plus jeune/siffler/sifflait/au début de chaque course
Les filles font deux tours./elles/finir/finissaient/la séance après un tour
Nous arrivons ensemble./nous/partir/partions/à des heures différentes
Ton jogging se termine chez toi./tu/boire/buvais/un verre d’eau au café du parc
Vous comparez les résultats en direct./vous/lire/lisiez/les temps au tableau le lundi
La course attire des familles./le public/encourager/encourageait/les sportifs depuis les bancs
Le groupe prépare une course en montagne./les membres/viser/visaient/une course en ville
La piste ferme à dix-huit heures./je/profiter/profitais/des longues soirées au parc
Nous rentrons en tram./nous/prendre/prenions/le dernier bus après la course
`)
const entrainement=lines(`
Je pratique le kayak en été./je/nager/nageais/à la piscine du village
Tu fais du karaté./tu/jouer/jouais/au rugby avec tes cousins
Le stade ferme pour travaux./l’équipe/venir/venait/au stade deux fois par semaine
Nous avons choisi le yoga./nous/faire/faisions/de la gymnastique au club
Vous préférez le tennis en salle./vous/sortir/sortiez/vos raquettes dès le printemps
Les enfants font du judo./ils/préférer/préféraient/le football à la récréation
La piscine propose un nouveau cours./la monitrice/enseigner/enseignait/la natation aux adultes
L’hiver est plus doux./je/pratiquer/pratiquais/le patinage sur le lac
Tu t’entraînes à la maison./tu/aller/allais/au gymnase de l’école
Les jeunes choisissent la montagne./ils/apprendre/apprenaient/l’escalade en salle
Le club joue dans une autre ville./nous/recevoir/recevions/les équipes sur notre terrain
Vous avez votre propre matériel./vous/louer/louiez/un kayak à chaque sortie
La patineuse a changé de discipline./elle/courir/courait/sur la glace avec son frère
Nous avons un entraîneur de football./un parent/diriger/dirigeait/les séances du samedi
J’apprends à servir au tennis./je/tenir/tenais/ma raquette à deux mains
Tu fais des exercices de yoga./tu/commencer/commençais/la journée par la natation
On nous prête une salle./nous/danser/dansions/sur le terrain de basketball
Vous grimpez avec un guide./vous/rester/restiez/au pied du mur d’escalade
Les filles jouent au basketball./elles/lancer/lançaient/le ballon de rugby dans le jardin
Le cours de karaté change de jour./il/avoir/avait/lieu le lundi soir
La sortie en kayak se fait en groupe./je/pagayer/pagayais/avec mon frère
Tu participes à des matchs./tu/regarder/regardais/le football depuis les tribunes
La sportive s’entraîne en plein air./elle/faire/faisait/du judo au centre sportif
Nous faisons une seule séance par semaine./nous/venir/venions/au gymnase presque tous les jours
Vous nagez dans le grand bassin./vous/apprendre/appreniez/à nager avec une planche
Les joueurs arrivent en bus./ils/traverser/traversaient/la ville pour rejoindre le stade
Le yoga commence plus tôt./la professeure/accueillir/accueillait/le groupe à midi
J’ai trouvé un club de rugby./je/chercher/cherchais/un partenaire de tennis
Tu utilises une autre raquette./tu/emprunter/empruntais/la raquette de ton voisin
Les familles assistent aux matchs./elles/suivre/suivaient/les résultats à la radio
Le gymnase accueille un tournoi./nous/installer/installions/des tapis pour le cours de judo
Vous préférez le kayak en lac./vous/descendre/descendiez/la rivière avec le club
La piste de patinage a changé./les enfants/tourner/tournaient/autour des plots rouges
La piscine ferme en été./on/organiser/organisait/des courses de natation en juillet
Je m’entraîne à grimper./je/monter/montais/les escaliers du stade pour préparer la saison
Tu as un nouveau professeur./tu/répéter/répétais/les mouvements de karaté devant le miroir
Les amis jouent au tennis./ils/partager/partageaient/un ballon de basketball
Notre entraînement dure une heure./nous/finir/finissions/la séance au bout de trente minutes
Vous suivez le cours de yoga en ligne./vous/poser/posiez/vos tapis près des fenêtres
Le club de football a grandi./les bénévoles/ouvrir/ouvraient/le vestiaire avec une seule clé
L’équipe se retrouve le samedi./elle/préparer/préparait/les matchs le dimanche matin
Je cours sur la piste./je/porter/portais/le maillot de mon équipe de rugby
Tu t’entraînes sans les autres./tu/participer/participais/aux relais de natation
Les joueurs se répartissent le travail./le capitaine/choisir/choisissait/les exercices de basketball
Nous recevons le planning sur nos téléphones./nous/noter/notions/les heures du gymnase dans un carnet
Vous restez dans la région./vous/partir/partiez/en stage de judo à l’étranger
Les débutantes grimpent sur le mur du club./elles/observer/observaient/les prises depuis le sol
La rencontre finit au stade./les deux équipes/boire/buvaient/une limonade après le match
La saison de kayak commence en mars./je/attendre/attendais/le mois de mai pour naviguer
Nous faisons du sport le matin./nous/terminer/terminions/notre journée à la piscine
`)

function habitude(unit:string,rows:string[]){
  return makeBank(unit,'Pour parler d’une ancienne habitude, utilisez l’imparfait. Vérifiez la terminaison qui correspond au sujet.',
    'Racontez la pratique passée à l’imparfait.',rows.map(row=>{
      const [maintenant,qui,infinitif,imparfait,fin]=row.split('/')
      const sujet=qui==='je' && vowel(imparfait)?'j’':qui+' '
      const autre=imparfait.endsWith('ait')?imparfait.slice(0,-1)+'s':imparfait.replace(/(ais|ions|iez|aient)$/,'ait')
      const source='Avant • '+qui+' • '+infinitif+' '+fin
      return task('Avant, '+sujet+'['+imparfait+'] '+fin+'.',[infinitif,autre],source,
        'Exprimez cette habitude à l’imparfait.',maintenant+' '+source+'. Quelle était la routine ?',
        infinitif,'« Avant » indique l’ancienne habitude. Avec « '+qui+' », écrivez « '+imparfait+' ».')
    }),2)
}
export const habitudes=[habitude('parcoursSanteA2',parc),habitude('a2-l16',entrainement)]
