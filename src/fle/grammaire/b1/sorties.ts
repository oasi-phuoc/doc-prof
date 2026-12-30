import { cap, lines, series, task } from '../a1/support'
const de = lines(`
on parle|la télévision annonce la fin|les étudiants reviennent|le club se charge|tu as entendu parler
tu te souviens|nous admirons les pas|elle connaît le refrain|on se méfie|le réalisateur garde un souvenir
nous avons besoin|le groupe va se servir|le gardien dispose|la guide s’occupe|le public profite
la ville est fière|le livre raconte l’origine|on refait le toit|les touristes prennent des photos|je fais partie
le guide raconte l’histoire|tu reconnais le son|le musée conserve le registre|on répare la dentelle|la police recherche un morceau
je connais le prix|on discute|le théâtre rembourse une partie|tu as envie|les jeunes bénéficient
les habitants se rappellent les ravages|le journal publie le programme|les archives gardent la trace|les anciens parlent encore|on expose les affiches
vous admirez la façade|le concierge ouvre la porte|on aperçoit les colonnes|le bus s’approche|les guides recommandent la visite
le musée conserve une copie|nous déchiffrons la dernière page|la princesse se pare|le château conserve le texte|tu photographies les détails
les enfants rêvent|le gardien se souvient|la classe revient|le village prépare le départ|elle imagine les dangers
`)
function article(n: string) {
  return n
    .replace(/^le /, 'du ')
    .replace(/^les /, 'des ')
    .replace(/^(la |l’)/, 'de $1')
}
export const dont = series(
  'b1-l04-1',
  'Cherchez le groupe avec « de ». Remplacez tout ce groupe par « dont ». Ne répétez pas « de ».',
  'Présentez le lieu ou l’objet avec dont. Ajoutez une précision.',
  lines(`
le festival de rue|la restauration du retable|les fouilles près du Rhône|la sortie en raquettes|le nouveau parcours tactile
l’odeur du vieux moulin|la danse des masques|le chant du batelier|les marches du clocher|la première projection en plein air
le plan du sentier|les lampes de poche|la clé de la chapelle|le permis de filmer|les écouteurs de visite
les remparts romains|la collection de vitraux|le théâtre en bois|les fontaines peintes|la chorale centenaire
le bisse du village|la cloche de bronze|l’ancien péage|le costume de mariée|la statue sans tête
la visite des caves|le billet combiné|les places au balcon|la gravure en vente|l’abonnement culturel
le grand incendie|la fête des vendanges|le départ des soldats|la crue du torrent|les premiers marchés
le château de Tourbillon|la maison du peintre|le palais de justice|l’auberge des voyageurs|les bains municipaux
la carte des Alpes|le manuscrit du poète|les bijoux de la reine|le contrat de paix|la mosaïque du forum
le trésor des ruines|la nuit au fort|les ateliers de poterie|la descente aux flambeaux|le voyage en diligence
`),
  (row, i) => {
    const n = row
    const head = de[i]
    return task(
      'Voici ' + n + ' [dont] ' + head + '.',
      ['qui', 'que'],
      'Voici ' + n + '. ' + cap(head) + ' ' + article(n) + '.',
      'Évitez la répétition avec « dont ».',
      'Visite · ' + n + '. Que préciser avec « ' + head + ' » ?',
      undefined,
      'On dit « ' +
        head +
        ' ' +
        article(n) +
        ' ». « Dont » remplace le groupe qui commence par ' +
        '« ' +
        article(n).split(' ')[0] +
        ' »' +
        '.',
    )
  },
)
const places = ['sur', 'dans', 'près de', 'sous', 'avec', 'devant', 'pour', 'contre', 'sans', 'derrière']
const relative = ['lequel', 'laquelle', 'lesquels', 'lesquelles']
export const compound = series(
  'b1-l04-2',
  'Après une préposition, accordez lequel avec le nom repris. Avec de, dites duquel, de laquelle, desquels ou desquelles.',
  'Décrivez un élément de la visite. Utilisez la préposition et une forme de lequel.',
  lines(`
le mur/on projette des films|la scène/la troupe danse|les bancs/on lit les contes|les dalles/des dates sont gravées|le rocher/un aigle est sculpté
la crypte/on entend un écho|le coffre/dormait une lettre|les salles/des enfants peignent|les jardins/les guides déjeunent|la calèche/le roi voyageait
le quai/un orchestre joue|la gare/on loue des vélos|les ruines/on trouve des fossiles|les remparts/un hôtel ouvre|la porte/le groupe attend
les arches/les barques passent|le tapis/on a trouvé un dessin|la place/coule une rivière|les arbres/le public pique-nique|le pont/nichent des oiseaux
le pinceau/on dore le cadre|les outils/le tailleur travaille|la loupe/on lit la signature|les cordes/on lève le décor|le four/on cuit les émaux
la vitrine/on fait la queue|le rideau/le clown salue|les colonnes/la mariée pose|les portraits/le guide fait une pause|la tour/part la course
le spectacle/on réserve en ligne|la séance/il reste deux billets|les ateliers/on fournit la terre|les visites/un interprète est prévu|le concours/je prépare un costume
le pilier/on pose les échelles|la grille/un vélo est attaché|les volets/la pluie claque|les barrières/la foule se presse|le talus/on a calé les skis
la lampe/le passage reste sombre|le badge/on reste dehors|les jumelles/le sommet est invisible|les gants/on risque une brûlure|la rampe/la montée est difficile
la cascade/part un tunnel|les statues/on cache les câbles|le décor/les comédiens changent de tenue|les rideaux/le public entend des voix|le clocher/le soleil disparaît
`),
  (row, i) => {
    const [n, clause] = row.split('/')
    const prep = places[Math.floor(i / 5)]
    const f = n.startsWith('le ')
      ? 0
      : n.startsWith('la ')
        ? 1
        : /^les (dalles|salles|ruines|arches|cordes|colonnes|visites|barrières|jumelles|statues)/.test(n)
          ? 3
          : 2
    const options =
      prep === 'près de'
        ? ['près duquel', 'près de laquelle', 'près desquels', 'près desquelles']
        : relative.map((r) => prep + ' ' + r)
    return task(
      'Voici ' + n + ' [' + options[f] + '] ' + clause + '.',
      options.filter((_, k) => k !== f),
      'Voici ' +
        n +
        '. ' +
        cap(prep === 'près de' ? 'près ' + article(n) : prep + ' ' + n) +
        ', ' +
        clause +
        '.',
      'Reliez avec une forme de « lequel ».',
      'Guide · ' + n + '. Indice · ' + clause + '. Comment relier ce détail au lieu ou à l’objet avec « ' + prep + ' » ?',
      prep,
      '« ' +
        n +
        ' » est ' +
        ['masculin singulier', 'féminin singulier', 'masculin pluriel', 'féminin pluriel'][f] +
        '. Gardez « ' +
        prep +
        ' » et accordez le pronom.',
    )
  },
)
