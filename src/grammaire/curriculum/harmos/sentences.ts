import { capital } from './bank'

export type SubjectPronoun = 'il' | 'elle' | 'ils' | 'elles' | 'je' | 'tu' | 'nous' | 'vous'
export type Circumstance = 'temps' | 'lieu'

type SentenceRow = readonly [
  subject: string, pronoun: SubjectPronoun, verb: string, verbComplement: string,
  phraseComplement: string, circumstance: Circumstance, secondVerbComplement?: string,
]

export const simpleSentences: readonly SentenceRow[] = [
  ['Aïcha', 'elle', 'ferme', 'la fenêtre', 'avant la récréation', 'temps'],
  ['Noé', 'il', 'plie', 'son manteau', 'dans le vestiaire', 'lieu'],
  ['Mina', 'elle', 'ramasse', 'les pommes', 'dans le verger', 'lieu'],
  ['Ilyas', 'il', 'dessine', 'un bateau', 'pendant la pause', 'temps'],
  ['Zoé', 'elle', 'cherche', 'sa règle', 'sous la table', 'lieu'],
  ['Malo', 'il', 'prend', 'le tram', 'chaque mardi', 'temps'],
  ['Joana', 'elle', 'lit', 'son livre', 'sur le balcon', 'lieu'],
  ['Sami', 'il', 'répare', 'sa trottinette', 'après le goûter', 'temps'],
  ['Lina', 'elle', 'arrose', 'les plantes', 'le samedi', 'temps'],
  ['Elio', 'il', 'porte', 'les chaises', 'dans le couloir', 'lieu'],
  ['le chien', 'il', 'attrape', 'la balle', 'dans le jardin', 'lieu'],
  ['la boulangère', 'elle', 'prépare', 'le pain', 'à six heures', 'temps'],
  ['le facteur', 'il', 'distribue', 'les lettres', 'le matin', 'temps'],
  ['la monitrice', 'elle', 'gonfle', 'les ballons', 'dans la cour', 'lieu'],
  ['la petite sœur', 'elle', 'lave', 'son verre', 'après le repas', 'temps'],
  ['le grand frère', 'il', 'lance', 'son cerf-volant', 'sur la plage', 'lieu'],
  ['les élèves', 'ils', 'copient', 'la date', 'avant la dictée', 'temps'],
  ['les musiciennes', 'elles', 'jouent', 'un air', 'sous le préau', 'lieu'],
  ['les jumeaux', 'ils', 'construisent', 'une cabane', 'durant les vacances', 'temps'],
  ['les voisines', 'elles', 'promènent', 'leur chien', 'près du lac', 'lieu'],
  ['les enfants', 'ils', 'cherchent', 'les œufs', 'dans le parc', 'lieu'],
  ['les filles', 'elles', 'comptent', 'les points', 'après le match', 'temps'],
  ['le bébé', 'il', 'écoute', 'la chanson', 'dans son lit', 'lieu'],
  ['l’enseignante', 'elle', 'ouvre', 'la salle', 'à huit heures', 'temps'],
  ['le pêcheur', 'il', 'remonte', 'son filet', 'à l’aube', 'temps'],
  ['nous', 'nous', 'rangeons', 'nos jeux', 'avant de partir', 'temps'],
  ['tu', 'tu', 'choisis', 'une image', 'pendant le cours', 'temps'],
  ['je', 'je', 'colle', 'une étiquette', 'à mon bureau', 'lieu'],
  ['vous', 'vous', 'saluez', 'le public', 'sur la scène', 'lieu'],
  ['elles', 'elles', 'partagent', 'le gâteau', 'à quatre heures', 'temps'],
  ['ils', 'ils', 'nettoient', 'les pinceaux', 'après l’atelier', 'temps'],
  ['elle', 'elle', 'croise', 'son amie', 'devant la gare', 'lieu'],
  ['il', 'il', 'plante', 'une graine', 'derrière la maison', 'lieu'],
  ['tu', 'tu', 'gardes', 'ton billet', 'jusqu’à ce soir', 'temps'],
  ['nous', 'nous', 'écoutons', 'les oiseaux', 'dans la forêt', 'lieu'],
  ['je', 'je', 'choisis', 'le dessert', 'avant midi', 'temps'],
  ['vous', 'vous', 'photographiez', 'la fontaine', 'sur la place', 'lieu'],
  ['elles', 'elles', 'découpent', 'le papier', 'mercredi', 'temps'],
  ['ils', 'ils', 'posent', 'leur tente', 'au bord de la rivière', 'lieu'],
  ['il', 'il', 'écrit', 'un mot', 'tous les jours', 'temps'],
  ['Léonie', 'elle', 'pense', 'à ses vacances', 'après l’école', 'temps'],
  ['Nadir', 'il', 'parle', 'de son chat', 'à la cantine', 'lieu'],
  ['le cousin', 'il', 'téléphone', 'à sa grand-mère', 'chaque dimanche', 'temps'],
  ['les campeuses', 'elles', 'retournent', 'au village', 'cet après-midi', 'temps'],
  ['le groupe', 'il', 'profite', 'du soleil', 'devant le chalet', 'lieu'],
  ['la fillette', 'elle', 'rêve', 'de la mer', 'dans son hamac', 'lieu'],
  ['mes parents', 'ils', 'répondent', 'au message', 'chaque soir', 'temps'],
  ['nous', 'nous', 'parlons', 'de notre sortie', 'près du portail', 'lieu'],
  ['elles', 'elles', 'pensent', 'à leur amie', 'ce matin', 'temps'],
  ['vous', 'vous', 'allez', 'chez le dentiste', 'demain', 'temps'],
]

