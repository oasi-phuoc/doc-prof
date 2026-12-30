import { cap, lines, series, task } from '../a1/support'

// Deux étapes dans l’ordre réel du trajet.
const time = ['Quand', 'Dès que', 'Une fois que']
const infinitives = lines(`
acheter|recevoir|franchir|poser|cesser
quitter|trouver|vérifier|accoster|boucler
déjeuner|rouvrir|échanger|compter|remplir
sauvegarder|localiser|changer|disparaître|lire
rembourser|atteindre|atterrir|baliser|récupérer
vider|retrouver|finir|ranger|examiner
charger|noter|louer|confirmer|déclarer
baisser|attacher|mettre|annoncer|obtenir
arriver|descendre|entrer|sortir|partir
passer|monter|tomber|rentrer|parvenir
`)
export const future = series(
  'b1-l03-1',
  'Une étape sera déjà terminée avant la suivante. Pour la première, mettez avoir ou être au futur. Ajoutez le participe passé.',
  'Indiquez les deux étapes. Mettez la première au futur antérieur.',
  lines(`
nous/acheté les billets/on choisira les places|tu/reçu ton visa/tu réserveras le vol|le taxi/franchi le col/je te rappellerai|vous/posé vos sacs/le guide viendra|la neige/cessé/on dégagera la piste
le train/quitté Sion/le café ouvrira|nous/trouvé un abri/je sortirai la carte|les douaniers/vérifié le coffre/on repartira|le bateau/accosté/les vélos débarqueront|tu/bouclé ta valise/je la pèserai
les enfants/déjeuné/nous visiterons les ruines|la commune/rouvert le pont/le bus passera ici|vous/échangé les francs/comptez les pièces|la guide/compté les marcheurs/le groupe avancera|nous/rempli les gourdes/la randonnée commencera
tu/sauvegardé le plan/coupe les données|les secours/localisé le chalet/ils enverront une équipe|le garage/changé la roue/on reprendra la route|la brume/disparu/tu verras le lac|vous/lu les conditions/signez le bail
la compagnie/remboursé le vol/je paierai l’hôtel|nous/atteint la frontière/il faudra ralentir|le pilote/atterri/vous pourrez appeler|les bénévoles/balisé le sentier/on fera le tour|tu/récupéré ton vélo/rejoins le groupe
vous/vidé les casiers/rendez les clés|la batterie/retrouvé sa charge/je commanderai un taxi|nous/fini la traversée/tu prendras le volant|le pêcheur/rangé ses filets/il nous emmènera|les experts/examiné la paroi/le chemin rouvrira
le ferry/chargé les voitures/la rampe remontera|tu/noté le numéro/efface la photo|nous/loué des skis/on prendra la cabine|le musée/confirmé la visite/je préviendrai la classe|vous/déclaré la perte/l’agence vous aidera
la marée/baissé/les piétons passeront|les passagers/attaché leur ceinture/le car démarrera|tu/mis ton casque/on fera une descente|la contrôleuse/annoncé la voie/nous irons sur le quai|nous/obtenu le code/tu ouvriras la boîte
la navette/*arrivée/les portes coulisseront|les skieurs/*descendus au village/le stade fermera|vous/*entrés dans le tunnel/allumez les phares|nous/*sortis du port/la voile sera utile|le dernier groupe/*parti/le refuge sera vide
les valises/*passées au contrôle/prenez un chariot|la cheffe/*montée à bord/elle donnera le signal|la nuit/*tombée/la température baissera|les cyclistes/*rentrés/on vérifiera les freins|le courrier/*parvenu à destination/la poste enverra un avis
`),
  (row, i) => {
    const [s, a, b] = row.split('/')
    const move = a.startsWith('*')
    const [pp, ...rest] = a.replace('*', '').split(' ')
    const n = s === 'tu' ? 0 : s === 'nous' ? 1 : s === 'vous' ? 2 : s.startsWith('les ') ? 3 : 4
    const f = (
      move ? ['seras', 'serons', 'serez', 'seront', 'sera'] : ['auras', 'aurons', 'aurez', 'auront', 'aura']
    )[n]
    const prefix = time[i % 3]
    const first = [cap(s), ['vas', 'allons', 'allez', 'vont', 'va'][n], infinitives[i], ...rest].join(' ')
    const aux = move ? 'sera' : 'aura'
    const past = (
      move
        ? ['étais', 'étions', 'étiez', 'étaient', 'était']
        : ['avais', 'avions', 'aviez', 'avaient', 'avait']
    )[n]
    return task(
      prefix +
        ' ' +
        s +
        ' [' +
        f +
        ' ' +
        pp +
        ']' +
        (rest.length ? ' ' + rest.join(' ') : '') +
        ', ' +
        b +
        '.',
      [past + ' ' + pp, (n === 4 ? aux.slice(0, -1) + 'ont' : aux) + ' ' + pp],
      first + '. Puis ' + b + '.',
      'Commencez par « ' + prefix + ' ». Utilisez le futur antérieur.',
      first + '. Puis ' + b + '. Quelle étape sera terminée avant l’autre ?',
      infinitives[i],
      'Avec « ' +
        s +
        ' », le futur de « ' +
        (move ? 'être' : 'avoir') +
        ' » est « ' +
        f +
        ' ». Cette étape sera finie avant la suite.',
    )
  },
)

