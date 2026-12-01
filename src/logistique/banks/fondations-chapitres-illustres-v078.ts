import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'

type Figure = Extract<GrammarTheoryBlock, { kind: 'image' }>
type ChapterFigure = {
  chapter: string
  before?: string
  summary?: string
  slug: string
  caption: string
  alt: string
}

const figures: Readonly<Partial<Record<string, readonly ChapterFigure[]>>> = {
  '100': [
    {
      chapter: '2. Quel module consulter ?',
      summary: '2. Quel module consulter ?',
      slug: 'reception-fragile',
      caption: 'Réception d’une marchandise fragile',
      alt: 'Des bouteilles en verre sont séparées et protégées dans un carton ouvert au poste de réception.',
    },
  ],
  '102': [
    {
      chapter: '2.1 Mondialisation',
      summary: '2.1 Mondialisation',
      slug: 'port-intermodal',
      caption: 'Conteneurs au port',
      alt: 'Un navire à quai, des grues et des voies ferrées relient le transport maritime et terrestre.',
    },
    {
      chapter: '2.1.1 Impact sur les entreprises',
      slug: 'approvisionnement-mondial',
      caption: 'Pièces livrées pour l’assemblage',
      alt: 'Des bacs contiennent des moteurs, des câbles et des pièces métalliques à côté d’un appareil assemblé.',
    },
    {
      chapter: '2.1.2 Impact sur les emplois',
      slug: 'formation-poste',
      caption: 'Formation au scan des colis',
      alt: 'Un formateur montre le poste de scan à deux apprentis dans une zone de formation.',
    },
    {
      chapter: '2.1.3 Conséquences pour la logistique',
      slug: 'coordination-fret',
      caption: 'Planification du trajet d’une livraison',
      alt: 'Une agente vérifie le trajet à son poste de travail, face aux quais de chargement.',
    },
    {
      chapter: "2.1.5 Impact sur l'environnement",
      slug: 'empreinte-transport',
      caption: 'Transport de marchandises dans une vallée',
      alt: 'Un train de conteneurs et un camion circulent sur deux axes à travers un paysage alpin.',
    },
    {
      chapter: '2.1.6 Effets de la communication',
      slug: 'communication-logistique',
      caption: 'Contact à distance pendant un envoi',
      alt: 'Une agente équipée d’un casque-micro suit un envoi sur un écran, près d’un colis.',
    },
  ],
  '103': [
    {
      chapter: "Le développement d'une définition de la logistique",
      summary: '3.2 Les bons contrôles au moment de préparer',
      slug: 'controle-commande',
      caption: 'Contrôle des articles et des quantités',
      alt: 'Une personne regroupe des articles identiques devant un carton ouvert, une feuille de commande et un lecteur de codes.',
    },
  ],
  '104': [
    {
      chapter: '4.1 Approvisionnement',
      summary: '4.1 Approvisionnement',
      slug: 'achat-composants',
      caption: 'Comparaison des offres et des pièces',
      alt: 'Une acheteuse compare deux pièces devant des échantillons et des documents d’approvisionnement.',
    },
    {
      chapter: '4.4 Élimination des déchets',
      summary: '4.3 et 4.4 Distribution et élimination',
      slug: 'reemploi-recyclage',
      caption: 'Bacs réutilisables et carton à recycler',
      alt: 'Des caisses bleues réutilisables sont rangées à côté d’un bac de cartons triés et aplatis.',
    },
    {
      chapter: '4.5.3 TTS — Stockage',
      summary: '4.5 Fonctions TTS',
      slug: 'stockage-palettes',
      caption: 'Palettes dans leurs emplacements',
      alt: 'Des palettes sont rangées à plusieurs niveaux de rayonnage, de part et d’autre d’une allée dégagée.',
    },
    {
      chapter: '4.6.2 Flux de marchandises — Producteur',
      summary: '4.6 et 4.7 Acteurs et échelles',
      slug: 'transformation-produit',
      caption: 'Pièces et produit assemblé',
      alt: 'Des pièces métalliques séparées et un module à rouleaux assemblé sont posés sur un établi.',
    },
  ],
  '105': [
    {
      chapter: '5.2.2 Produits semi-finis',
      slug: 'composants-semi-finis',
      caption: 'Pièces à transformer',
      alt: 'Des pièces métalliques déjà découpées attendent un nouvel usinage dans un bac.',
    },
    {
      chapter: '5.2.3 Produits finis',
      slug: 'marchandises-finies',
      caption: 'Produits assemblés prêts à partir',
      alt: 'Des modules à rouleaux entièrement assemblés sont protégés à l’intérieur d’un carton.',
    },
    {
      chapter: '5.4.5 Les décharges électrostatiques (ESD)',
      summary: '5.4 et 5.5 Périssabilité et influences du stockage',
      slug: 'protection-electrostatique',
      caption: 'Protection d’une carte électronique',
      alt: 'Une carte électronique repose sur le tapis du poste, à côté d’un sachet de protection métallisé ouvert.',
    },
  ],
  '106': [
    {
      chapter: '6.3 Flux de matières dans la gestion des déchets',
      summary: '6.3 Flux de matières dans la gestion des déchets',
      slug: 'tri-matieres',
      caption: 'Collecte séparée des matières',
      alt: 'Du carton, du plastique rigide et des pièces métalliques sont rassemblés dans trois emplacements distincts.',
    },
  ],
  '107': [
    {
      chapter: '7.3.4 Sept précautions élémentaires',
      before: '{g}Stockage{/g}',
      slug: 'stockage-dechets-speciaux',
      caption: 'Contenants fermés sur bacs de rétention',
      alt: 'Des fûts fermés reposent sur des bacs de rétention dans un espace de stockage séparé.',
    },
  ],
  '110': [
    {
      chapter: '10.4.1 Données de base (Master Data) — statiques',
      summary: '10.4 Données statiques et dynamiques (ERP)',
      slug: 'donnees-article',
      caption: 'Étiquette et fiche article',
      alt: 'Un code-barres figure sur un article près du lecteur et de l’écran du poste de réception.',
    },
  ],
}

