import { cap, lines } from '../a1/support'
import { makeBank, type ExerciseCase } from '../model'

// Le point de vue est donné avant l’obstacle. Le fait concédé et la
// décision sont tous deux maintenus dans la réponse au conseil de quartier.
const avis=lines(`
nous/voulons/voulions/vouloir/un jardin partagé/nous proposons deux places de livraison
les commerces/ont/aient/avoir/besoin de stationnement/ils acceptent de rendre quatre places aux habitants
le terrain/est/soit/être/petit/les voisins proposent un potager
le quartier/a/ait/avoir/peu de bancs/nous gardons une aire de jeu
la livraison/prend/prenne/prendre/du temps/le chauffeur accepte un horaire précis
la commune/veut/veuille/vouloir/plus de verdure/elle garde un accès au marché
le passage piéton/est/soit/être/proche/nous demandons un second passage devant l’école
le marché/a/ait/avoir/lieu le matin/le fleuriste préfère livrer la veille
la piste cyclable/fait/fasse/faire/un détour/les élèves la préfèrent à la route
les voisins/sont/soient/être/pressés/ils prennent le temps de consulter le plan
nous/avons/ayons/avoir/peu de moyens/nous installerons un abri à vélos
le vote/a/ait/avoir/lieu demain/je veux encore écouter les habitants
la rue/devient/devienne/devenir/piétonne/les secours gardent un accès direct
le commerçant/perd/perde/perdre/une place devant sa boutique/il soutient le projet
le jardin/est/soit/être/public/les habitants proposent de le fermer la nuit
le camion/peut/puisse/pouvoir/se garer au coin/le livreur préfère venir à vélo
le café/tient/tienne/tenir/à sa terrasse/le patron accepte un trottoir plus large
la circulation/est/soit/être/dense/nous refusons une nouvelle voie
la proposition/revient/revienne/revenir/plus cher/elle protège mieux les arbres
le dossier/contient/contienne/contenir/des photos/le comité veut voir la rue
les places réservées/sont/soient/être/rarement occupées/la régie refuse de les supprimer
le parc/est/soit/être/à deux pas/les familles souhaitent un coin de verdure dans la cour
la place/peut/puisse/pouvoir/accueillir des fêtes/le club demande une salle couverte
le soleil/revient/revienne/revenir/au printemps/le jardinier demande un abri
le voisin/veut/veuille/vouloir/un terrain de sport/il vote pour les jeux des petits
les bus/vont/aillent/aller/au centre/je défends le retour du tram
le train/part/parte/partir/plus tôt/nous prenons le bus direct
les tarifs/sont/soient/être/élevés/les abonnés gardent leur voiture au garage
le trajet à pied/prend/prenne/prendre/vingt minutes/la classe marche jusqu’au musée
nous/sommes/soyons/être/en retard/nous attendons le feu vert
l’arrêt de tram/est/soit/être/loin/les résidents ne veulent pas le déplacer
la rue/a/ait/avoir/deux sorties/les taxis font demi-tour
le détour/fait/fasse/faire/trois kilomètres/le cycliste évite le tunnel
la gare/a/ait/avoir/un ascenseur/le groupe préfère la rampe
les vélos/sont/soient/être/autorisés ici/je descends du mien devant la crèche
la commune/prévoit/prévoie/prévoir/un parking couvert/les commerçants gardent leurs arceaux à vélos
la navette/peut/puisse/pouvoir/prendre dix passagers/nous partons à six
le guichet/est/soit/être/fermé/nous achetons les billets sur place
les travaux/font/fassent/faire/du bruit/le restaurant garde sa terrasse ouverte
la rue principale/conduit/conduise/conduire/au port/le guide choisit les ruelles
le feu/est/soit/être/vert/je laisse traverser le dernier piéton
la pente/est/soit/être/raide/notre voisine rejoint le marché à pied
le bus de nuit/a/ait/avoir/du retard/les voyageurs attendent à l’arrêt
le passage souterrain/est/soit/être/plus court/les parents préfèrent le trajet éclairé
les rues du centre/sont/soient/être/fermées/les clients viennent toujours à la librairie
la piste/rejoint/rejoigne/rejoindre/le parc/nous demandons de la prolonger jusqu’à la piscine
les voitures/ont/aient/avoir/la priorité/le conducteur laisse passer le vélo
la ville/fait/fasse/faire/des économies/elle maintient les bus scolaires
la résidente/peut/puisse/pouvoir/prendre un taxi/elle choisit le covoiturage
le tram/revient/revienne/revenir/dans cinq minutes/le voyageur continue à pied
`).map((row):ExerciseCase=>{
  const [subject,indicative,subjunctive,infinitive,end,position]=row.split('/')
  const obstacle=subject+' '+indicative+' '+end
  const source=cap(position)+'. '+cap(obstacle)+'.'
  return [cap(position)+'. Comment reconnaître l’obstacle sans changer d’avis ?',
    'Même si '+subject+' ['+indicative+'] '+end+', '+position+'.',
    subjunctive,infinitive,source,
    'Placez le second fait après « Même si ». Gardez la position de départ.',infinitive,
    '« Même si » introduit une concession. On garde l’indicatif « '+indicative+' » et la décision annoncée.']
})
const plan=makeBank('b1-l15-1','Après « même si », gardez l’indicatif. L’obstacle ne change pas la décision.',
  'Reconnaissez un obstacle et défendez votre position.',avis,2)
export const compromis={
  ...plan,
  cases:plan.cases.map(c=>({...c,production:c.source+' Défendez la décision en commençant par « Même si ».'})),
}
