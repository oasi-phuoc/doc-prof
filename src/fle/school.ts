import { SCHOOL_EXERCISE_TYPES, type SchoolKind } from '@/vie-scolaire/catalog'
import { SCHOOL_LESSONS } from '@/vie-scolaire/lecons'
import type { SchoolLevel } from '@/vie-scolaire/types'
import type { LessonActivity } from './lesson-activity'

// Les banques sont souvent mixtes. On indique les leçons d’accueil et les
// compétences réellement disponibles en plus du parcours complet d’origine.
// Ce petit index évite de charger tous les documents à l’ouverture du menu.
type Route = {
  A1: [number, string]
  A2?: [number, string]
  other: SchoolKind[]
  b1?: SchoolKind[]
}
const routes: Record<string, Route> = {
  reglement: {
    A1: [6, 'À l’entrée du cours, montrez une règle et mimez le geste attendu.'],
    A2: [9, 'Avant une activité de classe, expliquez une règle et demandez une précision.'],
    other: ['co'], b1: ['co'],
  },
  consignes: {
    A1: [7, 'Écoutez une consigne du professeur. Montrez le geste à votre partenaire.'],
    A2: [9, 'Avant un oral, redonnez les étapes de la consigne avec vos mots.'],
    other: ['co'],
  },
  materiel: {
    A1: [7, 'Il vous manque un objet pour le cours. Nommez-le et demandez à l’emprunter.'],
    A2: [9, 'Vous avez oublié votre livre. Expliquez le problème et proposez une solution.'],
    other: ['co'],
  },
  heure: {
    A1: [3, 'Invitez une personne au cours et montrez l’heure du rendez-vous sur une horloge.'],
    A2: [9, 'Un horaire change. Distinguez l’heure habituelle de celle annoncée pour aujourd’hui.'],
    other: ['co'], b1: ['co'],
  },
  lieux: {
    A1: [7, 'Vous arrivez à l’école. Demandez où se trouve votre salle.'],
    A2: [9, 'Accueillez un nouvel élève. Expliquez comment rejoindre la salle du cours.'],
    other: ['co'], b1: ['co'],
  },
  'jours-mois': {
    A1: [3, 'Choisissez un jour et un mois. Écrivez la date sur une invitation.'],
    other: [],
  },
  'temps-saisons': {
    A1: [19, 'Regardez la météo. Choisissez une tenue pour sortir et nommez la saison.'],
    A2: [14, 'La météo change pendant les vacances. Proposez une autre activité.'],
    other: ['co'],
  },
  quotidien: {
    A1: [8, 'Racontez votre journée à la maison, du réveil au coucher.'],
    A2: [13, 'Comparez la vie en ville et sur une île. Dites quel rythme vous préférez.'],
    other: ['co'], b1: ['co'],
  },
  devoirs: {
    A1: [7, 'Vous ne comprenez pas un devoir. Demandez de l’aide.'],
    A2: [9, 'Consultez votre agenda. Choisissez un moment pour réviser à deux.'],
    other: ['co', 'ce'], b1: ['co'],
  },
  inscription: {
    A1: [7, 'Vous cherchez un cours. Repérez où et quand vous inscrire.'],
    A2: [9, 'Au secrétariat, vérifiez les documents à apporter pour votre inscription.'],
    other: ['co', 'ce'], b1: ['co'],
  },
  papeterie: {
    A1: [10, 'Écoutez l’annonce du magasin. Dites quel matériel coûte moins cher.'],
    A2: [1, 'Comparez deux lots de cahiers. Choisissez un lot et vérifiez le ticket.'],
    other: ['co'],
  },
  foyer: {
    A1: [8, 'Repérez les tâches à faire à la maison. Dites ce que vous faites le soir.'],
    A2: [3, 'Vous partagez un logement. Proposez un échange de tâches pour cette semaine.'],
    other: ['ce'],
  },
  immeuble: {
    A1: [6, 'Lisez une règle de l’immeuble. Montrez ce qu’il faut faire.'],
    A2: [3, 'Un voisin laisse un message. Identifiez le problème et proposez une solution.'],
    other: ['co', 'ce'],
  },
  clubs: {
    A1: [20, 'Un club vous invite. Repérez l’activité, le lieu et l’heure.'],
    A2: [12, 'Comparez deux clubs après les cours. Demandez à essayer une activité.'],
    other: ['co', 'ce'], b1: ['co'],
  },
  sport: {
    A1: [19, 'Vous allez faire du sport. Repérez une consigne et montrez le geste.'],
    A2: [16, 'Vous manquez une séance de sport. Prévenez votre équipe.'],
    other: ['co', 'ce'], b1: ['co'],
  },
  weekend: {
    A1: [8, 'Comparez une habitude de la semaine et une activité du week-end.'],
    A2: [13, 'Racontez votre week-end dans l’ordre. Posez une question à votre partenaire.'],
    other: ['co', 'ce'], b1: ['co'],
  },
  vacances: {
    A1: [17, 'Préparez votre valise. Vérifiez le jour du départ et les affaires à prendre.'],
    A2: [14, 'Lisez un programme de vacances. Proposez de changer une activité.'],
    other: ['co', 'ce'], b1: ['co', 'ce'],
  },
  examens: {
    A1: [7, 'Vous avez un examen. Cherchez l’heure et la salle.'],
    A2: [9, 'L’école change la salle de l’examen. Vérifiez la convocation et demandez votre note.'],
    other: ['co', 'ce'],
  },
  respect: {
    A1: [6, 'La classe prépare une activité. Dites comment chacun peut participer.'],
    A2: [9, 'Deux élèves veulent travailler différemment. Proposez une règle qui convient aux deux.'],
    other: ['co'],
  },
  sortie: {
    A1: [20, 'La classe organise une sortie. Trouvez le lieu et l’heure du rendez-vous.'],
    A2: [8, 'Comparez deux sorties. Choisissez selon le budget et l’accès, puis prévenez le groupe.'],
    other: ['co', 'ce'],
  },
}

