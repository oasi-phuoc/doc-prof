import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { accordTitles, accordTopics } from '@/fle/enchante/accords'
import { EncounterFields, RowFields } from '@/fle/enchante/EncounterFields'
import { lessonBank, exerciseOf, type Draw } from '@/fle/enchante/bank'
import { randomSeed } from '@/math/rng'
import { lazy, Suspense, useState } from 'react'
import { fleActivity, fleTypes, type FleActivity } from '@/fle/catalog'
import { healthActivities } from '@/fle/health'
import { fleTypeDefaults } from '@/fle/curriculum'
import { lessonSupplements, supplementDefaults } from '@/fle/grammar'
import { fleResources } from '@/fle/generate'
import { listeningTracks } from '@/grammaire/theory/fle/banks'
import { FleWordAudio } from '@/grammaire/theory/fle/FleWordAudio'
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
  const types = lessonTypes.filter(type => type.accord === activity.accord)
  const { lesson } = activity
  const extra = activity.accord ? [] : lessonSupplements(activity.topic)
  const health = healthActivities(activity.topic)
  const selectedHealth = health.find(item => item.type.id === block.exerciseType)
  const source = extra.find(item => item.type.id === block.exerciseType)
  const category = selectedHealth?.category ?? source?.category ?? activity.category
  const domain = lesson === 'B1' ? 'fle-b1' : lesson.level === 'A1' ? 'fle-a1' : 'fle-a2'
  const healthGroups = new Map(health.filter(item => item.category === category).map(item => [item.source, item.group]))
  const groups = (['Vocabulaire', 'Grammaire', 'Communication'] as const).filter(name =>
    types.some(type => type.category === name) || extra.some(item => item.category === name) || health.some(item => item.category === name))
  const grammar = !activity.accord && category === 'Grammaire'
  const notions = new Map<string, string>()
  if (grammar) {
    if (lesson !== 'B1') for (const sheet of lesson.sheets) notions.set(sheet.id, sheet.titre)
    for (const item of extra) {
      if (item.category === category && !notions.has(item.notion)) notions.set(item.notion, item.notion)
    }
  }
  const notion = grammar ? selectedHealth?.source ?? source?.notion ?? (activity.kind !== 'skill' ? activity.sheet.id : undefined) : undefined
  const sheet = lesson !== 'B1' ? lesson.sheets.find(s => s.id === notion) : undefined
  const local = types.filter(type => type.category === category &&
    (!notion || type.kind !== 'skill' && type.sheet.id === notion))
  const supplements = extra.filter(item => item.category === category && (!notion || item.notion === notion))
  const menu = selectedHealth ? health.filter(h => h.source === selectedHealth.source && h.category === category)
    .map(({ type, label }) => ({ id: type.id, label })) : [
    ...local.filter(type => type.kind !== 'skill'),
    ...supplements.map(({ type, label }) => ({ id: type.id, label })),
    ...local.filter(type => type.kind === 'skill'),
  ]
  const bank = lessonBank(activity.topic, activity.accord, sheet?.id)
  const choices = fleResources(activity, block.fleResourceKey).filter(c => c.key === block.fleResourceKey || !bank || !/^gram-ex-a1-ce-texte:A1:(enchante|achats)-/.test(c.key))
  const exercise = source || selectedHealth ? undefined : exerciseOf(activity)
  const selected = source || selectedHealth ? undefined : choices.find(c => c.key === block.fleResourceKey) ?? (exercise ? undefined : choices[0])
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
  function change(id?: string) {
    if (!id || id === block.exerciseType || !canReplaceActivitySupport(block)) return
    const healthType = health.find(item => item.type.id === id)?.type
    if (healthType) {
      update({ ...applyType(healthType, block), ...fleTypeDefaults(domain, id) })
      return
    }
    const entry = extra.find(item => item.type.id === id)
    if (entry) {
      update({ ...applyType(entry.type, block), ...supplementDefaults(entry), topic: activity.topic })
    } else {
      const type = fleActivity(id)
      if (type) update(applyType(type, block))
    }
  }
  return <>
    {activity.topic === 'fle-a1-l01' && (
      <SelectBox label="Sous-thème" value={activity.accord ?? 'identite'}
        onChange={value => change(lessonTypes.find(type => (type.accord ?? 'identite') === value)?.id)}>
        <option value="identite">1. L’identité</option>
        {accordTopics.map((id, i) => <option key={id} value={id}>{i + 2}. {accordTitles[id]}</option>)}
      </SelectBox>
    )}
    <SelectBox label="Partie" value={category} disabled={groups.length === 1}
      onChange={name => change(types.find(type => type.category === name)?.id ??
        extra.find(item => item.category === name)?.type.id ?? health.find(item => item.category === name)?.type.id)}>
      {groups.map(name => <option key={name} value={name}>{name}</option>)}
    </SelectBox>
    {!grammar && healthGroups.size > 0 &&
      <SelectBox label="Sous-thème" value={selectedHealth?.source ?? 'lesson'}
        onChange={group => change(group === 'lesson' ? local[0]?.id ?? supplements[0]?.type.id :
          health.find(h => h.source === group && h.category === category)?.type.id)}>
        {(local.length > 0 || supplements.length > 0) && <option value="lesson">Activités de la leçon</option>}
        {Array.from(healthGroups, ([value, label]) => <option key={value} value={value}>{label}</option>)}
      </SelectBox>}
    {notion && notions.size + healthGroups.size > 1 &&
      <SelectBox label="Notion" value={notion} onChange={id => change(
        types.find(type => type.category === 'Grammaire' && type.kind === 'page' && type.sheet.id === id)?.id ??
        extra.find(item => item.category === 'Grammaire' && item.notion === id)?.type.id ??
        health.find(h => h.source === id && h.category === category)?.type.id)}>
        {Array.from([...notions, ...healthGroups], ([id, label]) => <option value={id} key={id}>{label}</option>)}
      </SelectBox>}
    <SelectBox label={lesson === 'B1' && !grammar && !selectedHealth ? 'Compétence' : 'Type d’exercice'}
      value={block.exerciseType} onChange={change}>
      {menu.map(type => <option key={type.id} value={type.id}>{type.label}</option>)}
    </SelectBox>
    {selectedHealth?.use === 'rappel' && <p>Rappel des mots utiles pour décrire une douleur.</p>}
    {selectedHealth?.use === 'adaptation' && selectedHealth.type.id.includes('-co-') &&
      <p>Écoute guidée A2 sur un enregistrement B1. Faites écouter deux fois.</p>}
    {draw && <EncounterFields draw={draw} otherKey={selected?.key}
      other={choices.map(c => ({ value: c.key, label: c.kind === 'grammar' ? c.bank.label : c.support.label }))}
      onOther={key => replace(key)} onChange={(selection, renew) => replace(undefined, selection, renew)} />}
    {!selectedHealth && !draw && selected && <SelectBox label={activity.kind === 'drill' ? 'Exercice' : 'Support'} value={selected.key}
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
    {!source && !selectedHealth && !draw && activity.kind === 'page' && activity.page === 'words' && <FleWordAudio key={activity.topic} words={activity.lesson.words} />}
    {(lesson !== 'B1' || !grammar) && <>
      <button type="button" className="button secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {lesson === 'B1' ? 'Rechercher un support' : 'Guide et dossier de la leçon'}
      </button>
      {open && <Suspense fallback={<span>Ouverture du cours…</span>}>
        <FleCourseDialog initialLesson={lesson !== 'B1' ? lesson : undefined}
          initialB1={lesson === 'B1' && activity.kind === 'skill' ? activity.skill : undefined} initialDraw={current} close={() => setOpen(false)}
          onHealth={({ type }) => {
            if (!canReplaceActivitySupport(block)) return
            update({ ...applyType(type, block), ...fleTypeDefaults(domain, type.id) })
            setOpen(false)
          }}
          onUse={(choice, position) => {
            const topic = position.b1 ? 'fle-b1-communication' : 'fle-' + position.lessonId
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
