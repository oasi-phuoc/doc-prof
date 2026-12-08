import type { Difficulty, ExerciseType, Topic } from '@/math/types'
import {
  TCF_CO_CONSIGNE_LONG,
  TCF_CO_CONSIGNE_OBJETS,
  TCF_CO_CONSIGNE_SCENARIO,
  TCF_CO_CONSIGNE_SIX_COURTS,
  TCF_CO_CONSIGNE_TROIS_MOYENS,
  tcfCoConsigneForSlot,
} from './consignes'
import type { TcfCompetence, TcfNiveau, TcfTypeExercice, TcfTypeReponse } from './types'
import { TPF_PLACEMENT_TASKS } from './tpf-placement'
import { TCF_REGLEMENT_INSTRUCTION, TCF_REGLEMENT_TYPE } from './ce-reglement'

/** TPF — Test de placement de français (tous les niveaux, y compris A2-B1). */
export const TPF_DOMAIN = 'tpf' as const
/** TCF CSC — Test de connaissance de français, niveau A0-A1. */
export const TCF_CSC_DOMAIN = 'tcf-csc' as const
/** TCF CFR — Test de connaissance de français, niveau A1-A2. */
export const TCF_CFR_DOMAIN = 'tcf-cfr' as const
/** TCF B1 — Test de connaissance de français, banque A2-B1. */
export const TCF_B1_DOMAIN = 'tcf-b1' as const

export const TPF_FAMILY_DOMAINS = [TPF_DOMAIN, TCF_CSC_DOMAIN, TCF_CFR_DOMAIN, TCF_B1_DOMAIN] as const
export type TpfFamilyDomain = (typeof TPF_FAMILY_DOMAINS)[number]

export function isTpfFamilyDomain(domain: string | undefined): domain is TpfFamilyDomain {
  return TPF_FAMILY_DOMAINS.some((member) => member === domain)
}

/** TPF et domaines TCF, plus l’ancien id `tcf`. */
export function isTcfAudioDomain(domain: string | undefined): boolean {
  return isTpfFamilyDomain(domain) || domain === 'tcf'
}

/** Ancien id `tcf` → TPF. */
export function canonicalTpfFamilyDomain(domain: string | undefined): TpfFamilyDomain {
  return isTpfFamilyDomain(domain) ? domain : TPF_DOMAIN
}

export const TPF_DOCUMENT_TITLE = 'Test de placement de français'
export const TCF_CSC_DOCUMENT_TITLE = 'Test de connaissance de français — CSC'
export const TCF_CFR_DOCUMENT_TITLE = 'Test de connaissance de français — CFR'
export const TCF_B1_DOCUMENT_TITLE = 'Test de connaissance de français — B1'

export function tpfDocumentTitle(domain: string | undefined): string {
  if (domain === TCF_CSC_DOMAIN) return TCF_CSC_DOCUMENT_TITLE
  if (domain === TCF_CFR_DOMAIN) return TCF_CFR_DOCUMENT_TITLE
  if (domain === TCF_B1_DOMAIN) return TCF_B1_DOCUMENT_TITLE
  return TPF_DOCUMENT_TITLE
}

export function tpfFamilyLabel(domain: string | undefined): string {
  if (domain === TCF_CSC_DOMAIN) return 'TCF CSC'
  if (domain === TCF_CFR_DOMAIN) return 'TCF CFR'
  if (domain === TCF_B1_DOMAIN) return 'TCF B1'
  return 'TPF'
}

/**
 * Niveaux de la banque pour ce domaine.
 * TPF : tous les niveaux. Chaque domaine TCF fixe le niveau.
 */
export function tpfNiveauxForDomain(domain: string | undefined): readonly TcfNiveau[] {
  if (domain === TCF_CSC_DOMAIN) return ['A0-A1']
  if (domain === TCF_CFR_DOMAIN) return ['A1-A2']
  if (domain === TCF_B1_DOMAIN) return ['A2-B1']
  return ['A0-A1', 'A1-A2', 'A2-B1']
}

/** @deprecated Utiliser TPF_DOMAIN. */
export const TCF_DOMAIN = TPF_DOMAIN
/** @deprecated Utiliser TPF_DOCUMENT_TITLE. */
export const TCF_DOCUMENT_TITLE = TPF_DOCUMENT_TITLE

