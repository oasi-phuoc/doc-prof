import { selectedPracticeBank } from '@/grammaire/curriculum/registry'
import { QuestionPicker } from '@/fle/comprehension/QuestionList'
import { ListeningFields } from '@/fle/co/Listening'
import { dossierPool } from '@/fle/comprehension/dossier'
import { bankPool } from '@/fle/comprehension/resources'
import { practicePool, withPractice } from '@/fle/comprehension/practice-pool'
import { picked } from '@/fle/comprehension/questions'
import { twistsFor } from '@/fle/fide/variants'
import { ScenarioFields } from '@/fle/scenarios/ScenarioFields'
import { firstInUnit, fleMenu, type FleOption } from '@/fle/activity-menu'
import { selectFleOption } from './fle-selection'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import { grammarUnit } from '@/fle/grammaire/questions'
import { ContentFields } from '@/fle/comprehension/ContentFields'
import { ColumnCount, PracticeSettings, Reglages } from '@/fle/dossier/Reglages'
import { CardOptions } from '@/fle/dossier/CardOptions'
import { type Options } from '@/fle/dossier/parcours'
import { EncounterFields, RowFields } from '@/fle/enchante/EncounterFields'
import { lessonBank, exerciseOf, type Draw } from '@/fle/enchante/bank'
import { randomSeed } from '@/math/rng'
import { fleActivity, type FleActivity } from '@/fle/catalog'
import { fleTypeDefaults } from '@/fle/curriculum'
import { fleResources } from '@/fle/generate'
import { listeningTracks } from '@/grammaire/theory/fle/banks'
import type { ExerciseBlock, MathItem } from '@/math/types'
import { SelectBox } from './SelectBox'
import { applyType, clearLibreContentFreeze } from './page-helpers'
import { canReplaceActivitySupport } from './SupportBankSelect'

