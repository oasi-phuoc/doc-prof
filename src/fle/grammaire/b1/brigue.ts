import { lines, lower, cap } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// La phrase de départ présente le trajet dans l’ordre des actions. Le futur
// antérieur concerne l’étape indispensable, même en seconde position.
const steps = lines(`
Je/acheter/aurai acheté/mon billet à l’automate/je rejoindrai le quai
Nous/vérifier/aurons vérifié/le numéro du train/nous monterons dans la voiture de tête
La voyageuse/arriver/sera arrivée/à Brigue/elle cherchera son hôtel
Les contrôleurs/ouvrir/auront ouvert/les portes/les voyageurs descendront
Vous/lire/aurez lu/le panneau des départs/vous me confirmerez le quai
Le guichet/fermer/aura fermé/à midi/l’automate restera disponible
Tu/charger/auras chargé/ton abonnement sur ton téléphone/tu pourras présenter le code
Les enfants/ranger/auront rangé/leurs valises/le couloir sera libre
La navette/partir/sera partie/du parvis/on fermera la barrière
Le conducteur/recevoir/aura reçu/le signal de départ/le train quittera la gare
Nous/franchir/aurons franchi/le col/la ligne descendra vers la vallée
Les voyageuses/descendre/seront descendues/du train/elles prendront le bus
Le guide/compter/aura compté/les participants/le groupe traversera la passerelle
Mon voisin/récupérer/aura récupéré/sa canne/je rangerai ma valise
Vous/imprimer/aurez imprimé/la réservation/vous pourrez retrouver vos places
Le guichetier/annuler/aura annulé/le billet en double/il vérifiera le remboursement
Nous/traverser/aurons traversé/le passage souterrain/nous verrons la voie cinq
Tu/poser/auras posé/ton sac au vestiaire/tu pourras visiter la gare
La cheffe de bord/annoncer/aura annoncé/la prochaine gare/je préparerai mes affaires
Mes amis/revenir/seront revenus/du guichet/nous choisirons une correspondance
La gare/rétablir/aura rétabli/le courant/les automates fonctionneront
Vous/changer/aurez changé/de train à Lausanne/vous passerez au wagon-restaurant
Le groupe/prendre/aura pris/le train direct/on appellera le chauffeur
Je/obtenir/aurai obtenu/la confirmation du report/je décalerai ma réunion
L’agente/terminer/aura terminé/son appel/elle examinera mon billet
Tu/noter/auras noté/le nouveau quai/tu préviendras tes collègues
La mécanicienne/contrôler/aura contrôlé/les freins/le train pourra repartir
Nous/atteindre/aurons atteint/la frontière/le contrôleur vérifiera les passeports
Les cyclistes/attacher/auront attaché/les vélos/ils regagneront leurs sièges
Mon cousin/rendre/aura rendu/la clé du casier de la gare/il récupérera sa pièce
Vous/valider/aurez validé/vos billets/vous pourrez emprunter le funiculaire
Le train/entrer/sera entré/en gare/les portes du quai se déverrouilleront
Je/rejoindre/aurai rejoint/ma classe sur le quai/je donnerai le billet collectif au professeur
Les agents/dégager/auront dégagé/la voie/les trains circuleront à nouveau
La famille/sortir/sera sortie/de la gare/elle suivra les panneaux du tram
Le personnel/installer/aura installé/la rampe/ma voisine montera avec son fauteuil
Tu/finir/auras fini/de réserver la couchette/je paierai les repas
Le brouillard/disparaître/aura disparu/sur le lac/on verra les montagnes du train
Nous/échanger/aurons échangé/nos places/les deux enfants voyageront ensemble
Les derniers voyageurs/monter/seront montés/à bord/le chef de gare donnera le départ
La compagnie/préciser/aura précisé/la durée des travaux/nous choisirons notre trajet
Je/trouver/aurai trouvé/le bureau des objets perdus/je signalerai ma valise oubliée
Le train de nuit/passer/sera passé/sous le pont/la route rouvrira
Vous/enregistrer/aurez enregistré/votre réduction/le prix du trajet baissera
La voyageuse/mettre/aura mis/son sac dans le filet/elle pourra déplier la tablette
Les élèves/choisir/auront choisi/leur date de retour/je demanderai un tarif de groupe
Nous/apprendre/aurons appris/le motif du retard/nous informerons les passagers
Le dernier bus/arriver/sera arrivé/devant la gare/le conducteur attendra les voyageurs du train
Tu/payer/auras payé/le supplément vélo/le guichet imprimera ton reçu
La guide/rentrer/sera rentrée/de son voyage en train/elle présentera son itinéraire
`).map((line,i):ExerciseCase => {
  const [subject,verb,answer,object,next] = line.split('/')
  const [aux,part]=answer.split(' ')
  const start = subject==='Je' ? 'j’' : lower(subject)+' '
  const first = start+'['+answer+'] '+object
  const inverse=i%2===1
  const marked=inverse ? cap(next)+' quand '+first+'.'
    : 'Quand '+first+', '+next+'.'
  const source=subject+' / '+verb+' '+object+'. Puis '+next+'.'
  const earlier:Record<string,string> = {
    aurai:'avais', auras:'avais', aura:'avait', aurons:'avions', aurez:'aviez', auront:'avaient',
    sera:'était', seront:'étaient',
  }
  const other = aux==='sera'?'seront':aux==='seront'?'sera':aux==='aura'?'auront':'aura'
  return ['« '+cap(next)+'. » Quelle étape précédera cette action ?',
    marked,earlier[aux]+' '+part,other+' '+part,source,
    inverse ? 'Commencez par la seconde action. Ajoutez « quand » et le futur antérieur.'
      : 'Commencez par « Quand ». Utilisez le futur antérieur pour la première étape.',
    verb, '« '+answer+' » indique l’étape déjà terminée. « '+aux+' » est au futur.']
})