export const condition = series(
  'b1-l03-2',
  'Pour imaginer une autre situation, mettez l’imparfait après si. Mettez le résultat au conditionnel présent.',
  'Imaginez une autre issue avec si. Gardez la condition et ajoutez un résultat.',
  lines(`
le bus/avait du retard/je prendrais le tram|tu/savais nager/on louerait un canoë|la route/était libre/ils passeraient par le col|nous/perdions le billet/il faudrait repayer|vous/restiez ce soir/je préparerais le canapé
la pluie/cessait/on camperait ici|on/trouvait un guide/je tenterais ce sommet|tu/pouvais conduire/je me reposerais|les prix/baissaient/elle voyagerait en juin|le quai/changeait/le panneau clignoterait
nous/avions une prise/le téléphone chargerait|vous/partiez avant midi/vous éviteriez la file|le lac/gelait/on patinerait|tu/ratais la sortie/le GPS proposerait un détour|les chiens/voyageaient gratuitement/je prendrais le mien
le train/tombait en panne/un car viendrait|on/visitait Genève/je choisirais le bateau|nous/oubliions les clés/la voisine ouvrirait|le vol/était complet/tu attendrais demain|tu/lisais le japonais/tu comprendrais cette annonce
le camping/fermait/nous dormirions chez mes parents|la roue/crevait/je sortirais la pompe|vous/vouliez du calme/je conseillerais le Jura|les nuages/partaient/on verrait le Cervin|le soleil/brillait/je mettrais mes lunettes
le taxi/acceptait la carte/tu paierais la course|on/restait en ville/les enfants iraient au musée|je/connaissais le code/je rangerais ton sac|les places/étaient numérotées/on pourrait arriver plus tard|nous/faisions escale/je verrais ma sœur
tu/prenais un abonnement/tes trajets coûteraient moins cher|vous/aviez une tente/le bivouac serait possible|la piste/ouvrait demain/je farterais mes skis|le moteur/chauffait/on ferait une pause|on/disposait de deux jours/je proposerais une boucle
les cars/roulaient la nuit/elle rentrerait après le spectacle|la valise/pesait moins lourd/je la porterais|tu/venais en mars/les pistes seraient encore blanches|le vent/forçait/le capitaine réduirait la voile|nous/changions de gare/un taxi serait utile
vous/préfériez la montagne/le chalet vous plairait|je/parlais italien/je demanderais mon chemin|le passeport/expirait bientôt/il faudrait le renouveler|les vélos/entraient dans la cabine/on gagnerait une heure|la neige/tenait/on sortirait les luges
on/mangeait avant le départ/le trajet serait plus agréable|tu/réservais une couchette/tu dormirais mieux|la batterie/lâchait/ce plan papier servirait|nous/emportions moins de vêtements/le coffre fermerait|le voyage/durait une semaine/je préviendrais le bureau
`),
  (row) => {
    const [s, a, b] = row.split('/')
    const [v, ...rest] = a.split(' ')
    const verb: Record<string, string> = {
      av: 'avoir',
      sav: 'savoir',
      ét: 'être',
      perd: 'perdre',
      pouv: 'pouvoir',
      part: 'partir',
      lis: 'lire',
      voul: 'vouloir',
      fais: 'faire',
      pren: 'prendre',
      ouvr: 'ouvrir',
      ven: 'venir',
      ten: 'tenir',
      dur: 'durer',
      connaiss: 'connaître',
      dispos: 'disposer',
      préfér: 'préférer',
    }
    const stem = v.replace(/(aient|iez|ions|ais|ait)$/, '')
    const inf = verb[stem] ?? stem.replace(/ge$/, 'g').replace(/ç$/, 'c') + 'er'
    const tail = rest.length ? ' ' + rest.join(' ') : ''
    return task(
      'Si ' + s + ' [' + v + ']' + tail + ', ' + b + '.',
      [v.replace(/(aient|iez|ions|ais|ait)$/, (x) => (x === 'ait' ? 'aient' : 'ait')), inf],
      cap(s) + ' / ' + inf + tail + '. ' + cap(b) + '.',
      'Reliez avec « si » et gardez le résultat.',
      'Hypothèse · ' + s + ' / ' + inf + tail + '. Quelle conséquence ?',
      inf,
      'Après « si », « ' + v + ' » est à l’imparfait. Le résultat est au conditionnel.',
    )
  },
)