/** Niveau TPF / TCF ↔ réglage « Niveau » existant (facile / moyen / avancé). */
export const TCF_NIVEAUX: ReadonlyArray<{ id: TcfNiveau; difficulty: Difficulty; dossier: string }> = [
  { id: 'A0-A1', difficulty: 'facile', dossier: 'a0-a1' },
  { id: 'A1-A2', difficulty: 'moyen', dossier: 'a1-a2' },
  { id: 'A2-B1', difficulty: 'avance', dossier: 'a2-b1' },
]

export function tcfNiveauFromDifficulty(difficulty: Difficulty | undefined): TcfNiveau {
  return TCF_NIVEAUX.find((n) => n.difficulty === difficulty)?.id ?? 'A0-A1'
}

export function tcfDifficultyFromNiveau(niveau: TcfNiveau): Difficulty {
  return TCF_NIVEAUX.find((n) => n.id === niveau)?.difficulty ?? 'facile'
}

/** Niveau effectif d’une page : borné aux niveaux du domaine (CSC / CFR verrouillés). */
export function tcfNiveauForConfig(
  domain: string | undefined,
  difficulty: Difficulty | undefined,
): TcfNiveau {
  const allowed = tpfNiveauxForDomain(domain)
  const fromDiff = tcfNiveauFromDifficulty(difficulty)
  return allowed.includes(fromDiff) ? fromDiff : allowed[0]!
}

export const TCF_COMPETENCES: ReadonlyArray<{ id: TcfCompetence; label: string; topic: string }> = [
  { id: 'CO', label: 'Compréhension orale (CO)', topic: 'tcf-co' },
  { id: 'CE', label: 'Compréhension écrite (CE)', topic: 'tcf-ce' },
  { id: 'PE', label: 'Production écrite (PE)', topic: 'tcf-pe' },
  { id: 'PO', label: 'Production orale (PO)', topic: 'tcf-po' },
]

export const TCF_REPONSES: ReadonlyArray<{ id: TcfTypeReponse; label: string }> = [
  { id: 'qcm_texte', label: 'QCM texte' },
  { id: 'qcm_image', label: 'QCM images' },
  { id: 'lignes', label: 'Lignes (phrase réponse)' },
]

type TcfTypeMeta = {
  /** Id du type dans le catalogue général (`exerciseTypes`). */
  typeId: string
  competence: TcfCompetence
  typeExercice: TcfTypeExercice
  label: string
  description: string
  instruction: string
  /** Types de réponse proposés (CE / CO), vide = pas de questions saisies. */
  reponses: readonly TcfTypeReponse[]
}

/** CE / CO : QCM texte d’abord (forme par défaut). */
const ALL_REPONSES = ['qcm_texte', 'qcm_image', 'lignes'] as const

export function tcfDefaultTypeReponse(competence: TcfCompetence): TcfTypeReponse {
  return competence === 'CE' || competence === 'CO' ? 'qcm_texte' : 'lignes'
}

const CE_INSTRUCTION = 'Lisez le document et répondez aux questions.'

