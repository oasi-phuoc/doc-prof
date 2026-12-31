import {makeBank} from '../model'
import {lines, task} from '../a1/support'

// Chaque ligne décrit une décision immobilière ou un déplacement. La mesure
// reste liée à son libellé dans chaque format, y compris le corrigé à l'oral.
const locations=lines(`
Le studio du centre/le logement au village/cher/CHF par mois/960/830
La maison près du lac/le chalet en montagne/grande/m²/94/120
Le jardin de la villa/la cour de l’immeuble/spacieux/m²/60/60
Le loyer de septembre/celui du mois dernier/élevé/CHF/1030/1080
Le chauffage électrique/le chauffage au bois/coûteux/CHF par an/1180/750
Le quartier de la gare/la rue du marché/bruyant/dB/68/76
La réparation du toit/le devis initial/chère/CHF/3400/3400
Le dernier étage/le premier/calme/dB/29/54
Le rez-de-chaussée/le sous-sol/chaud/°C/19/14
Le garage à vélos/le local à poussettes/large/m/4/4
Le grenier de Léa/la cave de son voisin/petit/m²/17/9
Le montant des charges/le prix du parking/bas/CHF par mois/75/120
La surface du séjour/celle des deux chambres/importante/m²/28/28
La location du chalet/la chambre à l’hôtel/économique/CHF par nuit/145/120
La salle de bains/la cuisine/froide/°C/16/22
La fenêtre du bureau/celle du salon/haute/cm/145/125
Le balcon côté rue/la terrasse sur le jardin/ensoleillé/heures de soleil/3/7
Le bail actuel/le contrat proposé/long/mois/24/24
La garantie de la régie/la caution demandée en ligne/élevée/CHF/3500/2600
Le couloir d’entrée/le passage vers la buanderie/étroit/cm/112/95
La chambre sous le toit/le salon en été/fraîche/°C/28/22
Le petit immeuble blanc/la résidence voisine/récent/ans/6/35
La villa avec garage/la ferme rénovée/ancienne/ans/80/80
La porte de la cave/celle de la remise/basse/cm/175/190
La place de stationnement privée/le parking public/chère/CHF par jour/9/6
Le studio meublé/la chambre en colocation/lumineux/heures de soleil/5/8
Le délai pour rendre les clés/le préavis de départ/court/jours/30/90
La parcelle en pente/le terrain au bord de la route/chère/CHF par m²/420/420
La facture d’eau de la famille/celle du couple du dessus/lourde/CHF/260/180
Le devis du peintre/le budget du propriétaire/élevé/CHF/430/520
La montée au quatrième étage/le trajet en ascenseur/longue/secondes/80/25
La buanderie commune/la réserve de l’étage/grande/m²/12/12
Le mur de la cuisine/la cloison du bureau/épais/cm/12/18
Le ménage de fin de bail/le nettoyage des vitres/coûteux/CHF/480/130
Le chemin de l’école/la route de la mairie/court/m/600/750
La consommation du robinet neuf/celle de la douche/basse/L par minute/8/8
La rampe d’accès au garage/la pente de la rue/raide/%/7/12
Le déménagement avec des amis/la location du camion/cher/CHF/190/245
La chambre du fond/la pièce près de l’entrée/calme/dB/33/30
Le forfait internet de la résidence/l’offre du quartier/cher/CHF par mois/35/35
Le bâtiment de la poste/la tour des Lilas/haut/m/19/31
La cour intérieure/le square derrière la maison/petite/m²/75/160
Le loyer sans les charges/le tarif de l’annonce/bas/CHF/1250/1250
La chambre avec balcon/la pièce mansardée/spacieuse/m²/21/14
Le tapis du séjour/le sol du couloir/chaud/°C/21/19
La distance entre la gare et la maison/celle entre le parc et le chalet/grande/m/350/620
Le compteur d’eau/le radiateur de l’entrée/ancien/ans/14/14
La place couverte/le box privé/étroite/cm/230/260
La durée des travaux/le délai de la régie/longue/semaines/3/4
Le coût de l’assurance/la prime de l’an dernier/élevé/CHF/210/177
`)
const trajets=lines(`
Le bus direct/la ligne du village/rapide/17/28
La marche jusqu’à l’arrêt de bus/le trajet jusqu’à la gare/longue/9/6
Le train du matin/celui du soir/lent/44/44
Le passage vers la voie quatre/le détour par le pont/court/5/9
La file au départ/le contrôle à l’arrivée/longue/12/8
Le retour par la rive gauche/le voyage par la montagne/rapide/48/42
Le retard du car postal/celui du train régional/court/12/12
Le trajet après les travaux/le parcours de lundi/long/31/45
La correspondance à Lausanne/celle de Vevey/longue/20/7
La traversée du centre sans embouteillage/le passage par le tunnel/rapide/13/23
Le détour par l’autoroute/la route du lac/long/27/27
La piste cyclable/le chemin du parc/rapide/14/11
La durée du vol/le temps passé au contrôle/courte/45/60
Le taxi de nuit/le bus de remplacement/lent/22/36
Le téléphérique/la navette de la station/rapide/18/18
La montée à vélo/la descente à pied/longue/32/25
La sortie du parking souterrain/le passage de la barrière/lente/8/3
La course vers la pharmacie/la marche vers la poste/courte/6/10
Le trajet avec la poussette/le raccourci par les marches/rapide/21/12
La liaison en bateau/le tour de la baie en voiture/longue/37/37
Le voyage avec une seule pause/le retour avec deux arrêts/court/85/104
La livraison en camionnette/le retrait au dépôt/rapide/26/17
La balade au bord de la rivière/la visite du quartier/courte/29/29
Le tram de la gare/le métro du centre/lent/15/9
Le temps entre deux bus/la pause du conducteur/long/10/16
La descente en cabine/le sentier de la forêt/rapide/8/35
Le changement de quai à Fribourg/celui de Berne/long/11/11
La tournée du facteur à vélo/celle à pied/lente/51/75
Le passage par le marché/le trajet le long des rails/court/20/14
Le voyage de Sion à Sierre/le retour en train/rapide/16/18
La randonnée du dimanche/la sortie en famille/longue/90/90
La traversée du village en hiver/le même trajet en été/lente/23/14
Le tour de la place par le sud/le passage par la mairie/rapide/6/10
Le parcours en trottinette/le trajet en scooter/long/18/13
La marche entre les deux écoles/le détour vers la piscine/courte/17/17
La recherche d’une place de parc/le trajet depuis la maison/longue/9/7
La traversée du pont rénové/la sortie par le quai/rapide/12/7
La marche entre les quais/la traversée de la place/lente/6/4
Le retour après le concert/le trajet avant le spectacle/court/41/39
La descente sous la pluie/la montée par beau temps/lente/27/27
Le circuit devant la bibliothèque/le tour des magasins/long/33/48
La liaison avec un changement/le car sans arrêt/rapide/53/45
Le transfert vers le terminal/la marche vers la sortie/court/14/14
Le passage à la douane/le contrôle des billets/long/21/5
Le paiement au guichet/l’achat au distributeur/rapide/4/8
Le voyage au village en moto/la montée en minibus/court/31/40
La circulation vers la frontière/la traversée de la ville/lente/26/26
Le trajet de la garderie au bureau/le chemin du travail à la gare/long/19/12
La promenade avec le chien/le tour du jardin/courte/22/8
Le train pour Genève/le bus express/rapide/58/74
`)

