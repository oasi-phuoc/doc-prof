import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module105 } from './module-105-v004.generated.ts'

type ImageRow = Extract<GrammarTheoryBlock, { kind: 'image-row' }>
type TheoryBlock = Exclude<GrammarTheoryBlock, { kind: 'page' }>

const warehouse = '/assets/logistique'
const goods = `${warehouse}/100/105`
const previousTheory = module105[0]!

function cell(src: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src, caption, alt, description }
}

function glossary(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return cell(`${goods}/glossaire/log-105-${slug}-photo-v009.webp`, caption, alt, description)
}

function photo(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return cell(`${goods}/commun/log-105-${slug}-photo-v012.webp`, caption, alt, description)
}

function row(caption: string, ...cells: TheoryImageCell[]): ImageRow {
  return { kind: 'image-row', label: caption, caption, cells }
}

const goodsExamples = row('Des marchandises et leurs supports',
  glossary('marchandise', 'Marchandises', 'Une palette de colis est prête sur le quai.', 'Les colis sont des objets à recevoir, ranger ou expédier.'),
  glossary('article', 'Article', 'Une opératrice relève la référence d’une pièce.', 'La référence permet de retrouver le bon article.'),
  glossary('moyen-auxiliaire', 'Moyen auxiliaire', 'Un chariot à plateau reçoit un carton.', 'Le chariot aide à déplacer la charge.'),
)

const perishability = glossary('perissabilite', 'Périssabilité', 'Une opératrice examine des barquettes de framboises.',
  'Les framboises s’abîment vite. Contrôlez leur état et restez dans la plage de conservation.')
const handling = glossary('manutention', 'Manutention', 'Un opérateur déplace une palette avec un transpalette.',
  'Vérifiez le support, la place et le matériel avant de déplacer la charge.')
const hazard = glossary('dangerosite', 'Dangerosité', 'Une opératrice lit le losange de danger sur un bidon près d’un bac de rétention.',
  'L’étiquette et la fiche de données de sécurité indiquent les précautions à prendre.')
const fragile = cell(`${goods}/commun/log-105-fragile-photo-v002.webp`, 'Fragilité',
  'Des cloisons en carton séparent les bouteilles de verre.',
  'Les cloisons évitent le contact entre les bouteilles.')
const stacking = cell(`${warehouse}/400/403/glossaire/log-403-empilabilite-photo-v009.webp`, 'Empilabilité',
  'Des bacs rigides conçus pour s’emboîter sont empilés droit.',
  'Vérifiez que le support permet l’empilage et respectez sa limite de charge.')
const secureStorage = glossary('valeur', 'Valeur et stockage antivol',
  'Deux opérateurs rangent un appareil dans une zone grillagée.',
  'Un local fermé ou une cage réduit le risque de vol et permet de limiter les accès.')

const characteristics = [
  row('Caractéristiques à vérifier avant la manutention',
    glossary('dimensions', 'Dimensions', 'Un opérateur mesure un carton avec un mètre.', 'Mesurez la longueur, la largeur et la hauteur.'),
    glossary('volume', 'Volume', 'Un carton passe sous un appareil qui mesure son encombrement.', 'Vérifiez la place occupée et l’espace disponible.'),
    glossary('densite', 'Densité', 'Une opératrice compare deux cubes de même taille, en bois et en métal.', 'À volume égal, le cube en métal a une masse plus grande.'),
  ),
  row('État, durée de conservation et fragilité',
    glossary('etat-agregation', 'État de la matière', 'Sur une table, des glaçons, de l’eau dans un verre et une tasse chaude.', 'La matière peut être solide, liquide ou gazeuse. Chaque état demande un contenant adapté.'),
    perishability,
    fragile,
  ),
  row('Empilage et protection contre le vol', stacking, secureStorage),
]

