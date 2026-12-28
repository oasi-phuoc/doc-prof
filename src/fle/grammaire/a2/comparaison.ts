import { lines, series, task } from '../a1/support'

// Deux logements ou deux itinéraires précis et une seule mesure à comparer.
// Le signe vient directement des valeurs affichées.
const housing = lines(`
Le studio/le deux-pièces/cher/CHF/830/1150|La cuisine/le salon/grande/m²/16/16|La cave/le garage/froide/°C/8/14|Le balcon/la terrasse/long/m/7/4|Le loyer de juin/celui de mai/élevé/CHF/930/930
La chambre du fond/le bureau/lumineuse/lux/530/310|Le mur du jardin/le portail/haut/m/2/3|La maison/le chalet/ancienne/ans/110/90|La porte/la fenêtre/large/cm/90/90|Le couloir/le hall/étroit/cm/95/180
Le forfait d’eau/celui du gaz/cher/CHF/28/40|La place couverte/la place dehors/coûteuse/CHF/90/60|Le local à vélos/le grenier/spacieux/m²/20/20|La garantie/le premier loyer/importante/CHF/2200/1100|Le séjour/la cuisine/chaud/°C/18/21
Le bail du studio/le contrat du garage/long/mois/12/6|Le logement en ville/la ferme/bruyant/dB/61/35|La remise du bailleur/la hausse prévue/forte/CHF/45/45|Le toit du garage/celui de la maison/récent/ans/3/30|La cour/le potager/petite/m²/50/12
Le chauffage au gaz/le chauffage au bois/cher/CHF/80/100|La fenêtre du salon/celle du bureau/haute/cm/120/120|La rampe de la cave/celle du garage/raide/%/8/12|La rue du stade/la place du marché/calme/dB/42/68|Le prix au mètre carré/le tarif du quartier/bas/CHF/16/20
Le parking de nuit/le parking de jour/cher/CHF/4/4|La douche/la baignoire/large/cm/90/75|Le jardin commun/le parc/grand/m²/200/800|Le délai de départ/le délai prévu/court/jours/30/45|La facture de janvier/celle de mars/lourde/CHF/210/150
Le nouvel appartement/le précédent/petit/m²/66/66|La peinture du couloir/celle du salon/ancienne/ans/6/2|Le dépôt du quartier/le box privé/économique/CHF/95/120|La chambre des enfants/celle des parents/fraîche/°C/19/19|La table de la cuisine/le bureau/longue/cm/140/90
Le trajet vers la gare/celui vers la poste/long/min/15/7|Le terrain en pente/le terrain plat/cher/CHF/50000/80000|La pièce sous le toit/le salon/basse/cm/210/250|La facture de nettoyage/le devis/élevée/CHF/300/300|Le matelas/le canapé/lourd/kg/25/70
Le loyer charges comprises/le prix annoncé/élevé/CHF/1270/1180|La porte de service/la porte principale/étroite/cm/75/90|Le robinet neuf/le vieux robinet/économique/L par minute/6/12|La terrasse en bois/le balcon/large/m/3/3|La résidence du lac/le bâtiment voisin/haute/étages/7/4
Le déménagement/la location du fourgon/coûteux/CHF/630/180|Le quartier nord/le centre/peuplé/habitants/1300/2200|La chambre meublée/la chambre vide/chère/CHF/620/620|Le jardin de devant/celui de derrière/ensoleillé/heures de soleil/8/4|Le coût du ménage/le budget prévu/élevé/CHF/75/100
`)
const travel = lines(`
Le bus scolaire/le train/rapide|La marche vers le centre/le trajet à vélo/longue|Le détour par la forêt/la route du lac/court|La montée à pied/la descente/lente|Le bus sans arrêt/la voiture en ville/rapide
La liaison de nuit/celle du matin/longue|Le passage par le tunnel/le col/rapide|Le voyage en bateau/celui en car/long|La sortie de ville/le retour/courte|La navette/le taxi/lente
Le trajet en tram/celui en métro/rapide|La correspondance à Sion/la pause à Martigny/longue|Le trajet pour le cours/celui pour le travail/court|La traversée du pont/le passage souterrain/rapide|Le tour du village/la promenade au lac/long
La ligne de la gare/celle du stade/lente|Le retour à la maison/le départ pour le bureau/rapide|La course en taxi/le trajet à pied/courte|Le bus express/le bus local/rapide|Le trajet en hiver/celui en été/long
Le voyage sans bagages/le voyage en groupe/court|La piste cyclable/la rue principale/rapide|La sortie à midi/celle du soir/lente|Le parcours en famille/la balade en solo/long|La traversée en ferry/le trajet par la côte/courte
Le changement de quai/la sortie de la gare/rapide|Le départ en vacances/le retour/long|La montée en cabine/le chemin à pied/rapide|Le passage par la rampe/celui par les marches/long|La visite à la ferme/la sortie au parc/courte
La route par la vallée/le trajet par le haut/lente|La moto/la camionnette de livraison/rapide|Le transport des meubles/celui des cartons/long|La pause sur le quai/la marche au guichet/courte|Le train régional/le train direct/lent
La descente à ski/la descente en cabine/rapide|Le circuit du marché/la tournée des magasins/long|La marche sous la pluie/celle par beau temps/lente|Le trajet avec travaux/celui de lundi/court|Le vol pour Genève/la liaison ferroviaire/rapide
La balade avec le chien/le tour du parc/longue|Le car postal/le minibus/lent|La livraison à domicile/le retrait au dépôt/rapide|Le retour du dimanche/celui du vendredi/long|La visite du quartier/le tour du centre/courte
Le passage à la douane/le contrôle des billets/long|La course à pied/la marche tranquille/rapide|La marche en montagne/la randonnée en plaine/lente|Le trajet vers le chantier/le trajet vers le dépôt/court|La liaison vers le musée/celle vers le théâtre/rapide
`)
const inverse = new Set([
  'court',
  'courte',
  'rapide',
  'étroit',
  'étroite',
  'froide',
  'récent',
  'petite',
  'calme',
  'bas',
  'petit',
  'basse',
  'économique',
  'fraîche',
])
const minutes = lines(`
18/27|25/10|35/35|40/26|15/21
55/50|30/30|45/24|12/16|20/20
15/11|6/10|14/14|7/12|27/36
22/18|35/26|12/42|19/30|40/40
53/60|16/12|34/29|52/40|35/55
7/7|95/80|10/75|25/18|50/50
40/31|17/22|58/39|6/8|45/27
14/14|26/38|24/15|29/25|65/180
34/29|18/18|40/27|32/47|50/65
11/5|9/18|65/65|21/28|17/20
`)
function compare(unit: string, items: string[]) {
  return series(
    unit,
    'Comparez les mesures. Plus grand • 8 > 5. Moins grand • 5 < 8. Aussi grand • 5 = 5.',
    'Comparez les deux éléments dans cet ordre. Utilisez que.',
    items,
    (row, i) => {
      const [a, b, adj, measure, left, right] = (unit === 'a2-l18' ? row + '/min/' + minutes[i] : row).split(
        '/',
      )
      const equal = left === right
      const word = equal ? 'aussi' : Number(left) > Number(right) !== inverse.has(adj) ? 'plus' : 'moins'
      const data =
        a +
        ' • ' +
        left +
        ' ' +
        measure +
        '. ' +
        b[0].toUpperCase() +
        b.slice(1) +
        ' • ' +
        right +
        ' ' +
        measure +
        '.'
      const hint = left + ' ' + measure + ' puis ' + right + ' ' + measure
      return task(
        a + ' est [' + word + '] ' + adj + ' que ' + b + '.',
        ['plus', 'moins', 'aussi'].filter((w) => w !== word),
        data,
        'Comparez avec « ' + adj + ' ».',
        data + ' Que dis-tu avec « ' + adj + ' » ?',
        hint,
        left +
          (equal ? ' = ' : Number(left) > Number(right) ? ' > ' : ' < ') +
          right +
          '. ' +
          (equal
            ? 'C’est la même mesure.'
            : inverse.has(adj)
              ? 'La valeur la plus basse indique « plus ' + adj + ' ».'
              : 'La valeur la plus haute indique « plus ' + adj + ' ».'),
      )
    },
  )
}
export const comparisons = [compare('loyersA2', housing), compare('a2-l18', travel)]
