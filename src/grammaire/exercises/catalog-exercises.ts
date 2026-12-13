import { wordVocabSubthemes, wordVocabTypes } from './word-vocab'
import {isRetiredGrammarType} from '../curriculum/retirement'
import type { ExerciseType } from '@/math/types'
import { GRAMMAIRE_THEORY_DOCS } from '../theory'
import { GRAM_EXERCISE_KINDS, gramKindById } from './kinds'
import {
  GRAM_SUBTHEMES,
  gramExerciseTypeId,
  parseGramExerciseType,
  theorySubthemeId,
} from './subthemes'
import { bankSize, lessonForType } from './bank'
import { isQuiSuisJeKind, QUI_SUIS_JE_KIND_IDS } from './qui-suis-je'
import { isNationaliteKind, NATIONALITE_KIND_IDS } from './nationalite'
import { isProvenanceKind, PROVENANCE_KIND_IDS } from './provenance'
import { isFamilleKind, FAMILLE_KIND_IDS } from './famille'
import { hasGrammarCommunication } from './communication'
import { CLOSED_QUESTION_KIND_IDS } from './closed-questions'
import { isQuestionReadingType } from './reading-types'
import { OPEN_QUESTION_KIND_IDS } from './open-questions'
import { QUEL_QUESTION_KIND_IDS } from './quel-questions'
import { GRAMMAR_CO_THEMES, grammarCoTypeId } from './co-themes'
import { GRAMMAR_NEW_PILOT_TYPES, grammarBanksForType } from '../curriculum/registry'
import { grammarCoSubthemes, hasGrammarCoTheme } from './co-bank'
import { grammarScenarioFor } from './parcours'
import { harmosSubthemes } from '../theory/harmos'

/** Sous-thèmes dérivés des fiches théorie (PDF / notions hors conjugaison listée). */
function theoryDerivedSubthemes(): Array<{
  id: string
  label: string
  topic: string
  theoryTypeIds: string[]
}> {
  const coveredTheory = new Set<string>()
  for (const s of [...GRAM_SUBTHEMES, ...harmosSubthemes]) {
    for (const t of s.theoryTypeIds) coveredTheory.add(t)
  }
  const knownIds = new Set(GRAM_SUBTHEMES.map((s) => s.id))
  const out: Array<{ id: string; label: string; topic: string; theoryTypeIds: string[] }> = []
  for (const doc of GRAMMAIRE_THEORY_DOCS) {
    if (coveredTheory.has(doc.typeId)) continue
    const sid = theorySubthemeId(doc.typeId)
    if (knownIds.has(sid)) continue
    knownIds.add(sid)
    out.push({
      id: sid,
      label: ({ c1: 'Questions fermées', c2: 'Questions ouvertes', c3: 'Questions avec quel' } as Record<string, string>)[doc.id] ?? doc.title,
      topic: doc.topic,
      theoryTypeIds: [doc.typeId],
    })
  }
  return out
}

export const ALL_GRAM_SUBTHEMES = [...GRAM_SUBTHEMES, ...harmosSubthemes, ...theoryDerivedSubthemes(), ...grammarCoSubthemes(), ...wordVocabSubthemes]

/** Ordre du menu « Sous-thème » — Se présenter. */
const SE_PRESENTER_SUBORDER = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'famille'] as const

function subthemeSortRank(topic: string, subId: string): number {
  if (topic !== 'gram-se-presenter') return 0
  const index = SE_PRESENTER_SUBORDER.indexOf(subId as (typeof SE_PRESENTER_SUBORDER)[number])
  return index === -1 ? 1000 : index
}

