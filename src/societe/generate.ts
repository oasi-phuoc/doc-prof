import type { GrammarTheoryBlock } from '@/francais/grammar-theory'
import { studyExamples, studyLessonItems, studyParagraph, studyPictures, studyWords } from '@/francais/study-lesson'
import type { StudyTheoryRole } from '@/francais/theory-study'
import type { Rng } from '@/math/rng'
import type { MathItem, PageConfig } from '@/math/types'
import { completionFicheItems } from '@/grammaire/exercises/completion-fiche'
import { CANTONS, CARTE_ACTIVITES, GALERIES_ATLAS, LISTE_CANTONS_ID, imageVue } from './atlas'
import { SOCIETE_KINDS } from './catalog'
import { societeCommunicationItems } from './communication'
import { societeSelectedSupport, societeSupportWithEdits } from './communication-bank'
import { normalizeSocieteBlock } from './legacy'
import { SOCIETE_UNITS } from './parcours'
import { theoriesIllustrees } from './parcours/theorie-illustree'
import { atlasTheorySummaries, societyTheorySummaries } from './parcours/theory-summaries'
import { isSocieteType, type SocieteSupport, type SocieteUnite } from './types'
import { societeVocabItems } from './vocabulaire'

const units = new Map(SOCIETE_UNITS.map((unit) => [unit.id, unit]))

function theory(block: GrammarTheoryBlock, studyTheoryRole?: StudyTheoryRole): MathItem {
  return { layout: 'theory', answer: '', noPoints: true, theoryBlock: block, grammarTheoryFalc: true, studyTheoryRole }
}

function theoryItems(unit: SocieteUnite): MathItem[] {
  const lecon = theoriesIllustrees[unit.id]
  const contexte = unit.image ? [unit.image, ...lecon.contexte] : lecon.contexte
  const summary = societyTheorySummaries[unit.id] ?? unit.explication.at(-1) ?? unit.objectif
  return studyLessonItems(unit.titre, [
    { role: 'objective', blocks: [studyParagraph(unit.objectif)] },
    { role: 'words', blocks: [studyWords(unit.lexique.slice(0, 2))] },
    { role: 'discovery', blocks: [studyParagraph(unit.situation), ...studyPictures(unit.titre, contexte)] },
    { role: 'rule', blocks: [studyExamples(unit.explication)], newPage: true },
    { role: 'example', blocks: studyPictures('Exemple', lecon.exemple) },
    { role: 'practice', blocks: [{ kind: 'practice', instruction: '', items: [{ prompt: lecon.essai, answer: lecon.reponse, explanation: '' }] }] },
    { role: 'summary', blocks: [studyParagraph(summary)] },
  ])
}

function support(item: SocieteSupport): MathItem {
  return {
    layout: 'societe-support',
    answer: '',
    noPoints: true,
    hideItemNumber: true,
    societeSupport: item,
    audioSrc: item.kind === 'ecoute' ? item.audioSrc : undefined,
  }
}

function atlasBlock(exerciseType: string, config: PageConfig, rng: Rng): { instruction: string; items: MathItem[] } | undefined {
  const carte = CARTE_ACTIVITES.find((candidate) => candidate.id === exerciseType)
  if (carte) {
    const presentation = config.completionPresentation === 'gap' ? 'Complète les phrases.' : 'Choisis une réponse par phrase.'
    return {
      instruction: carte.questions.length ? `${carte.consigne} ${presentation}` : carte.consigne,
      items: [
        support({ kind: 'document', titre: carte.label, lignes: [], image: carte.image, correction: carte.correction }),
        ...completionFicheItems(carte.questions, config, 'src/societe/atlas.ts', rng),
      ],
    }
  }

  const summary = atlasTheorySummaries[exerciseType]
  if (exerciseType === LISTE_CANTONS_ID) {
    const items = [0, 7, 14, 20].flatMap((start, pageIndex) => {
      const cantons = CANTONS.slice(start, pageIndex < 2 ? start + 7 : start + 6)
      return [
        theory({ kind: 'heading', text: 'Cantons et chefs-lieux' }),
        ...(pageIndex === 0 ? [
          theory({ kind: 'paragraph', text: 'Les six anciens demi-cantons font partie des 26 cantons.' }),
        ] : []),
        { ...support({ kind: 'cantons', cantons }), grammarTheoryFalc: true, theoryPageBreakAfter: pageIndex < 3 },
      ]
    })
    if (summary) items.push(theory(studyParagraph(summary), 'summary'))
    return { instruction: 'Cantons et chefs-lieux', items }
  }

  const galerie = GALERIES_ATLAS.find((candidate) => candidate.id === exerciseType)
  if (!galerie) return undefined
  const items: MathItem[] = []
  const legendes = new Map(CANTONS.map((canton) => [canton.vue, `${canton.nom} · ${canton.sigle}`]))
  for (let index = 0; index < galerie.vues.length; index += 2) {
    if (index % 6 === 0) {
      items.push(theory({ kind: 'heading', text: galerie.label }))
    }
    const cells = galerie.vues.slice(index, index + 2).map((vue) => {
      const image = imageVue(vue)
      return { ...image, description: legendes.get(image.src) }
    })
    items.push({
      ...theory({ kind: 'image-row', label: galerie.label, cells }),
      theoryPageBreakAfter: index % 6 === 4 && index + 2 < galerie.vues.length,
    })
  }
  if (summary) items.push(theory(studyParagraph(summary), 'summary'))
  return { instruction: galerie.label, items }
}

export function societeExerciseForType(typeId: string, supportId?: string) {
  return societeSelectedSupport(typeId, supportId)?.exercise
}

export function tryGenerateSocieteBlock(config: PageConfig, rng: Rng): { instruction: string; items: MathItem[] } | null {
  if (!isSocieteType(config.exerciseType)) return null
  const { exerciseType } = normalizeSocieteBlock(config)
  const atlas = atlasBlock(exerciseType, config, rng)
  if (atlas) return atlas
  const match = /^societe-(.+)-(theorie|lexique|ce|co|po|pe)$/.exec(exerciseType)
  if (!match) return null
  const [, id, kind] = match
  const unit = units.get(id)
  const type = SOCIETE_KINDS.find(([candidate]) => candidate === kind)
  if (!unit || !type) return null
  let instruction = kind === 'theorie' ? unit.titre : type[2]
  let items: MathItem[]
  switch (kind) {
    case 'theorie':
      items = theoryItems(unit)
      break
    case 'lexique': {
      const recall = config.grammarVocabRecall === true
      return {
        instruction: recall ? 'Retrouvez chaque mot à l’aide de sa définition ou de son image.' : instruction,
        items: societeVocabItems(unit, recall),
      }
    }
    case 'ce':
    case 'co':
    case 'po':
    case 'pe': {
      const selected = societeSelectedSupport(exerciseType, config.societeSupportId)
      if (!selected) return null
      const { exercise: source, statements } = selected
      const edited = config.tcfExercise
      const exercise = societeSupportWithEdits(source, edited)
      const currentStatements = statements?.length
        ? (!edited || exercise === edited ? config.societeCoStatements ?? statements : statements) : undefined
      if (currentStatements && config.grammarCoFormat === 'true-false') {
        instruction = 'Écoutez l’enregistrement. Pour chaque phrase, cochez Vrai ou Faux.'
      }
      instruction = exercise.consigne ?? instruction
      items = societeCommunicationItems(unit, exercise, config, rng, currentStatements)
      break
    }
    default:
      return null
  }
  return { instruction, items }
}
