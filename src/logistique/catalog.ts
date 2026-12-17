import type { ExerciseBlock, ExerciseType, LogistiquePhotoPresentation, LogistiquePresentation, LogistiqueQuestionImage, Topic } from '@/math/types'
import { validWorkshopOptions } from './atelier'
import curriculum from './curriculum.generated.json'
import { distributionCurriculum } from './distribution-curriculum'
import { validLogistiqueGaps } from './gaps'
import { validLogistiqueChoice } from './choices'
import { validLogistiqueMatching } from './matching'
import { isLogistiqueTablePresentation, logistiqueCasePoints, validLogistiqueExerciseTable, type LogistiqueDocumentQuestion } from './tables'
import { isLogistiqueStoryQuestion, logistiqueStorySelectionCompatible, validLogistiqueAssessment, validLogistiqueEvaluation } from './evaluation'
import { validLogistiqueWording } from './wording'
import { validLogistiqueResponseLines } from './responses'
import { isLogistiqueVisualPresentation, logistiqueVisualAnswers, validLogistiqueVisualExercise } from './visual-exercises'
import { validLibreRaster } from '../fiches/libre-metadata'
import { LOGISTIQUE_MAX_QUESTION_IMAGES } from './question-images'

import { LOGISTIQUE_BANKS, LOGISTIQUE_EVALUATION_DOMAIN } from './domains'

export type LogistiqueBankDomain = (typeof LOGISTIQUE_BANKS)[number]['id']
export type LogistiqueDomain = LogistiqueBankDomain | typeof LOGISTIQUE_EVALUATION_DOMAIN
export type LogistiqueDiploma = (typeof LOGISTIQUE_BANKS)[number]['diploma']

// Les publications archivées contiennent encore les deux anciennes vues résumées.
export function normalizeLogistiqueTheory<T extends ExerciseBlock>(block: T): T {
  const view = block.logistiqueTheoryView
  if (view !== 'resume' && view !== 'resume-distribution') return block
  return { ...block, logistiqueTheoryView: view === 'resume' ? 'complet' : 'option-distribution' }
}

export const logistiqueTheoryOptions = ['option-stockage', 'falc-stockage', 'option-distribution', 'resume-distribution'] as const
export type LogistiqueTheoryOption = (typeof logistiqueTheoryOptions)[number]

export const logistiqueTheoryOptionLabels: Record<LogistiqueTheoryOption, string> = {
  'option-stockage': 'Option Stockage',
  'falc-stockage': 'FALC Stockage',
  'option-distribution': 'Option Distribution',
  'resume-distribution': 'Résumé Distribution',
}

export function isLogistiqueTheoryOption(value: unknown): value is LogistiqueTheoryOption {
  return logistiqueTheoryOptions.some((option) => option === value)
}

const kinds = [
  { id: 'objectifs-apercu', label: 'Objectifs et aperçu', instruction: '' },
  { id: 'theorie', label: 'Théorie', instruction: '' },
  { id: 'atelier', label: 'Atelier pratique', instruction: '' },
  { id: 'maths', label: 'Mathématiques', instruction: 'Écrivez votre calcul et formulez votre réponse.' },
  { id: 'verification', label: 'Vérification des connaissances', instruction: 'Répondez aux questions.' },
  { id: 'situation', label: 'Mises en situation', instruction: 'Lisez les situations et justifiez vos réponses.' },
  { id: 'glossaire', label: 'Glossaires', instruction: '' },
] as const

export type LogistiqueKind = (typeof kinds)[number]['id']
export type LogistiqueType = ExerciseType & {
  domain: LogistiqueBankDomain
  diploma: LogistiqueDiploma
  module: string
  kind: LogistiqueKind
  defaultPresentation?: LogistiquePresentation
}

function prefix(diploma: LogistiqueDiploma) {
  return `log-${diploma.toLowerCase()}`
}

const distributionModules = distributionCurriculum.map(({ code, title }) => ({
  code, title: `Option Distribution — ${title}`, theme: '600', year: { CFC: 3, AFP: null }, distributionOption: true,
}))
const curriculumModules = [...curriculum.modules, ...distributionModules].sort((a, b) => a.code.localeCompare(b.code))

const subthemes = LOGISTIQUE_BANKS.flatMap(({ id: domain, diploma }) =>
  curriculumModules.flatMap((module) => {
    const { code, title, theme, year } = module
    return year[diploma] == null ? [] : [{
      domain,
      diploma,
      code,
      id: `${prefix(diploma)}-sub-${code}`,
      topic: `${prefix(diploma)}-theme-${theme}`,
      label: `${code} — ${title}`,
      year: year[diploma],
      distributionOption: 'distributionOption' in module && module.distributionOption === true,
    }]
  }),
)