/** Types d’exercice (pas théorie) pour le catalogue. */
export function buildGrammairePracticeTypes(): ExerciseType[] {
  const types: ExerciseType[] = []
  const seen = new Set<string>()

  for (const sub of ALL_GRAM_SUBTHEMES) {
    const kinds =
      sub.id === 'c1'
        ? CLOSED_QUESTION_KIND_IDS.map(id => gramKindById(id)).filter(
            (kind): kind is NonNullable<typeof kind> => Boolean(kind),
          )
        : sub.id === 'c2'
          ? OPEN_QUESTION_KIND_IDS.map(id => gramKindById(id)).filter(
              (kind): kind is NonNullable<typeof kind> => Boolean(kind),
            )
          : sub.id === 'c3'
            ? QUEL_QUESTION_KIND_IDS.map(id => gramKindById(id)).filter(
                (kind): kind is NonNullable<typeof kind> => Boolean(kind),
              )
        : sub.id === 'a1'
        ? QUI_SUIS_JE_KIND_IDS.map((id) => gramKindById(id)).filter(
            (kind): kind is NonNullable<typeof kind> => Boolean(kind),
          )
        : sub.id === 'a3'
          ? NATIONALITE_KIND_IDS.map((id) => gramKindById(id)).filter(
              (kind): kind is NonNullable<typeof kind> => Boolean(kind),
            )
          : sub.id === 'a6'
            ? PROVENANCE_KIND_IDS.map((id) => gramKindById(id)).filter(
                (kind): kind is NonNullable<typeof kind> => Boolean(kind),
              )
            : sub.id === 'famille'
              ? FAMILLE_KIND_IDS.map((id) => gramKindById(id)).filter(
                  (kind): kind is NonNullable<typeof kind> => Boolean(kind),
                )
              : GRAM_EXERCISE_KINDS
    for (const kind of kinds) {
      const imported = GRAMMAR_CO_THEMES.find(theme=>theme.subId===sub.id&&hasGrammarCoTheme(theme.id))
      if (imported && (kind.id==='co-audio'||kind.id==='fam-co')) continue
      const id = gramExerciseTypeId(sub.id, kind.id)
      if (
        bankSize(id) <= 0 &&
        !grammarBanksForType(id).length &&
        !isQuestionReadingType(id) &&
        !hasGrammarCommunication(sub.id, kind.id) &&
        !(sub.id === 'a1' && isQuiSuisJeKind(kind.id)) &&
        !(sub.id === 'a3' && isNationaliteKind(kind.id)) &&
        !(sub.id === 'a6' && isProvenanceKind(kind.id)) &&
        !(sub.id === 'famille' && isFamilleKind(kind.id))
      )
        continue
      if (seen.has(id)) continue
      seen.add(id)
      const les = lessonForType(id)
      const graded=grammarBanksForType(id)[0]
      const label=graded&&['c4','d1','d2','d3','e1','e2','e3','e4','e5','e6','e7','f1','f2','f3','f4','f5','f6','f7','f8','f9','f10','f11','f12','f13','f14','description-physique','g1','g2','g3','g4','g5','g6','pc-idee','pc-avoir','pc-etre','imparfait','pqp','double-aux','pc-pronominaux','accord-pp','i1','i2','i3','i5','i6','i7','i8','i9','j1','j2','j3','futur-proche','futur-simple','futur-proche-ou-simple','futur-anterieur','hypothese-futur','j6','j7','j8','j9','j10','k1','k2','k3','k4','k5','k6','k7','k8','k9','k11','k12','k13'].includes(graded.subthemeId)?graded.label:les?.label??kind.label
      types.push({
        id,
        topic: sub.topic,
        label,
        description: `${sub.label} — ${les?.label ?? kind.description}`,
        instruction: les?.instruction ?? kind.instruction,
        visual: 'texte',
        preferredColumns: 1,
      })
    }
  }

  for (const theme of GRAMMAR_CO_THEMES) {
    if (!hasGrammarCoTheme(theme.id)) continue
    const importedType: ExerciseType = {
      id:grammarCoTypeId(theme.subId),topic:theme.topic,label:'Compréhension orale',
      description:`${theme.label} — enregistrements A1 / A2 selon les pistes disponibles.`,
      instruction:'Écoutez l’enregistrement.',visual:'texte',preferredColumns:1,
    }
    const familyWriting = theme.id==='famille' ? types.findIndex(type=>type.id==='gram-ex-famille-fam-pe') : -1
    if (familyWriting>=0) types.splice(familyWriting,0,importedType)
    else types.push(importedType)
  }
  return [...wordVocabTypes(),...types,...GRAMMAR_NEW_PILOT_TYPES].filter(type=>!isRetiredGrammarType(type.id)||grammarBanksForType(type.id).length>0)
}

export function subthemesForTopicAll(topic: string) {
  const list = ALL_GRAM_SUBTHEMES.filter((s) => s.topic === topic)
  if (topic !== 'gram-se-presenter') return list
  return [...list].sort(
    (a, b) =>
      subthemeSortRank(topic, a.id) - subthemeSortRank(topic, b.id) ||
      a.label.localeCompare(b.label, 'fr'),
  )
}

export function resolveGramSubthemeAll(topic: string, exerciseType: string) {
  const list = subthemesForTopicAll(topic)
  if (!list.length) return undefined
  const scenario = grammarScenarioFor(exerciseType)
  if (scenario) return list.find(sub => sub.id === scenario.subthemeId)
  const graded=grammarBanksForType(exerciseType)[0]
  if(graded)return list.find(s=>s.id===graded.subthemeId)??ALL_GRAM_SUBTHEMES.find(s=>s.id===graded.subthemeId)
  const parsed = parseGramExerciseType(exerciseType)
  if (parsed) {
    return (
      list.find((s) => s.id === parsed.subId) ??
      ALL_GRAM_SUBTHEMES.find((s) => s.id === parsed.subId)
    )
  }
  if (exerciseType.endsWith('-theorie')) {
    const hit =
      list.find((s) => s.theoryTypeIds.includes(exerciseType)) ??
      ALL_GRAM_SUBTHEMES.find((s) => s.theoryTypeIds.includes(exerciseType))
    if (hit) return hit
  }
  return list[0]
}

export function linkedGrammarTheoryIds(topic: string, exerciseType: string): readonly string[] {
  const subtheme = resolveGramSubthemeAll(topic, exerciseType)
  return subtheme?.topic === topic ? subtheme.theoryTypeIds : []
}
