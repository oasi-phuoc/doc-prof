import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// La condition et la décision sont liées par le trajet ou par la météo.
// Le contrat de la fiche courte garde l’infinitif comme indice.
const balade=lines(`
le premier bateau est complet/nous/prendre/prendrons/celui de midi
la grotte ouvre à dix heures/je/réserver/réserverai/la première visite
les enfants ont encore de l’énergie/ils/monter/monteront/jusqu’à la cascade
la carte du sentier est mouillée/tu/suivre/suivras/les panneaux en bois
le guide propose un détour/vous/découvrir/découvrirez/un autre paysage
le lac est calme/ma sœur/louer/louera/une barque au port
le ponton est fermé/on/embarquer/embarquera/de l’autre côté du lac
tu restes sur l’île/je/revenir/reviendrai/te chercher dimanche
la forêt est en travaux/nous/choisir/choisirons/le chemin du bord de l’eau
vous arrivez avant la nuit/le gardien/ouvrir/ouvrira/la porte du camping
il reste des places à bord/les voyageurs/acheter/achèteront/un billet au guichet
les enfants veulent marcher/tu/montrer/montreras/le sentier facile
la lumière est bonne/je/photographier/photographierai/le glacier depuis la terrasse
la boussole fonctionne/vous/trouver/trouverez/le nord sur la carte
le courant devient fort/le capitaine/ralentir/ralentira/près de la rive
la randonnée dure six heures/nous/emporter/emporterons/un repas
le rocher bloque le passage/les guides/fermer/fermeront/cette partie du chemin
tu rates la traversée/je/attendre/attendrai/au café du port
la source est sèche/tu/remplir/rempliras/ta gourde au village
les randonneurs sont fatigués/ils/faire/feront/une pause près du lac
le brouillard cache la montagne/on/retourner/retournera/au chalet
la tente prend trop de place/vous/laisser/laisserez/un sac au camping
les bateaux circulent ce soir/nous/rentrer/rentrerons/par le lac
le sentier monte trop vite/le groupe/marcher/marchera/plus lentement
il y a une table près de la cascade/je/sortir/sortirai/le pique-nique
l’eau monte sous le ponton/le responsable/interdire/interdira/l’accès au quai
le guide montre les traces de renard/tu/observer/observeras/le sol de la forêt
le camping affiche complet/nous/dormir/dormirons/à l’auberge
la visite de la grotte est payante/les élèves/préparer/prépareront/la monnaie
le bateau s’arrête sur l’île/vous/descendre/descendrez/au deuxième arrêt
le glacier est visible/les touristes/voir/verront/la glace depuis le train
la piste longe la rivière/je/garder/garderai/mon chien en laisse
on trouve une place à l’ombre/nous/ouvrir/ouvrirons/la carte du parcours
la randonnée commence tôt/tu/mettre/mettras/ton réveil à six heures
les marches du ponton sont glissantes/le marin/aider/aidera/les passagers à descendre
le dernier bus est déjà parti/vous/appeler/appellerez/un taxi pour la gare
le chemin suit les rochers/les enfants/rester/resteront/près des adultes
les visiteurs veulent voir la cascade/la guide/proposer/proposera/un arrêt au belvédère
le camping accepte les vélos/je/venir/viendrai/avec ma bicyclette
la randonnée passe près de la ferme/nous/acheter/achèterons/du fromage pour le repas
la barque touche le bord/tu/attraper/attraperas/la corde du ponton
le chemin est bien indiqué/vous/pouvoir/pourrez/continuer sans boussole
il manque une personne/le capitaine/compter/comptera/les passagers sur le quai
la visite finit à midi/je/rejoindre/rejoindrai/le groupe au restaurant
le sentier est en pente/les élèves/avancer/avanceront/en file
la grotte est trop sombre/nous/allumer/allumerons/nos lampes
le vent tombe/tu/entendre/entendras/le bruit de la cascade
la forêt est très sèche/vous/renoncer/renoncerez/au feu de camp
le dernier bateau repart tôt/le groupe/réduire/réduira/la durée de la visite
le parcours change demain/je/écrire/écrirai/le nouveau trajet sur la carte
`)
const temps=lines(`
il pleut au réveil/nous/déjeuner/déjeunerons/sous la tente
le soleil revient/les enfants/aller/iront/à la plage
le vent soulève le sable/je/fermer/fermerai/le parasol
les nuages deviennent noirs/tu/mettre/mettras/ton imperméable
la mer est trop froide/vous/nager/nagerez/à la piscine
la tempête approche/le camping/ouvrir/ouvrira/le bâtiment principal
le brouillard couvre la route/nous/repousser/repousserons/le départ
la tente prend l’eau/ma famille/passer/passera/la nuit à l’hôtel
une éclaircie arrive/je/étendre/étendrai/les serviettes dehors
la grêle commence/les joueurs/quitter/quitteront/le terrain
le vent casse le parapluie/tu/acheter/achèteras/une cape de pluie
il y a de l’orage/la plage/rester/restera/fermée
le ciel est clair ce soir/vous/voir/verrez/les étoiles depuis le jardin
le givre recouvre le pare-brise/je/nettoyer/nettoierai/la vitre avant de partir
le bateau reste au port/nous/visiter/visiterons/le musée de la mer
les enfants ont froid après la baignade/les parents/préparer/prépareront/du chocolat chaud
une flaque bloque le passage/tu/contourner/contourneras/l’entrée du camping
le soleil tape fort/on/chercher/cherchera/une place à l’ombre
un arc-en-ciel apparaît/je/prendre/prendrai/une photo avec mon téléphone
il reste du brouillard au sommet/vous/choisir/choisirez/la promenade en ville
le sable est humide/nous/lire/lirons/sur la terrasse couverte
le vent souffle vers la mer/le moniteur/annuler/annulera/le cours de voile
les routes sont glissantes/les voyageurs/attendre/attendront/la fin de la tempête
il fait beau samedi/tu/pouvoir/pourras/sortir ton vélo
les nuages cachent le coucher du soleil/je/revenir/reviendrai/demain avec mon appareil photo
l’orage dure toute la soirée/la mairie/déplacer/déplacera/le spectacle dans la salle
la pluie s’arrête/nous/faire/ferons/le tour du vieux port
la météo annonce des averses/vous/garder/garderez/un parapluie dans le sac
la tente est sèche/tu/ranger/rangeras/la toile avant le départ
la nuit est froide/mes amis/dormir/dormiront/avec une couverture en plus
le ciel devient gris/je/rentrer/rentrerai/le linge du balcon
la pluie continue à midi/nous/manger/mangerons/dans un restaurant du village
la mer est agitée/les enfants/jouer/joueront/aux cartes avec nous
il gèle cette nuit/le jardinier/protéger/protégera/les plantes du camping
ton imperméable est trop petit/je/prêter/prêterai/ma veste de pluie
le soleil se lève tôt/tu/partir/partiras/avant la chaleur
le sentier reste mouillé/vous/porter/porterez/des chaussures de marche
la plage est vide après la pluie/nous/dessiner/dessinerons/des formes dans le sable
un avis de tempête apparaît/le capitaine/prévenir/préviendra/les passagers
il neige en montagne/mes cousins/louer/loueront/des raquettes
la tente bouge à cause du vent/tu/renforcer/renforceras/les attaches
les nuages disparaissent ce soir/je/observer/observerai/la lune avec les enfants
une grosse vague mouille les serviettes/nous/changer/changerons/de place
la pluie devient plus forte/vous/entrer/entrerez/dans le café voisin
l’orage s’éloigne/les campeurs/reprendre/reprendront/leur promenade
le soleil entre dans la chambre/je/baisser/baisserai/le store pour la sieste
le brouillard tombe sur le lac/le sauveteur/suspendre/suspendra/les sorties en barque
il fait trop chaud à midi/tu/éviter/éviteras/la plage à cette heure
le vent se calme avant le soir/nous/installer/installerons/la table dehors
le temps change encore/vous/consulter/consulterez/le bulletin météo du matin
`)

function excursions(unit:string,rows:string[]) {
  return makeBank(unit,'Après si, gardez la condition au présent. Mettez la décision au futur simple. Si le vent tombe, nous partirons.',
    'Écrivez la condition et la décision en une seule phrase.',rows.map(row=>{
      const [condition,qui,infinitif,futur,fin]=row.split('/')
      const debut=(/^ils? /.test(condition)?'S’':'Si ')+condition+', '
      const sujet=qui==='je' && /^[aeioué]/.test(futur)?'j’':qui+' '
      const autre=futur.endsWith('a')?futur+'s':futur.replace(/(ai|as|ons|ez|ont)$/,'a')
      const source=debut+qui+' • '+infinitif+' '+fin+'.'
      return task(debut+sujet+'['+futur+'] '+fin+'.',[infinitif,autre],source,
        'Gardez la condition au présent et mettez le projet au futur simple.',source+' Quelle décision prendrez-vous ?',infinitif,
        'Avec « '+qui+' », écrivez « '+futur+' » au futur simple. La condition reste au présent.')
    }),2)
}
export const projets=[excursions('sentierA2',balade),excursions('a2-l14',temps)]
