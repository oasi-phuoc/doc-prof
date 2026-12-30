import { lines, series, task, vowel } from '../a1/support'

// La petite barre précède le futur attendu. L’infinitif sert pour la
// transformation et le choix du verbe ne dépend pas d’un autre tirage.
const boat = lines(`
le bateau est complet/on/prendra/prendre/le sentier|le lac est calme/je/louerai/louer/une barque|le quai ferme/tu/rejoindras/rejoindre/le village à pied|le vent tombe/nous/partirons/partir/à la voile|la pente est raide/vous/ferez/faire/une pause
la passerelle ouvre/ils/traverseront/traverser/la rivière|le départ est retardé/on/visitera/visiter/le port|il reste des places/je/monterai/monter/à bord|tu es fatigué/on/attendra/attendre/la navette|le chemin est coupé/nous/reviendrons/revenir/par la route
la carte est gratuite/vous/prendrez/prendre/un exemplaire|le chien est accepté/elle/voyagera/voyager/avec lui|le prix baisse/je/paierai/payer/le supplément|le garde donne son accord/tu/pourras/pouvoir/pêcher|le soleil brille/ils/nageront/nager/dans la baie
la forêt est ouverte/nous/marcherons/marcher/sous les arbres|le moteur tombe en panne/on/utilisera/utiliser/les rames|tu vois une balise/tu/tourneras/tourner/à gauche|le phare est ouvert/je/monterai/monter/au sommet|la plage est propre/elles/pique-niqueront/pique-niquer/sur le sable
le guide est là/vous/poserez/poser/vos questions|la brume disparaît/on/verra/voir/les montagnes|tu rates le dernier bateau/je/viendrai/venir/te chercher|les enfants ont faim/nous/ouvrirons/ouvrir/le sac|le pont bouge/il/fera/faire/demi-tour
la cabane est libre/elles/dormiront/dormir/sur place|la descente glisse/tu/sortiras/sortir/les bâtons|on entend le signal/nous/quitterons/quitter/le pont|le bateau longe la rive/je/prendrai/prendre/des photos|la nuit approche/vous/allumerez/allumer/les lampes
le parcours est court/on/continuera/continuer/jusqu’au village|la vue est belle/il/dessinera/dessiner/le paysage|le billet est valable/tu/garderas/garder/la même place|les vagues sont fortes/nous/resterons/rester/à terre|les vélos sont admis/ils/viendront/venir/avec le groupe
le camping est loin/je/porterai/porter/la tente|le kiosque est fermé/on/achètera/acheter/les billets en ligne|le bateau part tôt/vous/déjeunerez/déjeuner/à bord|la route est longue/tu/rempliras/remplir/ta gourde|les marches sont hautes/elle/donnera/donner/la main au petit
la pêche est bonne/nous/mangerons/manger/du poisson|la réserve est accessible/ils/observeront/observer/les oiseaux|la source est sèche/on/cherchera/chercher/une fontaine|le groupe est en avance/je/proposerai/proposer/un détour|le tarif inclut le retour/vous/garderez/garder/le ticket
mes amis arrivent/nous/partagerons/partager/le bateau|le port est fermé/tu/appelleras/appeler/le capitaine|le panneau est rouge/on/changera/changer/de direction|le car passe ici/elle/descendra/descendre/au barrage|le chemin est plat/je/pousserai/pousser/la poussette
`)
const rain = lines(`
il pleut/on/ira/aller/au musée|la neige tient/nous/ferons/faire/de la luge|la pluie cesse/tu/sortiras/sortir/le vélo|le temps reste gris/je/finirai/finir/mon roman|la piscine est ouverte/vous/nagerez/nager/à l’intérieur
les chaussures sont mouillées/elles/changeront/changer/de tenue|la tente prend l’eau/on/louera/louer/un chalet|il y a du brouillard/nous/éviterons/éviter/le col|la route est inondée/je/reporterai/reporter/la visite|la foudre approche/tu/entreras/entrer/dans le bâtiment
le parc ferme/ils/joueront/jouer/aux cartes|le vent se lève/elle/rentrera/rentrer/le linge|le sol est humide/vous/mettrez/mettre/des bottes|la sortie est annulée/on/réservera/réserver/un bowling|le cinéma est plein/je/choisirai/choisir/un film en ligne
la cuisine est libre/nous/préparerons/préparer/des crêpes|le match est reporté/tu/regarderas/regarder/une série|les enfants ont froid/il/allumera/allumer/le chauffage|la grêle commence/ils/gareront/garer/la voiture à couvert|le camping ferme/on/appellera/appeler/un hôtel
il fait meilleur/je/retournerai/retourner/à la plage|le chemin sèche/vous/irez/aller/cueillir des fruits|le ciel reste couvert/nous/décalerons/décaler/le vol en ballon|le festival continue/elle/achètera/acheter/un imperméable|les nuages passent/tu/verras/voir/les étoiles
le guide annule/on/demandera/demander/un remboursement|la salle est chauffée/elles/organiseront/organiser/un loto|le train est bloqué/je/préviendrai/prévenir/la famille|la terrasse est couverte/nous/dînerons/dîner/dehors|le soleil revient/vous/ouvrirez/ouvrir/les volets
les pistes sont fermées/tu/visiteras/visiter/la fromagerie|la rivière monte/on/renoncera/renoncer/au canoë|il neige demain/je/partirai/partir/plus tard|le linge reste humide/elle/utilisera/utiliser/le séchoir|la température baisse/nous/boirons/boire/un chocolat chaud
le spectacle a lieu/ils/prendront/prendre/des places au fond|le lac déborde/vous/suivrez/suivre/la déviation|la cour est vide/on/installera/installer/un abri|le car ne passe plus/tu/attendras/attendre/mon appel|le soleil sort/je/ferai/faire/sécher les sacs
la patinoire ouvre/nous/louerons/louer/des patins|la météo annonce du gel/il/vérifiera/vérifier/les pneus|les parapluies sont en vente/je/prendrai/prendre/le modèle pliant|le jardin est fermé/on/découvrira/découvrir/les serres|le bus est en retard/vous/patienterez/patienter/au café
la chambre est chaude/tu/laisseras/laisser/le manteau ici|la pluie dure encore/elles/écriront/écrire/des cartes|les trains circulent/nous/rejoindrons/rejoindre/les cousins|la balade est possible/je/porterai/porter/un chapeau|le tonnerre revient/on/coupera/couper/la musique
`)
function condition(unit: string, items: string[]) {
  return series(
    unit,
    'Si + présent, puis futur simple. Si tu viens, je préparerai le repas.',
    'Annoncez le projet. Commencez par si.',
    items,
    (row) => {
      const [test, person, verb, inf, rest] = row.split('/')
      const start = (test.startsWith('il ') ? 'S’' : 'Si ') + test + ', '
      const subject = person === 'je' && vowel(verb) ? 'j’' : person + ' '
      const source = start + person + ' • ' + inf + ' ' + rest + '.'
      const wrong = verb.endsWith('a') ? verb + 's' : verb.replace(/(ai|as|ons|ez|ont)$/, 'a')
      return task(
        start + subject + '[' + verb + '] ' + rest + '.',
        [inf, wrong],
        source,
        'Mettez la deuxième action au futur simple.',
        source + ' Que se passera-t-il ?',
        inf,
        'Après si, gardez le présent. Avec « ' + person + ' », le futur est « ' + verb + ' ».',
      )
    },
  )
}
export const holidays = [condition('sentierA2', boat), condition('a2-l14', rain)]
