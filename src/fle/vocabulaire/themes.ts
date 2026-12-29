import { positions, character } from './description'
import { card, illustrated } from './cartes'
import { units } from '../dossier/a1'
import { topicsA2, unitsA2 } from '../dossier/a2'

function clock(label: string, id: string) {
  return card(label, 'heure-horloge/' + id)
}

const letterBox = card('la boîte aux lettres', 'argent-administration/boîte-aux-lettres')
const corridor = card('le couloir', 'maison/couloir')
const book = card('le livre', 'ecole-bureau/livre')
const classroom = card('la salle de classe', 'ecole-bureau/salle-de-classe')
const pen = illustrated('stylo', 'ecole-bureau/stylo')
const notebook = card('le cahier', 'ecole-bureau/cahier')

const agenda = illustrated('agenda', 'ecole-bureau/agenda')
const library = illustrated('bibliotheque', 'loisirs/bibliotheque')

// Les six premières cartes alimentent la fiche et les exercices en situation.
// Les suivantes sont disponibles dans le sélecteur du même sous-thème.
export const thematicUnits = {
  ...topicsA2,
  'fle-a1-l21':['descriptionLieu','caractere'],
  'fle-a1-l22': ['dateInvitation', 'saisons', 'heureInvitation'],
  'fle-a1-l03': ['a1-l03', 'buffet'],
  'fle-a1-l23': ['monCorps'],
  'fle-a1-l04': ['adresse', 'logements', 'a1-l04'],
  'fle-a1-l05': ['a1-l05', 'reparateurs', 'pannes'],
  'fle-a1-l06': ['a1-l06', 'qualites', 'voisinage', 'animaux', 'vieClasse'],
  'fle-a1-l07': ['a1-l07', 'campus', 'materiel', 'devoirs', 'inscription'],
  'fle-a1-l08': ['tempsJournee', 'rituels', 'a1-l08', 'troisRepas', 'quotidien'],
  'fle-a1-l09': ['outilsBureau', 'a1-l09', 'entreprise'],
  'fle-a1-l10': ['a1-l10', 'cadeaux', 'couleurs', 'accessoires', 'matieres'],
  'fle-a1-l11': ['a1-l11', 'boissons', 'marche'],
  'fle-a1-l12': ['a1-l12', 'viennoiseries', 'patisseries', 'recette'],
  'fle-a1-l13': ['a1-l13', 'consultation', 'symptomes', 'soignants', 'centres'],
  'fle-a1-l14': ['a1-l14', 'medicaments', 'soins', 'blessures', 'garde'],
  'fle-a1-l15': ['a1-l15', 'itineraire', 'lieuxVille'],
  'fle-a1-l16': ['a1-l16', 'billets', 'voiture', 'autocar'],
  'fle-a1-l17': ['a1-l17', 'bagages', 'formalites'],
  'fle-a1-l18': ['a1-l18', 'pension', 'chambre', 'paysages'],
  'fle-a1-l24': ['meteo'],
  'fle-a1-l19': ['a1-l19'],
  'fle-a1-l20': ['a1-l20', 'musees', 'lieuxCulturels', 'artistes'],
} as const

type Unit = typeof thematicUnits[keyof typeof thematicUnits][number]
type Theme = { title: string, cards: ReturnType<typeof card>[] }

