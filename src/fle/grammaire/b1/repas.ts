import { cap, lines, series, task } from '../a1/support'
const links = [
  ['car', 'la cause', 'pourtant', 'ensuite'],
  ['donc', 'la conséquence', 'car', 'cependant'],
  ['pourtant', 'un résultat inattendu', 'donc', 'ensuite'],
  ['puis', 'l’étape suivante', 'car', 'en revanche'],
  ['en revanche', 'une différence', 'donc', 'parce que'],
]
export const meal = series(
  'b1-l11-1',
  'Choisissez le lien selon le sens. « Car » explique. « Donc » donne le résultat. « Pourtant » signale une surprise. « Puis » annonce la suite. « En revanche » oppose deux idées.',
  'Reliez les faits. Choisissez un mot qui exprime le lien demandé.',
  lines(`
Je refuse le dessert/je dois partir|Tu vérifies le paquet/ton fils est allergique|Nous mangeons dedans/le vent se lève|Le café ferme/la machine est en panne|Elle choisit le tofu/elle évite la viande
On sert le riz à part/il reste peu de sauce|Je réserve une table/la terrasse est petite|Le chef sale peu/le fromage est fort|On couvre le pain/il sèche vite|La cantine change de menu/le poisson manque
Le lait a tourné/on le jette|Le four est chaud/j’enfourne la tarte|Il reste une part/tu peux la prendre|La file est longue/nous partons plus tôt|La soupe brûle/on attend
Le pot est vide/je note le miel sur la liste|Nous sommes huit/je double les quantités|La pâte colle/il faut de la farine|Le marché est fermé/on passe au magasin|Le gratin contient du jambon/elle choisit la salade
Le plat est simple/tous demandent la recette|La poire est verte/elle est sucrée|La salle est vide/aucune table n’est libre|On a suivi la recette/le gâteau est plat|Il fait froid/les glaces se vendent bien
Le curry est doux/il me pique la langue|Le serveur débute/il connaît toute la carte|Je viens de dîner/j’ai encore faim|Les pommes sont petites/elles coûtent cher|Le repas est offert/peu de gens viennent
Je lave les radis/je coupe les feuilles|On égoutte les pâtes/on ajoute le pesto|Tu bats les œufs/tu verses le lait|Le serveur présente la carte/il prend la commande|Nous allumons le gril/nous préparons les brochettes
Elle pèse le sucre/elle le mélange au beurre|On sort la pizza/on la découpe|Ils dressent la table/ils plient les serviettes|Je rince le quinoa/je le cuis|Vous payez à la caisse/vous prenez un plateau
Mon frère adore le chou/je déteste son odeur|Le menu coûte peu/les boissons sont chères|Le midi on sert du chaud/le soir on propose des sandwichs|La peau est dure/la chair est tendre|Ce plat est rapide à faire/la vaisselle prend du temps
Le buffet plaît aux adultes/les petits préfèrent les pâtes|Le jus est local/le café vient de loin|On peut choisir la sauce/la garniture est imposée|La fondue est copieuse/le dessert est léger|Le pain est inclus/le beurre est en supplément
`),
  (row, i) => {
    const [a, b] = row.split('/')
    const [link, sense, x, y] = links[Math.floor(i / 10)]
    const start = (i >= 20 && i < 30) || i >= 40
    const word = start ? cap(link) : link
    const form = (s: string) => (start ? cap(s) : s)
    return task(
      a + (start ? '. ' : ', ') + '[' + word + ']' + (i >= 40 ? ', ' : ' ') + b + '.',
      [form(x), form(y)],
      a + '. ' + cap(b) + '.',
      'Reliez les faits pour indiquer ' + sense + '.',
      a + '. ' + cap(b) + '. Comment marquer ' + sense + ' ?',
      sense,
      '« ' + word + ' » indique ' + sense + '. Le deuxième fait est « ' + b + ' ».',
    )
  },
)