export const logistiqueTopics: Topic[] = LOGISTIQUE_BANKS.flatMap(({ id: domain, diploma }) =>
  curriculum.themes.flatMap(({ code, title }) => {
    const id = `${prefix(diploma)}-theme-${code}`
    return subthemes.some((entry) => entry.topic === id) ? [{ domain, id, label: `${code} — ${title}` }] : []
  }),
)

function supportsKind(module: { distributionOption: boolean }, kind: LogistiqueKind) {
  return !module.distributionOption || kind === 'atelier' || kind === 'theorie' || kind === 'situation'
}

export const logistiqueTypes: LogistiqueType[] = subthemes.flatMap((subtheme) =>
  kinds.filter(({ id }) => supportsKind(subtheme, id)).map((kind) => ({
  domain: subtheme.domain,
  diploma: subtheme.diploma,
  module: subtheme.code,
  kind: kind.id,
  ...(subtheme.distributionOption && kind.id === 'situation' ? { defaultPresentation: 'plan-3d' as const } : {}),
  id: `${prefix(subtheme.diploma)}-${subtheme.code}-${kind.id}`,
  topic: subtheme.topic,
  label: kind.label,
  description: subtheme.label,
  instruction: kind.instruction,
  visual: 'texte',
  preferredColumns: 1,
})))

const typesById = new Map(logistiqueTypes.map((type) => [type.id, type]))

export function isLogistiqueDomain(domain: unknown): domain is LogistiqueDomain {
  return domain === LOGISTIQUE_EVALUATION_DOMAIN || LOGISTIQUE_BANKS.some(({ id }) => id === domain)
}

export function logistiqueType(typeId: string) {
  return typesById.get(typeId)
}

export function logistiqueTypeForDomain(typeId: string, domain: unknown) {
  const type = logistiqueType(typeId)
  if (!type) return undefined
  return (domain === LOGISTIQUE_EVALUATION_DOMAIN ? !isLogistiqueReferenceType(type.id) : type.domain === domain)
    ? type : undefined
}

export function logistiqueEvaluationType(diploma: LogistiqueDiploma, previousType: string) {
  const previous = logistiqueType(previousType)
  const kind = previous && !isLogistiqueReferenceType(previousType) ? previous.kind : 'maths'
  const sameModule = previous && typesById.get(`${prefix(diploma)}-${previous.module}-${kind}`)
  return sameModule ?? logistiqueTypes.find((type) => type.diploma === diploma && type.kind === 'maths')!
}

export function logistiqueSubthemes(topic: string) {
  return subthemes.filter((subtheme) => subtheme.topic === topic)
}

export function logistiqueModules(domain: LogistiqueDomain) {
  return subthemes.filter((entry) => entry.domain === domain)
}

export function logistiqueTypeForSubtheme(subthemeId: string, previousType: string) {
  const subtheme = subthemes.find(({ id }) => id === subthemeId)
  if (!subtheme) return undefined
  const previousKind = logistiqueType(previousType)?.kind ?? kinds[0].id
  const kind = supportsKind(subtheme, previousKind) ? previousKind : 'theorie'
  return typesById.get(`${prefix(subtheme.diploma)}-${subtheme.code}-${kind}`)
}

export function logistiqueTypeChoices(topic: string, typeId: string) {
  const active = logistiqueType(typeId)
  const code = active?.topic === topic ? active.module : logistiqueSubthemes(topic)[0]?.code
  return logistiqueTypes.filter((type) => type.topic === topic && type.module === code)
}

export function isLogistiqueReferenceType(typeId: string) {
  const kind = logistiqueType(typeId)?.kind
  return kind === 'atelier' || kind === 'objectifs-apercu' || kind === 'theorie' || kind === 'glossaire'
}

export function logistiqueModulesForKind(type: Pick<LogistiqueType, 'domain' | 'kind'>) {
  return logistiqueModules(type.domain).filter((module) => supportsKind(module, type.kind))
}

