import type { Game, Question } from '../domain/types'
import { PALETTE, defaultShapes, SHAPES, type ShapeId } from '../domain/palette'
import { validAvatar, type CompetitionAvatar } from './avatars'
import { audioIdentity, MAX_AUDIO_PARTS } from '../domain/audio'
import type { Figure, FigureDims } from '@/math/types'
import { matchingTextKey } from '../domain/matching'
import { validFractionFigure } from '../domain/fraction-figure'

export type CompetitionQuestion = Pick<Question, 'id' | 'prompt' | 'context' | 'numberSequence' | 'wordClassification' | 'matchingGroup' | 'audio' | 'audioParts' | 'images' | 'choices' | 'figure' | 'fractionFigure'>
export type CompetitionQuiz = { id: string; title: string; reviewLabels?: string[]; items: { question: CompetitionQuestion; correctChoiceId: string; transcript?: string }[] }
export type CompetitionSettings = { enabled: boolean; seconds: number; feedbackSeconds: number; speedPoints: boolean; showTranscripts?: boolean; manualReview?: boolean }
export type CompetitionPhase = 'lobby' | 'handoff' | 'question' | 'correction' | 'finished'
type Answer = { questionId: string; choiceId?: string; elapsedMs: number }
export type CompetitionPlayer = { id: string; seat: number; avatarId: CompetitionAvatar; score: number; lastPoints: number; lastCorrect?: boolean; scoredThrough: number; answers: Answer[] }
export type CompetitionRoom = {
  version: 1; code: string; mode: 'online' | 'local'; quiz: CompetitionQuiz; settings: CompetitionSettings;
  colors: string[]; shapes: ShapeId[]; players: CompetitionPlayer[]; nextSeat: number;
  phase: CompetitionPhase; index: number; turn: number; paused: boolean; deadline?: number; remainingMs?: number;
  createdAt: number; expiresAt: number; revision: number;
}
export type CompetitionAction =
  | { type: 'join'; avatarId: CompetitionAvatar }
  | { type: 'remove'; playerId: string }
  | { type: 'start' | 'begin-turn' | 'tick' | 'pause' | 'resume' | 'next' | 'finish' }
  | { type: 'answer'; playerId: string; questionId: string; choiceId?: string }
export type RoomView = {
  code: string; title: string; mode: CompetitionRoom['mode']; phase: CompetitionPhase; index: number; total: number;
  paused: boolean; deadline?: number; remainingMs?: number; serverNow: number; revision: number;
  settings: CompetitionSettings; colors: string[]; shapes: ShapeId[]; question?: CompetitionQuestion; correctChoiceId?: string;
  unavailableChoiceIds?: string[];
  counts?: number[];
  omissions?: number;
  summary?: { correct: number; incorrect: number; skipped: number }[];
  review?: { label: string; numbers: number[] }[];
  personal?: { correct: number; incorrect: number; skipped: number };
  transcript?: string;
  turnPlayerId?: string; answered: number;
  players: { id: string; seat: number; avatarId: CompetitionAvatar; score: number; lastPoints: number; lastCorrect?: boolean; rank: number }[];
  self?: { id: string; answered: boolean; selected?: string; correct?: boolean; points?: number };
}
export class CompetitionError extends Error {
  status: number
  constructor(message: string, status = 409) { super(message); this.status = status }
}
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value)
const string = (value: unknown, max: number): value is string => typeof value === 'string' && value.trim().length > 0 && value.length <= max
const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value))
export const ROOM_LIFETIME = 2 * 60 * 60 * 1000

const FIGURES = new Set<Figure>(['rectangle', 'square', 'triangle', 'cube', 'circle', 'parallelogram', 'trapezoid', 'rhombus', 'cuboid', 'cylinder', 'cone', 'sphere', 'oval', 'pentagon'])
const NUMERIC_DIMS = ['side', 'length', 'width', 'height', 'base', 'radius', 'diameter', 'top', 'bottom', 'a', 'b', 'c', 'd1', 'd2', 'perimeter'] as const
type NumericDim = typeof NUMERIC_DIMS[number]
const FIGURE_UNITS = new Set(['mm', 'cm', 'dm', 'm', 'dam', 'hm', 'km'])
const FIGURE_ASK = new Set(['side', 'length', 'width', 'height', 'radius', 'a', 'b', 'c', 'base', 'top'])

