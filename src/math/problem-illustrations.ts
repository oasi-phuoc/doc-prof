import { authoredProblemIllustrations } from './illustrated-problems'
import { fmt } from './column-arith'
import { listFalcProblems, withoutWrittenProblemTitle } from './falc-problems'
import additionScenes from './illustrated-problems/addition-scenes.json'
import multiplicationDivisionScenes from './illustrated-problems/multiplication-division-scenes.json'
import { problemActionSequence } from './problem-action-sequences'
import type { MathItem } from './types'

const collection = '/lib/images/maths/collections/'
const picture = (id: string) => `${collection}problemes-illustres/${id}.webp`
const counting = (id: string) => `${collection}comprendre-probleme/${id}.webp`

export const animalLegPicture = picture('patte')

type PictureCue = {
  image: string
  label: string
  count?: number
  scene?: boolean
  group?: boolean
  clock?: { hour: number; minute: number }
}

const nouns = [
  ['vaches?', picture('vache')], ['cheval|chevaux', picture('cheval')], ['poules?', counting('poule')],
  ['lapins?', picture('lapin')], ['moutons?', picture('mouton')], ['souris', picture('souris')],
  ['papillons?', picture('papillon')], ['canards?', picture('canard')], ['oiseaux?', picture('oiseau')],
  ['grenouilles?|crapauds?', picture('grenouille')], ['salamandres?', picture('salamandre')],
  ['crayons?', counting('crayon')], ['cahiers?', counting('cahier')], ['gommes?', counting('gomme')],
  ['stylos?', picture('stylo')], ['livres?|romans?|pages?', counting('livre')], ['bandes dessinées|BD', picture('bande-dessinee')],
  ['feuilles?', picture('feuilles')], ['papiers?', picture('feuilles')], ['fournitures?', picture('crayons')],
  ['pommes?', counting('pomme')], ['poires?', counting('poire')], ['oranges?', counting('orange')],
  ['bananes?', picture('banane')], ['citrons?', picture('citron')], ['raisins?', picture('raisin')],
  ['carottes?', counting('carotte')], ['tomates?', counting('tomate')], ['choux?', picture('chou')],
  ['biscuits?|gâteaux?|cookies?', counting('biscuit')], ['bonbons?', counting('bonbon')], ['muffins?', counting('muffin')],
  ['noisettes?', picture('noisette')], ['salades?', picture('salade')], ['cafés?', picture('cafe')],
  ['croissants?', counting('croissant')], ['pains?|baguettes?', picture('pain')], ['pailles?', picture('paille')],
  ['sandwichs?', picture('sandwich')], ['soupes?', picture('soupe')], ['jus(?: de pomme)?', picture('jus')],
  ['glaces?', picture('glace')], ['pralines?', picture('praline')], ['chocolats?|tablettes?', picture('chocolat')], ['œufs?', counting('œuf')],
  ['bouteilles?', counting('bouteille-deau')], ['tasses?', counting('tasse')], ['verres?', picture('verre')],
  ['crayons? de couleur', counting('crayon')], ['billes?', counting('bille')], ['perles?', picture('perle')],
  ['toupies?', counting('toupie')], ['ballons? de baudruche', picture('ballon')], ['ballons?(?: de foot(?:ball)?)?|buts?', counting('ballon')],
  ['balles?', picture('balle')], ['sauts?', picture('corde')], ['puzzles?', picture('puzzle')], ['pions?', picture('pion')],
  ['fléchettes?', picture('flechette')], ['raquettes?|tennis de table', picture('raquette')], ['filets?', picture('filet')],
  ['bowling', picture('bowling')], ['course', picture('course')], ['cartes?', picture('carte-a-jouer')],
  ['autocollants?|vignettes?', picture('autocollant')], ['invitations?|enveloppes?', picture('enveloppe')],
  ['timbres?', picture('timbre')], ['boîtes?|cartons?', picture('boite')], ['paquets?|sachets?', picture('paquet')],
  ['paniers?', picture('panier')], ['chaises?|sièges?', picture('chaise')], ['tables?', picture('table')],
  ['ascenseurs?|étages?', picture('ascenseur')], ['immeubles?|appartements?|villages?|habitants?', picture('immeuble')],
  ['filles?', picture('personnages/fille')], ['garçons?', picture('personnages/garcon')],
  ['élèves|enfants', picture('personnages/enfants'), true], ['élève|enfant', picture('personnages/garcon')],
  ['adultes|personnes', picture('personnages/adultes'), true],
  ['adulte|personne|enseignante|maîtresse', picture('personnages/adulte')],
  ['arbres?|sapins?|érables?|plants?', picture('arbre')], ['fleurs?|tulipes?', counting('tulipe')], ['roses?', picture('rose')],
  ['bouquets?', picture('bouquet')], ['bûches?', picture('buche')], ['cailloux?|pierres?', picture('pierre')],
  ['briques?', picture('brique')], ['blocs?|cubes?', counting('cube')], ['photos?|photographies?', picture('appareil-photo')],
  ['graines?', picture('arbre')], ['places?', picture('chaise')],
  ['craies?', picture('objets/craie')], ['tennis de table|points? du match', picture('raquette')],
  ['carreaux|carrés?|tesselles?|mosaïques?', picture('carreau')], ['bâtonnets?', picture('batonnet')],
  ['fossiles?', picture('fossile')], ['montagnes?|glaciers?', picture('montagne')], ['barrières?', picture('barriere')],
  ['drapeaux?', picture('drapeau')], ['broches?', picture('broche')], ['peluches?', picture('peluche')],
  ['maillots?|hauts?', picture('maillot')], ['bonnets?', picture('bonnet')], ['chaussures?', picture('chaussure')],
  ['boutons?', counting('bouton')], ['médailles?', picture('medaille')], ['sacs?|cartables?', picture('cartable')],
  ['bus|autobus', picture('bus')], ['trains?', picture('train')], ['trams?', picture('tram')],
  ['voitures?', counting('voiture')], ['vélos?|cyclistes?', picture('velo')], ['tickets?|billets? (?:de train|de bus)', picture('ticket')],
  ['cinémas?|spectacles?|musées?', picture('cinema')], ['trajets?|distances?|chemins?', picture('carte')], ['valises?', picture('valise')],
  ['piscines?|traversées?', picture('natation')],
  ['pièces? de monnaie', counting('pièce-de-monnaie')], ['billets? de banque', picture('billet')], ['économies?|porte-monnaie', picture('porte-monnaie')],
] as const