export function validLogistiqueSelection(type: LogistiqueType, selection: unknown): boolean {
  if (selection === undefined) return true
  if (!selection || typeof selection !== 'object' || Array.isArray(selection) ||
      isLogistiqueReferenceType(type.id) || !('modules' in selection) || !Array.isArray(selection.modules)) return false
  const allowed = new Set(logistiqueModulesForKind(type).map(({ code }) => code))
  const modules = selection.modules
  if (modules.length > allowed.size || new Set(modules).size !== modules.length ||
      !modules.every((module) => typeof module === 'string' && allowed.has(module))) return false
  if (!('quantities' in selection) || selection.quantities === undefined) return true
  const quantities = selection.quantities
  if (!quantities || typeof quantities !== 'object' || Array.isArray(quantities)) return false
  return Object.keys(quantities).length === modules.length &&
    Object.entries(quantities).every(([code, quantity]) =>
      modules.includes(code) && typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity >= 1)
}

export function validLogistiqueGapMode(type: LogistiqueType, mode: unknown): boolean {
  return mode === undefined || (type.kind === 'verification' && (mode === 'sans-liste' || mode === 'avec-liste'))
}

export function logistiquePresentationFor(block: Pick<ExerciseBlock, 'exerciseType' | 'logistiquePresentation' | 'logistiqueGapMode'>) {
  return block.logistiquePresentation ?? block.logistiqueGapMode ?? logistiqueType(block.exerciseType)?.defaultPresentation
}

export const logistiquePresentationLabels = {
  qcm: 'QCM à réponse unique',
  'qcm-multiple': 'QCM à réponses multiples',
  'vrai-faux': 'Vrai ou faux',
  'associer-textes': 'Associations de termes et définitions',
  'lignes-simples': 'Lignes simples',
  'lignes-numerotees': 'Lignes numérotées',
  'sans-liste': 'Texte à trous sans liste',
  'avec-liste': 'Texte à trous avec liste',
  'tableau-donnees': 'Tableau de données à compléter',
  'tableau-dates': 'Tableau de dates à compléter',
  'tableau-comparaison': 'Tableau de comparaison',
  'tableau-classement': 'Classement par catégorie',
  'tableau-ordre': 'Ordre des étapes',
  'lire-document': 'Lecture de document professionnel',
  'corriger-erreurs': 'Repérage et correction d’erreurs',
  'frise-chronologique': 'Frise chronologique à compléter',
  'justifier-decision': 'Décision à justifier',
  'processus-a-completer': 'Processus à compléter',
  'lire-graphique': 'Lecture de graphique',
  'completer-graphique': 'Graphique à compléter',
  'identifier-photo': 'Identification sur photo',
  'decrire-photo': 'Description d’une photo',
  'associer-photos-termes': 'Association de photos et de termes',
  'associer-photos-definitions': 'Association de photos et de définitions',
  'classer-photos': 'Classement de photos',
  'qcm-photos': 'QCM à choix illustrés',
  'cas-mixte': 'Cas mixte',
  'plan-3d': 'Plans 3D',
} as const satisfies Record<LogistiquePresentation, string>

export function isLogistiquePhotoPresentation(value: unknown): value is LogistiquePhotoPresentation {
  return value === 'identifier-photo' || value === 'decrire-photo'
}

export function validLogistiquePresentation(type: LogistiqueType, presentation: unknown): boolean {
  if (presentation === 'cas-mixte' || presentation === 'plan-3d') return type.kind === 'situation'
  if (isLogistiquePhotoPresentation(presentation) || isLogistiqueVisualPresentation(presentation)) return type.kind === 'verification'
  if (isLogistiqueTablePresentation(presentation)) return type.kind === 'verification' || type.kind === 'situation' ||
    (type.kind === 'maths' && (presentation === 'tableau-donnees' || presentation === 'tableau-dates'))
  if (presentation === 'qcm' || presentation === 'qcm-multiple' || presentation === 'vrai-faux' ||
      presentation === 'lignes-simples' || presentation === 'lignes-numerotees' || presentation === 'associer-textes') {
    return type.kind === 'verification'
  }
  return validLogistiqueGapMode(type, presentation)
}

export function validLogistiqueFormatSelection(type: LogistiqueType, selection: unknown): boolean {
  if (!Array.isArray(selection) && selection !== 'tous') return validLogistiquePresentation(type, selection)
  return !isLogistiqueReferenceType(type.id) && (selection === 'tous' || (
    selection.length > 0 && selection.length <= Object.keys(logistiquePresentationLabels).length &&
    new Set(selection).size === selection.length && selection.every((format) =>
      typeof format === 'string' && validLogistiquePresentation(type, format))
  ))
}

export function logistiquePhotoPath(src: unknown, diploma?: LogistiqueDiploma): src is string {
  if (typeof src !== 'string') return false
  const path = /^\/assets\/logistique\/\d{3}\/\d{3}\/(commun|afp|cfc)\/[a-z0-9-]+-photo-v\d+\.webp$/.exec(src)
  return Boolean(path && (!diploma || path[1] === 'commun' || path[1] === diploma.toLowerCase()))
}

