import { objectives } from '@/fle/entrainement/plan'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { individualVocabulary, selectedWords } from '@/fle/dossier/worksheet'
import { Reglages, WordEditor } from '@/fle/dossier/Reglages'
import { chapter, dossierActivity, unitFor, unitTitles, vocabulary as defaultWords, type Options } from '@/fle/dossier/parcours'
import { EncounterFields, RowFields } from '@/fle/enchante/EncounterFields'
import { lessonBank, exerciseOf, type Draw } from '@/fle/enchante/bank'
import { randomSeed } from '@/math/rng'
import { lazy, Suspense, useState } from 'react'
import { fleActivity, fleTypes, type FleActivity } from '@/fle/catalog'
import { lessonActivities, fleTypeDefaults } from '@/fle/curriculum'
import { lessonSupplements, supplementDefaults } from '@/fle/grammar'
import { vocabularySection, isVocabularyPage, hasVocabulary } from '@/fle/vocabulaire'
import { fleResources } from '@/fle/generate'
import { listeningTracks } from '@/grammaire/theory/fle/banks'
import type { ExerciseBlock, MathItem } from '@/math/types'
import { SelectBox } from './SelectBox'
import { applyType, clearLibreContentFreeze } from './page-helpers'
import { canReplaceActivitySupport } from './SupportBankSelect'

const FleCourseDialog = lazy(() => import('@/grammaire/theory/fle/FleCourse'))