const words: Readonly<Record<string, number>> = {
  aucun: 0, aucune: 0, zéro: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7,
  huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16,
  'dix-sept': 17, 'dix-huit': 18, 'dix-neuf': 19, vingt: 20,
}
const number = String.raw`\d{1,3}(?:[\u00a0\u202f ]\d{3})*(?:[,.]\d+)?|\d+(?:[,.]\d+)?`
const countToken = `${number}|${Object.keys(words).join('|')}`
const nounPatterns = nouns.map(([noun, image, group]) => ({
  image, group,
  quantified: new RegExp(`(?<![\\p{L}\\d])(${countToken})[ \\u00a0\\u202f]+(${noun})(?!\\p{L})`, 'giu'),
  order: new RegExp(`(?<!\\p{L})(${noun})\\s*×\\s*(${number})`, 'giu'),
  mention: new RegExp(`(?<!\\p{L})(${noun})(?!\\p{L})`, 'iu'),
}))

function readCount(text: string) {
  return words[text.toLowerCase()] ?? Number(text.replace(/\s/gu, '').replace(',', '.'))
}

const clockTime = /(?:à|dès|depuis|de|jusqu’à|arrivée|départ)\s+(\d{1,2})\s*h\b(?:\s*([0-5]?\d)(?!\d))?/giu
const duration = new RegExp(`(?<![\\p{L}\\d])(${number})\\s*(minutes?|min|secondes?)(?!\\p{L})`, 'giu')
const amounts = new RegExp(`(?<![\\p{L}\\d])(${number})\\s*(?:CHF|francs?)(?!\\p{L})`, 'giu')
const measures = new RegExp(`(?<![\\p{L}\\d])(${number})\\s*(kilomètres?|centimètres?|mètres?|km|cm|mm|m|kg|litres?|g)(?!\\p{L})`, 'giu')
const ordinals = /\b(\d+)(?:er|re|e)\b(?:\s+(étage|place))?/giu
const implicitQuantity = new RegExp(`(?<!\\p{L})en (?:a|avait|achète|ajoute|apporte|compte|donne|mange|perd|prend|ramasse|reçoit|vend) (${countToken})(?![\\p{L}\\d])`, 'giu')