export const TCF_TYPES: readonly TcfTypeMeta[] = [
  // —— CE ——
  {
    typeId: 'tcf-ce-sms',
    competence: 'CE',
    typeExercice: 'sms',
    label: 'Message (SMS)',
    description: 'Lire un court message et répondre aux questions.',
    instruction: CE_INSTRUCTION,
    reponses: ALL_REPONSES,
  },
  {
    typeId: 'tcf-ce-email',
    competence: 'CE',
    typeExercice: 'email',
    label: 'E-mail',
    description: 'Lire un e-mail et répondre aux questions.',
    instruction: CE_INSTRUCTION,
    reponses: ALL_REPONSES,
  },
  {
    typeId: 'tcf-ce-annonce',
    competence: 'CE',
    typeExercice: 'annonce',
    label: 'Annonce / information',
    description: 'Lire une annonce ou une information et répondre aux questions.',
    instruction: CE_INSTRUCTION,
    reponses: ALL_REPONSES,
  },
  // —— CO ——
  {
    typeId: 'tcf-co-images',
    competence: 'CO',
    typeExercice: 'images_a_reconnaitre',
    label: 'Images à reconnaître',
    description: '1 piste taguée « objet » : cocher oui / non sous chaque image.',
    instruction: TCF_CO_CONSIGNE_OBJETS,
    reponses: [],
  },
  {
    typeId: 'tcf-co-six-courts',
    competence: 'CO',
    typeExercice: 'six_courts',
    label: '6 audios courts',
    description: '6 pistes taguées « court » tirées au hasard, une question chacune (QCM texte).',
    instruction: TCF_CO_CONSIGNE_SIX_COURTS,
    reponses: ALL_REPONSES,
  },
  {
    typeId: 'tcf-co-trois-moyens',
    competence: 'CO',
    typeExercice: 'trois_moyens',
    label: '3 audios moyens',
    description: '3 pistes taguées « moyen » tirées au hasard, deux questions chacune (QCM texte).',
    instruction: TCF_CO_CONSIGNE_TROIS_MOYENS,
    reponses: ALL_REPONSES,
  },
  {
    typeId: 'tcf-co-complet',
    competence: 'CO',
    typeExercice: 'complet',
    label: 'Audio complet',
    description: '1 piste taguée « long », N questions tirées du pool (défaut 5, QCM texte).',
    instruction: TCF_CO_CONSIGNE_LONG,
    reponses: ALL_REPONSES,
  },
  {
    typeId: 'tcf-co-association',
    competence: 'CO',
    typeExercice: 'association_images',
    label: 'Conversations / situations',
    description:
      '4 audios tagués « scenario » (image liée) + 2 scènes leurres. Grille 2×3, Audio n° sous chaque image (6 × 1 pt).',
    instruction: TCF_CO_CONSIGNE_SCENARIO,
    reponses: [],
  },
  // —— PE ——
  {
    typeId: 'tcf-pe-formulaire',
    competence: 'PE',
    typeExercice: 'formulaire',
    label: 'Formulaire',
    description: 'Remplir un formulaire (champs libres).',
    instruction: 'Remplissez le formulaire.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-texte-images',
    competence: 'PE',
    typeExercice: 'texte_images',
    label: 'Texte à compléter',
    description: 'Compléter un texte à trous à l’aide de 5 images.',
    instruction: 'Complétez le texte à l’aide des images. Écrivez les mots correctement.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-image',
    competence: 'PE',
    typeExercice: 'image_question',
    label: 'Image + question',
    description: 'Regarder une image et écrire quelques mots.',
    instruction: 'Regardez l’image et répondez par écrit.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-sms',
    competence: 'PE',
    typeExercice: 'sms_reponse',
    label: 'Répondre à un SMS',
    description: 'Lire un SMS et y répondre.',
    instruction: 'Lisez le message et répondez.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-email',
    competence: 'PE',
    typeExercice: 'email_reponse',
    label: 'Répondre à un e-mail',
    description: 'Lire un e-mail et y répondre.',
    instruction: 'Lisez l’e-mail et répondez.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-question',
    competence: 'PE',
    typeExercice: 'question_texte',
    label: 'Question / texte',
    description: 'Rédiger un texte à partir d’une question.',
    instruction: 'Lisez la question et rédigez votre texte.',
    reponses: [],
  },
  {
    typeId: 'tcf-pe-dialogue',
    competence: 'PE',
    typeExercice: 'dialogue_a_completer',
    label: 'Dialogue à compléter',
    description: 'Écrire ses répliques dans un dialogue (répliques de l’interlocuteur données).',
    instruction: 'Complétez le dialogue.',
    reponses: [],
  },
  // —— PO ——
  {
    typeId: 'tcf-po-mots-theme',
    competence: 'PO',
    typeExercice: 'mots_theme',
    label: 'Mots / thème : poser des questions',
    description: 'À partir de mots ou d’un thème, poser des questions à l’examinateur·trice.',
    instruction: 'Posez des questions à partir des mots proposés.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-entretien',
    competence: 'PO',
    typeExercice: 'entretien',
    label: 'Entretien dirigé',
    description: 'Répondre aux questions de l’examinateur·trice sur soi (questions au corrigé).',
    instruction:
      'Répondez aux questions de l’examinateur. Si vous ne comprenez pas, vous pouvez demander de répéter.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-lecture-progressive',
    competence: 'PO',
    typeExercice: 'lecture_progressive',
    label: 'Lecture à voix haute',
    description: 'Un texte continu avec des phrases de niveau A1, A2 puis B1.',
    instruction: 'Lisez le texte à voix haute, du début à la fin.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-trois-themes',
    competence: 'PO',
    typeExercice: 'trois_themes',
    label: '3 thèmes en images : poser des questions',
    description: 'Trois thèmes tirés au hasard, 4 images chacun : l’élève pose des questions à l’examinateur·trice.',
    instruction: 'Vous avez 3 thèmes. Posez une question par thème. Aidez-vous avec les images.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-image-interaction',
    competence: 'PO',
    typeExercice: 'image_interaction',
    label: 'Image à décrire et interaction',
    description: 'Décrire une image, puis jouer une situation sur le même sujet (déroulement au corrigé).',
    instruction: 'Regardez l’image et décrivez-la. Ensuite, vous jouez une situation avec l’examinateur sur ce sujet.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-sequence',
    competence: 'PO',
    typeExercice: 'sequence_4_images',
    label: '4 images en séquence',
    description: 'Décrire et raconter une séquence de 4 images.',
    instruction: 'Regardez les images et racontez l’histoire.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-image',
    competence: 'PO',
    typeExercice: 'image_unique',
    label: 'Image unique',
    description: 'Décrire une image.',
    instruction: 'Regardez l’image et décrivez-la.',
    reponses: [],
  },
  {
    typeId: 'tcf-po-dialogue',
    competence: 'PO',
    typeExercice: 'dialogue',
    label: 'Dialogue',
    description: 'Jouer un dialogue (lignes pour l’élève, dialogue proposé au corrigé).',
    instruction: 'Lisez la situation et jouez le dialogue.',
    reponses: [],
  },
]