export const developedSentences: readonly SentenceRow[] = [
  ['Mila', 'elle', 'montre', 'le chemin', 'devant le musée', 'lieu', 'aux visiteurs'],
  ['Léo', 'il', 'écrit', 'une lettre', 'pendant le trajet', 'temps', 'à son oncle'],
  ['Sofia', 'elle', 'rend', 'son livre', 'après le repas', 'temps', 'à la bibliothécaire'],
  ['Yanis', 'il', 'confie', 'les clés', 'sur le quai', 'lieu', 'à sa sœur'],
  ['Éva', 'elle', 'prête', 'son bonnet', 'près du téléski', 'lieu', 'à une amie'],
  ['Nino', 'il', 'annonce', 'la nouvelle', 'au retour', 'temps', 'à sa famille'],
  ['Rania', 'elle', 'offre', 'des fleurs', 'ce dimanche', 'temps', 'à sa voisine'],
  ['la classe de musique', 'elle', 'présente', 'son spectacle', 'cet après-midi', 'temps', 'aux parents'],
  ['les élèves de sixième', 'ils', 'envoient', 'des cartes', 'cette semaine', 'temps', 'à leurs correspondants'],
  ['le frère de Nora', 'il', 'lit', 'un conte', 'tous les soirs', 'temps', 'à son cousin'],
  ['la dame au chapeau', 'elle', 'montre', 'un vieux plan', 'sous les arcades', 'lieu', 'au guide'],
  ['les joueuses du club', 'elles', 'donnent', 'le ballon', 'pendant le match', 'temps', 'à leur gardienne'],
  ['le conducteur du bus', 'il', 'indique', 'le bon arrêt', 'près de la porte', 'lieu', 'à un passager'],
  ['le jardinier de l’école', 'il', 'explique', 'le travail', 'derrière la serre', 'lieu', 'aux enfants'],
  ['les deux sœurs', 'elles', 'écrivent', 'un message', 'à la fin du cours', 'temps', 'au moniteur'],
  ['les bénévoles', 'ils', 'apportent', 'de la soupe', 'à midi', 'temps', 'aux familles'],
  ['je', 'je', 'décris', 'le paysage', 'le soir', 'temps', 'à mes parents'],
  ['tu', 'tu', 'envoies', 'tes photos', 'ce soir', 'temps', 'à tes grands-parents'],
  ['nous', 'nous', 'posons', 'une question', 'en classe', 'lieu', 'à la maîtresse'],
  ['vous', 'vous', 'transmettez', 'le programme', 'après la rencontre', 'temps', 'aux voisins'],
  ['elle', 'elle', 'propose', 'un jeu', 'dans le train', 'lieu', 'à son petit frère'],
  ['il', 'il', 'emprunte', 'un vélo', 'vendredi', 'temps', 'à son ami'],
  ['elles', 'elles', 'expliquent', 'les règles', 'avant le tournoi', 'temps', 'aux nouvelles joueuses'],
  ['ils', 'ils', 'distribuent', 'les plans', 'dans le hall', 'lieu', 'aux élèves'],
  ['nous', 'nous', 'conseillons', 'ce roman', 'après la visite', 'temps', 'au jeune lecteur'],
  ['les patineurs', 'ils', 'tombent', '', 'sur la glace', 'lieu'],
  ['la chienne du voisin', 'elle', 'aboie', '', 'chaque nuit', 'temps'],
  ['Julia', 'elle', 'sourit', '', 'sur la photo', 'lieu'],
  ['le bébé de ma tante', 'il', 'dort', '', 'dans la poussette', 'lieu'],
  ['les passagères', 'elles', 'attendent', '', 'depuis vingt minutes', 'temps'],
  ['elle', 'elle', 'éternue', '', 'dans la cuisine', 'lieu'],
  ['nous', 'nous', 'chantons', '', 'après la cérémonie', 'temps'],
  ['les garçons', 'ils', 'rient', '', 'pendant le dessin animé', 'temps'],
  ['tu', 'tu', 'nages', '', 'derrière la bouée', 'lieu'],
  ['je', 'je', 'marche', '', 'avant le déjeuner', 'temps'],
  ['les élèves du cours de ski', 'ils', 'descendent', '', 'sur la piste bleue', 'lieu'],
  ['les poules rousses', 'elles', 'picorent', '', 'derrière le grillage', 'lieu'],
  ['vous', 'vous', 'dansez', '', 'après le concert', 'temps'],
  ['les amies de Lila', 'elles', 'jouent', '', 'près de la rivière', 'lieu'],
  ['Dario', 'il', 'part', '', 'dans dix minutes', 'temps'],
  ['Sanaa', 'elle', 'assiste', 'au concert', 'ce soir', 'temps'],
  ['les frères de Sami', 'ils', 'doutent', 'de cette histoire', 'depuis hier', 'temps'],
  ['les filles du refuge', 'elles', 's’occupent', 'des chatons', 'chaque matin', 'temps'],
  ['l’équipe de volley', 'elle', 'renonce', 'au tournoi', 'ce printemps', 'temps'],
  ['le chat gris', 'il', 'appartient', 'à une voisine', 'depuis trois ans', 'temps'],
  ['nous', 'nous', 'participons', 'à la course', 'cette année', 'temps'],
  ['il', 'il', 'retourne', 'à l’école', 'après son rendez-vous', 'temps'],
  ['elles', 'elles', 'discutent', 'de leur projet', 'dans le train de Genève', 'lieu'],
  ['tu', 'tu', 'te souviens', 'de cet endroit', 'depuis la visite', 'temps'],
  ['les hirondelles', 'elles', 'reviennent', 'à leur nid', 'chaque printemps', 'temps'],
]

