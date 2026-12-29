import type { LogistiquePublication, LogistiqueUnit } from './approved-banks'
import { decisionsMetier, decisionsSimplifiees, situationsDistribution } from './banks/decisions-metier-v156'
import type { LogistiqueVisualExercise } from './visual-exercises'

type Glossary = Extract<LogistiqueUnit, { kind: 'glossaire' }>
export type LogistiqueVariants = {
  explanation?: string
  visual?: LogistiqueVisualExercise
}

export const practiceRevision = 'logistique-decisions-metier-v156'

// Seules ces séries du glossaire montrent trois objets distincts, reconnaissables sans légende.
const illustratedChoices: Record<string, string[]> = {
  101: ['conteneur', 'palette', 'chariot élévateur'],
  105: ['Palette EUR', 'Équipement de protection individuelle (EPI)', 'Dessiccant'],
  305: ['Pont de chargement', 'Signalisation', 'Engin de manutention'],
  306: ['Palette à fûts', 'Rollbox', 'Bac réutilisable'],
  308: ['balance compteuse', 'pied à coulisse', 'débitmètre'],
  403: ['Cantilever', 'Rayonnage mobile', 'Rayonnage compartimenté'],
  404: ['Entrepôt couvert', 'Entrepôt ouvert', 'Entrepôt fermé'],
  407: ['Diable', 'Palan', 'Chariot élévateur'],
  409: ['Transpalette', 'Gerbeur', 'Chariot à mât rétractable'],
  410: ['Table à billes', 'Convoyeur à rouleaux', 'Convoyeur à bande'],
  603: ['Arrimage', 'Cerclage', 'Film étirable'],
  610: ['Chaussée roulante', 'Conteneur ISO', 'Caisse mobile'],
  801: ['Code QR', 'GTIN-13', 'Data Matrix'],
  802: ['Enregistreur de données', 'Indicateur de choc', 'Arrimage'],
}

// Désigner précisément le détail qui distingue les supports retenus pour un QCM.
const illustratedDefinitions: Record<string, string> = {
  'Caisse mobile': 'Unité de transport combiné qui peut reposer sur ses propres béquilles quand le camion se retire.',
  'Film étirable': 'Pellicule souple que l’on tend et enroule autour de cartons pour les maintenir ensemble.',
  'Gerbeur': 'Engin à timon équipé d’un mât et de bras porteurs pour superposer des palettes.',
  'Entrepôt ouvert': 'Zone de stockage extérieure où les marchandises sont exposées à la pluie.',
  'Entrepôt fermé': 'Bâtiment dont les murs et le toit protègent les marchandises de l’extérieur.',
  'Rayonnage mobile': 'Système de stockage dont on déplace les travées sur des rails pour ouvrir une allée.',
  'Chariot à mât rétractable': 'Engin de levage dont le mât coulisse vers l’avant pour déposer une palette puis revient vers la cabine.',
}

// À l’intérieur d’un même module, préférer les notions que l’apprenti doit savoir distinguer.
const contrasts = [
  ['réception', 'prélèvement', 'expédition'],
  ['flux de marchandises', 'flux d’informations', 'flux financiers'],
  ['efficacité', 'efficience', 'disponibilité de livraison'],
  ['macrologistique', 'métalogistique', 'intralogistique'],
  ['réemploi', 'recyclage', 'élimination'],
  ['matière première primaire', 'matière première secondaire', 'produit fini', 'produit semi-fini'],
  ['réfrigération', 'congélation', 'stérilisation', 'pasteurisation'],
  ['compostage', 'recyclage', 'tri à la source'],
  ['LPE', 'OLED', 'OMoD', 'OREA'],
  ['confidentialité', 'intégrité', 'moindre privilège'],
  ['client interne', 'client fidèle', 'client professionnel'],
  ['monopsone', 'monopole', 'oligopole'],
  ['taux de clics', 'taux de conversion', 'part de marché'],
  ['émetteur', 'récepteur', 'canal', 'message'],
  ['besoin brut', 'besoin net', 'stock de sécurité'],
  ['offre', 'demande d’offre', 'bon de commande', 'facture'],
  ['palette industrielle', 'demi-palette', 'palette synthétique'],
  ['ajustage', 'étalonnage', 'vérification officielle'],
  ['masse brute', 'masse nette', 'tare'],
  ['contrôle complet', 'contrôle visuel', 'plan de contrôle'],
  ['FEFO', 'FIFO', 'LIFO', 'HIFO'],
  ['stock disponible', 'stock bloqué', 'stock réservé', 'stock physique'],
  ['entrepôt de maturation', 'entrepôt de réserve', 'entrepôt de transbordement'],
  ['rayonnage mobile', 'rayonnage dynamique', 'rayonnage push-back'],
  ['chariot latéral', 'chariot multidirectionnel', 'chariot à mât rétractable'],
  ['prototype', 'composant', 'module'],
  ['encours', 'produit fini', 'rebut'],
  ['Kanban', 'Jidoka', 'JIS', 'JIT'],
  ['AWB', 'ULD', 'identifiant de vol'],
  ['pré-acheminement', 'transbordement', 'post-acheminement'],
  ['temps de déplacement', 'temps de recherche', 'temps de saisie'],
  ['tri de dépôt', 'tri de distribution', 'tri séquentiel'],
  ['coût fixe', 'coût variable', 'coût total'],
  ['salaire brut', 'salaire net', 'charge employeur'],
  ['couverture', 'rotation', 'durée moyenne de stockage'],
  ['GTIN-8', 'GTIN-13', 'SSCC', 'ISBN'],
  ['ERP', 'CRM', 'EDI', 'PCP'],
  ['classeur', 'feuille', 'cellule', 'plage'],
  ['bloc-notes', 'section', 'page', 'sous-page'],
  ['mandat', 'jalon', 'livrable'],
  ['quantité attendue', 'quantité reçue', 'quantité admise', 'quantité écartée'],
]