export const themes: Record<Unit, Theme> = {
  ...units,
  ...unitsA2,
  descriptionLieu:{title:'La description du lieu',cards:positions},
  caractere:{title:'Le caractère',cards:character},
  dateInvitation: {
    title: 'Les jours, les mois et les années',
    cards: [
      card('le calendrier', 'temps-calendrier/calendrier'),
      card('le jour', 'temps-calendrier/jour'),
      card('la semaine', 'temps-calendrier/semaine'),
      card('le week-end', 'temps-calendrier/week-end'),
      card('le mois', 'temps-calendrier/mois'),
      card('l’année', 'temps-calendrier/année'),
      card('le matin', 'temps-calendrier/matin'),
      card('l’après-midi', 'temps-calendrier/après-midi'),
      card('le soir', 'temps-calendrier/soir'),
      card('la nuit', 'temps-calendrier/nuit'),
    ],
  },
  heureInvitation: {
    title: 'Lire l’heure sur un cadran',
    cards: [
      clock('huit heures', 'huit-heures'),
      clock('dix heures', 'dix-heures'),
      clock('deux heures et demie', 'deux-heures-et-demie'),
      clock('cinq heures dix', 'cinq-heures-dix'),
      clock('huit heures quinze', 'huit-heures-quinze'),
      clock('neuf heures quarante-cinq', 'neuf-heures-quarante-cinq'),
      clock('une heure', 'une-heure'),
      clock('six heures vingt', 'six-heures-vingt'),
      clock('sept heures trente', 'sept-heures-trente'),
      clock('douze heures', 'douze-heures'),
    ],
  },
  buffet: {
    title: 'Le buffet',
    cards: [
      card('la baguette', 'aliments/baguette'),
      card('le sandwich', 'aliments/sandwich'),
      card('la salade composée', 'aliments/salade-composée'),
      card('la tarte', 'desserts/tarte'),
      card('le jus d’orange', 'boissons/jus-d-orange'),
      card('l’eau gazeuse', 'boissons/eau-gazeuse'),
      card('le biscuit', 'desserts/biscuit'),
      card('le croissant', 'aliments/croissant'),
      card('la grenadine', 'boissons/grenadine'),
      illustrated('chocolat', 'desserts/chocolat'),
    ],
  },
  'a1-l03': {
    title: 'Les invitations',
    cards: [
      card('l’invitation', 'ecole-bureau/invitation', 'inviter/invitation'),
      card('la fête', 'temps-calendrier/fête'),
      card('l’anniversaire', 'temps-calendrier/anniversaire'),
      card('le pique-nique', 'loisirs/pique-nique'),
      card('le barbecue', 'loisirs/barbecue'),
      card('le restaurant', 'ville/restaurant'),
      card('le parc', 'ville/parc'),
      card('la musique', 'musique/musique'),
      card('la danse', 'loisirs/danse'),
      card('la boîte de chocolats', 'desserts/boite-de-chocolats'),
    ],
  },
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
  'a1-l05': {
    title: 'Les appareils de la maison',
    cards: [
      card('le lave-linge', 'electromenager/lave-linge'),
      card('le réfrigérateur', 'electromenager/refrigerateur'),
      card('le lave-vaisselle', 'electromenager/lave-vaisselle', 'electromenager/lave-vaiselle'),
      card('l’aspirateur', 'electromenager/aspirateur'),
      card('la bouilloire', 'electromenager/bouilloire'),
      card('la cafetière', 'electromenager/cafetiere'),
      card('le sèche-linge', 'electromenager/sèche-linge'),
      card('le fer à repasser', 'electromenager/fer-a-repasser'),
      card('le congélateur', 'electromenager/congelateur'),
      card('le ventilateur', 'electromenager/ventilateur'),
      card('le micro-ondes', 'electromenager/micro-ondes'),
      card('le grille-pain', 'electromenager/grille-pain'),
      card('le chauffe-eau', 'electromenager/chauffe-eau'),
    ],
  },
  reparateurs: {
    title: 'Les réparateurs',
    cards: [
      card('la plombière', 'metiers/plombière', 'travail/plombière'),
      card('l’électricienne', 'metiers/électricienne', 'travail/électricienne'),
      card('le serrurier', 'grammaire/fle/a1-l05-1-decouverte', 'logement/serrurier'),
      card('le menuisier', 'metiers/menuisier'),
      card('le technicien', 'metiers/technicien', 'objets/technicien'),
      card('le peintre', 'metiers/peintre'),
      card('le plombier', 'metiers/plombier'),
      card('l’électricien', 'metiers/électricien'),
    ],
  },
  pannes: {
    title: 'Les pannes et les problèmes domestiques',
    cards: [
      card('la panne', 'tcf/po/a1/coupure-courant-1', 'logement/panne'),
      card('la fuite', 'tcf/po/a1/fuite-d-eau-1', 'logement/fuite'),
      card('la clé', 'objets/cle'),
      card('la serrure', 'maison/serrure'),
      card('le radiateur', 'maison/radiateur'),
      card('le robinet', 'hygiene/robinet'),
      card('la porte', 'maison/porte'),
      card('la prise', 'maison/prise'),
      card('l’interrupteur', 'maison/interrupteur'),
      card('l’ampoule', 'objets/ampoule'),
      card('le tuyau', 'outils/tuyau'),
      card('la poignée', 'maison/poignée'),
      card('le thermostat', 'maison/thermostat'),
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
      book, illustrated('tableau-blanc', 'ecole-bureau/tableau-blanc'), card('le casier', 'ecole-bureau/casier'),
      card('l’élève', 'ecole-bureau/élève'), pen, notebook, card('la chaise', 'maison/chaise'),
    ],
  },
  'a1-l07': {
    title: 'Les cours et les horaires',
    cards: [
      card('l’horloge', 'heure-horloge/horloge'), card('le calendrier', 'temps-calendrier/calendrier'),
      agenda, card('le matin', 'temps-calendrier/matin'), card('midi', 'heure-horloge/midi'),
      card('l’emploi du temps', 'heure-horloge/emploi-du-temps'), card('la semaine', 'temps-calendrier/semaine'),
      card('l’après-midi', 'temps-calendrier/après-midi'), card('le soir', 'temps-calendrier/soir'), classroom,
    ],
  },
  campus: {
    title: 'Se repérer dans l’école',
    cards: [
      card('l’école', 'ville/école'), illustrated('universite', 'ville/université'), classroom,
      library, card('la cantine', 'tcf/co/bg/cantine', 'ecole-bureau/cantine'), illustrated('gymnase', 'ville/gymnase'),
      corridor, card('l’escalier', 'maison/escalier', 'objets/escalier'), card('l’ascenseur', 'maison/ascenseur'),
    ],
  },
  materiel: {
    title: 'Le matériel et les consignes',
    cards: [
      illustrated('trousse', 'ecole-bureau/trousse'), pen, illustrated('crayon', 'ecole-bureau/crayon'),
      illustrated('gomme', 'ecole-bureau/gomme'), card('la feuille de papier', 'ecole-bureau/feuille-de-papier'),
      illustrated('classeur', 'ecole-bureau/classeur'), illustrated('intercalaire', 'ecole-bureau/intercalaire'),
      card('le sac', 'grammaire/fle/lexique/sac', 'ecole/sac-a-dos'), notebook, book, card('le compas', 'ecole-bureau/compas'),
    ],
  },
  devoirs: {
    title: 'Les devoirs et les examens',
    cards: [
      illustrated('devoirs', 'ecole-bureau/devoirs'), notebook, book,
      card('le dictionnaire', 'ecole-bureau/dictionnaire', 'ecole/dictionnaire'),
      card('l’examen', 'ecole-bureau/examen'), card('le diplôme', 'ecole-bureau/diplôme'),
      card('le surligneur', 'ecole-bureau/surligneur'), agenda, library,
    ],
  },
  inscription: {
    title: 'L’inscription et la carte d’étudiant',
    cards: [
      card('un formulaire', 'grammaire/fle/parcours/a2-mot-formulaire', 'argent-administration/formulaire'),
      card('la carte d’identité', 'grammaire/fle/parcours/a2-mot-carte-didentite', 'presenter/carte-didentite'),
      card('un dossier', 'grammaire/fle/parcours/a2-mot-dossier', 'argent-administration/dossier'),
      card('la carte d’étudiant', 'argent-administration/carte-detudiant', 'travail/carte-detudiant'),
      card('le courriel', 'technologie/courriel'), pen, card('le passeport', 'voyage/passeport'),
      card('le badge', 'objets/badge'), agenda,
    ],
  },
  tempsJournee: {
    title: 'Les moments de la journée',
    cards: [
      card('le matin', 'temps-calendrier/matin'),
      card('midi', 'heure-horloge/midi'),
      card('l’après-midi', 'temps-calendrier/après-midi'),
      card('le soir', 'temps-calendrier/soir'),
      card('la nuit', 'temps-calendrier/nuit'),
      card('le week-end', 'temps-calendrier/week-end'),
      card('la semaine', 'temps-calendrier/semaine'),
      card('l’horloge', 'heure-horloge/horloge'),
      agenda,
    ],
  },
  rituels: {
    title: 'Les habitudes du matin et du soir',
    cards: [
      card('le réveil', 'objets/réveil', 'journee/réveil'),
      card('le lit', 'maison/lit'),
      card('le pyjama', 'vetements/pyjama'),
      card('la brosse à dents', 'hygiene/brosse-a-dents', 'sante/brosse-a-dents'),
      card('le dentifrice', 'hygiene/dentifrice', 'sante/dentifrice'),
      card('le lavabo', 'hygiene/lavabo'),
      card('l’oreiller', 'maison/oreiller'),
      illustrated('couverture', 'maison/couverture'),
    ],
  },
  'a1-l08': {
    title: 'La toilette et les vêtements',
    cards: [
      card('la douche', 'hygiene/douche', 'objets/douche'),
      card('le gel douche', 'hygiene/gel-douche'),
      card('la serviette', 'hygiene/serviette'),
      card('le peigne', 'hygiene/peigne'),
      card('le miroir', 'maison/miroir'),
      card('la chemise', 'vetements/chemise'),
      card('le pantalon', 'vetements/pantalon'),
      card('le savon', 'hygiene/savon', 'objets/savon'),
      card('la brosse à cheveux', 'hygiene/brosse-a-cheveux'),
      card('le gant de toilette', 'hygiene/gant-de-toilette'),
    ],
  },
  troisRepas: {
    title: 'Les trois repas',
    cards: [
      card('le petit déjeuner', 'aliments/petit-dejeuner'),
      card('la tartine', 'aliments/tartine'),
      card('le lait', 'boissons/lait'),
      card('le riz', 'aliments/riz', 'nourriture/riz'),
      card('la soupe', 'aliments/soupe', 'nourriture/soupe'),
      card('le poisson', 'aliments/poisson'),
      card('le repas', 'aliments/repas', 'nourriture/repas'),
      card('la confiture', 'aliments/confiture'),
      illustrated('pain', 'aliments/pain'),
      card('le café au lait', 'boissons/café-au-lait'),
    ],
  },
  quotidien: {
    title: 'Les activités du quotidien',
    cards: [
      card('marcher', 'actions/marcher'),
      card('aller en cours', 'actions/aller-en-cours'),
      card('faire ses devoirs', 'actions/faire-ses-devoirs'),
      card('cuisiner', 'actions/cuisiner'),
      card('téléphoner', 'actions/telephoner'),
      card('dormir', 'actions/dormir'),
      card('manger', 'actions/manger'),
      card('boire', 'actions/boire'),
      card('l’aspirateur', 'electromenager/aspirateur'),
      card('le lave-linge', 'electromenager/lave-linge'),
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
