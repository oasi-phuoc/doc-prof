import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueTheoryOption } from '../catalog'
import type { ReviewBlock } from './revue-pdf-100-200-v143'

type Diagram = Extract<ReviewBlock, { kind: 'image' }>
type Placement = {
  section?: string
  idea?: number
  scope?: 'falc-afp' | 'stockage'
}
type Addition = Placement & {
  source: string | { name: string; caption: string; alt: string }
}

function draw(section: string, idea: number, name: string, caption: string, alt: string): Addition {
  return { section, idea, source: { name, caption, alt } }
}

function reuse(source: string, placement: Placement): Addition {
  return { source, ...placement }
}

const additions: Readonly<Partial<Record<string, readonly Addition[]>>> = {
  '100': [draw('1', 0, 'quai-au-client', 'Le parcours d’un colis du quai au destinataire',
    'Vérifier le colis à l’arrivée, le ranger et enregistrer sa place, préparer la commande et confirmer la remise.')],
  '101': [draw('1.1', 0, 'avant-maintenant', 'Les étapes de la logistique autrefois et aujourd’hui',
    'La colonne Avant présente chasser, transformer, consommer. La colonne Maintenant présente approvisionnement, production, distribution.')],
  '103': [draw('3.2.2', 1, 'six-b', 'Les six critères à contrôler pour une livraison',
    'La bonne marchandise, la bonne quantité, la bonne qualité, le bon moment, le bon endroit et le bon prix ou coût adapté.')],
  '105': [draw('5.2', 0, 'degres-transformation', 'Les trois degrés de transformation',
    'Dans cet exemple, le bois est la matière première, le panneau découpé est semi-fini et l’étagère prête est le produit fini.')],
  '107': [draw('7', 0, 'familles-dechets', 'Quatre familles de déchets dans le cours',
    'Le cours distingue les déchets urbains, les déchets de chantier, les déchets spéciaux et les boues d’épuration.')],
  '109': [draw('9.1', 0, 'controler-acces', 'Les vérifications avant de transmettre une information',
    'Identifier l’information et les personnes autorisées. Utiliser un canal approuvé et signaler un écart à la personne responsable.')],
  '110': [draw('10.1', 0, 'gestion-des-matieres', 'Les opérations et leurs données',
    'De l’approvisionnement à la distribution, les données de base et les mouvements suivent la réception, le stockage, la production et la remise.')],
  '201': [draw('1.1', 1, 'relation-client', 'Du besoin du client au suivi de l’accord',
    'Écouter ce que demande le client, confirmer la référence, le délai et la quantité, tenir l’accord puis informer en cas d’écart.')],
  '202': [draw('2.5', 2, 'charte-entreprise', 'Les trois repères d’une charte',
    'La vision indique où l’entreprise veut aller, la mission indique le service rendu et les valeurs guident la manière d’agir.')],
  '208': [draw('8.3', 0, 'entretien-vente', 'Quatre moments d’un entretien de vente',
    'Accueillir et poser une question, reformuler le besoin, vérifier l’offre adaptée puis confirmer les conditions.')],
  '209': [draw('9.1', 0, 'suivi-reclamation', 'Le suivi d’une réclamation',
    'Écouter le client, vérifier les faits et les justificatifs, transmettre au service compétent puis annoncer la suite au client.')],
  '301': [reuse('log-312-cycle-stock-schema-v003.webp', { idea: 2 })],
  '302': [reuse('log-205-offre-demande-schema-v002.webp', { idea: 0 })],
  '303': [draw('3.3.1', 1, 'reception-planifiee', 'Préparer et contrôler la réception annoncée',
    'Préparer le quai avant l’arrivée, identifier la livraison, contrôler la quantité et l’état, puis enregistrer ou signaler un écart.')],
  '304': [draw('4.3', 1, 'documents-livraison', 'Les documents et la réserve de livraison',
    'Le document de transport indique qui remet, transporte et reçoit. Le bon de livraison indique les articles et quantités. La réserve décrit précisément l’écart.')],
  '306': [draw('6.2.1', 1, 'repere-epal', 'Repères d’une palette EPAL 1',
    'Le format est de 1 200 par 800 millimètres et la hauteur est de 144 millimètres. Vérifier le marquage et l’état des planches et des dés.')],
  '310': [draw('10.3.4', 2, 'solde-apres-mouvement', 'Le solde du stock après une sortie',
    'Le stock de départ est de 10 000 pièces. Après une sortie de 2 870 pièces, le solde est de 7 130 pièces.')],
  '311': [reuse('log-311-abc-xyz-schema-v003.webp', { idea: 2 })],
  '401': [draw('1.1', 0, 'fonction-reserve', 'La réserve entre une arrivée et un besoin',
    'Les arrivages alimentent la réserve. La réserve permet de servir la production et les clients entre deux arrivages.')],
  '402': [draw('2.3.1', 1, 'central-ou-proche', 'Comparer un site central et des stocks de proximité',
    'Un seul site central dessert plusieurs destinations. Des stocks régionaux rapprochent les articles de leur usage. Comparer trajets, coûts, surfaces et délais.')],
  '403': [draw('3.1', 0, 'formes-de-rangement', 'Trois formes de rangement',
    'Au sol, organiser en blocs ou en rangées. Un rayonnage à palettes donne accès par niveau. Un cantilever reçoit les produits longs.')],
  '404': [draw('4.1', 0, 'ouvert-couvert-ferme', 'Trois degrés de protection d’un entrepôt',
    'Un espace ouvert est à ciel ouvert. Un espace couvert protège des précipitations. Une enceinte fermée permet de mieux contrôler l’ambiance.')],
  '405': [reuse('log-405-ordre-stop-schema-v147.webp', { section: '5.1.1' })],
  '406': [reuse('log-406-ordre-fifo-fefo-schema-v147.webp', { section: '6.3' })],
  '408': [draw('8.7', 2, 'nette-et-brute', 'Le rapport entre la surface nette et la surface brute',
    'Dans cet exemple, 1 350 mètres carrés de surface nette divisés par 2 650 mètres carrés de surface brute donnent un taux d’utilisation d’environ 51 %.')],
  '409': [
    draw('9.2', 0, 'choix-engin', 'Un engin adapté à chaque mouvement',
      'Le transpalette déplace au sol, le gerbeur aide à empiler et un chariot adapté permet de travailler en hauteur.'),
    { ...draw('9.7.2', 3, 'simple-et-double-jeu', 'Comparer un cycle simple et un double jeu',
      'En cycle simple, le transstockeur dépose ou retire une unité. En double jeu, il réalise le dépôt et le retrait dans un même déplacement.'),
      scope: 'stockage' },
  ],
  '410': [draw('10.1', 0, 'convoyer-ou-lever', 'Différents mouvements de convoyage et de levage',
    'Le convoyeur suit un trajet. Le convoyeur vertical relie deux niveaux. Un appareil de levage soulève avec un moyen de prise adapté.')],
  '501': [draw('1.3.1', 1, 'idee-au-produit', 'Du besoin à la fabrication du produit',
    'Décrire le besoin, concevoir les pièces, tester un prototype puis préparer le lancement en fabrication.')],
  '502': [draw('2.3', 1, 'stocks-de-production', 'Les stocks autour des postes de production',
    'La réserve d’approvisionnement alimente la production. Le stock de proximité est au poste. Le stock intermédiaire est entre deux opérations. Les produits finis attendent l’expédition.')],
  '503': [reuse('log-503-organisation-fabrication-schema-v001.webp', { idea: 1 })],
  '506': [reuse('log-506-pdca-schema-v003.webp', { idea: 1 })],
  '601': [draw('1.1.7', 1, 'prelevement-groupe', 'Répartir les pièces après un prélèvement groupé',
    'Prélever cinq pièces. Placer trois pièces dans la commande A et deux dans la commande B. Contrôler les deux commandes séparément.')],
  '603': [reuse('log-603-cerclage-arrimage-schema-v147.webp', { section: '3.1' })],
  '605': [draw('5.1', 0, 'npa-et-suivi', 'Le NPA et le numéro de suivi ont deux usages',
    'Le numéro postal d’acheminement indique la localité de destination. Le numéro de suivi identifie l’envoi dans le système.')],
  '608': [draw('8.6', 2, 'controles-fret-aerien', 'Sûreté, douane et documents du fret aérien',
    'La sûreté contrôle le fret dans un circuit prévu. La douane vérifie les pièces et le statut. La lettre AWB se rapporte à l’envoi pour le transport.')],
  '610': [reuse('log-610-route-rail-route-schema-v147.webp', { section: '10.3.4' })],
  '611': [reuse('log-611-temps-preparation-schema-v144.webp', { section: '11.5', idea: 1 })],
  '612': [reuse('log-802-lifo-tournee-schema-v002.webp', { idea: 0 })],
  '613': [reuse('log-613-marge-brute-schema-v145.webp', { section: '13.13', idea: 2, scope: 'falc-afp' })],
  '614': [reuse('log-614-levee-boites-schema-v145.webp', { section: '14.5.1', idea: 1, scope: 'falc-afp' })],
  '615': [reuse('log-615-reseau-niveaux-schema-v145.webp', { section: '15.18', idea: 2, scope: 'falc-afp' })],
  '616': [reuse('log-616-tri-sequentiel-schema-v145.webp', { section: '16.5', idea: 1, scope: 'falc-afp' })],
  '701': [reuse('log-701-ecart-inventaire-schema-v147.webp', { section: '1.4' })],
  '702': [reuse('log-702-amortissement-schema-v003.webp', { idea: 2 })],
  '703': [reuse('log-703-brut-net-schema-v003.webp', { idea: 0 })],
  '704': [reuse('log-704-releves-stock-schema-v144.webp', { idea: 0 })],
  '705': [reuse('log-705-seuil-commande-schema-v144.webp', { idea: 2 })],
  '801': [reuse('log-801-article-unite-logistique-schema-v147.webp', { section: '1.1' })],
  '803': [draw('3.1', 0, 'fonctions-erp', 'Les services partagent leurs données dans l’ERP',
    'Les achats enregistrent les commandes, le stock les mouvements, la production les besoins et la finance les factures. L’ERP relie les données avec des références communes.')],
  '804': [draw('4.4', 0, 'dossier-et-partage', 'Préparer un fichier à partager',
    'Nommer et classer le fichier, vérifier la version et les droits, puis partager avec le bon destinataire.')],
  '805': [reuse('log-805-titres-schema-v002.webp', { idea: 0 })],
  '806': [reuse('log-806-recopie-schema-v003.webp', { idea: 1 })],
  '807': [reuse('log-807-effets-schema-v003.webp', { idea: 1 })],
  '808': [reuse('log-808-structure-schema-v003.webp', { idea: 0 })],
  '809': [reuse('log-809-poste-flux-decision-schema-v144.webp', { section: '9.2.2', idea: 1 })],
  '901': [reuse('log-901-planning-schema-v002.webp', { idea: 1 })],
  '902': [reuse('log-902-quatre-etapes-decision-schema-v147.webp', { section: '1.1' })],
}