/** Figure metadata travels to learners, so only known public rendering fields
 * may cross the room boundary. In particular, an asked dimension stays absent. */
function parseFigure(value: unknown): NonNullable<CompetitionQuestion['figure']> {
  const invalid = () => new CompetitionError('Figure invalide.', 400)
  if (!record(value) || typeof value.type !== 'string' || !FIGURES.has(value.type as Figure) ||
    Object.keys(value).some(key => key !== 'type' && key !== 'dims')) throw invalid()
  if (value.dims === undefined) return { type: value.type as Figure }
  if (!record(value.dims) || Object.keys(value.dims).length > 20) throw invalid()
  const dims: FigureDims = {}
  for (const [key, entry] of Object.entries(value.dims)) {
    if ((NUMERIC_DIMS as readonly string[]).includes(key)) {
      if (typeof entry !== 'number' || !Number.isFinite(entry) || entry <= 0 || entry > 1e12) throw invalid()
      dims[key as NumericDim] = entry
    } else if (key === 'unit') {
      if (typeof entry !== 'string' || !FIGURE_UNITS.has(entry)) throw invalid()
      dims.unit = entry
    } else if (key === 'ask') {
      if (typeof entry !== 'string' || !FIGURE_ASK.has(entry)) throw invalid()
      dims.ask = entry as NonNullable<FigureDims['ask']>
    } else if (key === 'triangleKind') {
      if (typeof entry !== 'string' || !['equilateral', 'isosceles', 'scalene', 'right'].includes(entry)) throw invalid()
      dims.triangleKind = entry as NonNullable<FigureDims['triangleKind']>
    } else if (key === 'trapezoidKind') {
      if (typeof entry !== 'string' || !['rectangle', 'isosceles', 'scalene'].includes(entry)) throw invalid()
      dims.trapezoidKind = entry as NonNullable<FigureDims['trapezoidKind']>
    } else if (key === 'bare') {
      if (typeof entry !== 'boolean') throw invalid()
      dims.bare = entry
    } else throw invalid()
  }
  if (dims.ask !== undefined && dims[dims.ask] !== undefined) throw invalid()
  return { type: value.type as Figure, dims }
}

export function competitionQuiz(game: Game, origin: string, includeTranscripts = false): CompetitionQuiz {
  const media = (value: string) => value.startsWith('/') ? new URL(value, origin).href : value
  return { id: game.id, title: game.title, items: game.questions.flatMap((q) => {
    const correctChoiceId = game.corrections[q.id]?.choiceId
    if (q.lotoBoard || q.mode !== 'choice' || !correctChoiceId || !q.choices.some((choice) => choice.id === correctChoiceId)) return []
    const transcript = includeTranscripts && q.audio ? game.corrections[q.id]?.transcript?.trim() : undefined
    return [{ correctChoiceId, ...(transcript ? { transcript } : {}), question: { id: q.id, prompt: q.prompt, ...(q.context ? { context: q.context } : {}), ...(q.audio ? { audio: media(q.audio) } : {}), ...(q.audioParts ? { audioParts: q.audioParts.map(media) } : {}),
      images: q.images.map(media), choices: q.choices.map((choice) => ({ id: choice.id, text: choice.text, ...(choice.image ? { image: media(choice.image) } : {}) })), ...(q.matchingGroup ? { matchingGroup: { ...q.matchingGroup } } : {}), ...(q.figure ? { figure: structuredClone(q.figure) } : {}), ...(q.fractionFigure ? { fractionFigure: structuredClone(q.fractionFigure) } : {}), ...(q.wordClassification ? { wordClassification: { tokens: [...q.wordClassification.tokens], target: q.wordClassification.target,...(q.wordClassification.joins?{joins:[...q.wordClassification.joins]}:{}),...(q.wordClassification.prefix?{prefix:q.wordClassification.prefix}:{}),...(q.wordClassification.ending?{ending:q.wordClassification.ending}:{}) } } : {}), ...(q.numberSequence ? { numberSequence: { terms: [...q.numberSequence.terms], target: q.numberSequence.target, ...(q.numberSequence.hint ? { hint: q.numberSequence.hint } : {}) } } : {}) } }]
  }) }
}