const prep = /^(?:à |au |aux |de |du |des |d’|chez |avec |pour |sur |en |dans )/u
const partitivePhrases = new Set(['des fleurs', 'des cartes', 'de la soupe'])

export function complementForm(complement: string): string {
  return prep.test(complement) && !partitivePhrases.has(complement)
    ? 'Groupe avec préposition' : 'Groupe nominal sans préposition'
}

export function subjectForm(subject: string, pronoun: SubjectPronoun): string {
  if (subject === pronoun) return 'Pronom personnel'
  return /^[A-ZÀ-Ü]/u.test(subject) ? 'Nom propre' : 'Groupe nominal'
}

export function analyseSentence(row: SentenceRow, index: number) {
  const [subject, pronoun, verb, firstComplement, adjunct, circumstance, secondComplement] = row
  const complements = [firstComplement, secondComplement].filter((value): value is string => Boolean(value))
  const group = [verb, ...complements].join(' ')
  const core = `${subject} ${group}`
  const front = index % 3 === 0
  return {
    subject, pronoun, verb, group, complements, adjunct, circumstance,
    form: subjectForm(subject, pronoun),
    core: capital(core) + '.',
    sentence: front ? `${capital(adjunct)}, ${core}.` : `${capital(core)} ${adjunct}.`,
    pronounSentence: front ? `${capital(adjunct)}, ${pronoun} ${group}.` : `${capital(pronoun)} ${group} ${adjunct}.`,
    moved: front ? `${capital(core)} ${adjunct}.` : `${capital(adjunct)}, ${core}.`,
  }
}

export const simpleAnalysis = simpleSentences.map(analyseSentence)
export const developedAnalysis = developedSentences.map(analyseSentence)