const states = row('Trois états et trois exemples de stockage',
  cell(`${warehouse}/100/104/commun/log-104-tri-chutes-photo-v002.webp`, 'Solide',
    'Une caisse en bois et des planches occupent un établi.', 'La caisse garde sa forme. Appuyez-la sur un support stable.'),
  cell(`${warehouse}/300/306/glossaire/log-306-reservoir-palette-photo-v009.webp`, 'Liquide',
    'Une cuve sur palette contient du liquide.', 'Le liquide prend la forme de la cuve. Utilisez un contenant étanche et adapté.'),
  cell(`${warehouse}/400/403/commun/log-403-bouteilles-photo-v011.webp`, 'Gazeux',
    'Des bouteilles de gaz sont debout et retenues par une chaîne.', 'Le gaz remplit son contenant. Immobilisez les bouteilles selon les consignes du site.'),
)

const transformation = row('Du bois à la caisse',
  glossary('matiere-premiere-primaire', 'Matière première', 'Des troncs de bois sont rangés à la scierie.', 'La scierie travaille le bois brut.'),
  glossary('produit-semi-fini', 'Produit semi-fini', 'Une caisse en bois en cours d’assemblage est ouverte à l’avant.', 'Une partie de la caisse est assemblée. Il reste une étape.'),
  cell(`${warehouse}/100/104/commun/log-104-tri-chutes-photo-v002.webp`, 'Produit fini',
    'Une caisse en bois assemblée est posée sur un établi.', 'La caisse terminée est prête à être utilisée.'),
)

const criteria = row('Trois critères pour choisir un lieu de stockage', hazard, handling, perishability)

const coldChain = glossary('chaine-froid', 'Chaleur',
  'Un opérateur contrôle des denrées réfrigérées au quai de réception.',
  'Un produit trop chaud peut être altéré sans signe visible. Contrôlez sa température.')
const frostDamage = photo('legumes-geles', 'Froid excessif',
  'Des bords de salade translucides et gelés sont visibles à côté d’un concombre coupé.',
  'Les tissus peuvent devenir mous ou translucides après un gel accidentel.')
const wetAir = glossary('hygroscopique', 'Air trop humide',
  'Un carton ramolli se déforme dans une zone humide.',
  'Le papier et le carton absorbent l’humidité. Ils perdent de leur rigidité.')
const dryAir = photo('legumes-air-sec', 'Air trop sec',
  'Des carottes flétries et des poivrons ridés dans un bac de stockage.',
  'Les légumes perdent de l’eau. Ils peuvent se rider et se ramollir.')
const esd = glossary('decharge-electrostatique', 'Décharge électrostatique (ESD)',
  'Un opérateur vérifie une carte électronique sur un tapis antistatique.',
  'Une décharge peut abîmer une carte sans trace visible. Gardez le sachet de protection.')

const quickDamage = [
  row('Détériorations rapides et effets observables',
    glossary('influence-mecanique', 'Choc, chute ou pression',
      'Un opérateur inspecte un emballage qui présente un enfoncement.',
      'Une arête écrasée ou un objet cassé peut révéler un choc.'),
    coldChain,
    frostDamage,
  ),
  row('Eau, humidité et électricité statique',
    { ...wetAir, caption: 'Eau ou forte humidité' },
    esd,
  ),
]

const pressure = glossary('pression-empilage', 'Pression à l’empilage',
  'Le carton du bas est écrasé sous une pile.',
  'Le poids se concentre en bas. Surveillez les cartons déformés et les piles qui penchent.')
const lights = glossary('ultraviolet', 'Lumière et rayons UV',
  'Un opérateur couvre une palette près de fenêtres très exposées.',
  'La lumière fait rancir certaines graisses et fragilise des plastiques.')
const ageing = glossary('vieillissement', 'Vieillissement',
  'Un opérateur compare deux pièces en caoutchouc, dont une est usée.',
  'Un article peut perdre de sa valeur avec le temps. Certains produits mûrissent au contraire.')
const pests = glossary('nuisible', 'Petits mammifères',
  'Un opérateur inspecte un appât ou un piège sous des sacs stockés.',
  'Souris et rats peuvent ronger l’emballage. Repérez les traces et signalez-les.')
const nearbyGoods = glossary('influence-reciproque', 'Influence entre marchandises',
  'Des palettes de pommes et d’autres fruits sont stockées près les unes des autres.',
  'Les pommes accélèrent la maturation de certains fruits. Des produits absorbent les odeurs.')
