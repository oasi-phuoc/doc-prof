import { random } from './accounts'
import { currentStudent, manageOnlineStudents, studentAuth, type OnlineDB, type OnlineReply, type StudentEnv } from './logistique-students'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '../../../src/logistique/domains'
import { maxOnlineAnswer, maxOnlineQuestions, type AttemptStatus, type OnlineMarkingQuestion, type OnlineReview } from '../../../src/logistique-online/model'
import { formatNumber, gradeOnSix } from '../../../src/results/model'

type Staff = { id: string; canManageStudents: boolean; canEvaluate: boolean }
type Evaluation = { id: string; source_id: string; title: string; published: number; questions: string }
type Attempt = { status: AttemptStatus; answers: string; sequence: number; review: string | null }
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
const leaseDuration = 30_000
const record = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === 'object' && !Array.isArray(value))
const text = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max
const nonempty = (value: unknown, max: number): value is string => text(value, max) && value.trim().length > 0
const points = (value: unknown, max = 100): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max && Math.abs(value * 100 - Math.round(value * 100)) < 1e-8
const stringList = (value: unknown, count: number, length: number): value is string[] =>
  Array.isArray(value) && value.length <= count && value.every(item => text(item, length))

async function jsonObject(request: Request, limit: number): Promise<Record<string, unknown> | null> {
  const raw = await request.text()
  if (raw.length > limit) return null
  const value: unknown = JSON.parse(raw)
  return record(value) ? value : null
}

function parseQuestion(raw: unknown): OnlineMarkingQuestion | null {
  if (!record(raw)) return null
  const { prompt, correction, points: score, options, multiple, images, table } = raw
  if (!nonempty(prompt, 12000) || !nonempty(correction, 12000) || !points(score) || score === 0) return null
  const question: OnlineMarkingQuestion = { prompt, correction, points: score }
  if (options !== undefined) {
    if (!stringList(options, 16, 250) || options.length < 2 || options.some(option => !option.trim()) || new Set(options).size !== options.length) return null
    question.options = options
    if (multiple === true) question.multiple = true
  }
  if (images !== undefined) {
    if (!Array.isArray(images) || images.length > 10) return null
    question.images = []
    for (const image of images) {
      if (!record(image) || !text(image.src, 500) || !/^\/assets\/logistique\/[a-z0-9_./-]+\.(webp|png|jpe?g)$/i.test(image.src) || image.src.includes('..') ||
          !text(image.alt, 300) || !text(image.caption, 500)) return null
      question.images.push({ src: image.src, alt: image.alt, caption: image.caption })
    }
  }
  if (table !== undefined) {
    if (!record(table)) return null
    const { title, headers, rows } = table
    if (!text(title, 300) || !stringList(headers, 16, 500) || headers.length === 0 ||
        !Array.isArray(rows) || rows.length > 50 || !rows.every(row => stringList(row, headers.length, 2000) && row.length === headers.length)) return null
    question.table = { title, headers, rows }
  }
  return question
}

function publicQuestions(questions: OnlineMarkingQuestion[]) {
  return questions.map(({ prompt, points: score, options, multiple, images, table }) => ({ prompt, points: score, options, multiple, images, table }))
}

function validReview(raw: Record<string, unknown>, questions: OnlineMarkingQuestion[]): OnlineReview | null {
  const { marks, notes, comment } = raw
  if (!Array.isArray(marks) || marks.length !== questions.length || !marks.every((mark, i) => points(mark, questions[i].points))) return null
  if (!stringList(notes, questions.length, 1500) || notes.length !== questions.length || !text(comment, 4000)) return null
  const total = marks.reduce((sum, mark) => sum + mark, 0)
  const max = questions.reduce((sum, question) => sum + question.points, 0)
  return { marks, notes, comment, grade: formatNumber(gradeOnSix(total, max)) }
}