export function logistiqueVisualPath(src: unknown, diploma?: LogistiqueDiploma): src is string {
  return logistiquePhotoPath(src, diploma) ||
    (typeof src === 'string' && (
      /^\/assets\/logistique\/\d{3}\/\d{3}\/commun\/[a-z0-9-]+-(?:schema|exemple)-v\d+\.webp$/.test(src) ||
      /^\/assets\/logistique\/\d{3}\/\d{3}\/glossaire\/[a-z0-9-]+-photo-v\d+\.webp$/.test(src) ||
      /^\/assets\/logistique\/100\/105\/commun\/log-105-ghs-0[1-9]-pictogramme-v001\.webp$/.test(src)
    ))
}

function validLogistiqueQuestionImage(image: unknown, diploma: LogistiqueDiploma): image is LogistiqueQuestionImage {
  if (!image || typeof image !== 'object' || Array.isArray(image)) return false
  const { src, alt, caption, placement, visibility, width } = image as Partial<LogistiqueQuestionImage>
  return (logistiqueVisualPath(src, diploma) || validLibreRaster(src)) &&
    typeof alt === 'string' && alt.length <= 180 &&
    typeof caption === 'string' && caption.length <= 160 &&
    (width === 100 || width === 140 || width === 180) &&
    (placement === 'avant' || placement === 'apres' || placement === 'droite') &&
    (visibility === 'both' || visibility === 'answers')
}

type CataloguePage = {
  domain?: unknown
  exerciseType?: unknown
  topic?: unknown
  extraBlocks?: unknown
}

