import { createRng, pick, shuffle, type Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import {
  TCF_COMPETENCES,
  TCF_B1_DOMAIN,
  TCF_CSC_DOMAIN,
  TCF_CONSIGNES_TYPE,
  TCF_INFO_TOPIC,
  TCF_SLOTS,
  TPF_DOMAIN,
  type TpfFamilyDomain,
  canonicalTpfFamilyDomain,
  isTcfConsignesType,
  tcfCoSlotNumber,
  tcfDifficultyFromNiveau,
  tcfNiveauForConfig,
  tcfSlotByTypeId,
  tcfTypeByTypeId,
  tcfTypeMeta,
  tpfFamilyLabel,
  tpfNiveauxForDomain,
  type TcfSlotMeta,
} from './catalog'
import { isAssociationAnnonce } from './association-documents'
import { cfrDocumentQuestionPrompt, cfrMatchingFor, cfrReadingPair, limitCfrReadingPair } from './cfr-ce-documents'
import { refreshCscCeSupport } from './ce-falc'
import { tcfFalcExercise } from './question-wording'
import { reglementExercise, TCF_REGLEMENT_INSTRUCTION, TCF_REGLEMENT_TYPE } from './ce-reglement'
import { tcfAudioSrc } from './media'
import { threeThemeImageSrc } from './three-themes-images'
import { limitTcfCeQuestions, tcfCeDefaultQuestionCount } from './ce-questions'
import { drawTpfPlacementExercise } from './tpf-content'
import { TPF_PLACEMENT_TASKS, tpfPlacementTask } from './tpf-placement'
import { tcfCoConsigneForExercise, tcfCoConsigneForSlot, tcfCoConsigneForType, tcfPeConsigne } from './consignes'
import {
  drawAssociationCompose,
  drawObjetsCompose,
  drawSixCourtsCompose,
  drawTroisMoyensCompose,
  drawUnLongCompose,
  TCF_LONG_DEFAULT_QUESTIONS,
} from './draw-series'
import { filledForms, isTcfBaremeConsigne, resolveQuestionForm } from './formes'
import { tcfBank, tcfExerciseAllowedAtLevel, tcfExerciseById, tcfSlotBank } from './loader'
import { isGrammarListening } from './grammar-listening'
import { melangerChoix } from './melanger'
import { tcfPeSlotDefaults } from './pe-defaults'
import { peEvaluation } from './pe-evaluation'
import { TCF_PO_GROUPS, tcfGroupId } from './sources'
import { emptyTcfExercise, TCF_LETTRES, TCF_LETTRES_SITUATIONS, tcfExerciseId } from './templates'
import type {
  TcfCadreQuestion,
  TcfChoixImage,
  TcfChoixRendu,
  TcfChoixTexte,
  TcfCompetence,
  TcfExercise,
  TcfFormSelect,
  TcfNiveau,
  TcfQuestion,
  TcfSheetItem,
  TcfTypeReponse,
} from './types'

function tcfItem(tcf: TcfSheetItem, scored: boolean, answer = '', points?: number): MathItem {
  return { layout: 'tcf', tcf, noPoints: !scored, answer, ...(scored && points != null ? { points } : {}) }
}

/** Nombre de traits d’écriture selon le nombre de mots attendu. */
function linesForWords(wordCount: number | undefined, fallback: number): number {
  if (!wordCount || wordCount < 0) return fallback
  return Math.max(3, Math.min(16, Math.ceil(wordCount / 9)))
}

function buildFormVariant(
  q: TcfQuestion,
  rng: Rng,
  choiceOrder?: readonly string[],
): NonNullable<TcfFormSelect['variants'][TcfTypeReponse]> {
  if (q.type_reponse === 'lignes') {
    return {
      kind: 'lignes',
      nbLignes: q.nb_lignes ?? 2,
      reponseModele: q.reponse_modele,
      tableau: q.tableau,
      answer: q.reponse_modele ?? '',
    }
  }
  const source: ReadonlyArray<TcfChoixTexte | TcfChoixImage> = q.choix
  const byId = new Map(source.map((choice) => [choice.id, choice]))
  const ordered = choiceOrder?.length === source.length && choiceOrder.every((id) => byId.has(id))
    ? choiceOrder.map((id) => byId.get(id)!)
    : melangerChoix(source, rng, q.melanger !== false)
  const choix: TcfChoixRendu[] = ordered.map((c, i) => ({
    lettre: TCF_LETTRES[i] ?? String(i + 1),
    texte: 'texte' in c ? c.texte : undefined,
    image: 'image' in c ? c.image : undefined,
    ...('alt' in c && c.alt ? { alt: c.alt } : {}),
    correct: c.correct === true,
  }))
  return {
    kind: 'qcm',
    mode: q.type_reponse === 'qcm_image' ? 'image' : 'texte',
    choix,
    answer: choix.find((c) => c.correct)?.lettre ?? '',
  }
}

/** Un seul mélange par question : une réponse garde sa lettre entre Texte et Image. */
function questionFormVariants(q: TcfQuestion, filled: TcfTypeReponse[], rng: Rng) {
  const canonical = resolveQuestionForm(q, filled.includes('qcm_texte') ? 'qcm_texte' : q.type_reponse)
  const choiceOrder = canonical.type_reponse === 'lignes'
    ? undefined
    : melangerChoix<TcfChoixTexte | TcfChoixImage>(canonical.choix, rng, canonical.melanger !== false).map((choice) => choice.id)
  const variants: TcfFormSelect['variants'] = {}
  for (const form of filled) {
    variants[form] = buildFormVariant(resolveQuestionForm(q, form), rng, choiceOrder)
  }
  return variants
}

function defaultQuestionForm(
  q: TcfQuestion,
  filled: TcfTypeReponse[],
  competence?: TcfCompetence,
  exerciseId?: string,
): TcfTypeReponse {
  const isTcfBank = !exerciseId || exerciseId.startsWith('tcf-')
  if (isTcfBank && (competence === 'CE' || competence === 'CO') && filled.includes('qcm_texte')) {
    return 'qcm_texte'
  }
  return q.type_reponse
}

/** Piste du bandeau « Audio N » (index 1-based). */
function coFrameAudioSrc(ex: TcfExercise, audioNumber: number): string | undefined {
  if (ex.competence !== 'CO') return undefined
  const support = ex.support as { audio?: string; audios?: string[] }
  const list = (support.audios ?? []).map((src) => src.trim()).filter(Boolean)
  const ref = list.length > 0 ? list[Math.max(0, audioNumber - 1)] : support.audio?.trim()
  const src = ref ? tcfAudioSrc(ref) : ''
  return src || undefined
}

function questionImagePossible(question: TcfQuestion): boolean | undefined {
  if (question.ecoute) return Boolean(question.ecoute.qcmImage)
  if (question.lecture) return Boolean(question.lecture.illustration && !question.image && !question.images?.length)
}

function questionItem(
  q: TcfQuestion,
  numero: number,
  rng: Rng,
  activeOverride?: TcfTypeReponse,
  competence?: TcfCompetence,
  exerciseId?: string,
  /** Cadre « Audio N » (six audios courts). */
  audioFrame = false,
  audioSrc?: string,
): MathItem {
  const filled = filledForms(q)
  const active =
    activeOverride && filled.includes(activeOverride)
      ? activeOverride
      : defaultQuestionForm(q, filled, competence, exerciseId)
  const resolved = resolveQuestionForm(q, active)
  const audioNumber = resolved.audio ?? (audioFrame ? numero : undefined)
  const audioLabel = audioNumber != null ? `Audio ${audioNumber}` : undefined
  const variants = questionFormVariants(q, filled, rng)
  const formSelect: TcfFormSelect | undefined =
    filled.length > 0
      ? { active: resolved.type_reponse, filled, variants,
          imagePossible: questionImagePossible(q) }
      : undefined
  const variant = variants[resolved.type_reponse] ?? buildFormVariant(resolved, rng)
  if (variant.kind === 'lignes') {
    return tcfItem(
      {
        kind: 'lignes',
        numero,
        numeroLabel: resolved.numero_label,
        enonce: resolved.enonce,
        nbLignes: variant.nbLignes ?? 2,
        reponseModele: variant.reponseModele,
        audioLabel,
        audioFrame: audioFrame && Boolean(audioLabel),
        audioSrc: audioFrame && audioLabel ? audioSrc : undefined,
        image: resolved.image,
        images: resolved.images,
        tableau: variant.tableau,
        formSelect,
      },
      true,
      variant.answer,
      resolved.points,
    )
  }
  return tcfItem(
    {
      kind: 'qcm',
      numero,
      numeroLabel: resolved.numero_label,
      enonce: resolved.enonce,
      mode: variant.mode ?? 'texte',
      choix: variant.choix ?? [],
      audioLabel,
      audioFrame: audioFrame && Boolean(audioLabel),
      audioSrc: audioFrame && audioLabel ? audioSrc : undefined,
      image: resolved.image,
      images: resolved.images,
      formSelect,
    },
    true,
    variant.answer,
    resolved.points,
  )
}

/** Contenu d’une question pour un cadre multi-questions (trois moyens). */
function cadreQuestionInner(
  q: TcfQuestion,
  localNumero: number,
  rng: Rng,
  activeOverride: TcfTypeReponse | undefined,
  competence: TcfCompetence,
  exerciseId: string,
  /** Index dans `tcfFormModes` (n° de question globale, 1-based). */
  formModeIndex: number,
): TcfCadreQuestion {
  const filled = filledForms(q)
  const active =
    activeOverride && filled.includes(activeOverride)
      ? activeOverride
      : defaultQuestionForm(q, filled, competence, exerciseId)
  const resolved = resolveQuestionForm(q, active)
  const variants = questionFormVariants(q, filled, rng)
  const formSelect: TcfFormSelect | undefined =
    filled.length > 0
      ? { active: resolved.type_reponse, filled, variants, imagePossible: questionImagePossible(q) }
      : undefined
  const variant = variants[resolved.type_reponse] ?? buildFormVariant(resolved, rng)
  if (variant.kind === 'lignes') {
    return {
      kind: 'lignes',
      numero: localNumero,
      numeroLabel: resolved.numero_label,
      enonce: resolved.enonce,
      nbLignes: variant.nbLignes ?? 2,
      reponseModele: variant.reponseModele,
      image: resolved.image,
      images: resolved.images,
      tableau: variant.tableau,
      formSelect,
      formModeIndex,
      points: resolved.points,
      answer: variant.answer,
    }
  }
  return {
    kind: 'qcm',
    numero: localNumero,
    numeroLabel: resolved.numero_label,
    enonce: resolved.enonce,
    mode: variant.mode ?? 'texte',
    choix: variant.choix ?? [],
    image: resolved.image,
    images: resolved.images,
    formSelect,
    formModeIndex,
    points: resolved.points,
    answer: variant.answer,
  }
}

/** Un cadre « Audio N » par groupe, questions numérotées dans le cadre. */
function audioCadreItems(
  ex: TcfExercise,
  groups: ReadonlyArray<{ audio: number; questions: readonly TcfQuestion[] }>,
  rng: Rng,
  formModes?: Array<TcfTypeReponse | undefined>,
): MathItem[] {
  let globalIndex = 0
  return groups.map((group) => {
    const inner = group.questions.map((q, local) => {
      globalIndex += 1
      return cadreQuestionInner(
        q,
        local + 1,
        rng,
        formModes?.[globalIndex],
        ex.competence,
        ex.id,
        globalIndex,
      )
    })
    const answer = inner.map((q) => q.answer).filter(Boolean).join(' · ')
    const points = inner.length && (inner.every((q) => q.points != null) || inner.some((q) => q.points))
      ? inner.reduce((sum, q) => sum + (q.points ?? 0), 0)
      : undefined
    const audioSrc = coFrameAudioSrc(ex, group.audio)
    return tcfItem(
      {
        kind: 'audio_cadre',
        audioLabel: `Audio ${group.audio}`,
        audioSrc,
        questions: inner,
      },
      true,
      answer,
      points,
    )
  })
}

/** Grouper les questions par n° d’audio (ordre d’apparition). */
function groupQuestionsByAudio(questions: readonly TcfQuestion[], keepOrder = false): Array<{
  audio: number
  questions: TcfQuestion[]
}> {
  const groups: Array<{ audio: number; questions: TcfQuestion[] }> = []
  const indexByAudio = new Map<number, number>()
  for (const q of questions) {
    const audio = q.audio ?? groups.length + 1
    const existing = keepOrder && groups.at(-1)?.audio !== audio ? undefined : indexByAudio.get(audio)
    if (existing == null) {
      indexByAudio.set(audio, groups.length)
      groups.push({ audio, questions: [q] })
    } else {
      groups[existing]!.questions.push(q)
    }
  }
  return groups
}

/** Fige les valeurs réellement comptées avant d’éditer le barème d’une copie. */
export function withEditableTcfPoints(exercise: TcfExercise, blockPoints: number | undefined, defaultPoints = 1): TcfExercise {
  const fallback = blockPoints ?? defaultPoints
  if (exercise.competence === 'PE') return {
    ...exercise, points: blockPoints ?? exercise.points ?? (exercise.type_exercice === 'formulaire' ? 5 : 10),
  }
  if (exercise.type_exercice === 'complet' || exercise.type_exercice === 'trois_moyens') {
    const groups = exercise.type_exercice === 'complet' &&
      (exercise.support.audios ?? []).filter((audio) => audio.trim()).length <= 1
      ? [{ questions: exercise.questions }]
      : groupQuestionsByAudio(exercise.questions)
    const points = new Map(groups.flatMap(({ questions }) => {
      const totalDefined = questions.every((question) => question.points != null) || questions.some((question) => question.points)
      return questions.map((question, index) => [question, totalDefined ? question.points ?? 0 : index === 0 ? fallback : 0] as const)
    }))
    return { ...exercise, questions: exercise.questions.map((question) => ({ ...question, points: points.get(question) })) }
  }
  return {
    ...exercise,
    points: exercise.points ?? fallback,
    questions: exercise.questions.map((question) => ({ ...question, points: question.points ?? fallback })),
  }
}

/** Exercice → items de la fiche (support puis questions / zones de réponse). */
export function tcfExerciseItems(
  ex: TcfExercise,
  rng: Rng,
  formModes?: Array<TcfTypeReponse | undefined>,
  keepOrder = false,
): MathItem[] {
  const support = (scored = false) => tcfItem({ kind: 'support', exercise: ex }, scored, '', ex.points)
  /** Item noté unique de l’exercice (barème `ex.points`). */
  const scoredItem = (tcf: TcfSheetItem) => tcfItem(tcf, true, '', ex.points)
  const consigneSupp = isTcfBaremeConsigne(ex.consigne_supplementaire)
    ? undefined
    : (ex.consigne_supplementaire ?? undefined)
  if ((ex.type_exercice === 'annonce' || ex.type_exercice === 'image_question') && ex.support.tableau_vrai_faux) {
    const statements = ex.questions.filter(({ type_reponse }) => type_reponse === 'qcm_texte').map((question, index) => ({
      id: String(index + 1), text: question.enonce,
      correct: 'choix' in question && question.choix.some(choice => 'texte' in choice && choice.texte === 'Vrai' && choice.correct),
      evidence: question.formes?.lignes?.reponse_modele ?? '',
    }))
    const table: MathItem = {
      layout: 'tcf', hideItemNumber: true, grammarCoTrueFalse: statements,
      answer: statements.map(({ correct }) => correct ? 'Vrai' : 'Faux').join(' · '), points: statements.length,
    }
    const writing = ex.questions.filter(({ type_reponse }) => type_reponse !== 'qcm_texte')
    return [support(), table, ...writing.map((question, index) =>
      questionItem(question, index + 1, rng, undefined, ex.competence, ex.id),
    )]
  }
  switch (ex.type_exercice) {
    case 'annonce': {
      // Lire pour s’orienter (docs + personnes) : réponses dans le tableau du support.
      if (isAssociationAnnonce(ex)) return [support(true)]
      return [
        support(),
        ...ex.questions.map((q, i) =>
          questionItem(q, i + 1, rng, formModes?.[i + 1], ex.competence, ex.id),
        ),
      ]
    }
    case 'sms':
    case 'email':
    case 'six_courts': {
      // formModes indexés sur les items complets (0 = support) → questions à partir de 1.
      const framed = ex.type_exercice === 'six_courts'
      return [
        support(),
        ...ex.questions.map((q, i) =>
          questionItem(
            q,
            i + 1,
            rng,
            formModes?.[i + 1],
            ex.competence,
            ex.id,
            framed,
            framed ? coFrameAudioSrc(ex, q.audio ?? i + 1) : undefined,
          ),
        ),
      ]
    }
    case 'complet': {
      // Un audio : toutes les questions dans le cadre « Audio 1 ».
      // Plusieurs pistes : un cadre « Audio N » par piste, comme les trois moyens.
      const audios = (ex.support.audios ?? []).map((src) => src.trim()).filter(Boolean)
      const groups =
        audios.length > 1
          ? groupQuestionsByAudio(ex.questions, keepOrder)
          : [{ audio: 1, questions: ex.questions }]
      return [support(), ...audioCadreItems(ex, groups, rng, formModes)]
    }
    case 'trois_moyens': {
      // Un cadre Audio N = 2 questions (3 cadres). formModes indexés sur les questions globales.
      return [support(), ...audioCadreItems(ex, groupQuestionsByAudio(ex.questions, keepOrder), rng, formModes)]
    }
    case 'images_a_reconnaitre': {
      const images = melangerChoix(ex.images, rng, ex.melanger !== false).map((img) => ({
        id: img.id,
        image: img.image,
        correct: img.correct,
      }))
      return [
        support(),
        scoredItem({
          kind: 'images_a_cocher',
          numero: 1,
          // La consigne est déjà affichée sous le titre de l’exercice.
          consigne: '',
          score: ex.score ?? 'par_image',
          images,
        }),
      ]
    }
    case 'association_images':
      return [
        support(),
        scoredItem({
          kind: 'association',
          nbDialogues: ex.support.nb_dialogues,
          situations: ex.situations.map((s, i) => ({
            lettre: TCF_LETTRES_SITUATIONS[i] ?? String(i + 1),
            image: s.image_pending ? '' : s.image,
            dialogue: s.dialogue,
            audioSrc: s.dialogue != null && ((ex.support.audios?.length ?? 0) > 1 || ex.support.nb_dialogues === 1)
              ? coFrameAudioSrc(ex, s.dialogue) : undefined,
          })),
        }),
      ]
    case 'formulaire':
      return [scoredItem({ kind: 'formulaire', titre: ex.support.titre, champs: ex.support.champs })]
    case 'texte_images':
      return [
        tcfItem(
          {
            kind: 'texte_images',
            texte: ex.support.texte,
            mots: ex.support.mots,
          },
          true,
          ex.support.mots.map((m, i) => `(${i + 1}) ${m.mot}`).join(' — '),
          ex.points,
        ),
      ]
    case 'image_question': {
      if (ex.support.qcm_seul) {
        return [support(), ...ex.questions.map((q, i) =>
          questionItem(q, i + 1, rng, formModes?.[i + 1], ex.competence, ex.id),
        )]
      }
      // Ancien texte à trous (migré vers texte_images) : support seul.
      const aCompleter = /complétez/i.test(ex.consigne ?? '') || /_{4,}/.test(ex.support.consigne)
      if (aCompleter) return [support(true)]
      return [
        support(),
        scoredItem({
          kind: 'ecriture',
          cadre: 'message',
          nbMots: ex.support.nb_mots,
          nbLignes: linesForWords(ex.support.nb_mots.max, 3),
          reponseModele: ex.support.reponse_modele,
        }),
      ]
    }
    case 'sms_reponse':
    case 'email_reponse':
    case 'question_texte': {
      const fallback = ex.type_exercice === 'sms_reponse' ? 5 : ex.type_exercice === 'email_reponse' ? 8 : 12
      const nbMots = ex.support.nb_mots
      const wordCount = nbMots.max ?? (
        ex.type_exercice === 'sms_reponse' ? undefined : Math.max(nbMots.min ?? 0, fallback * 9)
      )
      const email =
        ex.type_exercice === 'email_reponse'
          ? { a: ex.support.email_recu.de, objet: `RE : ${ex.support.email_recu.objet}` }
          : ex.type_exercice === 'question_texte'
            ? ex.support.email
            : undefined
      const lignesNumerotees = ex.type_exercice === 'question_texte' && ex.support.numeroter_lignes === true
      return [
        support(),
        scoredItem({
          kind: 'ecriture',
          cadre: lignesNumerotees ? undefined : email ? 'email' : 'message',
          email,
          consigneSupplementaire: consigneSupp,
          nbMots,
          nbLignes: lignesNumerotees ? 8 : linesForWords(wordCount, fallback),
          reponseModele: ex.support.reponse_modele,
          lignesNumerotees,
        }),
      ]
    }
    case 'trois_themes': {
      // Toujours recharger la banque complète si l’exercice a déjà été réduit à 3 thèmes.
      let pool = ex.support.themes.filter((t) => t.theme.trim())
      if (pool.length <= 3) {
        const bankEx = tcfBank(ex.niveau, 'PO', 'trois_themes').find((e) => e.id === ex.id)
        if (bankEx?.type_exercice === 'trois_themes' && bankEx.support.themes.length > pool.length) {
          pool = bankEx.support.themes.filter((t) => t.theme.trim())
        }
      }
      const themes = shuffle(rng, pool)
        .slice(0, 3)
        .map((t) => ({ ...t, images: shuffle(rng, t.images.filter((src) => src.trim()).map(src => threeThemeImageSrc(src, ex.niveau))).slice(0, 4) }))
      return [tcfItem({ kind: 'support', exercise: { ...ex, support: { themes } } }, true, '', ex.points)]
    }
    case 'entretien':
    case 'lecture_progressive':
    case 'image_interaction':
    case 'mots_theme':
    case 'sequence_4_images':
    case 'image_unique':
      // Oral : le support porte l’évaluation (un seul item noté).
      return [support(true)]
    case 'dialogue': {
      const { audio, images, grille } = ex.support
      return [
        ...(audio || images?.length ? [support()] : []),
        scoredItem({
          kind: 'dialogue',
          situation: ex.support.situation,
          repliques: ex.support.repliques,
          auCorrige: ex.support.repliques_au_corrige,
          oralExercise: ex,
        }),
        ...(grille ? [tcfItem({ kind: 'grille', grille }, true, '', grille.points)] : []),
      ]
    }
    case 'dialogue_a_completer': {
      // Un item = un échange (examinateur + élève) → bouton « Page » entre les groupes.
      // Points : total sur le 1er item (les suivants à 0) pour coller au barème PE.
      const exchanges = splitDialogueExchanges(ensureFourDialogueExchanges(ex.support.repliques))
      const totalPts = ex.points
      return exchanges.map((repliques, i) =>
        tcfItem(
          {
            kind: 'dialogue',
            situation: i === 0 ? (ex.support.situation ?? '') : '',
            repliques,
            interlocuteur: ex.support.interlocuteur,
            bulles: true,
          },
          true,
          repliques
            .filter((r) => r.locuteur === 'eleve')
            .map((r) => r.texte)
            .join(' · '),
          i === 0 ? totalPts : 0,
        ),
      )
    }
  }
}

/** Découpe un dialogue en échanges (paire examinateur + élève, ou tour isolé). */
function splitDialogueExchanges(
  repliques: Array<{ locuteur: 'examinateur' | 'eleve'; texte: string; variantes?: string[] }>,
): Array<Array<{ locuteur: 'examinateur' | 'eleve'; texte: string; variantes?: string[] }>> {
  const out: Array<
    Array<{ locuteur: 'examinateur' | 'eleve'; texte: string; variantes?: string[] }>
  > = []
  let i = 0
  while (i < repliques.length) {
    const cur = repliques[i]!
    if (cur.locuteur === 'examinateur' && repliques[i + 1]?.locuteur === 'eleve') {
      out.push([cur, repliques[i + 1]!])
      i += 2
    } else {
      out.push([cur])
      i += 1
    }
  }
  return out
}

/** PE dialogue : exactement 4 échanges à écrire (4 répliques élève). */
function ensureFourDialogueExchanges(
  repliques: Array<{ locuteur: 'examinateur' | 'eleve'; texte: string; variantes?: string[] }>,
): Array<{ locuteur: 'examinateur' | 'eleve'; texte: string; variantes?: string[] }> {
  const exchanges = splitDialogueExchanges(repliques)
  const kept = exchanges.slice(0, 4)
  while (kept.length < 4) {
    kept.push([
      { locuteur: 'examinateur', texte: 'D’accord. Autre chose ?' },
      { locuteur: 'eleve', texte: 'Non merci, c’est tout.' },
    ])
  }
  return kept.flat()
}

/** Applique les points individuels saisis dans les paramètres. */
function effectivePoint(p: number | null | undefined): number {
  return p != null && Number.isFinite(p) ? p : 1
}

function withQuestionPoints(
  ex: TcfExercise,
  points: Array<number | null> | undefined,
): TcfExercise {
  if (!points?.length) return ex
  const next = structuredClone(ex)
  next.questions = next.questions.map((q, i) => {
    if (i >= points.length) return q
    return { ...q, points: effectivePoint(points[i]) }
  })
  // Association / objets : points par image → total sur l’item unique.
  if (
    next.type_exercice === 'association_images' ||
    next.type_exercice === 'images_a_reconnaitre'
  ) {
    const sum = points.reduce<number>((acc, p) => acc + effectivePoint(p), 0)
    if (sum > 0) next.points = sum
  }
  return next
}

function finishTcfExercise(
  ex: TcfExercise | undefined,
  config: PageConfig,
  edited: boolean,
): TcfExercise | undefined {
  if (!ex) return undefined
  if (!isGrammarListening(ex)) ex = tcfFalcExercise(ex)
  if (config.domain === TCF_CSC_DOMAIN && ex.competence === 'CE') ex = refreshCscCeSupport(ex)
  if (config.domain === 'tcf-cfr' && ex.competence === 'CE' && cfrMatchingFor(ex)) {
    return { ...ex, questions: [] }
  }
  // CE non édité : appliquer le nombre de questions choisi (ordre banque).
  const limited = !edited && ex.competence === 'CE'
    ? (config.domain === 'tcf-cfr' ? limitCfrReadingPair(ex, config.tcfQuestionCount) : undefined) ??
      limitTcfCeQuestions(ex, config.tcfQuestionCount, tcfCeDefaultQuestionCount(config.domain))
    : ex
  return withQuestionPoints(limited, config.tcfQuestionPoints)
}

/** Exercice TCF résolu pour un bloc (banque épinglée, édition libre, ou tirage). */
export function resolveTcfExercise(config: PageConfig, rng: Rng): TcfExercise | undefined {
  const niveau = tcfNiveauForConfig(config.domain, config.difficulty)
  const sameLevel = config.domain === TCF_B1_DOMAIN
  if (isTcfConsignesType(config.exerciseType) || config.exerciseType === TCF_REGLEMENT_TYPE) return undefined
  const slot = tcfSlotByTypeId[config.exerciseType]
  const legacy = slot ? undefined : tcfTypeByTypeId[config.exerciseType]
  if (!slot && !legacy) return undefined
  const competence = (slot ?? legacy)!.competence
  if (config.tcfExercise?.competence === competence && tcfExerciseAllowedAtLevel(config.tcfExercise, niveau, sameLevel)) {
    return finishTcfExercise(config.tcfExercise, config, true)
  }
  if (config.domain === TPF_DOMAIN && tpfPlacementTask(config.exerciseType)) {
    return finishTcfExercise(drawTpfPlacementExercise(config.exerciseType, rng, config.tcfBankId), config, true)
  }
  // Libre : slots épinglés ; Aléatoire (défaut) : tirage pur dans le pool tagué.
  const composeOpts = {
    audioSlots: config.tcfAudioPickMode === 'libre' ? config.tcfAudioSlots : undefined,
    questionCount: config.tcfQuestionCount,
    sameLevel,
  }
  const coSlot = tcfCoSlotNumber(config.exerciseType)
  if (coSlot === 3 && config.tcfAudioPickMode === 'libre' && config.tcfBankId) {
    const pinned = tcfExerciseById(config.tcfBankId, config.domain)
    if (isGrammarListening(pinned) && pinned.niveau === niveau) {
      const count = Math.max(1, config.tcfQuestionCount ?? pinned.questions.length)
      return finishTcfExercise({ ...pinned, questions: pinned.questions.slice(0, count) }, config, false)
    }
  }
  const coNumber = slot || composeOpts.audioSlots?.some(Boolean) ? coSlot : undefined
  // CSC / TPF CO exercice 1 (« Événement ») : 6 audios tagués `court` + 1 Q chacune.
  if (coNumber === 1) {
    const composed =
      drawSixCourtsCompose(niveau, rng, composeOpts) ??
      emptyTcfExercise(niveau, 'CO', 'six_courts', tcfExerciseId(niveau, 'CO', 1))
    return withQuestionPoints(composed, config.tcfQuestionPoints)
  }
  // CSC / TPF CO exercice 2 (« Activité ») : 3 audios tagués `moyen` + 2 Q chacune.
  if (coNumber === 2) {
    const composed =
      drawTroisMoyensCompose(niveau, rng, composeOpts) ??
      emptyTcfExercise(niveau, 'CO', 'trois_moyens', tcfExerciseId(niveau, 'CO', 2))
    return withQuestionPoints(composed, config.tcfQuestionPoints)
  }
  // CSC / TPF CO exercice 3 (« Instructions ») : 1 audio `long` + N questions (défaut 5).
  if (coNumber === 3) {
    const composed =
      drawUnLongCompose(niveau, rng, {
        ...composeOpts,
        questionCount: config.tcfQuestionCount ?? TCF_LONG_DEFAULT_QUESTIONS,
      }) ?? emptyTcfExercise(niveau, 'CO', 'complet', tcfExerciseId(niveau, 'CO', 3))
    return withQuestionPoints(composed, config.tcfQuestionPoints)
  }
  // CSC / TPF CO exercice 4 (« Situations ») : 4 audios `scenario` + 6 images (2 leurres).
  if (coNumber === 4) {
    const composed =
      drawAssociationCompose(niveau, rng, composeOpts) ??
      emptyTcfExercise(niveau, 'CO', 'association_images', tcfExerciseId(niveau, 'CO', 4))
    return withQuestionPoints(composed, config.tcfQuestionPoints)
  }
  // CSC / TPF CO exercice 5 (« Objets ») : 1 audio `objet` + 5 images Oui / Non.
  if (coNumber === 5) {
    const composed =
      drawObjetsCompose(niveau, rng, composeOpts) ??
      emptyTcfExercise(niveau, 'CO', 'images_a_reconnaitre', tcfExerciseId(niveau, 'CO', 5))
    return withQuestionPoints(composed, config.tcfQuestionPoints)
  }
  const bank = slot ? tcfSlotBank(niveau, slot, config.domain) : tcfBank(niveau, competence, legacy!.typeExercice, config.domain)
  // CE / PE tagués : pas de filtre scénario. Libre = id épinglé ; Aléatoire = tirage dans le pool tagué.
  const taggedSlot =
    competence === 'CE' || (competence === 'PE' && slot?.numero != null)
  const useScenario = !taggedSlot && Boolean(config.tcfScenario)
  const inScenario = useScenario ? bank.filter((ex) => tcfGroupId(ex) === config.tcfScenario) : bank
  const pool = inScenario.length > 0 ? inScenario : bank

  if (taggedSlot && config.tcfAudioPickMode === 'libre' && config.tcfBankId) {
    const chosen =
      pool.find((ex) => ex.id === config.tcfBankId) ?? bank.find((ex) => ex.id === config.tcfBankId)
    if (chosen) return finishTcfExercise(chosen, config, false)
  }
  if (taggedSlot && config.tcfAudioPickMode !== 'libre') {
    const source = pool.length > 0 ? pick(rng, pool) : undefined
    return finishTcfExercise(source, config, false)
  }

  const pinned = tcfExerciseById(config.tcfBankId, config.domain)
  if (pinned?.competence === competence && tcfExerciseAllowedAtLevel(pinned, niveau, sameLevel)) {
    return finishTcfExercise(pinned, config, false)
  }
  const chosen = bank.find((ex) => ex.id === config.tcfBankId)
  const source = chosen ?? (pool.length > 0 ? pick(rng, pool) : undefined)
  return finishTcfExercise(source, config, false)
}

/**
 * Bloc TPF / TCF : exercice saisi (mode libre) ou tiré de la banque du niveau.
 * Retourne null si le type n’est pas un type TPF / TCF.
 */
export function tryGenerateTcfBlock(
  config: PageConfig,
  rng: Rng,
): { instruction: string; items: MathItem[] } | null {
  const niveau = tcfNiveauForConfig(config.domain, config.difficulty)
  if (config.exerciseType === TCF_REGLEMENT_TYPE) {
    const groups = reglementExercise(rng, config.tcfReglementCount, config.tcfReglementTexts, config.tcfReglementImages)
    const reversed = Boolean(config.tcfReglementReversed)
    return {
      instruction: config.libreInstruction?.trim() || TCF_REGLEMENT_INSTRUCTION,
      items: groups.map(({ signs, descriptions }) => {
        const [left, right] = reversed ? [descriptions, signs] : [signs, descriptions]
        const answer = left.map((entry, index) => `${index + 1} → ${right.findIndex(({ id }) => id === entry.id) + 1}`).join(' · ')
        return { ...tcfItem({ kind: 'ce_reglement', signs, descriptions, reversed },
          true, answer, signs.length * (config.pointsPerQuestion ?? 1)), hideItemNumber: true }
      }),
    }
  }
  if (isTcfConsignesType(config.exerciseType)) {
    return {
      instruction: '',
      items: [tcfItem({ kind: 'informations', niveau }, false)],
    }
  }
  const slot = tcfSlotByTypeId[config.exerciseType]
  // Anciennes recettes : un type d’exercice précis au lieu d’un emplacement.
  const legacy = slot ? undefined : tcfTypeByTypeId[config.exerciseType]
  if (!slot && !legacy) return null
  const ex = resolveTcfExercise(config, rng)
  const fallbackInstruction = (slot ?? legacy)!.instruction
  if (!ex) {
    return {
      instruction: fallbackInstruction,
      items: [
        tcfItem(
          {
            kind: 'vide',
            message: `Aucun exercice « ${(slot ?? legacy)!.label} » en ${niveau} dans la banque. Saisissez-le dans le panneau ${tpfFamilyLabel(config.domain)} ou ajoutez-le dans src/tcf/content.`,
          },
          false,
        ),
      ],
    }
  }
  // Consignes CO liées au type / emplacement — jamais appliquées aux CE / PE / PO.
  const defaultCoConsigne = ex.competence === 'CO' ? tcfCoConsigneForType(ex.type_exercice) : undefined
  const typeConsigne =
    slot?.competence === 'CO' || (!slot && ex.competence === 'CO')
      ? (config.tcfExercise ? tcfCoConsigneForExercise(ex) : defaultCoConsigne) ||
        (slot?.competence === 'CO' ? tcfCoConsigneForSlot(slot.numero) : undefined)
      : undefined
  const savedConsigne = ex.consigne?.trim()
  const customConsigne = savedConsigne !== defaultCoConsigne &&
    (config.tcfExercise != null || isGrammarListening(ex) || tpfPlacementTask(config.exerciseType) ||
      (ex.competence === 'PO' && ex.niveau === 'A2-B1'))
    ? savedConsigne
    : undefined
  // PE : la situation (« Vous allez en vacances… ») est le texte élève, pas la grille.
  const peConsigne = tcfPeConsigne(ex)
  const ceCfr = config.domain === 'tcf-cfr' && ex.competence === 'CE'
  const matching = ceCfr && ex.competence === 'CE' ? cfrMatchingFor(ex) : undefined
  const readingPair = ceCfr && ex.competence === 'CE' ? cfrReadingPair(ex) : undefined
  const instruction = matching ? 'Lisez les documents.' : readingPair ? 'Lisez le document, puis répondez aux questions.' :
    peConsigne ||
    customConsigne ||
    typeConsigne ||
    tcfTypeMeta(ex.competence, ex.type_exercice)?.instruction ||
    fallbackInstruction
  let sourceItems: MathItem[]
  if (readingPair) {
    sourceItems = []
    let number = 0
    for (const { card, exercise } of readingPair) {
      sourceItems.push(tcfItem({ kind: 'support', exercise: ex, ceCfrDocument: card.number }, false))
      for (const question of exercise.questions) {
        sourceItems.push(questionItem({ ...question, enonce: cfrDocumentQuestionPrompt(question.enonce) },
          ++number, rng, config.tcfFormModes?.[sourceItems.length], ex.competence, ex.id))
      }
    }
  } else {
    sourceItems = matching ? [tcfItem({ kind: 'support', exercise: ex }, true,
      Object.entries(matching.answers).map(([letter, number]) => `${letter} → ${number}`).join(' · '), 6)]
      : tcfExerciseItems(ex, rng, config.tcfFormModes)
  }
  let items = sourceItems.map((item) => ({
    ...item,
    tcfExerciseId: ex.id,
    ...(ex.competence === 'CE' && item.tcf?.kind === 'support'
      ? { tcf: { ...item.tcf, ceTextFont: config.tcfCeTextFont, ceCfr,
          ceFormat: ceCfr || config.domain === 'tcf-csc' || config.domain === TCF_B1_DOMAIN ? config.tcfCeFormat ?? 'texte' : undefined } } : {}),
  }))
  // PE : points = total de l’exercice (un seul barème), pas par question.
  if (ex.competence === 'PE' && config.pointsPerQuestion != null) {
    const total = config.pointsPerQuestion
    let assigned = false
    items = items.map((item) => {
      if (item.noPoints) return item
      if (!assigned) {
        assigned = true
        return { ...item, points: total }
      }
      return { ...item, points: item.points === 0 ? 0 : 0 }
    })
  }
  if (ex.competence === 'PE' && items.length) {
    const last = items.length - 1
    const total = config.pointsPerQuestion ?? ex.points ?? (ex.type_exercice === 'formulaire' ? 5 : 10)
    items[last] = { ...items[last], tcfPeEvaluation: peEvaluation(ex, total, peConsigne) }
  }
  return { instruction, items }
}

/** Page 1 : informations du test (non notée). */
export function tcfConsignesPage(
  niveau: TcfNiveau,
  domain: TpfFamilyDomain = TPF_DOMAIN,
): PageConfig {
  return {
    domain,
    topic: TCF_INFO_TOPIC,
    exerciseType: TCF_CONSIGNES_TYPE,
    difficulty: tcfDifficultyFromNiveau(niveau),
    count: 1,
    columns: 1,
    pointsPerQuestion: 0,
  }
}

/** Page TPF / TCF vierge pour un emplacement donné. */
export function tcfPage(
  typeId: string,
  niveau: TcfNiveau,
  extra: Partial<PageConfig> = {},
  domain: TpfFamilyDomain = TPF_DOMAIN,
): PageConfig {
  if (typeId === TCF_REGLEMENT_TYPE) return {
    domain, topic: TCF_COMPETENCES.find(({ id }) => id === 'CE')!.topic,
    exerciseType: typeId, difficulty: tcfDifficultyFromNiveau(niveau), count: 1, columns: 1, ...extra,
  }
  const slot = tcfSlotByTypeId[typeId] ?? TCF_SLOTS[0]!
  const topic = TCF_COMPETENCES.find((c) => c.id === slot.competence)!.topic
  // CO : une question par ligne (ex. 1 inclus).
  return {
    domain,
    topic,
    exerciseType: slot.typeId,
    difficulty: tcfDifficultyFromNiveau(niveau),
    count: 1,
    columns: 1,
    ...extra,
  }
}

/** Les exemples de démonstration (`tcf-a0a1-ce-001`) ne viennent d’aucun test. */
function numberedBank(n: TcfNiveau, slot: TcfSlotMeta) {
  return tcfSlotBank(n, slot).filter((ex) => !/^tcf-[a-z0-9]+-(?:co|ce|pe|po)-\d{3}$/.test(ex.id))
}

/**
 * Dernier exercice PO (CSC / CFR), au rafraîchissement :
 * seulement les thèmes en images et les interactions.
 */
export function nextLastPoExercise(
  niveau: TcfNiveau,
  seed: number,
  avoidIds: readonly string[] = [],
): { id: string; scenario: string } | undefined {
  const slot = TCF_SLOTS.find((entry) => entry.typeId === 'tcf-po')
  if (!slot) return undefined
  const avoid = new Set(avoidIds)
  const pool = numberedBank(niveau, slot).filter(
    (ex) => ex.type_exercice === 'trois_themes' || ex.type_exercice === 'image_interaction',
  )
  if (pool.length === 0) return undefined
  const fresh = pool.filter((ex) => !avoid.has(ex.id))
  const chosen = pick(createRng(seed), fresh.length > 0 ? fresh : pool)
  return { id: chosen.id, scenario: tcfGroupId(chosen) }
}

function appendNiveauExercisePages(
  pages: PageConfig[],
  niveau: TcfNiveau,
  rng: Rng,
  domain: TpfFamilyDomain,
) {
  const page = (typeId: string, ex: TcfExercise, extra: Partial<PageConfig> = {}) =>
    tcfPage(typeId, niveau, {
      tcfBankId: ex.id,
      pointsPerQuestion: 1,
      ...(domain === TCF_B1_DOMAIN ? { tcfAudioPickMode: 'libre' } : {}),
      ...extra,
    }, domain)
  const sameLevel = domain === TCF_B1_DOMAIN
  const coMax = niveau === 'A0-A1' ? 5 : 4
  for (const slot of TCF_SLOTS.filter((s) => s.competence === 'CO' && (s.numero ?? 0) <= coMax)) {
    // Exercice 1 : composition déterministe (6 audios `court`), pas un pack banque figé.
    if (slot.numero === 1) {
      const composed = drawSixCourtsCompose(niveau, rng, { sameLevel })
      if (composed) {
        pages.push(
          tcfPage(
            slot.typeId,
            niveau,
            { tcfExercise: composed, pointsPerQuestion: 1, columns: 1 },
            domain,
          ),
        )
      }
      continue
    }
    // Exercice 2 : 3 audios `moyen` × 2 questions.
    if (slot.numero === 2) {
      const composed = drawTroisMoyensCompose(niveau, rng, { sameLevel })
      if (composed) {
        pages.push(
          tcfPage(
            slot.typeId,
            niveau,
            { tcfExercise: composed, pointsPerQuestion: 1, columns: 1 },
            domain,
          ),
        )
      }
      continue
    }
    // Exercice 3 : 1 audio `long` × N questions.
    if (slot.numero === 3) {
      const composed = drawUnLongCompose(niveau, rng, {
        questionCount: TCF_LONG_DEFAULT_QUESTIONS,
        sameLevel,
      })
      if (composed) {
        pages.push(
          tcfPage(
            slot.typeId,
            niveau,
            {
              tcfExercise: composed,
              pointsPerQuestion: 1,
              tcfQuestionCount: TCF_LONG_DEFAULT_QUESTIONS,
              columns: 1,
            },
            domain,
          ),
        )
      }
      continue
    }
    // Exercice 4 : 4 audios `scenario` + 6 images (dont 2 leurres).
    if (slot.numero === 4) {
      const composed = drawAssociationCompose(niveau, rng, { sameLevel })
      if (composed) {
        pages.push(
          tcfPage(
            slot.typeId,
            niveau,
            { tcfExercise: composed, pointsPerQuestion: 1, columns: 1 },
            domain,
          ),
        )
      }
      continue
    }
    // Exercice 5 : 1 audio `objet` + 5 images Oui / Non.
    if (slot.numero === 5) {
      const composed = drawObjetsCompose(niveau, rng)
      if (composed) {
        pages.push(
          tcfPage(
            slot.typeId,
            niveau,
            { tcfExercise: composed, pointsPerQuestion: 1, columns: 1 },
            domain,
          ),
        )
      }
      continue
    }
    const all = numberedBank(niveau, slot)
    const tagged = all.filter((ex) => /-ex\d+-/.test(ex.id))
    const pool = tagged.length > 0 ? tagged : all
    if (pool.length > 0) pages.push(page(slot.typeId, pick(rng, pool)))
  }
  for (const slot of TCF_SLOTS.filter((s) => s.competence === 'CE' && s.numero != null)) {
    if (slot.numero === 1 && domain === TCF_CSC_DOMAIN) {
      pages.push(tcfPage(TCF_REGLEMENT_TYPE, niveau, { pointsPerQuestion: 1 }, domain))
      continue
    }
    const all = numberedBank(niveau, slot)
    const tagged = all.filter((ex) => /-ex\d+-/.test(ex.id))
    const pool = tagged.length > 0 ? tagged : all
    if (pool.length > 0) pages.push(page(slot.typeId, pick(rng, pool)))
  }
  for (const slot of TCF_SLOTS.filter((s) => s.competence === 'PE' && s.numero != null)) {
    const pool = numberedBank(niveau, slot)
    if (pool.length > 0) {
      const peDefaults = tcfPeSlotDefaults(slot.typeId, niveau)
      pages.push(
        tcfPage(
          slot.typeId,
          niveau,
          {
            tcfBankId: pick(rng, pool).id,
            ...(domain === TCF_B1_DOMAIN ? { tcfAudioPickMode: 'libre' } : {}),
            pointsPerQuestion: peDefaults?.pointsPerQuestion ?? 1,
            tcfPointsDetail: peDefaults?.tcfPointsDetail,
            inlineBlankPx: peDefaults?.inlineBlankPx,
          },
          domain,
        ),
      )
    }
  }
  const poSlot = TCF_SLOTS.find((s) => s.competence === 'PO')!
  const poPool = numberedBank(niveau, poSlot)
  const poGroups = niveau === 'A2-B1'
    ? ['entretien', 'interaction', 'point-de-vue']
    : TCF_PO_GROUPS.filter(({ id }) => id !== 'interaction' && id !== 'point-de-vue').map(({ id }) => id)
  for (const group of poGroups) {
    const inGroup = poPool.filter((ex) => tcfGroupId(ex) === group)
    if (inGroup.length > 0) {
      const exercise = pick(rng, inGroup)
      pages.push(page(poSlot.typeId, exercise, niveau === 'A2-B1'
        ? { tcfScenario: group, pointsPerQuestion: exercise.points ?? 1 }
        : {}))
    }
  }
}

/**
 * Test complet tiré au hasard dans la banque du niveau : Informations,
 * CO selon le déroulé du niveau (A1 : 5 exercices, A2 : 4), 4 CE,
 * PE (formulaire, dialogue, message, e-mail),
 * PO (entretien dirigé, questions sur 3 thèmes, image et interaction).
 */
export function buildTcfRandomTestPages(
  niveau: TcfNiveau,
  seed: number,
  domain: TpfFamilyDomain = TPF_DOMAIN,
): PageConfig[] {
  const rng = createRng(seed)
  const pages: PageConfig[] = [tcfConsignesPage(niveau, domain)]
  appendNiveauExercisePages(pages, niveau, rng, domain)
  return pages
}

/** Le TPF utilise une progression dédiée. Les TCF gardent leurs tests par niveau. */
export function buildTpfFamilyTestPages(domain: string, seed: number): PageConfig[] {
  const d = canonicalTpfFamilyDomain(domain)
  if (d !== TPF_DOMAIN) {
    return buildTcfRandomTestPages(tpfNiveauxForDomain(d)[0]!, seed, d)
  }
  const rng = createRng(seed)
  return [
    tcfConsignesPage('A0-A1', TPF_DOMAIN),
    ...TPF_PLACEMENT_TASKS.map((task) => tcfPage(task.typeId, task.niveau, {
      tcfBankId: drawTpfPlacementExercise(task.typeId, rng)?.id,
      pointsPerQuestion: 'points' in task ? task.points : 1,
    }, TPF_DOMAIN)),
  ]
}