function category(id: string, kind: SchoolKind): LessonActivity['category'] {
  if (kind === 'articles' || kind === 'ordre') return 'Grammaire'
  if (kind === 'theorie') {
    return ['jours-mois', 'temps-saisons', 'heure', 'materiel', 'lieux'].includes(id) ? 'Vocabulaire' : 'Communication'
  }
  return ['co', 'ce', 'po', 'pe'].includes(kind) ? 'Communication' : 'Vocabulaire'
}

const byLesson = new Map<string, LessonActivity[]>()
const byLevel = new Map<string, LessonActivity>()
const phase: SchoolKind[] = ['theorie', 'lexique', 'relier', 'classer', 'definition', 'pratique', 'articles', 'ordre', 'co', 'ce', 'po', 'pe']
for (const lesson of SCHOOL_LESSONS) {
  const route = routes[lesson.id]!
  const source = 'vie-scolaire-' + lesson.id
  const primary = lesson.level === 'A1' ? 'A1' : 'A2'
  const types = SCHOOL_EXERCISE_TYPES.filter(type => type.topic === source)
  for (const kind of phase) {
    const type = types.find(t => t.id === source + '-' + kind)
    if (!type) continue
    const levels: SchoolLevel[] = [primary]
    if (route.other.includes(kind)) levels.push(primary === 'A1' ? 'A2' : 'A1')
    if (lesson.level === 'B1' || route.b1?.includes(kind)) levels.push('B1')
    for (const level of levels) {
      const [number, description] = level === 'B1' ? [0, lesson.objective] : route[level]!
      const topic = level === 'B1' ? 'fle-b1-communication' : 'fle-' + level.toLowerCase() + '-l' + String(number).padStart(2, '0')
      const guided = level === 'A2' && (lesson.level === 'B1' || lesson.id === 'quotidien')
      const label = kind === 'theorie' ? 'Théorie' : type.label
      const row: LessonActivity = {
        type: { ...type, topic, description, label: lesson.title + ' · ' + label },
        category: category(lesson.id, kind), group: lesson.title, label, level,
        source, use: guided ? 'adaptation' : 'cours',
      }
      const entries = byLesson.get(topic) ?? []
      entries.push(row)
      byLesson.set(topic, entries)
      byLevel.set(level + ':' + type.id, row)
    }
  }
}

export function schoolActivities(topic: string) {
  return byLesson.get(topic) ?? []
}

export function schoolActivity(level: SchoolLevel, id: string) {
  return byLevel.get(level + ':' + id)
}
