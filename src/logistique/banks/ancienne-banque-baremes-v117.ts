import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueQuestionAssessment } from '../tables'
import { reponsesNumerotees } from '../responses'
import { questionEvaluee, type CritereHistorique, type Verification } from './ancienne-banque-formats'
import { evaluerCalculHistoriqueV117 } from './ancienne-banque-calculs-evalues-v117'
import { evaluerPhotoHistoriqueV117 } from './ancienne-banque-photos-evaluees-v117'

type Bloom = LogistiqueQuestionAssessment['bloom']

// Les questions à choix ont été relues à partir de la tâche demandée dans leur consigne.
const qcmRestitution = new Set([10, 13, 107, 150, 161, 202, 235, 239, 318, 320, 323, 334, 346, 585, 591, 636, 655, 656,
  764, 768, 775, 798, 799, 847, 960])
const qcmApplication = new Set([71, 93, 162, 287, 305, 306, 307, 308, 309, 310, 311, 312, 367, 382, 395, 515, 516, 532,
  581, 583, 588, 589, 592, 769, 770, 771, 796, 801, 804, 940, 955])
const qcmAnalyse = new Set([288, 289, 562, 726, 727, 754])
const classementsAppliques = new Set([348, 374, 380, 564, 565, 614, 639, 650, 679, 681, 702, 703, 805, 888, 903, 934])
const listesAppliquees = new Set([151, 216, 946, 954])

function evaluerVerification(unit: Verification, reference: number): Verification {
  const pointsPour = (bloom: Bloom, ...criteres: CritereHistorique[]) => questionEvaluee(unit, bloom, ...criteres)
  if (unit.photoTask) return evaluerPhotoHistoriqueV117(unit, reference)
  if (unit.options?.length) {
    const bloom = qcmRestitution.has(reference) ? 'memoriser' : qcmApplication.has(reference) ? 'appliquer'
      : qcmAnalyse.has(reference) ? 'analyser' : 'comprendre'
    if (unit.choice?.kind !== 'multiple') return pointsPour(bloom, [0.5, 'la réponse exacte'])
    return { ...pointsPour(bloom, [unit.options.length / 2,
      'les options cochées à juste titre ou laissées vides à juste titre, 0,5 point chacune']),
      answer: unit.choice.correct.join('\n'), choice: { ...unit.choice, scoreEachOption: true } }
  }
  if (unit.table && !unit.table.questions) {
    const cellules = unit.table.rows.flat().filter(cell => typeof cell !== 'string').length
    if (cellules) return pointsPour(classementsAppliques.has(reference) ? 'appliquer' : 'comprendre',
      [cellules / 2, 'les cellules correctement complétées, 0,5 point par cellule'])
  }
  if (unit.gaps) return pointsPour('memoriser',
    [unit.gaps.answers.length / 2, 'les mots exacts à la bonne place, 0,5 point par blanc'])
  if (unit.visualExercise?.presentation === 'associer-photos-definitions') return pointsPour('comprendre',
    [unit.visualExercise.targets.length / 2, 'les associations correctes, 0,5 point par association'])
  if (unit.numberedAnswers) {
    const { columns } = reponsesNumerotees([...unit.numberedAnswers])
    return {
      ...pointsPour(listesAppliquees.has(reference) ? 'appliquer' : 'memoriser',
        [unit.numberedAnswers.length / 2, unit.orderedAnswers
          ? 'les éléments exacts à la bonne place, 0,5 point chacun'
          : 'les éléments exacts et distincts, 0,5 point chacun']),
      shortAnswers: columns === 2 ? true : undefined,
    }
  }
  return unit
}

export function evaluerQuestionsStructureesHistoriques(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (!unit.revision.startsWith('ancienne-banque-') || unit.assessment) return unit
    const reference = Number(unit.id.match(/-pdf-(\d+)-v\d+$/)?.[1])
    if (!reference) return unit
    if (unit.kind === 'maths') return evaluerCalculHistoriqueV117(unit, reference)
    if (unit.kind === 'verification') return evaluerVerification(unit, reference)
    return unit
  })
}