function expireWindows(db: OnlineDB, now: number, studentId?: string) {
  const query = db.prepare(`UPDATE logistique_attempts SET status = 'locked', window_key = NULL, lease_until = NULL
    WHERE status = 'active' AND lease_until <= ?${studentId ? ' AND student_id = ?' : ''}`)
  return (studentId ? query.bind(now, studentId) : query.bind(now)).run()
}

async function studentEvaluations(request: Request, parts: string[], id: string, db: OnlineDB, reply: OnlineReply) {
  const [evaluationId, action] = parts
  const now = Date.now()
  // A late visibility notification can still save the last answers before another window is opened.
  if (action !== 'bloquer') await expireWindows(db, now, id)
  if (!evaluationId && request.method === 'GET') {
    const { results } = await db.prepare(`SELECT e.id, e.title, a.status FROM logistique_evaluations e
      LEFT JOIN logistique_attempts a ON a.evaluation_id = e.id AND a.student_id = ?
      WHERE e.published = 1 OR a.student_id IS NOT NULL ORDER BY e.created_at DESC`).bind(id).all()
    return reply(200, { evaluations: results ?? [] })
  }
  if (!uuid.test(evaluationId ?? '') || parts.length > 2) return reply(404, { error: 'Évaluation introuvable.' })
  const evaluation = await db.prepare(`SELECT e.* FROM logistique_evaluations e LEFT JOIN logistique_attempts a
    ON a.evaluation_id = e.id AND a.student_id = ? WHERE e.id = ? AND (e.published = 1 OR a.student_id IS NOT NULL)`)
    .bind(id, evaluationId).first<Evaluation>()
  if (!evaluation) return reply(404, { error: 'Évaluation introuvable.' })
  const questions = JSON.parse(evaluation.questions) as OnlineMarkingQuestion[]
  const conflict = () => reply(409, { error: 'Cette évaluation est bloquée ou a déjà été rendue. Revenez à la liste.' })
  if (request.method === 'GET' && !action) {
    const reviewed = await db.prepare(`SELECT answers, review FROM logistique_attempts
      WHERE evaluation_id = ? AND student_id = ? AND status = 'validated'`).bind(evaluationId, id).first<Attempt>()
    if (!reviewed?.review) return reply(403, { error: 'La correction sera disponible après validation.' })
    return reply(200, { title: evaluation.title, questions, answers: JSON.parse(reviewed.answers), review: JSON.parse(reviewed.review) })
  }
  if (request.method !== 'POST') return reply(405, { error: 'Méthode refusée.' })
  if (action === 'demarrer') {
    await db.prepare(`INSERT INTO logistique_attempts (evaluation_id, student_id, status)
      SELECT id, ?, 'ready' FROM logistique_evaluations WHERE id = ? AND published = 1
      ON CONFLICT(evaluation_id, student_id) DO NOTHING`).bind(id, evaluationId).run()
    const key = random()
    const attempt = await db.prepare(`UPDATE logistique_attempts SET status = 'active', window_key = ?, lease_until = ?
      WHERE evaluation_id = ? AND student_id = ? AND status = 'ready' RETURNING answers, sequence`)
      .bind(key, now + leaseDuration, evaluationId, id).first<Attempt>()
    if (!attempt) return conflict()
    return reply(200, { title: evaluation.title, questions: publicQuestions(questions), answers: JSON.parse(attempt.answers), sequence: attempt.sequence, key })
  }
  if (!['enregistrer', 'bloquer', 'rendre'].includes(action ?? '')) return reply(404, { error: 'Adresse inconnue.' })
  const body = await jsonObject(request, 2_000_000).catch(() => null)
  const lockWithoutAnswers = action === 'bloquer' && body?.answers === undefined && body?.sequence === undefined
  if (!body || typeof body.key !== 'string' || !/^[a-f0-9]{64}$/.test(body.key) || (!lockWithoutAnswers &&
      (typeof body.sequence !== 'number' || !Number.isSafeInteger(body.sequence) || body.sequence < 0 ||
      !stringList(body.answers, questions.length, maxOnlineAnswer) || body.answers.length !== questions.length))) {
    return reply(400, { error: 'Les réponses n’ont pas le format attendu.' })
  }
  const status = action === 'bloquer' ? 'locked' : action === 'rendre' ? 'submitted' : 'active'
  const updated = await db.prepare(`UPDATE logistique_attempts SET
    answers = CASE WHEN ? >= sequence THEN ? ELSE answers END, sequence = MAX(sequence, ?),
    status = ?, window_key = ?, lease_until = ?, submitted_at = ?
    WHERE evaluation_id = ? AND student_id = ? AND status = 'active' AND window_key = ?
    AND (? = 'locked' OR lease_until > ?) RETURNING status`)
    .bind(body.sequence ?? -1, lockWithoutAnswers ? null : JSON.stringify(body.answers), body.sequence ?? -1, status, status === 'active' ? body.key : null,
      status === 'active' ? now + leaseDuration : null, status === 'submitted' ? now : null,
      evaluationId, id, body.key, status, now).first<Attempt>()
  return updated ? reply(200, { status: updated.status }) : conflict()
}

