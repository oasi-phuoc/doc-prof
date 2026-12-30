import { cap, lines, series, task, vowel } from '../a1/support'
const feelings = [
  'Je suis ravi',
  'La mairie regrette',
  'Le garde est surpris',
  'Les voisins sont contents',
  'Nous sommes fiers',
  'Tu es déçu',
  'Le club se réjouit',
  'On s’étonne',
  'Les élèves sont tristes',
  'Je suis heureuse',
]
export const nature = series(
  'b1-l14-1',
  'La réaction vient après le fait. Pour ce fait terminé, utilisez avoir ou être au subjonctif présent puis le participe passé.',
  'Réagissez à un fait terminé. Utilisez le subjonctif passé pour le fait.',
  lines(`
le couple/a/planté une haie|les élèves/ont/nettoyé la rive|vous/avez/financé un potager|la ville/a/ouvert le sentier|tu/as/recueilli un hérisson
le gel/a/détruit les fleurs|les campeurs/ont/laissé des déchets|le vent/a/cassé la clôture|les machines/ont/abîmé le chemin|la sécheresse/a/vidé le bassin
la louve/est/revenue|les oiseaux/sont/partis si tôt|le lac/a/gelé en avril|les chamois/sont/descendus au village|la forêt/a/repris vie
vous/avez/sauvé le tilleul|le bus/est/passé à l’électricité|les enfants/ont/construit des nichoirs|la crèche/a/semé des légumes|les cyclistes/ont/obtenu un abri
notre projet/a/gagné un prix|tu/as/réduit ta consommation|la classe/est/arrivée en tête|les familles/ont/partagé leurs graines|notre groupe/a/réparé le bisse
les guides/ont/annulé la sortie|le loup/a/quitté la réserve|la branche/est/tombée|les chasseurs/ont/refusé le débat|le comité/a/reporté le vote
la piste/est/devenue plus sûre|les bénévoles/sont/venus nombreux|vous/avez/donné des outils|la vallée/a/retrouvé ses papillons|tu/as/filmé les castors
la source/a/tari|les arbres/ont/perdu leurs feuilles|la neige/est/restée en mai|le lynx/a/traversé la route|les marmottes/sont/sorties du terrier
le vieux chêne/est/mort|les poussins/ont/disparu|la grêle/a/frappé la vigne|les travaux/ont/déplacé la mare|la rivière/est/devenue grise
on/a/trié le verre|les chevreuils/sont/rentrés dans le bois|la commune/a/limité les éclairages|les panneaux/ont/produit assez de courant|vous/avez/protégé les abeilles
`),
  (row, i) => {
    const [s, aux, tail] = row.split('/')
    const h = feelings[Math.floor(i / 5)]
    const dict: Record<string, string> = {
      a: 'ait',
      ont: 'aient',
      as: 'aies',
      avez: 'ayez',
      est: 'soit',
      sont: 'soient',
    }
    const sub = dict[aux]
    const [pp, ...b] = tail.split(' ')
    const fact = cap(s) + ' ' + aux + ' ' + tail + '.'
    return task(
      h +
        (vowel(s) ? ' qu’' : ' que ') +
        s +
        ' [' +
        sub +
        ' ' +
        pp +
        ']' +
        (b.length ? ' ' + b.join(' ') : '') +
        '.',
      [
        aux + ' ' + pp,
        (
          {
            ait: 'aient',
            aient: 'ait',
            aies: 'ayez',
            ayez: 'aies',
            soit: 'soient',
            soient: 'soit',
          } as Record<string, string>
        )[sub] +
          ' ' +
          pp,
      ],
      fact,
      'Commencez par « ' + h + ' que ».',
      fact + ' Comment poursuivre « ' + h + ' » ?',
      undefined,
      'Le fait est terminé. Après cette réaction, « ' +
        aux +
        ' » devient « ' +
        sub +
        ' ». Gardez le participe « ' +
        pp +
        ' ».',
    )
  },
)

export const concession = series(
  'b1-l15-1',
  'Après bien que, utilisez le subjonctif. Après même si, utilisez l’indicatif. Après malgré, placez un groupe nominal.',
  'Exprimez un obstacle et un résultat inattendu. Vérifiez la forme après le lien.',
  lines(`
le passage soit étroit/le fauteuil passe|le bus ait du retard/je suis à l’heure|la pente soit raide/elle monte à vélo|les quais soient loin/on entend le train|le moteur fasse du bruit/le bébé dort
la rue soit piétonne/des voitures passent|le chantier prenne deux mois/le magasin reste ouvert|le trajet soit long/les enfants marchent|les voisins aient peur/ils aident le chien|le tunnel soit fermé/la file avance
la ville veuille plus de bancs/la place reste vide|le taxi soit cher/il plaît aux étudiants|la fête soit finie/la musique continue|le quartier ait changé/je reconnais le mur|le car soit plein/le chauffeur s’arrête
les avis soient partagés/le conseil vote le plan|ce détour fasse peur/on le tente
le feu est vert/je laisse passer le camion|la station est proche/il prend sa voiture|la rue a un trottoir/on marche sur la route
le ticket est gratuit/il faut le valider|le pont a rouvert/le trafic reste lent|les trains sont rares/nous venons en train|le parking est payant/toutes les places sont prises|mon vélo a un panier/je porte mon sac
le tram est rapide/tu préfères le métro|la neige a fondu/la piste reste fermée|la gare est fermée/le kiosque vend des billets|le bus fait un détour/le tarif reste le même|les freins sont neufs/la roue grince
le marché a déménagé/les clients reviennent|la cabine est petite/les skis entrent|le lac est loin/on le voit du balcon|ma rue a deux sorties/on se perd
le brouillard/le facteur trouve la ferme|la grève/un bus arrive|les barrières/un chien traverse|le vent/les vélos restent debout|les travaux/la pharmacie livre le quartier|la panne de courant/le portail fonctionne
le manque de lumière/je vois la borne|la descente/elle pédale encore|la foule/on trouve deux sièges|la fermeture du guichet/je change mon billet|le froid/les voisins jouent aux cartes dehors
la pluie/le défilé continue|le poids des sacs/il monte à pied|la boue/les chaussures restent propres|les klaxons/le musicien continue|la distance/ma fille vient à trottinette
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const n = Math.floor(i / 17)
    const opts = ['Bien que', 'Même si', 'Malgré']
    const mode = ['le subjonctif', 'l’indicatif', 'un groupe nominal'][n]
    return task(
      '[' + opts[n] + '] ' + a + ', ' + b + '.',
      opts.filter((_, k) => k !== n),
      'Obstacle · ' + a + '. Résultat · ' + b + '.',
      'Reliez les deux éléments. Gardez les mots donnés.',
      cap(b) + '. Comment ajouter l’obstacle « ' + a + ' » ?',
      undefined,
      'Dans « ' + a + ' », on reconnaît ' + mode + '. Commencez avec « ' + opts[n] + ' ».',
    )
  },
)