function anchor(blocks: readonly ReviewBlock[], section: string | number): number {
  const matches = typeof section === 'number'
    ? blocks.flatMap((block, index) => block.kind === 'heading' && block.logistiqueFalcTone ? [index] : [])[section]
    : blocks.findIndex((block) => block.kind === 'heading' &&
      /^\d+(?:\.\d+)*/.exec(block.text)?.[0] === section)
  if (matches === undefined || matches < 0) return -1
  for (let index = matches + 1; index < blocks.length && blocks[index].kind !== 'heading'; index++) {
    const { kind } = blocks[index]
    if (kind === 'paragraph' || kind === 'list' || kind === 'table') return index
  }
  return matches
}

export function completeLogistiqueDiagrams(unit: LogistiqueUnit): LogistiqueUnit {
  if (unit.kind !== 'theorie') return unit
  const moduleAdditions = additions[unit.module]
  if (!moduleAdditions) return unit

  const available = [...unit.blocks, ...Object.values(unit.falcBlocks ?? {}).flatMap((blocks) => blocks ?? []),
    ...Object.values(unit.optionBlocks ?? {}).flatMap((blocks) => blocks ?? [])]
  const diagrams = moduleAdditions.flatMap(({ source, ...placement }) => {
    const diagram = typeof source === 'string'
      ? available.find((block): block is Diagram => block.kind === 'image' && block.src.endsWith('/' + source))
      : {
          kind: 'image' as const,
          src: `/assets/logistique/${unit.module[0]}00/${unit.module}/commun/log-${unit.module}-${source.name}-schema-v148.webp`,
          caption: source.caption,
          alt: source.alt,
        }
    return diagram ? [{ ...placement, diagram }] : []
  })
  const attach = (blocks: ReviewBlock[], view: 'complet' | 'resume' | LogistiqueTheoryOption | 'AFP' | 'CFC') => {
    let result = blocks
    const falc = view === 'AFP' || view === 'CFC' || view === 'falc-stockage'
    const storage = view === 'option-stockage' || view === 'falc-stockage'
    for (const { section, idea, scope, diagram } of diagrams) {
      if ((scope === 'stockage' && !storage) || (scope === 'falc-afp' && falc && view !== 'AFP')) continue
      const target = falc ? idea : section
      if (target === undefined || result.some((block) => block.kind === 'image' && block.src === diagram.src)) continue
      const index = anchor(result, target)
      if (index >= 0) result = [...result.slice(0, index + 1), diagram, ...result.slice(index + 1)]
    }
    return result
  }
  return {
    ...unit,
    blocks: attach(unit.blocks, 'complet'),
    summaryBlocks: unit.summaryBlocks && attach(unit.summaryBlocks, 'resume'),
    falcBlocks: {
      AFP: unit.falcBlocks?.AFP && attach(unit.falcBlocks.AFP, 'AFP'),
      CFC: unit.falcBlocks?.CFC && attach(unit.falcBlocks.CFC, 'CFC'),
    },
    optionBlocks: unit.optionBlocks && Object.fromEntries(
      Object.entries(unit.optionBlocks).map(([view, blocks]) => [view, blocks && attach(blocks, view as LogistiqueTheoryOption)]),
    ),
  }
}
