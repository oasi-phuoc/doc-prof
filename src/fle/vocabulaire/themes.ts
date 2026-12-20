import illustrations from '../dossier/illustrations.json'

function card(word: string, file: string, voice = file) {
  return {
    word,
    image: '/lib/images/' + (file.startsWith('grammaire/') ? file : 'vocabulaire/' + file) + '.webp',
    audio: '/lib/audio/vocabulaire/' + voice + '.mp3',
  }
}

function illustrated(id: keyof typeof illustrations, voice = 'lecture/' + id) {
  return card(illustrations[id], 'grammaire/fle/lexique/' + id, voice)
}

const letterBox = card('la boîte aux lettres', 'argent-administration/boîte-aux-lettres')
const corridor = card('le couloir', 'maison/couloir')
const book = card('le livre', 'ecole-bureau/livre')
const classroom = card('la salle de classe', 'ecole-bureau/salle-de-classe')
const pen = card('le stylo', 'ecole-bureau/stylo')
const notebook = card('le cahier', 'ecole-bureau/cahier')

// Les six premières cartes alimentent la fiche et les exercices en situation.
// Les suivantes sont disponibles dans le sélecteur du même sous-thème.
export const thematicUnits = {
  'fle-a1-l04': ['adresse', 'logements', 'a1-l04'],
  'fle-a1-l06': ['a1-l06', 'qualites', 'voisinage', 'animaux', 'vieClasse'],
} as const

type Unit = typeof thematicUnits[keyof typeof thematicUnits][number]
type Theme = { title: string, cards: ReturnType<typeof card>[] }