function actionCue(file: string, label: string): PictureCue {
  return { image: picture(`actions/${file}`), label, scene: true }
}

type ActionBank = Readonly<Record<string, ReadonlyArray<{ file: string; caption: string }>>>
const actionBanks: ReadonlyArray<readonly [string, ActionBank]> = [
  ['addition', additionScenes],
  ['multiplication-division', multiplicationDivisionScenes],
]

function jumpCount(count: number) {
  return `${fmt(count)} saut${count > 1 ? 's' : ''}`
}

const actionByTitle: Readonly<Record<string, readonly PictureCue[]>> = {
  'À la récréation': [actionCue('enfants-sautent-a-la-corde', 'Les enfants jouent à la corde.')],
  'À la course': [actionCue('mila-et-noe-course', 'Mila franchit la ligne avant Noé.')],
  'Billes à la pause': [actionCue('lina-et-amir-des-billes', 'Amir donne des billes à Lina.')],
  'Deux lecteurs': [actionCue('deux-lecteurs-lou-et-yanis', 'Lou et Yanis lisent le même livre.')],
  'Deux commandes de bonbons': [actionCue('lea-et-max-confiserie', 'Léa et Max achètent des bonbons.')],
  'Saut en longueur': [actionCue('saut-en-longueur', 'Emma saute. Omar la regarde.')],
  'Une partie de bowling': [actionCue('lancer-au-bowling', 'Yara lance la boule. Alix attend son tour.')],
  'La course cycliste': [actionCue('course-cycliste', 'Les cyclistes avancent sur le parcours.')],
  'Des fléchettes': [actionCue('lancer-de-flechettes', 'Célia lance une fléchette vers la cible.')],
  'Les sauts du kangourou': [actionCue('kangourou-en-plein-saut', 'Le kangourou avance en sautant.')],
  'Un match': [actionCue('match-jaunes-et-verts', 'Les équipes jaune et verte jouent au football.')],
  'Un livre parmi les achats': [
    actionCue('sofia-choisit-un-livre', 'Sofia choisit un livre.'),
    actionCue('sofia-paie-ses-achats', 'Sofia paie ses achats.'),
  ],
  'De page en page': [
    actionCue('romy-lit-lundi', 'Lundi, Romy lit son livre.'),
    actionCue('romy-lit-mardi', 'Mardi, Romy continue sa lecture.'),
  ],
}

const actionText = (prompt: string) => prompt.replaceAll(/\d+(?:[\u00a0\u202f ]\d{3})*(?:[,.]\d+)?/gu, '#').replaceAll(/\s+/gu, ' ').trim()
const actionPrompts = new Map(listFalcProblems().filter(({ label }) => Object.hasOwn(actionByTitle, label))
  .map(({ label, item }) => [label, actionText(item.prompt ?? '')]))
const partyScene = new RegExp(`^Une fête\\s+Il y a (${number}) personnes dans la salle\\.\\s+Puis (${number}) personnes sortent\\.`, 'u')
const bouquetScene = new RegExp(`^Deux bouquets\\s+La fleuriste prépare (${number}) bouquets?\\.\\s+Elle met (${number}) roses? dans chaque bouquet\\.`, 'u')
const netDescription = new RegExp(`Le filet a (${number}) rangées?\\.\\s+Chaque rangée contient (${number}) trous?\\.`, 'u')

export function problemNetDimensions(prompt?: string) {
  const net = netDescription.exec(prompt ?? '')
  if (!net) return undefined
  const rows = readCount(net[1]!)
  const columns = readCount(net[2]!)
  if (Number.isSafeInteger(rows) && Number.isSafeInteger(columns) && rows > 0 && columns > 0) return { rows, columns }
}

function lastMention(text: string) {
  const mentions = nounPatterns.flatMap(({ image, mention }) => {
    const match = mention.exec(text)
    return match ? [{ image, label: match[0].toLowerCase(), index: match.index }] : []
  })
  return mentions.sort((a, b) => b.index - a.index)[0]
}

