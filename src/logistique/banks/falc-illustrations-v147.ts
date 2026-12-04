import type { LogistiqueUnit } from '../approved-banks'
import type { ReviewBlock } from './revue-pdf-100-200-v143'

type Diagram = Extract<ReviewBlock, { kind: 'image' }>
type Illustration = { heading: string; diagram: Diagram | string }

function image(module: string, name: string, caption: string, alt: string): Diagram {
  return {
    kind: 'image',
    src: `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-${name}-schema-v147.webp`,
    caption, alt,
  }
}

const illustrations: Readonly<Partial<Record<string, Illustration>>> = {
  '308': { heading: 'Peser sans compter le contenant', diagram: 'log-308-masses-schema-v003.webp' },
  '312': { heading: 'Prévoir le déclenchement d’une commande', diagram: 'log-312-cycle-stock-schema-v003.webp' },
  '405': {
    heading: 'Réduire les risques avant le travail',
    diagram: image('405', 'ordre-stop', 'Les quatre mesures de prévention dans l’ordre',
      'S pour supprimer ou remplacer le danger, T pour protéger par la technique, O pour organiser le travail et P pour porter les protections individuelles prescrites.'),
  },
  '406': {
    heading: 'Sortir le lot selon la bonne règle',
    diagram: image('406', 'ordre-fifo-fefo', 'Le choix du lot change selon la date prioritaire',
      'Le lot A entre le 2 et expire le 28. Le lot B entre le 6 et expire le 16. Le FIFO fait sortir A en premier. Le FEFO fait sortir B en premier.'),
  },
  '603': {
    heading: 'Distinguer la tenue du colis et celle du chargement',
    diagram: image('603', 'cerclage-arrimage', 'Cercler une unité et l’arrimer au véhicule',
      'Le cerclage maintient les cartons groupés sur leur support. L’arrimage maintient l’unité liée au véhicule pour limiter ses mouvements.'),
  },
  '610': {
    heading: 'Combiner plusieurs modes',
    diagram: image('610', 'route-rail-route', 'De la route au rail, puis retour à la route',
      'Un véhicule routier apporte l’unité au premier terminal. Le terminal la transfère sur le train sans vider la marchandise. Au second terminal, elle reprend la route jusqu’au destinataire.'),
  },
  '701': {
    heading: 'Évaluer et justifier une différence',
    diagram: image('701', 'ecart-inventaire', 'Lire un écart d’inventaire négatif',
      '47 pièces comptées moins 50 pièces enregistrées donnent un écart de moins 3 pièces. Recompter et contrôler les mouvements avant de corriger.'),
  },
  '801': {
    heading: 'Identifier le bon niveau',
    diagram: image('801', 'article-unite-logistique', 'Un code pour l’article, un autre pour l’unité',
      'Le GTIN identifie un type d’article. Le SSCC identifie chaque unité logistique. Dans GS1-128, le repère 01 précède le GTIN et le repère 00 le SSCC.'),
  },
  '902': {
    heading: 'Lire la situation et préparer le calcul',
    diagram: image('902', 'quatre-etapes-decision', 'Lire, calculer, décider et transmettre',
      'Relever le besoin et les contraintes, calculer en gardant les unités, justifier la décision, puis transmettre l’action et vérifier le résultat.'),
  },
}

export function illustrateFalc(unit: LogistiqueUnit): LogistiqueUnit {
  if (unit.kind !== 'theorie') return unit
  const illustration = illustrations[unit.module]
  if (!illustration) return unit
  const { heading, diagram } = illustration
  const figure = typeof diagram === 'string'
    ? unit.blocks.find((block) => block.kind === 'image' && block.src.endsWith('/' + diagram))
    : diagram
  if (!figure) return unit

  const insert = (blocks: ReviewBlock[]) => blocks.flatMap((block, index) => {
    const previous = blocks[index - 1]
    return block.kind === 'list' && previous?.kind === 'heading' &&
      previous.logistiqueFalcTone && previous.text === heading ? [block, figure] : [block]
  })
  const option = unit.optionBlocks?.['falc-stockage']
  return {
    ...unit,
    falcBlocks: {
      AFP: unit.falcBlocks?.AFP && insert(unit.falcBlocks.AFP),
      CFC: unit.falcBlocks?.CFC && insert(unit.falcBlocks.CFC),
    },
    ...(option && { optionBlocks: { ...unit.optionBlocks, 'falc-stockage': insert(option) } }),
  }
}