async function staffEvaluations(request: Request, parts: string[], staff: Staff, db: OnlineDB, reply: OnlineReply) {
  const [id, studentId, action] = parts
  if (!id && request.method === 'GET') {
    const { results } = await db.prepare('SELECT id, source_id as sourceId, title, published FROM logistique_evaluations ORDER BY created_at DESC')
      .all<{ id: string; sourceId: string; title: string; published: number }>()
    return reply(200, { evaluations: (results ?? []).map(item => ({ ...item, published: item.published === 1 })) })
  }
  if (!id && request.method === 'POST') {
    const body = await jsonObject(request, 1_000_000).catch(() => null)
    if (!body || !nonempty(body.title, 180) || !text(body.sourceId, 36) || !uuid.test(body.sourceId) ||
        !Array.isArray(body.questions) || body.questions.length === 0 || body.questions.length > maxOnlineQuestions) {
      return reply(400, { error: `Choisissez une fiche Logistique avec 1 à ${maxOnlineQuestions} questions.` })
    }
    const source = await db.prepare('SELECT domains, owner_id FROM fiches WHERE id = ?').bind(body.sourceId)
      .first<{ domains: string; owner_id: string | null }>()
    if (!source || (staff.id !== 'admin' && source.owner_id !== staff.id) || !JSON.parse(source.domains).includes(LOGISTIQUE_EVALUATION_DOMAIN)) {
      return reply(404, { error: 'Cette fiche d’évaluation n’est pas disponible sur votre compte.' })
    }
    const questions = body.questions.map(parseQuestion)
    if (questions.some(question => !question)) return reply(400, { error: 'Vérifiez les énoncés, les illustrations, les corrigés et le barème de la fiche.' })
    const result = await db.prepare(`INSERT INTO logistique_evaluations (id, source_id, title, questions, created_at)
      VALUES (?, ?, ?, ?, ?) ON CONFLICT(source_id) DO NOTHING RETURNING id`)
      .bind(crypto.randomUUID(), body.sourceId, body.title.trim(), JSON.stringify(questions), Date.now()).first()
    return result ? reply(201, result) : reply(409, { error: 'Cette fiche a déjà été publiée. Vous pouvez la rouvrir depuis la liste.' })
  }
  if (!uuid.test(id ?? '') || parts.length > 3) return reply(404, { error: 'Évaluation introuvable.' })
  const evaluation = await db.prepare('SELECT * FROM logistique_evaluations WHERE id = ?').bind(id).first<Evaluation>()
  if (!evaluation) return reply(404, { error: 'Évaluation introuvable.' })
  const questions = JSON.parse(evaluation.questions) as OnlineMarkingQuestion[]
  if (request.method === 'GET' && !studentId) {
    await expireWindows(db, Date.now())
    const { results } = await db.prepare(`SELECT a.student_id AS studentId, a.status, a.answers, a.review,
      s.given_name AS givenName, s.family_name AS familyName, s.username
      FROM logistique_attempts a JOIN logistique_students s ON s.id = a.student_id WHERE a.evaluation_id = ?
      ORDER BY s.family_name, s.given_name`).bind(id).all<Attempt>()
    return reply(200, { questions, attempts: (results ?? []).map(attempt => ({ ...attempt,
      answers: JSON.parse(attempt.answers), review: attempt.review ? JSON.parse(attempt.review) : null,
    })) })
  }
  if (request.method === 'PUT' && !studentId) {
    const body = await jsonObject(request, 1024).catch(() => null)
    if (!body || typeof body.published !== 'boolean') return reply(400, { error: 'Choisissez la disponibilité de l’évaluation.' })
    await db.prepare('UPDATE logistique_evaluations SET published = ? WHERE id = ?').bind(Number(body.published), id).run()
    return reply(200, { published: body.published })
  }
  if (request.method !== 'POST' || !uuid.test(studentId ?? '')) return reply(404, { error: 'Adresse inconnue.' })
  if (action === 'debloquer') {
    await expireWindows(db, Date.now(), studentId)
    const row = await db.prepare(`UPDATE logistique_attempts SET status = 'ready'
      WHERE evaluation_id = ? AND student_id = ? AND status = 'locked' RETURNING status`).bind(id, studentId).first()
    return row ? reply(200, row) : reply(409, { error: 'Cette évaluation n’est plus bloquée.' })
  }
  if (action === 'valider') {
    const body = await jsonObject(request, 300_000).catch(() => null)
    const review = body && validReview(body, questions)
    if (!review) return reply(400, { error: 'Attribuez un nombre de points valide à chaque question.' })
    const row = await db.prepare(`UPDATE logistique_attempts SET status = 'validated', review = ?, validated_at = ?, validated_by = ?
      WHERE evaluation_id = ? AND student_id = ? AND status = 'submitted' RETURNING status`)
      .bind(JSON.stringify(review), Date.now(), staff.id, id, studentId).first()
    return row ? reply(200, row) : reply(409, { error: 'Cette copie a déjà été validée ou n’a pas été rendue.' })
  }
  return reply(404, { error: 'Adresse inconnue.' })
}