type Theory = Extract<LogistiqueUnit, { kind: 'theorie' }>
type TheoryBlock = Theory['blocks'][number]

function addFigures(module: string, blocks: readonly TheoryBlock[], plan: readonly ChapterFigure[], view: 'chapter' | 'summary'): TheoryBlock[] {
  const byHeading = new Map<string, { image: Figure; before?: string }>()
  for (const [index, figure] of plan.entries()) {
    const heading = figure[view]
    if (!heading) continue
    byHeading.set(heading, {
      before: view === 'chapter' ? figure.before : undefined,
      image: {
        kind: 'image',
        src: `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-${figure.slug}-photo-v078.webp`,
        alt: figure.alt,
        caption: figure.caption,
        logistiquePlacement: index % 2 === 0 ? 'gauche' : 'droite',
      },
    })
  }

  let heading = ''
  const illustrated = blocks.flatMap<TheoryBlock>((block) => {
    if (block.kind === 'heading') heading = block.text
    if (block.kind !== 'paragraph') return [block]
    const figure = byHeading.get(heading)
    if (!figure || (figure.before && !block.text.startsWith(figure.before))) return [block]
    byHeading.delete(heading)
    return [figure.image, block]
  })
  if (byHeading.size) throw new Error(`Chapitre sans paragraphe dans le module ${module} · ${[...byHeading.keys()].join(', ')}`)
  return illustrated
}

export function illustrateFoundationChapters(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (unit.kind !== 'theorie') return unit
    const plan = figures[unit.module]
    if (!plan) return unit
    return {
      ...unit,
      revision: `${unit.module}-v078`,
      blocks: addFigures(unit.module, unit.blocks, plan, 'chapter'),
      summaryBlocks: unit.summaryBlocks && addFigures(unit.module, unit.summaryBlocks, plan, 'summary'),
    }
  })
}
