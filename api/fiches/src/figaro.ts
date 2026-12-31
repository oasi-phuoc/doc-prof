import { CompetitionError, parseCompetitionQuiz, parseCompetitionSettings } from '../../../src/interactive/competition/core'
import { allows, labels, subject, type Access } from '../../../src/interactive/figaro/policy'
import catalogue from './figaro-programme.generated.json'

export type VerifyAccount = (token: string) => Promise<Access | undefined>

/** A teacher credential allows creating a room. It does not grant access
 * to a course. Check every activity before creating any durable room. */
export function figaroRoom(access: Access | undefined, data: Record<string, unknown>, origin: string) {
  const denied = () => new CompetitionError('Cette sélection ne peut pas être partagée avec ce compte.', 403)
  if (!access || Object.keys(data).some(k => !['programme', 'quiz', 'settings', 'colors', 'shapes'].includes(k)) ||
    !data.programme || typeof data.programme !== 'object' || Array.isArray(data.programme) ||
    Object.keys(data.programme).some(k => !['domain', 'topic', 'exerciseTypes'].includes(k))) throw denied()
  const { domain, topic, exerciseTypes } = data.programme as Record<string, unknown>
  if (typeof domain !== 'string' || !subject(domain) || domain === 'logistique-pq' ||
    typeof topic !== 'string' || !Array.isArray(exerciseTypes)) throw denied()
  const branch = catalogue.find(([d, t]) => domain === d && topic === t)
  const units = branch?.[2]
  const names = branch?.[3]
  const quiz = parseCompetitionQuiz(data.quiz, [origin])
  if (!Array.isArray(units) || !Array.isArray(names) || names.length !== units.length ||
    exerciseTypes.length !== quiz.items.length || new Set(exerciseTypes).size > 16 ||
    exerciseTypes.some(exerciseType => typeof exerciseType !== 'string' || !units.includes(exerciseType) ||
      !allows(access, { domain, topic, exerciseType }))) throw denied()
  if (quiz.items.some(({ question: q, transcript }) =>
    q.audio || q.audioParts || transcript || q.images.length || q.choices.some(c => c.image))) throw denied()
  // No visitor-controlled title, persistent user ID or scope in the room.
  quiz.title = labels[domain] + ' · Quiz proposé par l’enseignant'
  quiz.id = 'classroom'
  const settings = parseCompetitionSettings(data.settings)
  // Keep the same A–F cards at the board and on each device. The room
  // constructor validates each hex code and shape against the common list.
  const { colors, shapes } = data
  if (shapes !== undefined && (!Array.isArray(shapes) || new Set(shapes).size !== 6)) throw denied()
  // Never accept worksheet names or free labels from the client. Only expose
  // the menu labels of questions already seen, when producing the final report.
  const reviewLabels = exerciseTypes.map(id => names[units.indexOf(id)])
  return { quiz, settings: { ...settings, manualReview: true }, colors, shapes, reviewLabels }
}