/** Whitelist public question fields; optional review text stays beside the key,
 * in the private quiz, until competitionView explicitly permits its release. */
export function parseCompetitionQuiz(value: unknown, mediaOrigins: string[] = []): CompetitionQuiz {
  if (!record(value) || !string(value.id, 160) || !string(value.title, 200) || !Array.isArray(value.items) || !value.items.length || value.items.length > 100) throw new CompetitionError('Choisissez entre 1 et 100 questions à réponse vérifiable.', 400)
  const media = (value: unknown): string => {
    if (typeof value !== 'string' || value.length > 250_000) throw new CompetitionError('Une image ou une piste est invalide.', 400)
    if (/^data:image\/(?:png|jpeg|webp|gif);base64,[a-zA-Z0-9+/=]+$/.test(value)) return value
    let url: URL
    try { url = new URL(value) } catch { throw new CompetitionError('Un média doit avoir une adresse complète.', 400) }
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || mediaOrigins.length && !mediaOrigins.includes(url.origin)) throw new CompetitionError('Cette origine de média n’est pas autorisée pour la salle.', 400)
    return url.href
  }
  const ids = new Set<string>()
  const matchingGroups = new Map<string, NonNullable<Question['matchingGroup']>>()
  const items = value.items.map((entry, questionIndex) => {
    if (!record(entry) || !record(entry.question)) throw new CompetitionError('Question invalide.', 400)
    const q = entry.question
    if (!string(q.id, 160) || ids.has(q.id) || !string(q.prompt, 3000) || !Array.isArray(q.images) || q.images.length > 6 || !Array.isArray(q.choices) || q.choices.length < 2 || q.choices.length > 6 || q.context !== undefined && !string(q.context, 30_000)) throw new CompetitionError('Question ou propositions invalides.', 400)
    ids.add(q.id)
    const choiceIds = new Set<string>()
    const originalChoiceIds: string[] = []
    const choices = q.choices.map((choice, choiceIndex) => {
      if (!record(choice) || !string(choice.id, 160) || choiceIds.has(choice.id) || typeof choice.text !== 'string' || choice.text.length > 2000 || !choice.text.trim() && !choice.image) throw new CompetitionError('Proposition invalide.', 400)
      choiceIds.add(choice.id)
      originalChoiceIds.push(choice.id)
      return { id: `c${choiceIndex}`, text: choice.text, ...(choice.image ? { image: media(choice.image) } : {}) }
    })
    if (typeof entry.correctChoiceId !== 'string' || !choiceIds.has(entry.correctChoiceId)) throw new CompetitionError('La bonne réponse n’est pas vérifiable.', 400)
    let figure: CompetitionQuestion['figure']
    if (q.figure !== undefined) {
      figure = parseFigure(q.figure)
    }
    let fractionFigure: CompetitionQuestion['fractionFigure']
    if (q.fractionFigure !== undefined) {
      if (!validFractionFigure(q.fractionFigure)) throw new CompetitionError('Fraction illustrée invalide.', 400)
      fractionFigure = { kind: q.fractionFigure.kind, colored: [...q.fractionFigure.colored] }
    }
    const audio = q.audio ? media(q.audio) : undefined
    let audioParts: string[] | undefined
    if (q.audioParts !== undefined) {
      if (!Array.isArray(q.audioParts) || !q.audioParts.length || q.audioParts.length > MAX_AUDIO_PARTS) throw new CompetitionError('Séquence audio invalide.', 400)
      audioParts = q.audioParts.map(media)
      if (!audio || audioParts[0] !== audio || audioParts.some((part) => !/^https?:\/\//.test(part))) throw new CompetitionError('La séquence audio doit conserver sa première piste et ses adresses autorisées.', 400)
    }
    if (entry.transcript !== undefined && (!audio || !string(entry.transcript, 30_000))) throw new CompetitionError('Transcription audio invalide.', 400)
    let wordClassification: CompetitionQuestion['wordClassification']
    if (q.wordClassification !== undefined) {
      const words = q.wordClassification
      if (!record(words) || Object.keys(words).some(key => !['tokens', 'target','joins','prefix','ending'].includes(key)) || !Array.isArray(words.tokens) || words.tokens.length < 2 || words.tokens.length > 64 || words.tokens.some(word => !string(word, 120)) || words.tokens.reduce((size, word) => size + String(word).length, 0) > 3000 || !Number.isInteger(words.target) || Number(words.target) < 0 || Number(words.target) >= words.tokens.length || words.joins!==undefined&&(!Array.isArray(words.joins)||words.joins.length!==words.tokens.length||Array.from(words.joins).some((join,index)=>typeof join!=='string'||!['','-','-t-'].includes(join)||index===0&&join!=='')) || words.prefix!==undefined&&(typeof words.prefix!=='string'||!['Est-ce que ','Est-ce qu’'].includes(words.prefix)) || words.ending!==undefined&&(typeof words.ending!=='string'||!['.',' ?'].includes(words.ending))) throw new CompetitionError('Éléments du tri invalides.', 400)
      wordClassification = { tokens: [...words.tokens] as string[], target: Number(words.target),...(words.joins?{joins:[...words.joins as (''|'-'|'-t-')[]]}:{}),...(words.prefix?{prefix:words.prefix as string}:{}),...(words.ending?{ending:words.ending as string}:{}) }
    }
    let numberSequence: CompetitionQuestion['numberSequence']
    if (q.numberSequence !== undefined) {
      const sequence = q.numberSequence
      if (!record(sequence) || !Array.isArray(sequence.terms) || sequence.terms.length < 3 || sequence.terms.length > 12 || sequence.terms.some((term) => term !== null && !string(term, 80)) || sequence.terms.filter((term) => term !== null).length < 2 || sequence.terms.filter((term) => term === null).length > 6 || !Number.isInteger(sequence.target) || Number(sequence.target) < 0 || Number(sequence.target) >= sequence.terms.length || sequence.terms[Number(sequence.target)] !== null || sequence.hint !== undefined && !string(sequence.hint, 160)) throw new CompetitionError('Suite numérique invalide.', 400)
      numberSequence = { terms: [...sequence.terms] as (string | null)[], target: Number(sequence.target), ...(sequence.hint ? { hint: sequence.hint as string } : {}) }
    }
    let matchingGroup: Question['matchingGroup']
    if (q.matchingGroup !== undefined) {
      const group = q.matchingGroup
      if (!record(group) || Object.keys(group).some(key => !['groupId','number','total'].includes(key)) || !string(group.groupId,160) || !Number.isInteger(group.number) || !Number.isInteger(group.total) || Number(group.number)<1 || Number(group.total)<Number(group.number) || Number(group.total)>100 || q.images.length!==1 || choices.some(choice=>choice.image) || new Set(choices.map(choice=>matchingTextKey(choice.text))).size!==choices.length) throw new CompetitionError('Groupe d’associations invalide.',400)
      const existing = matchingGroups.get(group.groupId)
      if (existing && (existing.number!==group.number || existing.total!==group.total)) throw new CompetitionError('Groupe d’associations incohérent.',400)
      matchingGroup = existing ?? {groupId:`m${matchingGroups.size+1}`,number:Number(group.number),total:Number(group.total)}
      matchingGroups.set(group.groupId,matchingGroup)
    }
    return { correctChoiceId: `c${originalChoiceIds.indexOf(entry.correctChoiceId)}`, ...(entry.transcript !== undefined ? { transcript: (entry.transcript as string).trim() } : {}), question: { id: `q${questionIndex + 1}`, prompt: q.prompt, images: q.images.map(media), choices, ...(q.context ? { context: q.context as string } : {}), ...(audio ? { audio } : {}), ...(audioParts ? { audioParts } : {}), ...(figure ? { figure } : {}), ...(fractionFigure ? { fractionFigure } : {}), ...(numberSequence ? { numberSequence } : {}), ...(wordClassification ? { wordClassification } : {}), ...(matchingGroup ? { matchingGroup } : {}) } }
  })
  for (const {groupId} of matchingGroups.values()) {
    const members=items.filter(item=>item.question.matchingGroup?.groupId===groupId)
    const targets=members.map(item=>matchingTextKey(item.question.choices.find(choice=>choice.id===item.correctChoiceId)!.text))
    if (members.length>6 || new Set(targets).size!==targets.length || new Set(members.map(item=>item.question.images[0])).size!==members.length) throw new CompetitionError('Les paires de ce groupe ne sont pas distinctes.',400)
  }
  return { id: value.id, title: value.title, items }
}

/** Only earlier, publicly corrected rounds consume a word. Local players share
 * the same choices until everyone has completed the current question. */
function usedCompetitionChoices(room: CompetitionRoom): string[] {
  const current=room.quiz.items[room.index]!
  if (!current.question.matchingGroup) return []
  const used=new Set(room.quiz.items.slice(0,room.index).filter(item=>item.question.matchingGroup?.groupId===current.question.matchingGroup!.groupId)
    .map(item=>matchingTextKey(item.question.choices.find(choice=>choice.id===item.correctChoiceId)!.text)))
  return current.question.choices.filter(choice=>choice.id!==current.correctChoiceId&&used.has(matchingTextKey(choice.text))).map(choice=>choice.id)
}

export function parseCompetitionSettings(value: unknown): CompetitionSettings {
  if (!record(value) || typeof value.enabled !== 'boolean' || typeof value.speedPoints !== 'boolean' || !Number.isInteger(value.seconds) || Number(value.seconds) < 5 || Number(value.seconds) > 600 || !Number.isInteger(value.feedbackSeconds) || Number(value.feedbackSeconds) < 1 || Number(value.feedbackSeconds) > 10) throw new CompetitionError('Réglages de la compétition invalides.', 400)
  if (value.showTranscripts !== undefined && typeof value.showTranscripts !== 'boolean') throw new CompetitionError('Réglage des transcriptions invalide.', 400)
  return { enabled: value.enabled, seconds: Number(value.seconds), feedbackSeconds: Number(value.feedbackSeconds), speedPoints: value.speedPoints, ...(value.manualReview === true ? { manualReview: true } : {}), ...(value.showTranscripts !== undefined ? { showTranscripts: value.showTranscripts } : {}) }
}
export function createCompetition(quiz: CompetitionQuiz, settings: CompetitionSettings, mode: CompetitionRoom['mode'], code: string, now: number, colors: string[] = PALETTE.map((entry) => entry.color), shapes = defaultShapes): CompetitionRoom {
  if (!Array.isArray(colors) || colors.length !== 6 || colors.some((color) => typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) || !Array.isArray(shapes) || shapes.length !== 6 || shapes.some((shape) => !SHAPES.some((entry) => entry.id === shape))) throw new CompetitionError('Palette invalide.', 400)
  return { version: 1, code, mode, quiz: structuredClone(quiz), settings: parseCompetitionSettings(settings), colors: [...colors], shapes: [...shapes], players: [], nextSeat: 1,
    phase: 'lobby', index: 0, turn: 0, paused: false, createdAt: now, expiresAt: now + ROOM_LIFETIME, revision: 0 }
}
export function pointsFor(correct: boolean, elapsedMs: number, settings: CompetitionSettings): number {
  if (!correct) return 0
  return settings.enabled && settings.speedPoints ? 500 + Math.round(500 * (1 - clamp(elapsedMs / (settings.seconds * 1000), 0, 1))) : 1000
}
function startQuestion(room: CompetitionRoom, now: number) {
  room.turn = 0; room.paused = false; room.remainingMs = undefined
  room.phase = room.mode === 'local' ? 'handoff' : 'question'
  room.deadline = room.mode === 'online' && room.settings.enabled ? now + room.settings.seconds * 1000 : undefined
}
function correctQuestion(room: CompetitionRoom, now: number) {
  const item = room.quiz.items[room.index]!
  for (const player of room.players) {
    if (player.scoredThrough >= room.index) continue
    const answer = player.answers.find((answer) => answer.questionId === item.question.id)
    player.lastCorrect = answer?.choiceId === item.correctChoiceId
    player.lastPoints = pointsFor(player.lastCorrect, answer?.elapsedMs ?? room.settings.seconds * 1000, room.settings)
    player.score += player.lastPoints; player.scoredThrough = room.index
  }
  room.phase = 'correction'; room.paused = false; room.remainingMs = undefined; room.deadline = room.settings.manualReview ? undefined : now + room.settings.feedbackSeconds * 1000
}
function answeredTurn(room: CompetitionRoom, now: number) {
  if (room.mode === 'local' && room.turn < room.players.length - 1) { room.turn++; room.phase = 'handoff'; room.deadline = undefined; room.paused = false }
  else correctQuestion(room, now)
}
function nextQuestion(room: CompetitionRoom, now: number) {
  if (room.index + 1 >= room.quiz.items.length) { room.phase = 'finished'; room.deadline = undefined; room.paused = false }
  else { room.index++; startQuestion(room, now) }
}
export function competitionStep(original: CompetitionRoom, action: CompetitionAction, now: number): CompetitionRoom {
  if (!Number.isFinite(now) || now < original.createdAt) throw new CompetitionError('Horloge invalide.', 400)
  if (now >= original.expiresAt) throw new CompetitionError('Cette salle a expiré. Créez une nouvelle partie.', 410)
  if (action.type === 'tick' && (original.paused || original.deadline === undefined || now < original.deadline)) return original
  const room = structuredClone(original)
  const currentId = room.quiz.items[room.index]!.question.id
  if (!room.paused && room.deadline !== undefined && now >= room.deadline) {
    if (room.phase === 'question') {
      if (room.mode === 'local') { room.players[room.turn]!.answers.push({ questionId: currentId, elapsedMs: room.settings.seconds * 1000 }); answeredTurn(room, now) }
      else correctQuestion(room, now)
    } else if (room.phase === 'correction') nextQuestion(room, now)
    room.revision++
  }
  const changedByClock = room.revision !== original.revision
  if (action.type === 'tick') return changedByClock ? room : original
  switch (action.type) {
    case 'join': {
      if (room.phase !== 'lobby') throw new CompetitionError('La partie a commencé. Rejoignez la prochaine salle.')
      if (!validAvatar(action.avatarId)) throw new CompetitionError('Choisissez une mascotte proposée.', 400)
      if (room.players.length >= 60 || room.nextSeat > 240) throw new CompetitionError('Cette salle est complète.')
      const seat = room.nextSeat++
      room.players.push({ id: `p${seat}`, seat, avatarId: action.avatarId, score: 0, lastPoints: 0, scoredThrough: -1, answers: [] }); break
    }
    case 'remove': {
      if (room.phase !== 'lobby') throw new CompetitionError('Les joueurs sont fixés après le départ.')
      room.players = room.players.filter((player) => player.id !== action.playerId); break
    }
    case 'start':
      if (room.phase !== 'lobby' || !room.players.length) throw new CompetitionError('Ajoutez au moins un joueur avant de commencer.')
      startQuestion(room, now); break
    case 'begin-turn':
      if (room.mode !== 'local' || room.phase !== 'handoff') throw new CompetitionError('Ce tour n’est pas disponible.')
      room.phase = 'question'; room.deadline = room.settings.enabled ? now + room.settings.seconds * 1000 : undefined; break
    case 'answer': {
      const player = room.players.find((player) => player.id === action.playerId)
      if (!player) throw new CompetitionError('Joueur introuvable.', 401)
      const previous = player.answers.find((answer) => answer.questionId === action.questionId)
      if (previous) {
        if (previous.choiceId === action.choiceId) return changedByClock ? room : original
        throw new CompetitionError('La réponse est déjà envoyée.')
      }
      if (room.phase !== 'question' || room.paused || action.questionId !== currentId || room.mode === 'local' && room.players[room.turn]?.id !== player.id) throw new CompetitionError('Le temps de réponse est terminé ou en pause.')
      if (action.choiceId === undefined && room.mode !== 'local' || action.choiceId !== undefined && (!room.quiz.items[room.index]!.question.choices.some((choice) => choice.id === action.choiceId) || usedCompetitionChoices(room).includes(action.choiceId))) throw new CompetitionError('Cette réponse n’est pas proposée.', 400)
      const elapsedMs = room.settings.enabled && room.deadline !== undefined ? room.settings.seconds * 1000 - clamp(room.deadline - now, 0, room.settings.seconds * 1000) : 0
      player.answers.push({ questionId: currentId, ...(action.choiceId !== undefined ? { choiceId: action.choiceId } : {}), elapsedMs })
      if (room.mode === 'local') answeredTurn(room, now)
      else if (room.players.every((player) => player.answers.some((answer) => answer.questionId === currentId))) correctQuestion(room, now)
      break
    }
    case 'pause':
      if (!['question', 'correction'].includes(room.phase) || room.paused) return changedByClock ? room : original
      room.remainingMs = room.deadline === undefined ? undefined : Math.max(0, room.deadline - now); room.deadline = undefined; room.paused = true; break
    case 'resume':
      if (!room.paused) return changedByClock ? room : original
      room.deadline = room.remainingMs === undefined ? undefined : now + room.remainingMs; room.remainingMs = undefined; room.paused = false; break
    case 'next':
      if (room.paused) throw new CompetitionError('Reprenez la compétition pour continuer.')
      if (room.phase === 'question') correctQuestion(room, now)
      else if (room.phase === 'correction') nextQuestion(room, now)
      else throw new CompetitionError('Cette étape n’est pas disponible.')
      break
    case 'finish':
      // Cancelling before the first player has seen the next question must
      // not turn that unplayed question into an omission for every seat.
      if (room.phase === 'question' || (room.phase === 'handoff' && (!room.settings.manualReview || room.turn > 0))) correctQuestion(room, now)
      room.phase = 'finished'; room.deadline = undefined; room.paused = false; break
  }
  room.revision++
  return room
}

/** Only a publicly corrected recording whose last retained question is over may
 * release review text. A shared prefix does not identify a composed recording. */
function correctedTranscript(room: CompetitionRoom): string | undefined {
  if (!room.settings.showTranscripts || room.phase !== 'correction') return undefined
  const recording = audioIdentity(room.quiz.items[room.index]!.question)
  if (!recording) return undefined
  const related = room.quiz.items.flatMap((item, index) => audioIdentity(item.question) === recording ? [{ ...item, index }] : [])
  if (related.some(item => item.index > room.index)) return undefined
  const texts = new Set(related.flatMap(item => item.transcript?.trim() ? [item.transcript.trim()] : []))
  return texts.size === 1 ? [...texts][0] : undefined
}

/** A learner gets this view only: no future question, answer key or other vote. */
export function competitionView(room: CompetitionRoom, now: number, playerId?: string): RoomView {
  const item = room.quiz.items[room.index]!, revealed = room.phase === 'correction'
  const transcript = correctedTranscript(room)
  const ranked = [...room.players].sort((a, b) => b.score - a.score || a.seat - b.seat)
  const players = ranked.map((player, index) => ({ id: player.id, seat: player.seat, avatarId: player.avatarId, score: player.score, lastPoints: player.lastPoints,
    ...(revealed || room.phase === 'finished' ? { lastCorrect: player.lastCorrect } : {}), rank: ranked.findIndex((other) => other.score === player.score) + 1 || index + 1 }))
  const self = room.players.find((player) => player.id === playerId)
  const answer = self?.answers.find((answer) => answer.questionId === item.question.id)
  // Publish anonymous counts only once the teacher closes the question.
  // A skipped turn is distinct from a wrong answer. A shortened game has
  // no record for questions that were never presented.
  const aggregate = (index: number) => {
    const { question, correctChoiceId } = room.quiz.items[index]!
    const counts = question.choices.map(() => 0)
    let skipped = 0
    for (const player of room.players) {
      const choice = player.answers.find(a => a.questionId === question.id)?.choiceId
      const slot = question.choices.findIndex(c => c.id === choice)
      if (slot < 0) skipped++
      else counts[slot]++
    }
    const correct = counts[question.choices.findIndex(c => c.id === correctChoiceId)]!
    return { counts, skipped, correct, incorrect: room.players.length - correct - skipped }
  }
  const votes = room.settings.manualReview && revealed ? aggregate(room.index) : undefined
  const summary = room.settings.manualReview && room.phase === 'finished'
    ? Array.from({ length: (room.players[0]?.scoredThrough ?? -1) + 1 }, (_, index) => {
      const { correct, incorrect, skipped } = aggregate(index)
      return { correct, incorrect, skipped }
    }) : undefined
  const personal = summary && self && room.mode === 'online' ? { correct: 0, incorrect: 0, skipped: 0 } : undefined
  const grouped = new Map<string, number[]>()
  summary?.forEach(({ incorrect, skipped }, i) => {
    const { question, correctChoiceId } = room.quiz.items[i]!
    let review = incorrect + skipped > 0
    if (personal && self) {
      const choice = self.answers.find(a => a.questionId === question.id)?.choiceId
      personal[!choice ? 'skipped' : choice === correctChoiceId ? 'correct' : 'incorrect']++
      review = choice !== correctChoiceId
    }
    if (!review) return
    const name = room.quiz.reviewLabels?.[i] || room.quiz.title
    if (!grouped.has(name)) grouped.set(name, [])
    grouped.get(name)!.push(i + 1)
  })
  return { ...(votes ? { counts: votes.counts, omissions: votes.skipped } : {}),
    ...(summary ? { summary, review: Array.from(grouped, ([label, numbers]) => ({ label, numbers })) } : {}),
    ...(personal && { personal }),
    code: room.code, title: room.quiz.title, mode: room.mode, phase: room.phase, index: room.index, total: room.quiz.items.length,
    paused: room.paused, deadline: room.deadline, remainingMs: room.remainingMs, serverNow: now, revision: room.revision, settings: { ...room.settings }, colors: [...room.colors], shapes: [...room.shapes],
    ...(['question', 'correction'].includes(room.phase) ? { question: structuredClone(item.question), ...(item.question.matchingGroup ? { unavailableChoiceIds: usedCompetitionChoices(room) } : {}) } : {}), ...(revealed ? { correctChoiceId: item.correctChoiceId } : {}),
    ...(transcript ? { transcript } : {}),
    ...(room.mode === 'local' ? { turnPlayerId: room.players[room.turn]?.id } : {}), answered: room.players.filter((player) => player.answers.some((answer) => answer.questionId === item.question.id)).length, players,
    ...(self ? { self: { id: self.id, answered: !!answer, ...(answer?.choiceId ? { selected: answer.choiceId } : {}), ...(revealed ? { correct: self.lastCorrect, points: self.lastPoints } : {}) } } : {}) }
}