const humidity = glossary('humidite-relative', 'Humidité relative',
  'Un hygromètre affiche l’humidité près de produits secs.',
  'Selon le produit, le même local peut être trop humide ou trop sec.')

const slowDamage = [
  row('Détériorations pendant le stockage',
    pressure,
    { ...coldChain, caption: 'Température de stockage incorrecte', description: 'Des écarts durables altèrent les aliments. Vérifiez la plage prévue pour le produit.' },
    humidity,
  ),
  row('Exposition et vieillissement', lights, ageing),
  row('Nuisibles et produits voisins', { ...pests, caption: 'Nuisibles' }, nearbyGoods),
]
const moistureEffects = row('Les effets d’un air trop humide ou trop sec', wetAir, dryAir)

const coldStorage = [
  row('Températures indicatives du cours',
    photo('viande-refroidie', 'Viande et charcuterie',
      'Des barquettes de viande et de charcuterie sont rangées en chambre froide.', '0 à +2 °C'),
    photo('laitiers-refroidis', 'Produits laitiers',
      'Du lait, des yogourts et des fromages sont rangés sur une tablette réfrigérée.', '+2 à +4 °C'),
    { ...nearbyGoods, caption: 'Fruits et légumes', description: '+4 à +6 °C' },
  ),
  row('Antichambres et surgelés',
    photo('antichambre-froid', 'Antichambre frigorifique',
      'Un sas relie le couloir de l’entrepôt à la chambre froide.', '+4 à +6 °C'),
    glossary('congelation', 'Produits surgelés', 'Des fruits sont congelés sur des plateaux dans une installation industrielle.',
      'En dessous de −18 °C'),
  ),
]

const refrigeration = row('Réfrigérer ou congeler',
  glossary('refrigeration', 'Réfrigération', 'Un local réfrigéré contient des marchandises conservées au froid.', 'Repère du cours : 0 à 5 °C.'),
  glossary('brulure-congelation', 'Congélation', 'Une opératrice examine un produit congelé pendant un contrôle.', 'Repère du cours : −18 °C. Contrôlez aussi l’état de l’emballage.'),
)

const pestGroups = row('Trois groupes de nuisibles',
  photo('moisissure-stock', 'Micro-organismes', 'Une tache de moisissure apparaît à la surface d’une pomme.',
    'Les champignons, leurs spores et les bactéries peuvent altérer la marchandise.'),
  photo('insecte-stock', 'Insectes', 'Un charançon se trouve dans des grains sortis d’un sac percé.',
    'Les coléoptères ou les mites peuvent infester les produits secs.'),
  pests,
)

const traditionalStorage = [
  row('Méthodes traditionnelles de conservation',
    glossary('sechage', 'Séchage', 'Des tranches de fruit sèchent sur des plateaux.', 'Retirez une partie de l’eau de la viande, du poisson ou des fruits.'),
    glossary('salage-saumurage', 'Salage et saumurage', 'Une préparation alimentaire est mise en saumure.', 'Utilisez du sel ou une saumure, par exemple pour certaines viandes.'),
    glossary('fumage', 'Fumage', 'Des poissons sont suspendus dans un fumoir.', 'La fumée de bois contribue à la conservation et donne un goût.'),
  ),
  row('Conservation par traitement thermique',
    glossary('pasteurisation', 'Pasteurisation', 'Une installation traite un produit alimentaire par la chaleur.',
      'Le traitement réduit les micro-organismes. Le cours donne un repère autour de 70 °C pour le lait, le fromage ou le jus selon le procédé.'),
    glossary('sterilisation', 'Stérilisation', 'Une opératrice contrôle un appareil de traitement thermique.',
      'Un barème validé maîtrise les micro-organismes et leurs spores. La chaleur peut réduire la teneur en certaines vitamines.'),
  ),
]
const recentStorage = [
  row('Conserver au froid ou sous vide',
    glossary('refrigeration', 'Réfrigération', 'Un opérateur vérifie les rayonnages d’un local réfrigéré.', 'Le produit détermine la température du local.'),
    glossary('congelation', 'Congélation', 'Des plateaux de fruits sont placés dans une installation de congélation.', 'Les entrepôts de surgelés demandent beaucoup d’énergie.'),
    glossary('mise-sous-vide', 'Mise sous vide', 'Un produit emballé est placé dans une machine de mise sous vide.', 'On retire l’air du sachet, par exemple pour certaines charcuteries.'),
  ),
  row('Modifier l’air autour des produits',
    glossary('atmosphere-protectrice', 'Atmosphère protectrice', 'Un plat préparé est fermé dans une barquette en usine.',
      'Un mélange de gaz remplace l’air. La barquette subit moins de pression qu’un sachet sous vide.'),
    glossary('atmosphere-controlee', 'Atmosphère contrôlée (CA)', 'Un opérateur règle les paramètres d’une chambre pour fruits.',
      'Température, humidité et air sont contrôlés. Moins d’oxygène et plus de CO₂ ralentissent la maturation.'),
    glossary('stockage-ulo', 'Stockage ULO', 'Le panneau d’une chambre de stockage en atmosphère contrôlée est vérifié.',
      'L’oxygène reste à une teneur très basse. ULO signifie Ultra Low Oxygen.'),
  ),
]