// « Plus rapide » ou « plus calme » correspond à la mesure la plus petite.
const inverse=new Set(['rapide','court','courte','calme','petit','petite','bas','basse','économique','avantageux',
  'froid','froide','fraîche','récent','étroite','étroit'])

function comparer(unit:string, donnees:string[], trajet:boolean) {
  const regle=trajet
    ? 'Regardez le nombre de minutes. Pour le même trajet, 10 min, c’est plus rapide que 20 min. À durée égale, utilisez aussi.'
    : 'Pour comparer deux logements, placez plus, moins ou aussi avant l’adjectif et que devant le second logement.'
  const action=trajet
    ? 'Comparez les durées en une phrase. Commencez par le premier trajet.'
    : 'Comparez les deux offres en une phrase. Commencez par la première.'
  return makeBank(unit,regle,action,donnees.map(row=>{
    const parts=row.split('/')
    if (trajet) parts.splice(3,0,'min')
    const [a,b,adj,unite,gauche,droite]=parts
    const delta=Number(gauche)-Number(droite)
    const mot=!delta?'aussi':(delta>0)!==inverse.has(adj)?'plus':'moins'
    const label=(nom:string,valeur:string)=>nom[0].toUpperCase()+nom.slice(1)+' • '+valeur+' '+unite
    const source=label(a,gauche)+'. '+label(b,droite)+'.'
    const indice=gauche+' '+unite+' puis '+droite+' '+unite
    const raison=delta===0
      ? 'Les deux '+(trajet?'durées':'valeurs')+' sont identiques. On utilise « aussi ».'
      : gauche+' '+unite+(delta<0?' < ':' > ')+droite+' '+unite+'. '+
        (inverse.has(adj)?'La valeur la plus basse':'La valeur la plus haute')+' indique « plus '+adj+' ».'
    return task(a+' est ['+mot+'] '+adj+' que '+b+'.',['plus','moins','aussi'].filter(w=>w!==mot),source,
      'Comparez avec « '+adj+' ».',source+' Que dites-vous avec « '+adj+' » ?',indice,raison)
  }),2)
}
export const offres=[comparer('loyersA2',locations,false),comparer('a2-l18',trajets,true)]
