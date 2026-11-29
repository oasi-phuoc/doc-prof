import type { GrammarTheoryBlock, TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { module405 } from './module-405-v005.generated.ts'

type Block = Exclude<GrammarTheoryBlock, { kind: 'page' }>
type ImageRow = Extract<Block, { kind: 'image-row' }>

const assets = '/assets/logistique'
const safety = `${assets}/400/405`
const previousTheory = module405[0]!

function cell(path: string, caption: string, alt: string, description: string): TheoryImageCell {
  return { src: `${assets}/${path}.webp`, caption, alt, description }
}

function photo(slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  return cell(`400/405/commun/log-405-${slug}-photo-v012`, caption, alt, description)
}

function row(caption: string, ...cells: TheoryImageCell[]): ImageRow {
  return { kind: 'image-row', label: caption, caption, cells }
}

const paths = cell('400/405/commun/log-405-circulation-photo-v002', 'Circulation',
  'Une barrière et un marquage séparent la voie piétonne de celle des engins.',
  'Gardez une voie distincte et libre pour les piétons.')
const detector = photo('detecteur-incendie', 'Détecteur',
  'Un détecteur est fixé au plafond au-dessus des rayonnages.', 'Il détecte la fumée ou la chaleur et transmet une alerte.')
const badge = cell('100/109/commun/log-109-badge-photo-v002', 'Accès par badge',
  'Une personne présente son badge au lecteur de la porte.', 'Limitez l’accès aux personnes autorisées.')
const retainedContainers = cell('100/107/commun/log-107-filiere-photo-v002', 'Contenants et séparation',
  'Des fûts fermés sont placés sur des dispositifs de rétention distincts.',
  'Respectez les zones de stockage et la séparation prévues.')
const evacuationExit = cell('400/405/glossaire/log-405-evacuation-photo-v009', 'Sortie d’évacuation',
  'Une sortie signalée dispose d’un passage libre.', 'Repérez la sortie et gardez l’accès dégagé.')
const rodentInspection = cell('100/105/glossaire/log-105-nuisible-photo-v009', 'Petits mammifères',
  'Un opérateur vérifie la zone sous des sacs stockés.', 'Repérez les emballages rongés et signalez les traces.')

const overview = [
  row('Repérer les risques dans l’entrepôt',
    { ...paths, caption: 'Accident', description: 'Le passage d’un engin peut exposer les piétons à un choc.' },
    { ...detector, caption: 'Incendie', description: 'Une détection précoce aide à déclencher l’alerte.' },
    { ...badge, caption: 'Vol', description: 'Un accès contrôlé protège les zones réservées.' },
  ),
  row('Produits dangereux et nuisibles',
    { ...retainedContainers, caption: 'Substances dangereuses' },
    { ...rodentInspection, caption: 'Nuisibles' },
  ),
]

const stacking = row('Empilage, charge au sol et rayonnages',
  cell('100/105/glossaire/log-105-pression-empilage-photo-v009', 'Pile stable',
    'Un carton est écrasé sous le reste de la pile.', 'Sur un sol plat, placez les charges lourdes en bas. Signalez les piles déformées.'),
  cell('400/408/commun/log-408-charge-ponctuelle-photo-v010', 'Charge au sol',
    'Un appui concentre la charge sur une petite surface.', 'Vérifiez la charge admissible et l’unité affichées.'),
  photo('goupille-rayonnage', 'Goupille de sécurité',
    'Une goupille est visible au raccord d’une traverse et d’un montant de rayonnage.', 'Vérifiez la présence des goupilles prévues.'),
)

const storage = row('Ranger et circuler sans risque',
  cell('400/403/commun/log-403-ratelier-vertical-photo-v011', 'Panneaux verticaux',
    'Des panneaux debout sont maintenus dans un râtelier à séparations.', 'Rangez les panneaux dans un support prévu pour les retenir.'),
  paths,
  evacuationExit,
)

const stop = [
  row('STOP · Remplacer et protéger par la technique',
    photo('stop-substitution', 'S · Substitution',
      'De petits bacs ont remplacé une grande caisse lourde.', 'Remplacez une caisse lourde par des bacs plus légers.'),
    cell('400/405/commun/log-405-stop-photo-v010', 'T · Technique',
      'Une potence soutient un carton au poste de travail.', 'Un équipement prend en charge le poids.'),
  ),
  row('STOP · Organiser et protéger la personne',
    photo('stop-organisation', 'O · Organisation',
      'Deux collègues préparent le travail derrière une barrière.', 'Organisez le travail pour éviter les croisements à risque.'),
    cell('100/105/glossaire/log-105-epi-photo-v009', 'P · Protection personnelle',
      'Un opérateur porte des équipements de protection près des colis.', 'Portez les protections prévues pour la tâche.'),
  ),
]

const emergency = row('Préparer l’évacuation',
  cell('400/405/commun/log-405-plan-durgence-photo-v010', 'Plan d’urgence',
    'Une responsable montre le trajet sur le plan près de la sortie.', 'Repérez comment alerter, où sortir et où vous regrouper.'),
  evacuationExit,
)

const fire = row('Trois dispositifs de détection ou d’extinction',
  detector,
  photo('sprinkler', 'Sprinkler', 'Une tête de sprinkler est fixée à une conduite d’eau au plafond.',
    'Il arrose la zone où la chaleur déclenche la tête.'),
  photo('extinction-co2', 'Extinction au CO₂', 'Des bouteilles sont reliées à une installation fixe près d’une porte.',
    'Ce système éteint sans eau. Quittez la zone à la pré-alarme.'),
)

const fireAction = row('Réagir à un incendie',
  {
    src: '/lib/images/vocabulaire/objets/extincteur.webp',
    caption: 'Extincteur et classe de feu',
    alt: 'Un extincteur portatif avec une poignée et un flexible.',
    description: 'Vérifiez le marquage. Respectez les consignes du site.',
  },
  { ...evacuationExit, caption: 'Alerte et évacuation', description: 'Donnez l’alerte et suivez le plan d’urgence.' },
)

const fireNotes: Block = {
  kind: 'paragraph',
  text: 'Les caractéristiques varient selon l’installation. Le cours donne des exemples de seuils autour de 60 °C pour un détecteur de chaleur et de 70 °C pour une tête de sprinkler. Il cite une portée d’environ 8 m pour le jet. Des dégâts d’eau sont possibles. Une pré-alarme peut précéder l’alarme générale selon le site. Donnez l’alerte selon la procédure. Le CO₂ peut entraîner une asphyxie.',
}

const theft = row('Prévenir les vols',
  badge,
  cell('100/109/glossaire/log-109-journal-acces-photo-v009', 'Suivi des mouvements',
    'Un registre des accès est consulté.', 'Contrôlez les entrées, les sorties et les retours.'),
  cell('100/105/glossaire/log-105-valeur-photo-v009', 'Zone sécurisée',
    'Des opérateurs manipulent un appareil dans une zone grillagée.', 'Protégez les produits de valeur et contrôlez les passages.'),
)

const chemicals = row('Lire, identifier et ranger les matières dangereuses',
  cell('400/405/glossaire/log-405-fds-photo-v009', 'Fiche de données de sécurité',
    'Une opératrice consulte la fiche de données de sécurité du produit.', 'Lisez les consignes avant de manipuler le produit.'),
  cell('100/105/glossaire/log-105-dangerosite-photo-v009', 'Étiquette et identification',
    'Un bidon porte un losange de danger.', 'Vérifiez le produit et ses pictogrammes.'),
  retainedContainers,
)

const pests = row('Trois groupes de nuisibles',
  cell('100/105/commun/log-105-moisissure-stock-photo-v012', 'Micro-organismes',
    'Une tache de moisissure est visible sur une pomme.', 'Des champignons et des bactéries peuvent altérer le stock.'),
  cell('100/105/commun/log-105-insecte-stock-photo-v012', 'Insectes',
    'Un charançon se trouve près d’un sac percé.', 'Contrôlez les sacs et repérez les traces d’infestation.'),
  rodentInspection,
)

function completeCourse(block: Block): Block[] {
  if (block.kind === 'list' && block.items[0]?.startsWith('{g}Détecteurs{/g}')) return [fire, fireNotes]
  if (block.kind === 'heading') {
    if (block.text === "5.1 Risque d'accident") return [block, stacking, storage]
    if (block.text === '5.1.1 Types de mesures') return [block, ...stop]
    if (block.text === '5.1.3 Organisation des secours') return [block, emergency]
    if (block.text === '5.2.2 Classes de feu') return [block, fireAction]
    if (block.text === '5.3 Risque de vol') return [block, theft]
    if (block.text === '5.4 Matières dangereuses') return [block, chemicals]
  }
  if (block.kind === 'image' && block.src.startsWith(safety) && /(?:stop|plan-durgence)-photo/.test(block.src)) return []
  if (block.kind === 'paragraph') {
    if (block.text.startsWith('Potentiels fréquents')) return overview
    if (block.text.startsWith('Trois groupes :')) return [pests]
  }
  return [block]
}

const summaryRows = new Map<string, Block[]>([
  ["5.1 Risque d'accident", [stacking, storage, ...stop]],
  ['5.2 et 5.3 Incendie et vol', [fire, fireAction, theft, emergency]],
  ['5.4 Matières dangereuses', [chemicals]],
  ['5.5 Nuisibles', [pests]],
])

export const illustratedWarehouseSafety = [{
  ...previousTheory,
  revision: '405-v006',
  blocks: previousTheory.blocks.flatMap(completeCourse),
  summaryBlocks: previousTheory.summaryBlocks.flatMap((block) => {
    if (block.kind === 'heading') return [block, ...(summaryRows.get(block.text) ?? [])]
    if (block.kind === 'image' && /(?:stop|plan-durgence|badge)-photo/.test(block.src)) return []
    return [block]
  }),
}] satisfies readonly LogistiqueUnit[]