// La condition est envisagée comme possible. La conséquence reste au futur,
// même quand elle est placée en tête du message au voyageur.
const options = lines(`
je/rate/raterai/raterais/le train de Brigue/je prendrai le suivant/rater
le guichet/ouvre/ouvrira/ouvrirait/après huit heures/tu achèteras ton billet à l’automate/ouvrir
vous/perdez/perdrez/perdriez/votre reçu/le guichet vérifiera le paiement/perdre
le contrôleur/demande/demandera/demanderait/ma carte/je présenterai mon abonnement/demander
le panneau/indique/indiquera/indiquerait/un autre quai/nous changerons de passage/indiquer
le bus/remplace/remplacera/remplacerait/le train de nuit/les passagers garderont leur billet/remplacer
tu/oublies/oublieras/oublierais/ta valise/on contactera les objets trouvés/oublier
la place/reste/restera/resterait/libre après Sion/je m’installerai près de la fenêtre/rester
nous/avons/aurons/aurions/dix minutes de correspondance/nous irons directement au quai/avoir
la gare/ferme/fermera/fermerait/l’entrée nord/vous sortirez côté lac/fermer
la contrôleuse/voit/verra/verrait/une erreur/elle fera corriger la réservation/voir
un retard/dépasse/dépassera/dépasserait/une heure/les voyageurs demanderont un remboursement/dépasser
on/annule/annulera/annulerait/notre train/je vous enverrai le nouvel horaire/annuler
la famille/choisit/choisira/choisirait/le tarif de groupe/elle économisera vingt francs/choisir
le quai/change/changera/changerait/pendant la pause/le chef de gare fera une annonce/changer
mes amis/réservent/réserveront/réserveraient/une couchette/ils voyageront de nuit/réserver
les automates/refusent/refuseront/refuseraient/les pièces/je paierai par carte/refuser
un enfant/voyage/voyagera/voyagerait/seul/un adulte l’attendra à l’arrivée/voyager
votre téléphone/tombe/tombera/tomberait/en panne/vous montrerez le billet imprimé/tomber
les travaux/durent/dureront/dureraient/jusqu’au soir/l’arrêt du tram sera déplacé/durer
la ligne/est/sera/serait/coupée à cause de la neige/nous dormirons sur place/être
l’équipe/arrive/arrivera/arriverait/à temps/elle prendra la première correspondance/arriver
le billet/coûte/coûtera/coûterait/plus de cinquante francs/nous renoncerons à la première classe/coûter
les voyageurs/signalent/signaleront/signaleraient/un sac oublié/l’agent contrôlera la voiture/signaler
vous/préférez/préférerez/préféreriez/un trajet direct/vous partirez une heure plus tôt/préférer
tu/prends/prendras/prendrais/le train régional/tu descendras à Martigny/prendre
mon frère/trouve/trouvera/trouverait/un siège libre/il nous fera signe/trouver
les portes/restent/resteront/resteraient/bloquées/nous préviendrons la cheffe de bord/rester
je/dois/devrai/devrais/changer de gare/je prendrai un taxi/devoir
le conducteur/attend/attendra/attendrait/les derniers passagers/le départ aura lieu à midi/attendre
le brouillard/retarde/retardera/retarderait/le bateau/notre groupe reviendra en train/retarder
nous/louons/louerons/louerions/des vélos à la gare/nous éviterons le supplément vélo/louer
vous/venez/viendrez/viendriez/par le tunnel/je vous retrouverai devant le kiosque/venir
le prix/baisse/baissera/baisserait/demain/tu réserveras le retour en ligne/baisser
on/manque/manquera/manquerait/de temps au guichet/l’automate nous permettra de partir/manquer
Nora/a/aura/aurait/la carte de réduction/elle paiera son billet à moitié prix/avoir
votre valise/pèse/pèsera/pèserait/trop lourd/un employé apportera un chariot/peser
nous/recevons/recevrons/recevrions/une alerte de grève/nous reporterons notre voyage/recevoir
tu/veux/voudras/voudrais/emporter tes skis/je réserverai une place pour le matériel/vouloir
le train/s’arrête/s’arrêtera/s’arrêterait/à Vevey/mon cousin nous rejoindra/s’arrêter
le groupe/arrive/arrivera/arriverait/sur le mauvais quai/la guide indiquera le chemin/arriver
les places de la rame/sont/seront/seraient/toutes occupées/on attendra la deuxième rame/être
le contrôleur/accepte/acceptera/accepterait/le changement/je resterai dans ce compartiment/accepter
la neige/empêche/empêchera/empêcherait/le passage du car/les skieurs redescendront en cabine/empêcher
la consigne/affiche/affichera/afficherait/complet/tu garderas ton sac avec toi/afficher
le train de Bâle/part/partira/partirait/du quai six/vous longerez le bâtiment/partir
l’application/propose/proposera/proposerait/deux itinéraires/on choisira celui sans changement/proposer
Maya/termine/terminera/terminerait/le travail plus tôt/elle avancera son départ/terminer
vous/repérez/repérerez/repéreriez/la voiture-restaurant/nous déjeunerons ensemble/repérer
les élèves/restent/resteront/resteraient/près du distributeur/le professeur les retrouvera facilement/rester
`).map((line,i): ExerciseCase => {
  const [who,verb,future,conditional,detail,consequence,infinitive] = line.split('/')
  const subject = who==='je' && /^[aeioué]/.test(verb) ? 'j’' : who+' '
  const condition = subject+'['+verb+'] '+detail
  const first = condition.replace(/[\[\]]/g,'')
  const inverted=i%2===1
  const marked=inverted ? cap(consequence)+' si '+condition+'.' : 'Si '+condition+', '+consequence+'.'
  return ['« '+cap(consequence)+'. » À quelle condition ?',
    marked, future, conditional, cap(first)+'. '+cap(consequence)+'.',
    inverted ? 'Reliez les deux faits. Placez la condition en dernier avec « si ».'
      : 'Commencez par « Si ». Gardez une conséquence au futur.',
    infinitive, 'Après « si », écrivez « '+verb+' » au présent. L’autre action est au futur.']
})

export const brigue = [
  makeBank('b1-l03-1','Pour l’étape déjà terminée, utilisez avoir ou être au futur et le participe passé.',
    'Reliez deux étapes du trajet avec le futur antérieur et le futur simple.', steps,2),
  makeBank('b1-l03-2','Après si, utilisez le présent pour la condition possible. Mettez la conséquence au futur.',
    'Prévenez un proche. Utilisez si et le présent, puis le futur.', options,2),
]