export const themes: Record<Unit, Theme> = {
  adresse: {
    title: 'L’adresse', cards: [
      card('la rue', 'ville/rue'),
      card('la ville', 'ville/ville'),
      card('l’enveloppe', 'argent-administration/enveloppe', 'transports/enveloppe'),
      card('le colis', 'argent-administration/colis'),
      card('la sonnette', 'maison/sonnette'),
      card('l’étage', 'maison/etage'),
      letterBox,
      card('le village', 'ville/village'),
      card('le rez-de-chaussée', 'maison/rez-de-chaussee'),
      card('l’ascenseur', 'maison/ascenseur'),
      card('l’escalier', 'maison/escalier', 'objets/escalier'),
      card('la poste', 'ville/poste'),
      card('le facteur', 'metiers/facteur'),
    ],
  },
  logements: {
    title: 'Les types de logement', cards: [
      card('la maison', 'maison/maison'),
      card('l’immeuble', 'ville/immeuble'),
      card('l’appartement', 'maison/appartement'),
      illustrated('studio', 'logement/studio'),
      card('le chalet', 'maison/chalet'),
      illustrated('pavillon', 'logement/pavillon'),
      card('la cabane', 'maison/cabane'),
      card('la ferme', 'animaux-ferme-compagnie/ferme', 'logement/ferme'),
    ],
  },
  'a1-l04': {
    title: 'Les pièces et l’extérieur', cards: [
      card('le salon', 'maison/salon'),
      card('la chambre', 'maison/chambre'),
      card('la cuisine', 'maison/cuisine'),
      card('la salle de bains', 'maison/salle-de-bain'),
      card('le balcon', 'maison/balcon'),
      card('le jardin', 'maison/jardin'),
      illustrated('salle-a-manger', 'nourriture/salle-a-manger'),
      illustrated('sous-sol', 'logement/sous-sol'),
      card('les toilettes', 'maison/toilettes'),
      card('le couloir', 'maison/couloir'),
      card('le garage', 'maison/garage'),
      card('la terrasse', 'ville/terrasse'),
      card('la cave', 'maison/cave'),
      card('le grenier', 'maison/grenier'),
    ],
  },
  'a1-l06': {
    title: 'L’immeuble',
    cards: [
      card('l’immeuble', 'ville/immeuble'), letterBox, card('le vélo', 'transports/vélo'),
      card('le garage', 'maison/garage'), card('l’ascenseur', 'maison/ascenseur'),
      card('l’escalier', 'maison/escalier', 'objets/escalier'),
      corridor, illustrated('sous-sol', 'logement/sous-sol'),
      card('la clé', 'objets/cle'), card('la poussette', 'transports/poussette'),
    ],
  },
  qualites: {
    title: 'Les qualités des voisins',
    cards: [
      illustrated('poli'), illustrated('impoli'), illustrated('patient'), illustrated('impatient'),
      illustrated('calme', 'presenter/calme'), illustrated('gentil'),
      illustrated('sociable'), illustrated('timide'), illustrated('travailleur'),
      card('les voisins', 'famille-personnes/voisins'),
    ],
  },
  voisinage: {
    title: 'Les règles de voisinage',
    cards: [
      corridor, card('la poubelle', 'objets/poubelle'), card('le balai', 'objets/balai'),
      card('le chiffon', 'maison/chiffon'), card('la machine à laver', 'electromenager/machine-a-laver', 'presenter/machine-a-laver'),
      card('la lessive', 'hygiene/lessive'), card('la balayette', 'maison/balayette'),
      card('les produits ménagers', 'maison/produits-menagers'), illustrated('sous-sol', 'logement/sous-sol'),
    ],
  },
  animaux: {
    title: 'Les animaux domestiques',
    cards: [
      card('le chien', 'animaux-ferme-compagnie/chien'), card('le chat', 'animaux-ferme-compagnie/chat'),
      card('le lapin', 'animaux-ferme-compagnie/lapin'), card('l’oiseau', 'oiseaux/oiseau'),
      card('le hamster', 'animaux-ferme-compagnie/hamster', 'objets/hamster'), card('la tortue', 'animaux-sauvages/tortue'),
      card('le chaton', 'animaux-ferme-compagnie/chaton'), card('le poisson', 'animaux-aquatiques/poisson', 'nourriture/poisson'),
    ],
  },
  vieClasse: {
    title: 'Les règles de la classe',
    cards: [
      classroom, card('lever la main', 'actions/lever-la-main'), card('le téléphone portable', 'technologie/telephone-portable'),
      book, card('le tableau blanc', 'ecole-bureau/tableau-blanc'), card('le casier', 'ecole-bureau/casier'),
      card('l’élève', 'ecole-bureau/élève'), pen, notebook, card('la chaise', 'maison/chaise'),
    ],
  },
}

export function themeFor(unit: string) {
  return Object.hasOwn(themes, unit) ? themes[unit as Unit] : undefined
}

const sections = { Words: 'Vocabulaire', Sheet: 'Fiche', Quiz: 'Exercice' } as const
type Kind = keyof typeof sections
export type ThemePage = `${Unit}${Kind}`
const activities = {} as Record<ThemePage, { unit: Unit, section: typeof sections[Kind] }>
export const themeOrder: Partial<Record<string, ThemePage[]>> = {}
export const themePages = {} as Record<ThemePage, string>
export const themeAudio: Partial<Record<ThemePage, string[][]>> = {}
for (const [topic, units] of Object.entries(thematicUnits)) {
  themeOrder[topic.slice(4)] = units.flatMap(unit => {
    const { title, cards } = themes[unit]
    const labels = { Words: title, Sheet: title + ' en images', Quiz: title + ' en situation' }
    return (Object.keys(sections) as Kind[]).map(kind => {
      const page = `${unit}${kind}` as const
      activities[page] = { unit, section: sections[kind] }
      themePages[page] = labels[kind]
      if (kind === 'Words') themeAudio[page] = cards.slice(0, 6).map(c => [c.word, c.image, c.audio])
      return page
    })
  })
}
export const isThemePage = (page: string): page is ThemePage => Object.hasOwn(activities, page)
export const themeActivity = (page: ThemePage) => activities[page]
