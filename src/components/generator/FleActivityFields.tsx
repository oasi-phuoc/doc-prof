import { lazy, Suspense, useState } from 'react'
import { fleActivity, fleTypes, type FleActivity } from '@/fle/catalog'
import { fleResources } from '@/fle/generate'
import { listeningTracks } from '@/grammaire/theory/fle/banks'
import { FleWordAudio } from '@/grammaire/theory/fle/FleWordAudio'
import type { ExerciseBlock } from '@/math/types'
import { SelectBox } from './SelectBox'
import { applyType, clearLibreContentFreeze } from './page-helpers'
import { canReplaceActivitySupport } from './SupportBankSelect'

const FleCourseDialog = lazy(() => import('@/grammaire/theory/fle/FleCourse'))

export function FleActivityFields({ activity, block, update }: {
  activity: FleActivity; block: ExerciseBlock; update: (patch: Partial<ExerciseBlock>) => void
}) {
  const [open, setOpen] = useState(false)
  const types = fleTypes.filter(type => type.topic === activity.topic)
  const groups = [...new Set(types.map(type => type.category))]
  const grammar = activity.category === 'Grammaire' && activity.kind !== 'skill'
  const sheet = grammar ? activity.sheet : undefined
  const local = types.filter(type => type.category === activity.category &&
    (!sheet || type.kind !== 'skill' && type.sheet.id === sheet.id))
  const choices = fleResources(activity)
  const selected = choices.find(c => c.key === block.fleResourceKey) ?? choices[0]
  const tracks = selected?.kind === 'communication' ? listeningTracks(selected.support) : []
  const { lesson } = activity
  function change(type?: FleActivity) {
    if (!type || type.id === block.exerciseType || !canReplaceActivitySupport(block)) return
    update(applyType(type, block))
  }
  return <>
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
    {selected && <SelectBox label={activity.kind === 'drill' ? 'Exercice' : 'Support'} value={selected.key}
      onChange={key => {
        if (key !== selected.key && canReplaceActivitySupport(block)) update({
          ...clearLibreContentFreeze(), fleResourceKey: key, grammarPageBreakAfterQuestionIds: undefined,
          tcfFormModes: undefined, tcfPageBreakAfter: undefined, tcfQuestionPageBreakBefore: undefined,
        })
      }}>
      {choices.map((choice, i) => <option key={choice.key} value={choice.key}>
        {i + 1}. {choice.kind === 'grammar' ? choice.bank.label : choice.support.label}
      </option>)}
    </SelectBox>}
    {tracks.map((src, i) => <audio key={src} controls preload="none" src={src} style={{ width: '100%' }} aria-label={`Écoute ${i + 1}`} />)}
    {activity.kind === 'page' && activity.page === 'words' && <FleWordAudio key={activity.topic} words={activity.lesson.words} />}
    {lesson !== 'B1' && <>
      <button type="button" className="button secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>Guide et dossier de la leçon</button>
      {open && <Suspense fallback={<span>Ouverture du cours…</span>}>
        <FleCourseDialog initialLesson={lesson} close={() => setOpen(false)} />
      </Suspense>}
    </>}
  </>
}