function normalized(value: string) {
  return value.normalize('NFKC').toLocaleLowerCase('fr').replace(/[’']/g, '’').replace(/[.\s]+$/, '')
}

const contrastsByTerm = new Map(contrasts.flatMap(group => {
  const words = group.map(normalized)
  return words.map(word => [word, words] as const)
}))

function visualFor(glossary: Glossary, answer: string): LogistiqueVisualExercise | undefined {
  const terms = illustratedChoices[glossary.module]
  if (!terms || !terms.some(term => normalized(term) === normalized(answer))) return
  const photos = terms.flatMap(term => {
    const figure = glossary.illustrations?.[term]
    return figure ? [{ src: figure.src, alt: figure.alt, target: normalized(term) === normalized(answer) ? 'correcte' : 'autre' }] : []
  })
  if (photos.length === 3) return {
    presentation: 'qcm-photos', photos,
    targets: [{ id: 'correcte', text: 'Bonne réponse' }, { id: 'autre', text: 'Autre proposition' }],
  }
}

// Une question possède un seul identifiant, même si on peut la présenter de plusieurs façons.
export function practicePublication(prior: LogistiquePublication): LogistiquePublication {
  const units: LogistiqueUnit[] = []
  const courses = new Map(prior.units.flatMap(unit => unit.kind === 'theorie' ? [[unit.module, unit] as const] : []))
  const answers = new Set(prior.units.flatMap(unit => unit.kind === 'verification' ? [normalized(unit.answer)] : []))
  const definitions = new Set<string>()
  for (const [, answer] of Object.values(decisionsMetier)) answers.add(normalized(answer))
  for (const glossary of prior.units) {
    if (glossary.kind !== 'glossaire') continue
    const { module, approvedFor } = glossary
    const course = courses.get(module)!
    const headings = course.blocks.flatMap(block => block.kind === 'heading' ? [block.text] : [])
    const section = (term: string) => headings.find(text => normalized(text).includes(normalized(term))) ?? headings[0]
    const [prompt, answer, first, second, explanation] = decisionsMetier[module]!
    units.push({
      id: 'log-' + module + '-decision-v156', module, kind: 'verification', revision: practiceRevision, approvedFor,
      prompt, answer, options: [answer, first, second], theorySection: section(answer),
      wording: decisionsSimplifiees[module] ? { normal: prompt, falc: decisionsSimplifiees[module]! } : undefined,
      variants: { explanation, visual: visualFor(glossary, answer) },
      assessment: { points: 1, bloom: 'appliquer', difficulty: 'moyen', objective: 'Identifier la notion adaptée à la situation professionnelle.', criteria: explanation },
    })

    // Partir d’une définition validée du cours. Écarter les renvois, les définitions trop courtes,
    // celles qui donnent le terme et les réponses déjà présentes dans un autre module.
    const entries = glossary.blocks.flatMap(block => {
      const match = block.kind === 'paragraph' && /^\{g\}([^{}]+)\{\/g\} — ([^{}]+)$/.exec(block.text)
      return match ? [{ term: match[1]!, definition: illustratedDefinitions[match[1]!] ?? match[2]! }] : []
    })
    entries.forEach(({ term, definition }, index) => {
      const key = normalized(term)
      const text = normalized(definition)
      if (answers.has(key) || definitions.has(text) || text.includes(key) ||
        definition.length < 36 || definition.length > 185 || /^(voir|cf\.)\b/i.test(definition)) return
      const other = entries.map(entry => entry.term).filter(option =>
        !text.includes(normalized(option)) && !key.includes(normalized(option)) && !normalized(option).includes(key))
      if (other.length < 2) return
      // Ne pas laisser la position alphabétique de la bonne réponse la trahir.
      const near = contrastsByTerm.get(key) ?? []
      const start = (index * 7 + Number(module)) % other.length
      const [first, second] = [...other.slice(start), ...other.slice(0, start)]
        .sort((a, b) => Number(near.includes(normalized(b))) - Number(near.includes(normalized(a))))
      answers.add(key)
      definitions.add(text)
      const visual = visualFor(glossary, term)
      const wording = {
        normal: 'Quelle notion du module correspond à cette définition ?\n' + definition,
        falc: 'Lisez la définition. Quel est le terme technique ?\n' + definition,
      }
      units.push({
        id: 'log-' + module + '-notion-' + (index + 1) + '-v156', module, kind: 'verification', revision: practiceRevision, approvedFor,
        prompt: wording.normal, wording, answer: term, theorySection: section(term),
        options: [term, first!, second!], variants: { visual },
        assessment: { points: 1, bloom: 'comprendre', difficulty: 'facile', objective: 'Reconnaître la notion technique « ' + term + ' ».' },
      })
    })
  }
  for (const [module, [chapter, prompt, answer]] of Object.entries(situationsDistribution)) {
    const course = courses.get(module)!
    const heading = course.blocks.find(block => block.kind === 'heading' && block.text.startsWith(chapter))
    units.push({
      id: 'log-' + module + '-distribution-v156', module, kind: 'situation', revision: practiceRevision,
      approvedFor: course.approvedFor, prompt, answer, theorySection: heading?.kind === 'heading' ? heading.text : undefined,
      assessment: { points: 2, bloom: 'appliquer', difficulty: 'moyen', objective: 'Résoudre une situation de distribution.', criteria: answer },
    })
  }
  return { revision: practiceRevision, units: [...prior.units, ...units] }
}