export async function logistiqueOnline(request: Request, parts: string[], token: string, env: StudentEnv,
  staffSession: () => Promise<Staff | null>, reply: OnlineReply) {
  const [section, ...rest] = parts
  if ((section === 'connexion' || section === 'deconnexion') && !rest.length) return studentAuth(request, section, token, env, reply)
  if (section === 'espace') {
    const student = await currentStudent(token, env.DB)
    return student ? studentEvaluations(request, rest, student.id, env.DB, reply)
      : reply(401, { error: 'Votre session élève a expiré. Reconnectez-vous.' })
  }
  const staff = await staffSession()
  if (!staff) return reply(401, { error: 'Connectez-vous avec votre compte enseignant ou administrateur.' })
  if (section === 'droits' && request.method === 'GET' && !rest.length) {
    return reply(200, { canManageStudents: staff.canManageStudents, canEvaluate: staff.canEvaluate })
  }
  if (section === 'eleves' && rest.length <= 1) {
    return staff.canManageStudents ? manageOnlineStudents(request, rest[0], env.DB, reply)
      : reply(403, { error: 'Votre compte ne peut pas gérer les comptes élèves.' })
  }
  if (section === 'evaluations') {
    return staff.canEvaluate ? staffEvaluations(request, rest, staff, env.DB, reply)
      : reply(403, { error: 'Votre compte ne peut pas gérer les évaluations Logistique.' })
  }
  return reply(404, { error: 'Adresse inconnue.' })
}