const chemicalHandling = row('Acheter, utiliser et ranger les produits chimiques',
  glossary('sgh', 'Achat', 'Une opératrice compare les étiquettes de plusieurs bidons.',
    'Lisez l’étiquette et achetez la quantité utile.'),
  cell(`${warehouse}/400/405/glossaire/log-405-fds-photo-v009.webp`, 'Utilisation',
    'Une opératrice porte des lunettes et lit la fiche de données de sécurité.',
    'Suivez la notice et portez les protections prévues.'),
  { ...hazard, caption: 'Stockage',
    description: 'Gardez le récipient d’origine et rangez-le dans la zone prévue.' },
)

const handlingTypes = row('Trois profils de manutention',
  { ...handling, caption: 'Faciles à déplacer',
    description: 'Vérifiez le format, la stabilité et l’empilage.' },
  glossary('moyen-auxiliaire', 'Formes particulières ou encombrantes',
    'Un carton volumineux est positionné sur un chariot à plateau.', 'Choisissez un support adapté à la forme.'),
  { ...secureStorage, caption: 'Grande valeur',
    description: 'Rangez les articles précieux dans une zone à accès contrôlé.' },
)

const chemicalPrecautions: TheoryBlock = {
  kind: 'paragraph',
  text: 'Choisissez une solution moins dangereuse si elle convient. Pendant l’utilisation, surveillez le produit. Rangez-le hors de portée des enfants. Suivez les consignes du site pour la rétention, la protection incendie, l’élimination et les urgences.',
}
const handlingExamples: TheoryBlock = {
  kind: 'paragraph',
  text: 'Les caisses de dimensions standard se placent sur une palette EUR de 1,20 m. Les marchandises encombrantes demandent une solution adaptée. Un local verrouillé peut protéger aussi l’alcool, le tabac, les produits pharmaceutiques et les nouveautés.',
}

const pictogramDetails: Readonly<Partial<Record<string, string>>> = {
  Explosif: 'Un choc, la chaleur ou un stockage inadapté peuvent déclencher une explosion.',
  Inflammable: 'Selon le produit : flamme, étincelle, frottement, air ou eau. Exemples : certains solvants et aérosols.',
  Comburant: 'Le produit peut déclencher ou aggraver un incendie. Exemple : certains produits à base de peroxyde.',
  'Gaz sous pression': 'Gaz comprimé, liquéfié ou dissous. Le récipient chauffé peut éclater. Exemples : propane et CO₂.',
  Corrosif: 'Le produit peut brûler la peau ou les yeux. Exemples : certains décapants et déboucheurs.',
  'Toxicité aiguë': 'Une faible dose peut provoquer une intoxication très grave. Vérifiez l’étiquette.',
  'Attention danger': 'Irritation, allergie cutanée, somnolence ou effet nocif. Ce symbole peut aussi signaler un danger pour la couche d’ozone.',
  'Danger grave pour la santé': 'Atteinte des organes, cancer ou effets sur la génétique ou la fertilité. Lisez l’étiquette.',
  'Danger pour le milieu aquatique': 'Le produit peut nuire aux organismes aquatiques. Exemples : certaines huiles ou certains insecticides.',
}

