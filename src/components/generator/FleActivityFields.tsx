import { accordTitles, accordTopics } from '@/fle/enchante/accords'
import { EncounterFields, RowFields } from '@/fle/enchante/EncounterFields'
import { lessonBank, exerciseOf, type Draw } from '@/fle/enchante/bank'
import { randomSeed } from '@/math/rng'
import { lazy, Suspense, useState } from 'react'
import { fleActivity, fleTypes, type FleActivity } from '@/fle/catalog'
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
  const groups = [...new Set(types.map(type => type.category))]
  const grammar = !activity.accord && activity.category === 'Grammaire' && activity.kind !== 'skill'
  const sheet = grammar ? activity.sheet : undefined
  const local = types.filter(type => type.category === activity.category &&
    (!sheet || type.kind !== 'skill' && type.sheet.id === sheet.id))
  const bank = lessonBank(activity.topic, activity.accord, sheet?.id)
  const choices = fleResources(activity).filter(c => !bank || !/^gram-ex-a1-ce-texte:A1:(enchante|achats)-/.test(c.key))
  const exercise = exerciseOf(activity)
  const selected = choices.find(c => c.key === block.fleResourceKey) ?? (exercise ? undefined : choices[0])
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
  const { lesson } = activity
  function change(type?: FleActivity) {
    if (!type || type.id === block.exerciseType || !canReplaceActivitySupport(block)) return
    update(applyType(type, block))
  }
  return <>
    {activity.topic === 'fle-a1-l01' && (
      <SelectBox label="Sous-thème" value={activity.accord ?? 'identite'}
        onChange={value => change(lessonTypes.find(type => (type.accord ?? 'identite') === value))}>
        <option value="identite">1. L’identité</option>
        {accordTopics.map((id, i) => <option key={id} value={id}>{i + 2}. {accordTitles[id]}</option>)}
      </SelectBox>
    )}
    <SelectBox label="Partie" value={activity.category} disabled={groups.length === 1}
      onChange={name => change(types.find(type => type.category === name))}>
      {groups.map(name => <option key={name} value={name}>{name}</option>)}
    </SelectBox>
    {sheet && lesson !== 'B1' && lesson.sheets.length > 1 &&
      <SelectBox label="Notion" value={sheet.id}
        onChange={id => change(types.find(type => type.category === 'Grammaire' && type.kind === 'page' && type.sheet.id === id))}>
        {lesson.sheets.map(s => <option key={s.id} value={s.id}>{s.titre}</option>)}
      </SelectBox>}
    <SelectBox label={lesson === 'B1' ? 'Compétence' : 'Type d’exercice'} value={activity.id} onChange={id => change(fleActivity(id))}>
      {local.map(type => <option key={type.id} value={type.id}>{type.label}</option>)}
    </SelectBox>
    {draw && <EncounterFields draw={draw} otherKey={selected?.key}
      other={choices.map(c => ({ value: c.key, label: c.kind === 'grammar' ? c.bank.label : c.support.label }))}
      onOther={key => replace(key)} onChange={(selection, renew) => replace(undefined, selection, renew)} />}
    {!draw && selected && <SelectBox label={activity.kind === 'drill' ? 'Exercice' : 'Support'} value={selected.key}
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
    {tracks.map((src, i) => <audio key={src} controls preload="none" src={src} style={{ width: '100%' }} aria-label={`Écoute ${i + 1}`} />)}
    {!draw && activity.kind === 'page' && activity.page === 'words' && <FleWordAudio key={activity.topic} words={activity.lesson.words} />}
    {lesson !== 'B1' && <>
      <button type="button" className="button secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>Guide et dossier de la leçon</button>
      {open && <Suspense fallback={<span>Ouverture du cours…</span>}>
        <FleCourseDialog initialLesson={lesson} initialDraw={current} close={() => setOpen(false)} />
      </Suspense>}
    </>}
  </>
}