export function FleActivityFields({ activity, block, update, items = [] }: {
  items?: readonly MathItem[]
  activity: FleActivity; block: ExerciseBlock; update: (patch: Partial<ExerciseBlock>) => void
}) {
  const { lesson } = activity
  const domain = lesson === 'B1' ? 'fle-b1' : lesson.level === 'A1' ? 'fle-a1' : 'fle-a2'
  const menu = fleMenu(activity,block)
  const { unit, current:item, types, groups, sections, units } = menu
  const all=[...menu.items,...menu.complements]
  const { linked:selectedActivity, supplement:source, category, section } = item
  const settings = block.fleDossier ?? item.options
  const twists = settings?.fide ? twistsFor(settings.fide) : []
  const sheet = activity.kind === 'page' || activity.kind === 'drill' ? activity.sheet : undefined
  function change(target?:FleOption, sameUnit = true) {
    if (!target || (sameUnit && target.id === item.id) || !canReplaceActivitySupport(block)) return
    update(selectFleOption(domain,block,target,sameUnit))
  }
  function changeUnit(next:string) {
    const target = firstInUnit(activity.topic,next,category)
    if (!target) return
    const native = fleActivity(target.id)
    if (!native) {
      if (!canReplaceActivitySupport(block)) return
      update({...applyType(target), ...fleTypeDefaults(domain,target.id)})
      return
    }
    const options = fleMenu(native,{...block,exerciseType:native.id,fleDossier:undefined,fleVocabulary:undefined}).items
    const choices = options.filter(o=>o.category === category)
    change(choices.find(o=>o.id === item.id || o.options?.view && o.options.view === item.options?.view)
      ?? choices.find(o=>o.section === section) ?? choices[0] ?? options[0],false)
  }
  const bank = lessonBank(activity.topic, activity.accord, sheet?.id)
  const choices = settings || source || selectedActivity ? [] : fleResources(activity, block.fleResourceKey).filter(c => c.key === block.fleResourceKey || !bank || !/^gram-ex-a1-ce-texte:A1:(enchante|achats)-/.test(c.key))
  const exercise = settings || source || selectedActivity ? undefined : exerciseOf(activity)
  const selected = settings || source || selectedActivity ? undefined : choices.find(c => c.key === block.fleResourceKey) ?? (exercise ? undefined : choices[0])
  const current = items[0]?.flePage?.encounter
  const drill = bank && selected?.kind === 'grammar' ? selectedPracticeBank(selected.bank, block.fleSelection?.drill) : undefined
  const drillRows = drill && items.map(item => drill.units.findIndex(unit => unit.id === item.grammar?.id))
  const draw: Draw | undefined = bank && exercise && (current ?? {
    sheetId: sheet?.id, topic: activity.topic, accord: activity.accord, exercise, selection: bank.drawSelection(exercise, 0, block.fleSelection), seed: 0, avoir: sheet?.id === 'a1-l01-2',
  })
  function replace(key: string | undefined, selection?: Draw['selection'], renew = false) {
    if (!canReplaceActivitySupport(block)) return
    update({
      ...clearLibreContentFreeze(), fleQuestions:undefined, fleResourceKey: key, fleSelection: selection,
      ...(renew && { contentSeed: randomSeed() }),
      grammarPageBreakAfterQuestionIds: undefined,
      tcfFormModes: selection && draw && selection.id===draw.selection.id && key===block.fleResourceKey
        ? block.tcfFormModes : undefined,
      tcfPageBreakAfter: undefined, tcfQuestionPageBreakBefore: undefined,
    })
  }
  const tracks = selected?.kind === 'communication' ? listeningTracks(selected.support) : []
  function configure(options:Options) {
    if(options.practice && settings?.practice===options.practice) {
      const n=options.training?.quantity??options.practiceQuantity
      if(options.training?.textIndex!==settings.training?.textIndex || options.words!==settings.words) options={...options,practice:undefined}
      else if(n && n!==options.practice.ids.length && practice){
        const {ids}=options.practice
        const rest=practice.questions.map((_,i)=>i).filter(i=>!ids.includes(i))
        options={...options,practice:{...options.practice,ids:[...ids,...rest].slice(0,n)}}
      }
    }
    if (settings?.training?.sequence && options.words!==settings.words) options={...options,lexiconGroup:undefined}
    const different=options.scenario!==settings?.scenario || options.track!==settings?.track ||
      options.advanced!==settings?.advanced
    if (canReplaceActivitySupport(block)) update({ ...clearLibreContentFreeze(), fleDossier:different?{...options,practice:undefined}:options,
      ...(different && {tcfQuestionPageBreakBefore:undefined}),
      ...((different || options.questions !== settings?.questions) && {tcfFormModes:undefined}) })
  }
  const face=items[0]?.flePage?.dossier
  const practice=face && settings && practicePool(lesson,face)
  const pool=settings && !settings.training && (
    settings.part==='CE' || (settings.part==='CO' && (settings.coMode==='document' || !settings.coMode && unit!=='salutations')) ||
    (settings.part==='grammaire' && settings.greeting==='conversation')
  )
    ? dossierPool(lesson,{part:settings.part,index:0,count:1,unit:unit||activity.topic,
      options:{...settings,draw:settings.draws?.[settings.part+'-0']??settings.draw}})
    : selected?.kind==='communication' && !(selected.skill==='CO' && block.grammarCoFormat==='true-false')
      ? bankPool(selected) : undefined
  return <>
    <SelectBox label="Sous-thème" value={unit} onChange={changeUnit}>
      {Array.from(units,([id,label])=><option key={id} value={id}>{label}</option>)}
    </SelectBox>
    <SelectBox label="Thématique" value={category} onChange={name=>change(all.find(o=>o.category === name))}>
      {groups.map(name=><option key={name} value={name}>{name}</option>)}
      {menu.situations.planned.map(task=><option disabled key={task} value={task}>Mise en situation · {task} — à concevoir</option>)}
    </SelectBox>
    <SelectBox label={category === 'Grammaire' ? 'Notion' : 'Rubrique'} value={section}
      onChange={name=>change(all.find(o=>o.category === category && o.section === name))}>
      {sections.map(name=><option key={name} value={name}>{name}</option>)}
    </SelectBox>
    <SelectBox label="Type d’exercice" value={item.id} onChange={id=>change(types.find(o=>o.id === id))}>
      {types.map(o=><option key={o.id} value={o.id}>{menu.complements.includes(o)?'En plus · ':''}{o.label}</option>)}
    </SelectBox>
    {settings?.fide &&
      <SelectBox label="Accompagnement" value={settings.fideSupport ?? 'standard'}
        onChange={value=>configure({...settings,fideSupport:value==='guided' || value==='independent' ? value : 'standard'})}>
        <option value="guided">Guidé</option>
        <option value="standard">Standard</option>
        <option value="independent">Autonome</option>
      </SelectBox>}
    {settings?.fide && twists.length>1 &&
      <SelectBox label="Imprévu du deuxième tour" value={String(settings.fideTwist ?? 0)}
        onChange={value=>configure({...settings,fideTwist:value==='draw' ? randomSeed()%twists.length : Number(value)})}>
        {twists.map(({label},i)=><option key={i} value={i}>{label}</option>)}
        <option value="draw">Tirer au sort</option>
      </SelectBox>}
    {settings && (settings.part==='PO' || settings.scenario!=null && ['CE','PE'].includes(settings.part)) &&
      <ContentFields enabled={settings.part==='CE' || settings.part==='PE' || settings.poMode==='scenes'}><ScenarioFields unit={unit || activity.topic} options={settings} level={lesson === 'B1' ? 'B1' : lesson.level} update={configure}/></ContentFields>}
    {settings?.coMode && <ContentFields><ListeningFields unit={unit||activity.topic} options={settings} update={configure}/></ContentFields>}
    {settings && !settings.context && !settings.fide && !settings.coMode && !settings.poMode && lesson !== 'B1' && <Reglages picker={!!practice} key={unit+item.id} lesson={lesson} unit={unit} options={settings} peer={items[0]?.flePage?.dossier?.options.training?.peer} update={configure}/>}
    {settings && !settings.context && !practice && lesson === 'B1' && settings.part === 'grammaire' &&
      <PracticeSettings unit={grammarUnit(activity,unit)} quantity={settings.practiceQuantity}
        update={practiceQuantity=>configure({...settings,practiceQuantity})}/>}
    {settings && lesson === 'B1' && settings.part === 'PO' &&
      <CardOptions lesson={lesson} unit={activity.topic} options={settings}/>}
    {selectedActivity?.use === 'rappel' && <p>Rappel des mots utiles pour décrire une douleur.</p>}
    {selectedActivity?.source.startsWith('vie-scolaire-') && <p>{selectedActivity.type.description}</p>}
    {selectedActivity?.use === 'adaptation' && (selectedActivity.type.id.includes('-co-') ||
      selectedActivity.type.id.endsWith('-co') && (!block.grammarCoAudioId || block.grammarCoAudioId.endsWith('-guide-a2'))) &&
      <p>Écoute guidée A2 sur un enregistrement B1. Faites écouter deux fois.</p>}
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
    {practice && settings && face && <QuestionPicker key={practice.key} practice={practice} pool={practice}
      columns={settings.training && <ColumnCount training={settings.training} update={patch=>configure({...settings,training:{...settings.training!,...patch}})}/>}
      value={settings.practice} change={next=>configure(withPractice(settings,face,next,practice.defaults?.length))}/>}
    {pool && <QuestionPicker pool={pool} value={settings?.questions ?? block.fleQuestions} change={next=>{
      if(settings) return configure({...settings,questions:next})
      const previous=picked(pool,block.fleQuestions)
      // Le support occupe la première position en lecture comme en écoute.
      const modes=next.ids.map(id=>{
        const index=previous.indexOf(id)
        return index<0 || next.edits?.[id] !== block.fleQuestions?.edits?.[id] ? undefined : block.tcfFormModes?.[index+1]
      })
      update({...clearLibreContentFreeze(),fleQuestions:next,tcfFormModes:[undefined,...modes],
        tcfQuestionPageBreakBefore:undefined,grammarPageBreakAfterQuestionIds:undefined})
    }}/>}
    {tracks.map((src, i) => <audio key={src} controls preload="none" src={src} style={{ width: '100%' }} aria-label={`Écoute ${i + 1}`} />)}
  </>
}