export const tcfTypeByTypeId: Readonly<Record<string, TcfTypeMeta>> = Object.fromEntries(
  TCF_TYPES.map((meta) => [meta.typeId, meta]),
)

export function isTcfType(typeId: string | undefined): boolean {
  return typeId != null && typeId in tcfTypeByTypeId
}

export function tcfTypeMeta(competence: TcfCompetence, typeExercice: TcfTypeExercice): TcfTypeMeta | undefined {
  return TCF_TYPES.find((m) => m.competence === competence && m.typeExercice === typeExercice)
}

export function tcfTypeReponses(
  competence: TcfCompetence,
  typeExercice: TcfTypeExercice,
): readonly TcfTypeReponse[] {
  const meta = tcfTypeMeta(competence, typeExercice)
  if (competence === 'CO' && meta) return ALL_REPONSES
  return meta?.reponses ?? []
}

/**
 * Emplacement du générateur : une compétence, et pour la CO le numéro
 * d’exercice annoncé dans l’audio (« Exercice 1 »…). Le contenu vient de la banque.
 */
export type TcfSlotMeta = {
  typeId: string
  competence: TcfCompetence
  numero?: number
  label: string
  description: string
  instruction: string
}

export const TCF_CO_NUMEROS = [1, 2, 3, 4, 5] as const

const legacyCoSlotNumbers: Readonly<Partial<Record<string, number>>> = {
  'tcf-co-six-courts': 1,
  'tcf-co-trois-moyens': 2,
  'tcf-co-complet': 3,
  'tcf-co-association': 4,
  'tcf-co-images': 5,
}

export function tcfCoSlotNumber(typeId: string): number | undefined {
  const slot = tcfSlotByTypeId[typeId]
  return slot?.competence === 'CO' ? slot.numero : legacyCoSlotNumbers[typeId]
}

/** CE A0-A1 (CSC) — tags : instructions, temps, espace, informations. */
const CE_A1 = [
  'Instructions',
  'S’orienter, temps',
  'S’orienter, espace',
  'S’informer',
] as const

/** CE A1-A2 (CFR). */
const CE_A2 = ['S’orienter', 'Correspondance', 'Instructions', 'S’informer'] as const
const CE_B1 = ['Comprendre des consignes', 'Lire une correspondance', 'Comparer des offres', 'Lire un article'] as const

/** CO A0-A1 (CSC / TPF) — 5 emplacements. */
const CO_A1 = ['Événement', 'Activité', 'Instructions', 'Situations', 'Objets'] as const