const courseLists = new Map<string, TheoryBlock[]>([
  ['La dimension, le volume', [...characteristics, states]],
  ['1. la {g}périssabilité{/g}', [criteria]],
  ['les influences mécaniques (choc, chute, pression)', quickDamage],
  ["la pression à l'empilage", slowDamage],
  ['{g}Viande et charcuterie :{/g} 0 à +2 °C', coldStorage],
  ['la {g}réfrigération{/g} : 0–5 °C', [refrigeration]],
  ['1. champignons, spores et bactéries (micro-organismes)', [pestGroups]],
  ['{g}Attention danger{/g} — irritation, allergies, somnolence, intox. unique, ozone… (ex. certains détergents, selon leur étiquette)', []],
  ['1. {g}Faciles à manutentionner{/g} — empilables, volume petit à moyen, dimensions standards, longueur max. {g}1,20 m{/g}, adaptées palette EUR / rayonnages courants.', [handlingTypes, handlingExamples]],
])

const courseHeadings = new Map<string, TheoryBlock[]>([
  ['5. Marchandises', [goodsExamples]],
  ['5.2 Degré de transformation', [transformation]],
  ['5.2.1 Matières premières', [row('Matières premières primaires et secondaires',
    glossary('matiere-premiere-primaire', 'Matière première primaire', 'Des troncs bruts attendent près d’une scierie.', 'La matière provient directement de la nature.'),
    glossary('matiere-premiere-secondaire', 'Matière première secondaire', 'Une opératrice contrôle des paillettes issues de plastique recyclé.', 'On récupère la matière à partir de déchets pour la réutiliser.'),
  )]],
  ["5.5.3 L'hygrométrie", [moistureEffects]],
  ['Méthodes traditionnelles', traditionalStorage],
  ['Méthodes plus récentes', recentStorage],
])

function completeCourse(block: TheoryBlock): TheoryBlock[] {
  switch (block.kind) {
    case 'list':
      return courseLists.get(block.items[0] ?? '') ?? [block]
    case 'heading':
      return [block, ...(courseHeadings.get(block.text) ?? [])]
    case 'table':
      return block.headers[0] === 'Étape' ? [chemicalHandling, chemicalPrecautions] : [block]
    case 'image-row': {
      const details = block.cells.flatMap(({ caption }) => {
        const description = pictogramDetails[caption]
        return description ? [`{g}${caption}{/g}. ${description}`] : []
      })
      return details.length ? [block, { kind: 'paragraph', text: details.join(' ') }] : [block]
    }
    case 'paragraph':
      return block.text.startsWith('{g}5.6.') ? [] : [block]
    default:
      return [block]
  }
}

const summaryHeadings = new Map<string, TheoryBlock[]>([
  ['5.1 Caractéristiques et manipulation des marchandises', [...characteristics, states]],
  ['5.2 Degré de transformation', [transformation]],
  ['5.3 Aptitude au stockage', [criteria]],
  ['5.4 et 5.5 Périssabilité et influences du stockage', [...quickDamage, ...slowDamage, moistureEffects, ...coldStorage]],
  ['5.6 Protéger les marchandises', [recentStorage[0]!]],
  ['5.7 Dangerosité et manutention', [handlingTypes]],
])

export const illustratedGoods = [{
  ...previousTheory,
  revision: '105-v005',
  blocks: previousTheory.blocks.flatMap(completeCourse),
  summaryBlocks: previousTheory.summaryBlocks.flatMap((block) => block.kind === 'heading'
    ? [block, ...(summaryHeadings.get(block.text) ?? [])]
    : [block]),
}] satisfies readonly LogistiqueUnit[]