export function problemIllustrations(item: MathItem): PictureCue[] {
  const sequence = problemActionSequence(item)
  if (sequence) return sequence.scenes
  const templateId = item.problemTemplateId
  if (templateId) {
    for (const [folder, bank] of actionBanks) {
      if (Object.hasOwn(bank, templateId)) {
        return bank[templateId].map(({ file, caption }) => actionCue(`${folder}/${file}`, caption))
      }
    }
  }
  const authored = authoredProblemIllustrations(item)
  if (authored) return authored
  const prompt = item.prompt ?? ''
  const sofia = /^Deux séries de sauts\nSofia fait (\d+(?:[ \u00a0\u202f]\d{3})*) sauts?\.\nAprès la pause, elle en fait encore (\d+(?:[ \u00a0\u202f]\d{3})*)\./u.exec(prompt)
  if (sofia) {
    const before = item.problemVars?.a ?? readCount(sofia[1]!)
    const after = item.problemVars?.b ?? readCount(sofia[2]!)
    return [
      actionCue('sofia-premiers-sauts', jumpCount(before)),
      actionCue('sofia-boit-sur-le-banc', 'Pause sur le banc'),
      actionCue('sofia-reprend-la-corde', jumpCount(after)),
    ]
  }
  const title = prompt.split('\n', 1)[0]!
  const party = partyScene.exec(prompt)
  if (party) return [
    actionCue('fete-dans-la-salle', `${fmt(readCount(party[1]!))} personnes dans la salle`),
    actionCue('personnes-sortent-de-la-salle', `${fmt(readCount(party[2]!))} personnes sortent`),
  ]
  const bouquets = bouquetScene.exec(prompt)
  if (bouquets) {
    const count = readCount(bouquets[1]!)
    const roses = readCount(bouquets[2]!)
    return [
      { image: picture('bouquet'), label: count === 1 ? 'bouquet' : 'bouquets', count, group: true },
      roses === 5 ? actionCue('fleuriste-ajoute-une-rose', '5 roses par bouquet')
        : { image: picture('rose'), label: roses === 1 ? 'rose par bouquet' : 'roses par bouquet', count: roses },
    ]
  }
  if (problemNetDimensions(prompt)) return []
  if (actionPrompts.get(title) === actionText(prompt)) return [...actionByTitle[title]!]
  if (title === 'Un record à la corde') {
    const jumps = /Maya fait (\d+) sauts?\.\s+Noé fait (\d+) sauts?\./u.exec(prompt)
    if (jumps) return [
      actionCue('maya-saute-a-la-corde', `Maya · ${jumpCount(Number(jumps[1]))}`),
      actionCue('garcon-saute-a-la-corde', `Noé · ${jumpCount(Number(jumps[2]))}`),
    ]
  }
  const vars = item.problemVars
  if (title === 'La toise') {
    const readings = Array.from(prompt.matchAll(/À (\d+) ans, (?:Mia|elle) mesur(?:ait|e) (\d+(?:,\d+)?) cm/gu))
    if (readings[0]?.[1] === '4' && readings[1]?.[1] === '9') return [
      actionCue('mia-toise-4-ans', `Mia à 4 ans · ${readings[0][2]} cm`),
      actionCue('mia-toise-9-ans', `Mia à 9 ans · ${readings[1][2]} cm`),
    ]
  }
  if (item.problemTemplateId === 'wp-trois-sauts' && vars) {
    return [
      actionCue('nora-premiers-sauts', jumpCount(vars.a!)),
      actionCue('nora-saute-de-nouveau', jumpCount(vars.b!)),
      actionCue('nora-premiers-sauts', jumpCount(vars.c!)),
    ]
  }
  if (item.problemTemplateId === 'wp-sauts-de-plus' && vars) {
    return [
      actionCue('selma-premiers-sauts', `Selma · ${jumpCount(vars.a!)}`),
      actionCue('selma-reprend-la-corde', `Selma · ${jumpCount(vars.b!)}`),
      actionCue('alsina-saute-a-la-corde', `Alsina · ${jumpCount(vars.c!)}`),
    ]
  }
  if (item.problemTemplateId === 'wp-pattes' && item.problemVars) {
    const { a = 0, b = 0, c = 0 } = item.problemVars
    return [
      { image: picture('vache'), label: a > 1 ? 'vaches' : 'vache', count: a },
      { image: counting('poule'), label: b > 1 ? 'poules' : 'poule', count: b },
      { image: picture('cheval'), label: c > 1 ? 'chevaux' : 'cheval', count: c },
    ]
  }
  const statement = withoutWrittenProblemTitle(prompt)
  const facts = statement.replace(/(?:^|(?<=[.!?])\s+|\n)[^.!?\n]*\?\s*$/u, '')
  const cues = nounPatterns.flatMap(({ image, group, quantified, order }): Array<PictureCue & { at: number }> => [
    ...Array.from(facts.matchAll(quantified), match =>
      ({ image, group, at: match.index, count: readCount(match[1]!), label: match[2]!.toLowerCase() })),
    ...Array.from(facts.matchAll(order), match =>
      ({ image, group, at: match.index, count: readCount(match[2]!), label: match[1]!.toLowerCase() })),
  ]).sort((a, b) => a.at - b.at)
  const linked = Array.from(facts.matchAll(implicitQuantity)).flatMap((match): Array<PictureCue & { at: number }> => {
    const antecedent = cues.findLast(cue => cue.at < match.index)
    if (!antecedent || /^\s*(?:(?:CHF|francs?)\b)/iu.test(facts.slice(match.index + match[0].length))) return []
    return [{ ...antecedent, count: readCount(match[1]!), at: match.index }]
  })
  const mentions = nounPatterns.flatMap(({ image, mention }): PictureCue[] => {
    const found = mention.exec(facts)
    return found ? [{ image, label: found[0].toLowerCase() }] : []
  })
  const clocks: PictureCue[] = Array.from(facts.matchAll(clockTime), match => {
    const hour = Number(match[1])
    const minute = Number(match[2] ?? 0)
    return { image: picture('horloge'), label: `${hour} h ${String(minute).padStart(2, '0')}`, clock: { hour, minute } }
  })
  const durations: PictureCue[] = Array.from(facts.matchAll(duration), match => ({
    image: picture('chronometre'), label: `${match[1]} ${match[2]}`,
  }))
  const prices = Array.from(facts.matchAll(amounts), match => {
    const earlier = facts.slice(0, match.index)
    const payment = /billet\s+de\s*$/iu.test(earlier)
    const fragment = earlier.split(/\n|(?<=[.!?;,])\s+|\bet\b|\b(?:CHF|francs?)\b/iu).at(-1) ?? ''
    const subject = lastMention(fragment)
    const value = `${fmt(readCount(match[1]!))} CHF`
    return { image: payment ? picture('billet') : subject?.image ?? picture('etiquette-prix'),
      label: payment ? `Billet · ${value}` : subject ? `${subject.label} · ${value}` : value, payment }
  }).sort((a, b) => Number(b.payment) - Number(a.payment))
  const lengths: PictureCue[] = Array.from(facts.matchAll(measures), match => ({
    image: picture('regle'), label: `${match[1]} ${match[2]}`,
  }))
  const positions: PictureCue[] = Array.from(facts.matchAll(ordinals), match => ({
    image: picture(match[2] === 'étage' ? 'ascenseur' : 'course'),
    label: match[2] ? match[0] : `${match[0]} place`,
  }))
  const menu = item.menuPrices?.map(({ label, cents }): PictureCue => ({
    image: nounPatterns.find(({ mention }) => mention.test(label))?.image ?? picture('etiquette-prix'),
    label: `${label} · ${fmt(cents / 100)} CHF`,
  })) ?? []
  const ordered: PictureCue[] = [...clocks, ...durations, ...prices, ...menu, ...[...cues, ...linked].sort((a, b) => a.at - b.at), ...lengths, ...positions,
    ...mentions.filter(mention => !cues.some(cue => cue.image === mention.image))]
  if (!ordered.length && title !== statement) {
    const context = lastMention(title)
    if (context) return [{ image: context.image, label: context.label }]
  }
  return [...new Map(ordered.map(cue => [`${cue.image}:${cue.label}:${cue.count ?? ''}`, cue])).values()].slice(0, 4)
}