/** CO A1-A2 (CFR / TPF) — 4 emplacements (pas d’exercice 5). */
const CO_A2 = ['Annonces et instructions', 'Radio', 'Message', 'Discussion'] as const
const CO_B1 = ['Extraits courts', 'Extraits moyens', 'Document long', 'Situations illustrées'] as const

/** PE A0-A1 — tags : formulaire, mots-cles, dialogue, message+email. */
const PE_A1 = ['Formulaire', 'Texte à compléter', 'Dialogue', 'Message / e-mail'] as const
const PE_B1 = ['Rédiger un message', 'Raconter une expérience', 'Comparer et argumenter'] as const

export const TCF_CE_NUMEROS = [1, 2, 3, 4] as const
export const TCF_PE_NUMEROS = [1, 2, 3, 4] as const

export const TCF_SLOTS: readonly TcfSlotMeta[] = [
  ...TCF_CO_NUMEROS.map((numero) => ({
    typeId: `tcf-co-ex-${numero}`,
    competence: 'CO' as const,
    numero,
    label: CO_A1[numero - 1] ?? `Exercice ${numero}`,
    description: CO_A1[numero - 1] ?? `Compréhension orale : exercice ${numero}.`,
    instruction: tcfCoConsigneForSlot(numero) ?? 'Écoutez le document, puis répondez aux questions.',
  })),
  ...TCF_CE_NUMEROS.map((numero) => ({
    typeId: `tcf-ce-ex-${numero}`,
    competence: 'CE' as const,
    numero,
    label: CE_A1[numero - 1]!,
    description: CE_A1[numero - 1]!,
    instruction: CE_INSTRUCTION,
  })),
  ...TCF_PE_NUMEROS.map((numero) => ({
    typeId: `tcf-pe-ex-${numero}`,
    competence: 'PE' as const,
    numero,
    label: PE_A1[numero - 1]!,
    description: PE_A1[numero - 1]!,
    instruction: 'Répondez par écrit.',
  })),
  {
    typeId: 'tcf-pe',
    competence: 'PE',
    label: 'Exercices de production écrite',
    description: 'Ancien emplacement unique de production écrite.',
    instruction: 'Répondez par écrit.',
  },
  {
    typeId: 'tcf-po',
    competence: 'PO',
    label: 'Exercices de production orale',
    description: 'Tous les exercices de production orale de la banque.',
    instruction: 'Préparez-vous pour l’épreuve orale.',
  },
]

const TCF_CE_LEGACY: TcfSlotMeta = {
  typeId: 'tcf-ce',
  competence: 'CE',
  label: 'Exercices de compréhension écrite',
  description: 'Ancien emplacement unique de compréhension écrite.',
  instruction: 'Lisez le document, puis répondez aux questions.',
}

export const tcfSlotByTypeId: Readonly<Record<string, TcfSlotMeta>> = {
  ...Object.fromEntries(TCF_SLOTS.map((slot) => [slot.typeId, slot])),
  ...Object.fromEntries(TPF_PLACEMENT_TASKS.map((task) => [task.typeId, { ...task, description: task.label }])),
  [TCF_CE_LEGACY.typeId]: TCF_CE_LEGACY,
  [TCF_REGLEMENT_TYPE]: {
    typeId: TCF_REGLEMENT_TYPE, competence: 'CE', label: 'Règlement',
    description: 'Relier les panneaux du règlement de l’école aux phrases.',
    instruction: TCF_REGLEMENT_INSTRUCTION,
  },
}

/**
 * Libellé du menu Exercice (CE / CO) : nom court seul, sans « Exercice » ni numéro.
 * `undefined` = emplacement absent à ce niveau (ex. CO 5 en A1-A2 / CFR).
 */
export function tcfMenuLabel(typeId: string, niveau: TcfNiveau): string | undefined {
  const slot = tcfSlotByTypeId[typeId]
  if (!slot || slot.numero == null) return undefined
  if (slot.competence === 'CE') {
    const labels = niveau === 'A2-B1' ? CE_B1 : niveau === 'A1-A2' ? CE_A2 : CE_A1
    return labels[slot.numero - 1]
  }
  if (slot.competence === 'CO') {
    const labels = niveau === 'A2-B1' ? CO_B1 : niveau === 'A1-A2' ? CO_A2 : CO_A1
    return labels[slot.numero - 1]
  }
  if (slot.competence === 'PE') {
    return (niveau === 'A2-B1' ? PE_B1 : PE_A1)[slot.numero - 1]
  }
  return undefined
}