export function validLogistiqueCataloguePages(pages: readonly CataloguePage[]): boolean {
  const domain = pages.find((page) => isLogistiqueDomain(page.domain))?.domain
  if (!domain) return true
  const firstExerciseType = pages[0]?.exerciseType
  if (typeof firstExerciseType !== 'string') return false
  const firstType = logistiqueTypeForDomain(firstExerciseType, domain)
  if (!firstType) return false
  const validBlock = (block: unknown) => {
    if (!block || typeof block !== 'object' || !('exerciseType' in block) || !('topic' in block)) return false
    const type = typeof block.exerciseType === 'string' ? logistiqueTypeForDomain(block.exerciseType, domain) : undefined
    const workshop = 'logistiqueWorkshop' in block ? block.logistiqueWorkshop : undefined
    const view = 'logistiqueTheoryView' in block ? block.logistiqueTheoryView : undefined
    const selection = 'logistiqueSelection' in block ? block.logistiqueSelection : undefined
    const gapMode = 'logistiqueGapMode' in block ? block.logistiqueGapMode : undefined
    const presentation = 'logistiquePresentation' in block ? block.logistiquePresentation : undefined
    const evaluation = 'logistiqueEvaluation' in block ? block.logistiqueEvaluation : undefined
    const wordingMode = 'logistiqueWordingMode' in block ? block.logistiqueWordingMode : undefined
    const leftItems = 'libreItems' in block && Array.isArray(block.libreItems) ? block.libreItems : []
    const right = 'a5RightLibre' in block ? block.a5RightLibre : undefined
    const items = right && typeof right === 'object' && 'items' in right && Array.isArray(right.items)
      ? [...leftItems, ...right.items] : leftItems
    return type?.diploma === firstType.diploma && type.topic === block.topic &&
      (workshop === undefined || (type.kind === 'atelier' && validWorkshopOptions(workshop))) &&
      (type.kind !== 'atelier' || items.length === 0) &&
      validLogistiqueSelection(type, selection) &&
      validLogistiqueGapMode(type, gapMode) &&
      validLogistiqueFormatSelection(type, presentation) &&
      (wordingMode === undefined || (!isLogistiqueReferenceType(type.id) && (wordingMode === 'normal' || wordingMode === 'falc'))) &&
      (gapMode === undefined || presentation === undefined) &&
      (evaluation === undefined || (!isLogistiqueReferenceType(type.id) && validLogistiqueEvaluation(evaluation) &&
        (evaluation.mode !== 'histoire' || (type.kind === 'maths' && gapMode === undefined && presentation === undefined &&
          logistiqueStorySelectionCompatible(
            (selection as ExerciseBlock['logistiqueSelection'])?.modules ?? [type.module],
            (selection as ExerciseBlock['logistiqueSelection'])?.quantities, evaluation.story))))) &&
      items.every((item) =>
        (item?.logistiqueWording === undefined || (!isLogistiqueReferenceType(type.id) && validLogistiqueWording(item.logistiqueWording))) &&
        (item?.logistiqueAssessment === undefined || (!isLogistiqueReferenceType(type.id) &&
          validLogistiqueAssessment(item.logistiqueAssessment))) &&
        (item?.logistiqueNarrative === undefined || (!isLogistiqueReferenceType(type.id) &&
          typeof item.logistiqueNarrative === 'string' && item.logistiqueNarrative.length <= 1100)) &&
        (item?.logistiqueLocalModule === undefined || (!isLogistiqueReferenceType(type.id) &&
          !item.logistiqueSource && typeof item.libreId === 'string' &&
          typeof item.prompt === 'string' && typeof item.answer === 'string' &&
          (item.layout === 'text' || (type.kind === 'verification' && item.layout === 'vocab-match' && item.logistiqueMatching === true) ||
            (type.kind !== 'maths' && item.layout === 'select' &&
            Array.isArray(item.options) && item.options.length >= 2 && item.options.length <= 12 &&
            item.options.every((option: unknown) => typeof option === 'string'))) &&
          subthemes.some(({ code, diploma }) =>
            code === item.logistiqueLocalModule && diploma === type.diploma))) &&
        (item?.logistiqueImage === undefined || validLogistiqueQuestionImage(item.logistiqueImage, type.diploma)) &&
        (item?.logistiqueAdditionalImages === undefined || (!isLogistiqueReferenceType(type.id) &&
          item.logistiqueImage !== undefined && Array.isArray(item.logistiqueAdditionalImages) &&
          item.logistiqueAdditionalImages.length < LOGISTIQUE_MAX_QUESTION_IMAGES &&
          item.logistiqueAdditionalImages.every((image: unknown) => validLogistiqueQuestionImage(image, type.diploma)))) &&
        (item?.logistiquePhotoPresentation === undefined || (type.kind === 'verification' && item.layout === 'text' &&
          isLogistiquePhotoPresentation(item.logistiquePhotoPresentation) && !item.logistiqueGaps && !item.logistiqueTable && !item.options &&
          item.logistiqueImage?.visibility === 'both' && Boolean(item.logistiqueImage.alt.trim()))) &&
        (item?.logistiqueVisualExercise === undefined || (type.kind === 'verification' && item.layout === 'text' &&
          !item.logistiqueGaps && !item.logistiqueTable && !item.logistiqueResponseLines && !item.options &&
          validLogistiqueVisualExercise(item.logistiqueVisualExercise, (src) => logistiqueVisualPath(src, type.diploma)) &&
          item.answer === logistiqueVisualAnswers(item.logistiqueVisualExercise))) &&
        (item?.logistiqueChoice === undefined || (type.kind === 'verification' && validLogistiqueChoice(item))) &&
        (item?.logistiqueMatching === undefined || (type.kind === 'verification' && validLogistiqueMatching(item))) &&
        (item?.logistiqueResponseLines === undefined || ((type.kind === 'verification' ||
          isLogistiqueStoryQuestion(item.logistiqueSource?.revision)) && item.layout === 'text' &&
          !item.logistiqueGaps && !item.logistiqueTable && validLogistiqueResponseLines(item.logistiqueResponseLines))) &&
        (item?.logistiqueTable === undefined || (
          !item.logistiqueGaps && validLogistiqueExerciseTable(item.logistiqueTable) &&
          item.logistiqueTable.questions?.every(({ images }: LogistiqueDocumentQuestion) => images === undefined || (Array.isArray(images) &&
            images.length <= LOGISTIQUE_MAX_QUESTION_IMAGES && images.every((image) => validLogistiqueQuestionImage(image, type.diploma)))) !== false &&
          validLogistiquePresentation(type, item.logistiqueTable.presentation) &&
          (logistiqueCasePoints(item.logistiqueTable) === undefined || item.points === logistiqueCasePoints(item.logistiqueTable)))) &&
        (item?.logistiqueGaps === undefined || (type.kind === 'verification' && validLogistiqueGaps(item.prompt, item.logistiqueGaps)))) &&
      (view === undefined || (type.kind === 'theorie' && (
        view === 'complet' || view === 'resume' || view === 'falc' ||
        (isLogistiqueTheoryOption(view) && type.diploma === 'CFC')
      )))
  }
  return pages.every((page) => page.domain === domain && validBlock(page) &&
    (page.extraBlocks === undefined || (Array.isArray(page.extraBlocks) && page.extraBlocks.every(validBlock))))
}