export function FleActivityFields({ activity, block, update, items = [] }: {
  items?: readonly MathItem[]
  activity: FleActivity; block: ExerciseBlock; update: (patch: Partial<ExerciseBlock>) => void
}) {
  const [open, setOpen] = useState(false)
  const lessonTypes = fleTypes.filter(type => type.topic === activity.topic)
  const unit = unitFor(dossierActivity(activity.topic, block.exerciseType) ?? activity)
  const types = lessonTypes.filter(type => unitFor(type) === unit)
  const { lesson } = activity
  const agreement = unit === 'nationalites' || unit === 'metiers'
  const extra = lessonSupplements(activity.topic).filter(entry => unitFor(dossierActivity(activity.topic, entry.type.id) ?? activity) === unit)
  const dossierOnly = (name: string) =>
    (lesson !== 'B1' && !!chapter(unit) && !agreement && unit !== 'identite' && !types.some(type => type.category === name) && !extra.some(item => item.category === name))
  const linked = lessonActivities(activity.topic)
  const selectedActivity = linked.find(item => item.type.id === block.exerciseType)
  const source = extra.find(item => item.type.id === block.exerciseType)
  const category = selectedActivity?.category ?? source?.category ?? activity.category
  const domain = lesson === 'B1' ? 'fle-b1' : lesson.level === 'A1' ? 'fle-a1' : 'fle-a2'
  const linkedGroups = new Map(linked.filter(item => item.category === category).map(item => [item.source, item.group]))
  const groups = (['Vocabulaire', 'Grammaire', 'Communication'] as const).filter(name =>
    dossierOnly(name) || (agreement && name === 'Communication') || types.some(type => type.category === name) || extra.some(item => item.category === name) || linked.some(item => item.category === name))
  const units = unitTitles(activity.topic)
  const grammar = !(units && selectedActivity) && !agreement && category === 'Grammaire'
  const notions = new Map<string, string>()
  if (grammar) {
    if (lesson !== 'B1') for (const sheet of lesson.sheets) {
      if (types.some(t => t.category === 'Grammaire' && notionOf(t) === sheet.id)) {
        notions.set(sheet.id, sheet.titre)
      }
    }
    for (const item of extra) {
      if (item.category === category && !notions.has(item.notion)) notions.set(item.notion, item.notion)
    }
  }
  function notionOf(type: FleActivity) {
    if (type.kind === 'b1') return type.part === 'point' ? type.notion : undefined
    return type.kind !== 'skill' ? type.sheet.id : undefined
  }
  const notion = grammar ? selectedActivity?.source ?? source?.notion ?? notionOf(activity) : undefined
  const sheet = lesson !== 'B1' ? lesson.sheets.find(s => s.id === notion) : undefined
  const local = types.filter(type => type.category === category &&
    (!notion || notionOf(type) === notion))
  const supplements = extra.filter(item => item.category === category && (!notion || item.notion === notion))
  const menu = selectedActivity ? linked.filter(h => h.source === selectedActivity.source && h.category === category)
    .map(({ type, label }) => ({ id: type.id, label })) : [
    ...local.filter(type => type.kind !== 'skill'),
    ...supplements.map(({ type, label }) => ({ id: type.id, label })),
    ...local.filter(type => type.kind === 'skill'),
  ]
  const vocabulary = hasVocabulary(activity.topic) && category === 'Vocabulaire' && !selectedActivity
  const vocabularyPage = vocabulary && !source && activity.kind === 'page' && isVocabularyPage(activity.page) ? activity.page : undefined
  function section(id: string) {
    const t = fleActivity(id)
    if (t?.kind === 'page' && isVocabularyPage(t.page)) return vocabularySection(t.page)
    return t?.kind === 'page' && t.page === 'words' ? 'Fiche' : 'Exercice'
  }
  const group = vocabulary ? section(block.exerciseType) : undefined
  const bank = lessonBank(activity.topic, activity.accord, sheet?.id)
  const choices = fleResources(activity, block.fleResourceKey).filter(c => c.key === block.fleResourceKey || !bank || !/^gram-ex-a1-ce-texte:A1:(enchante|achats)-/.test(c.key))
  const exercise = source || selectedActivity ? undefined : exerciseOf(activity)
  const selected = source || selectedActivity ? undefined : choices.find(c => c.key === block.fleResourceKey) ?? (exercise ? undefined : choices[0])
  const current = items[0]?.flePage?.encounter
  const drill = bank && selected?.kind === 'grammar' ? selected.bank : undefined
  const drillRows = drill && items.map(item => drill.units.findIndex(unit => unit.id === item.grammar?.id))
  const draw: Draw | undefined = bank && exercise && (current ?? {
    sheetId: sheet?.id, topic: activity.topic, accord: activity.accord, exercise, selection: bank.drawSelection(exercise, 0, block.fleSelection), seed: 0, avoir: sheet?.id === 'a1-l01-2',
  })
  function replace(key: string | undefined, selection?: Draw['selection'], renew = false) {
    if (!canReplaceActivitySupport(block)) return
    update({
      ...clearLibreContentFreeze(), fleResourceKey: key, fleSelection: selection,
      ...(renew && { contentSeed: randomSeed() }),
      grammarPageBreakAfterQuestionIds: undefined, tcfFormModes: undefined,
      tcfPageBreakAfter: undefined, tcfQuestionPageBreakBefore: undefined,
    })
  }
  const tracks = selected?.kind === 'communication' ? listeningTracks(selected.support) : []
  function configure(options?: Options) {
    if (!canReplaceActivitySupport(block)) return
    const target = dossierActivity(activity.topic, block.exerciseType)
    update({ ...clearLibreContentFreeze(), ...(target && target.id !== block.exerciseType && applyType(target, block)), fleDossier: options })
  }
  const individual = block.fleDossier?.view ? block.fleDossier : individualVocabulary(activity)
  const chosenWords = individual?.words ?? selectedWords(activity, block.fleSelection?.rows)
  function change(id?: string) {
    if (!id || id === block.exerciseType || !canReplaceActivitySupport(block)) return
    const linkedType = linked.find(item => item.type.id === id)?.type
    if (linkedType) {
      update({ ...applyType(linkedType, block), ...fleTypeDefaults(domain, id) })
      return
    }
    const entry = extra.find(item => item.type.id === id)
    if (entry) {
      update({ ...applyType(entry.type, block), ...supplementDefaults(entry), topic: activity.topic })
    } else {
      const type = fleActivity(id)
      if (!type) return
      const keepWords = vocabulary && (draw?.exercise === 'words' || draw?.exercise === 'images') &&
        type.kind === 'page' && (type.page === 'words' || type.page === 'images')
      const direct = type.kind === 'skill' && lesson !== 'B1' ? { part: type.skill }
        : individual?.words && unitFor(type) === unit && individualVocabulary(type)
          ? { ...individualVocabulary(type)!, words: individual.words } : undefined
      update({ ...applyType(type, block), fleDossier: direct, ...(keepWords && { fleSelection: draw.selection }) })
    }
  }
  const subtheme = units && (
    <SelectBox label="Sous-thème" value={selectedActivity?.source ?? unit} onChange={value => {
      if (linkedGroups.has(value)) return change(linked.find(h => h.source === value && h.category === category)?.type.id)
      const target = lessonTypes.find(t => t.accord === value) ?? lessonTypes.find(t => unitFor(t) === value)
      if (!target || (!selectedActivity && unit === value) || !canReplaceActivitySupport(block)) return
      const previous = block.fleDossier
      update({ ...applyType(target, block), fleDossier: previous && !previous.view ? { part: previous.part, advanced: previous.advanced, training: previous.training, oralCards: previous.oralCards } : undefined })
    }}>
      {units.map(([id,title], i) => <option key={id} value={id}>{i+1}. {title}</option>)}
      {!block.fleDossier && Array.from(linkedGroups, ([id, label]) => <option key={id} value={id}>{label}</option>)}
    </SelectBox>
  )
  if (block.fleDossier && !block.fleDossier.view && lesson !== 'B1') return <>
    {subtheme}
    <Reglages key={unit} lesson={lesson} unit={unit} options={block.fleDossier} update={configure}/>
  </>
  return <>
    {subtheme}
    {lesson !== 'B1' && objectives.has(unit) && <>
      <button type="button" className="button secondary" onClick={() => configure({part:'vocabulaire',words:chosenWords,training:{subject:'vocabulaire'}})}>Parcours de vocabulaire</button>
      <button type="button" className="button secondary" onClick={() => configure({part:'grammaire',training:{subject:'grammaire'}})}>Parcours de grammaire</button>
    </>}
    {lesson !== 'B1' && !selectedActivity && <>
      <button type="button" className="button secondary" onClick={() => configure({part:'lexique',words:chosenWords})}>Modifier les mots à apprendre</button>
      <button type="button" className="button secondary" onClick={() => configure({part:'all',words:chosenWords})}>Dossier du sous-thème</button>
    </>}
    <SelectBox label="Partie" value={category} disabled={groups.length === 1}
      onChange={name => units && selectedActivity ? change(linked.find(h => h.source === selectedActivity.source && h.category === name)?.type.id)
        : (agreement || dossierOnly(name)) && name === 'Communication' ? configure({part:'CO'})
        : dossierOnly(name) && name === 'Grammaire' ? configure({part:'theorie'})
        : change(types.find(type => type.category === name)?.id ??
        extra.find(item => item.category === name)?.type.id ?? linked.find(item => item.category === name)?.type.id)}>
      {groups.map(name => <option key={name} value={name}>{name}</option>)}
    </SelectBox>
    {!units && !grammar && linkedGroups.size > 0 &&
      <SelectBox label="Sous-thème" value={selectedActivity?.source ?? 'lesson'}
        onChange={group => change(group === 'lesson' ? local[0]?.id ?? supplements[0]?.type.id :
          linked.find(h => h.source === group && h.category === category)?.type.id)}>
        {(local.length > 0 || supplements.length > 0) && <option value="lesson">Activités de la leçon</option>}
        {Array.from(linkedGroups, ([value, label]) => <option key={value} value={value}>{label}</option>)}
      </SelectBox>}
    {notion && notions.size + linkedGroups.size > 1 &&
      <SelectBox label="Notion" value={notion} onChange={id => change(
        types.find(type => type.category === 'Grammaire' && notionOf(type) === id)?.id ??
        extra.find(item => item.category === 'Grammaire' && item.notion === id)?.type.id ??
        linked.find(h => h.source === id && h.category === category)?.type.id)}>
        {Array.from([...notions, ...linkedGroups], ([id, label]) => <option value={id} key={id}>{label}</option>)}
      </SelectBox>}
    {group && <SelectBox label="Rubrique" value={group}
      onChange={value => {
        const pair = draw?.exercise === 'words' && value === 'Exercice' ? 'images'
          : draw?.exercise === 'images' && value === 'Fiche' ? 'words' : undefined
        change(pair ? local.find(t => t.kind === 'page' && t.page === pair)?.id : menu.find(t => section(t.id) === value)?.id)
      }}>
      <option value="Vocabulaire">Pages de vocabulaire</option>
      {menu.some(t => section(t.id) === 'Fiche') && <option value="Fiche">Fiches</option>}
      <option value="Exercice">Exercices</option>
    </SelectBox>}
    <SelectBox label={group === 'Vocabulaire' ? 'Page de vocabulaire' : group === 'Fiche' ? 'Fiche' : activity.topic === 'fle-b1-communication' && !grammar && !selectedActivity ? 'Compétence' : 'Type d’exercice'}
      value={block.exerciseType} onChange={change}>
      {menu.filter(t => !group || section(t.id) === group).map(type => <option key={type.id} value={type.id}>{type.label}</option>)}
    </SelectBox>
    {selectedActivity?.use === 'rappel' && <p>Rappel des mots utiles pour décrire une douleur.</p>}
    {selectedActivity?.source.startsWith('vie-scolaire-') && <p>{selectedActivity.type.description}</p>}
    {selectedActivity?.use === 'adaptation' && (selectedActivity.type.id.includes('-co-') ||
      selectedActivity.type.id.endsWith('-co') && (!block.grammarCoAudioId || block.grammarCoAudioId.endsWith('-guide-a2'))) &&
      <p>Écoute guidée A2 sur un enregistrement B1. Faites écouter deux fois.</p>}
    {individual && lesson !== 'B1' && <WordEditor key={unit} lesson={lesson} unit={unit}
      words={individual.words ?? defaultWords(lesson,unit)}
      change={words => configure({ ...individual, words })}/>}
    {draw && <EncounterFields draw={draw} otherKey={selected?.key}
      other={choices.map(c => ({ value: c.key, label: c.kind === 'grammar' ? c.bank.label : c.support.label }))}
      onOther={key => replace(key)} onChange={(selection, renew) => replace(undefined, selection, renew)} />}
    {!selectedActivity && !draw && selected && <SelectBox label={activity.kind === 'drill' ? 'Exercice' : 'Support'} value={selected.key}
      onChange={key => { if (key !== selected.key) replace(key) }}>
      {choices.map((choice, i) => <option key={choice.key} value={choice.key}>
        {i + 1}. {choice.kind === 'grammar' ? choice.bank.label : choice.support.label}
      </option>)}
    </SelectBox>}
    {drill && drillRows && <div className="fle-draw">
      <button type="button" className="button secondary" onClick={() => replace(selected?.key, undefined, true)}>Renouveler la fiche</button>
      {drillRows.length > 0 && drillRows.every(i => i >= 0) && <RowFields rows={drillRows}
        prompts={drill.units.map(u => u.kind === 'match' ? u.pairs.map(p => p.left).join(' · ')
          : u.kind === 'order' ? u.answers[0]! : u.prompt)}
        onChange={rows => replace(selected?.key, { drill: rows.map(i => drill.units[i]!.id) })} />}
    </div>}
    {selected?.kind === 'communication' && selected.support.kind === 'audio' &&
      grammarCoStatements(selected.support.entry.exercise).length > 0 &&
      <SelectBox label="Présentation" value={block.grammarCoFormat ?? 'questions'}
        onChange={value => {
          if (canReplaceActivitySupport(block)) update({ ...clearLibreContentFreeze(),
            grammarCoFormat: value === 'true-false' ? 'true-false' : 'questions', grammarPageBreakAfterQuestionIds: undefined })
        }}>
        <option value="questions">Questions</option>
        <option value="true-false">Vrai ou faux</option>
      </SelectBox>}
    {tracks.map((src, i) => <audio key={src} controls preload="none" src={src} style={{ width: '100%' }} aria-label={`Écoute ${i + 1}`} />)}
    {(lesson !== 'B1' || !grammar) && <>
      <button type="button" className="button secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {lesson === 'B1' ? 'Rechercher un support' : 'Guide et dossier de la leçon'}
      </button>
      {open && <Suspense fallback={<span>Ouverture du cours…</span>}>
        <FleCourseDialog initialLesson={lesson !== 'B1' ? lesson : undefined}
          initialB1={lesson === 'B1' ? (activity.kind === 'skill' ? activity.skill : 'CO') : undefined} initialDraw={current} initialVocabularyPage={vocabularyPage} close={() => setOpen(false)}
          onActivity={({ type }) => {
            if (!canReplaceActivitySupport(block)) return
            update({ ...applyType(type, block), ...fleTypeDefaults(domain, type.id) })
            setOpen(false)
          }}
          onUse={(choice, position) => {
            const topic = position.b1 ? activity.topic : 'fle-' + position.lessonId
            const target = fleTypes.find(type => type.topic === topic && (choice.kind === 'grammar'
              ? type.kind === 'drill' && fleResources(type).some(c => c.key === choice.key)
              : type.kind === 'skill' && type.skill === choice.skill))
            if (!target || !canReplaceActivitySupport(block)) return
            update({ ...applyType(target, block), fleResourceKey: choice.key, fleSelection: undefined })
            setOpen(false)
          }} />
      </Suspense>}
    </>}
  </>
}