/** True si l’emplacement CE/CO/PE a un libellé pour ce niveau (filtre la liste déroulante). */
export function tcfSlotShownInMenu(typeId: string, niveau: TcfNiveau): boolean {
  const slot = tcfSlotByTypeId[typeId]
  if (!slot || slot.numero == null) return true
  if (slot.competence !== 'CE' && slot.competence !== 'CO' && slot.competence !== 'PE') return true
  // Ancien emplacement PE unique : masqué (remplacé par tcf-pe-ex-1…4).
  if (slot.typeId === 'tcf-pe') return false
  return tcfMenuLabel(typeId, niveau) != null
}

/** Scénarios qui regroupent les exercices de chaque compétence dans le sélecteur. */
export const TCF_SCENARIOS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'loisirs', label: 'Les loisirs' },
  { id: 'ecole', label: 'L’école' },
  { id: 'lieux-publics', label: 'Les lieux publics' },
  { id: 'magasins', label: 'Les magasins' },
  { id: 'radio', label: 'La radio' },
  { id: 'maison', label: 'La maison' },
  { id: 'vie-quotidienne', label: 'La vie quotidienne' },
  { id: 'vacances', label: 'Les vacances' },
  { id: 'travail', label: 'Le travail' },
  { id: 'sante', label: 'La santé' },
  { id: 'transports', label: 'Les transports' },
  { id: 'fetes', label: 'Les fêtes et invitations' },
  { id: 'actualite', label: 'L’actualité' },
]

export const TCF_SCENARIO_AUTRE = { id: 'autre', label: 'Autres' } as const

export function tcfScenarioLabel(id: string | undefined): string {
  return TCF_SCENARIOS.find((s) => s.id === id)?.label ?? TCF_SCENARIO_AUTRE.label
}

/** Numéro de l’exercice dans son document d’origine (`…-co-3`, `…-po-2b` → 3, 2). */
export function tcfPosition(id: string): number | undefined {
  const part = id.match(/-ex(\d+)-/)
  if (part) return Number(part[1])
  const match = id.match(/-(?:co|ce|pe|po)-(\d)[a-z]?$/)
  return match ? Number(match[1]) : undefined
}

/** Page 1 du test : informations et consignes (non notée). */
export const TCF_CONSIGNES_TYPE = 'tcf-consignes'
export const TCF_INFO_TOPIC = 'tcf-info'

export function isTcfConsignesType(typeId: string | undefined): boolean {
  return typeId === TCF_CONSIGNES_TYPE
}

/** Thèmes du catalogue général = Informations + compétences (domaine TPF ; CSC/CFR les réutilisent). */
export const TCF_TOPICS: Topic[] = [
  { id: TCF_INFO_TOPIC, label: 'Informations', domain: TPF_DOMAIN },
  ...TCF_COMPETENCES.map((c) => ({ id: c.topic, label: c.label, domain: TPF_DOMAIN })),
]

/** Types du catalogue général (page Informations + emplacements par compétence). */
export const TCF_EXERCISE_TYPES: ExerciseType[] = [
  {
    id: TCF_CONSIGNES_TYPE,
    topic: TCF_INFO_TOPIC,
    label: 'Informations du test',
    description: 'Page d’informations : les quatre compétences (CE, CO, PE, PO) et leurs points.',
    instruction: '',
    visual: 'texte',
    preferredColumns: 1,
  },
  {
    id: TCF_REGLEMENT_TYPE,
    topic: TCF_COMPETENCES.find(({ id }) => id === 'CE')!.topic,
    label: tcfSlotByTypeId[TCF_REGLEMENT_TYPE].label,
    description: tcfSlotByTypeId[TCF_REGLEMENT_TYPE].description,
    instruction: tcfSlotByTypeId[TCF_REGLEMENT_TYPE].instruction,
    visual: 'texte',
    preferredColumns: 1,
  },
  ...TCF_SLOTS.map((slot) => ({
    id: slot.typeId,
    topic: TCF_COMPETENCES.find((c) => c.id === slot.competence)!.topic,
    label: slot.label,
    description: slot.description,
    instruction: slot.instruction,
    visual: 'texte' as const,
    preferredColumns: 1,
  })),
]