export const passive = series(
  'b1-l12-1',
  'À la voix passive, commencez par l’objet. Mettez être au présent. Accordez le participe avec cet objet. Après « par », nommez la personne ou la chose qui fait l’action.',
  'Présentez le fonctionnement à la voix passive. Indiquez l’objet et le responsable.',
  lines(`
Le capteur/détecte/la fumée/détecté|Une roue/entraîne/le tapis/entraîné|Le robot/trie/les pièces/trié|Le filtre/retient/les grains/retenu|Une sonde/mesure/la température/mesuré
Un aimant/attire/les clous/attiré|La caméra/filme/la sortie/filmé|Le serveur/enregistre/les appels/enregistré|Une pompe/aspire/la poussière/aspiré|Le moteur/actionne/la lame/actionné
Un ressort/ferme/le clapet/fermé|Une pile/alimente/le réveil/alimenté|Le lecteur/scanne/les cartes/scanné|Le logiciel/corrige/les fautes/corrigé|Une puce/identifie/le chat/identifié
Un câble/relie/les écrans/relié|Un ventilateur/refroidit/la carte/refroidi|Une antenne/capte/les ondes/capté|Le panneau/affiche/les retards/affiché|Le minuteur/coupe/le courant/coupé
La machine/remplit/les bouteilles/rempli|Un laser/découpe/le métal/découpé|Le navigateur/bloque/les fenêtres/bloqué|Un ressort/maintient/la porte/maintenu|Le téléphone/compte/les pas/compté
Une grille/protège/les doigts/protégé|Le programme/convertit/les fichiers/converti|Le GPS/calcule/la distance/calculé|Le bracelet/surveille/le pouls/surveillé|Une lentille/agrandit/les lettres/agrandi
Le laboratoire/teste/le prototype/testé|Une entreprise/recycle/les batteries/recyclé|Le jury/récompense/la création/récompensé|Les techniciens/assemblent/le drone/assemblé|Une artiste/dessine/les icônes/dessiné
Un atelier/répare/les casques/réparé|Les élèves/programment/la maquette/programmé|La fabrique/produit/les moteurs/produit|Un mécanicien/remplace/la courroie/remplacé|Le public/choisit/le nom/choisi
Un bras mobile/soulève/les caisses/soulevé|La pédale/libère/le frein/libéré|Le réseau/transmet/les signaux/transmis|Une turbine/transforme/le mouvement/transformé|Le scanner/lit/la puce/lu
Un code/verrouille/la tablette/verrouillé|Le système/sauvegarde/les photos/sauvegardé|La navette/transporte/les passagers/transporté|Une imprimante/crée/le relief/créé|Le détecteur/déclenche/la sirène/déclenché
`),
  (row) => {
    const [s, v, obj, pp] = row.split('/')
    const pl = obj.startsWith('les ')
    const fem =
      obj.startsWith('la ') ||
      /^les (pièces|cartes|fautes|ondes|bouteilles|fenêtres|lettres|batteries|icônes|caisses|photos)$/.test(
        obj,
      )
    const aux = pl ? 'sont ' : 'est '
    const word = pp + (fem ? 'e' : '') + (pl && !pp.endsWith('s') ? 's' : '')
    const src = s + ' ' + v + ' ' + obj + '.'
    return task(
      cap(obj) + ' [' + aux + word + '] par ' + s[0].toLowerCase() + s.slice(1) + '.',
      [(pl ? 'est ' : 'sont ') + word, aux + pp + (fem ? '' : 'e') + (pl ? 's' : '')],
      src,
      'Commencez par « ' + cap(obj) + ' ». Utilisez la voix passive.',
      src + ' Comment mettre en avant ' + obj + ' ?',
      v,
      'Le sujet « ' +
        obj +
        ' » est ' +
        (fem ? 'féminin' : 'masculin') +
        (pl ? ' pluriel.' : ' singulier.') +
        ' Accordez « être » et le participe avec lui.',
    )
  },
)
