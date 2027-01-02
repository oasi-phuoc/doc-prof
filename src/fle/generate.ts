import { b1NounPractice } from './b1/genre-nombre'
import { contextItems, contextsFor } from './grammaire/contextes'
import { greetingTheory } from './salutations'
import { greetingRange } from './salutations-bank'
import { titles } from './fide/catalogue'
import { sheetCounts as pageCounts } from './fide/parcours'
import { grammarPages, grammarUnit } from './grammaire/questions'
import { selectedPracticeBank } from '@/grammaire/curriculum/registry'
import { audioItems, readingItems } from './comprehension/resources'
import { lessonB1, routeB1, situationId } from './b1/programme'
import { dossierSteps, individualVocabulary, stepId, withRoleCards } from './dossier/worksheet'
import { chapter, unitFor, type Options } from './dossier/parcours'
import { grammarCoStatements } from '@/grammaire/exercises/co-true-false'
import type { MathItem, PageConfig } from '@/math/types'
import { tryGenerateGrammaireBlock } from '@/grammaire/generate'
import { createGrammarQuestion } from '@/grammaire/curriculum/questions'
import { defaultGrammarPilot } from '@/grammaire/curriculum/registry'
import { communicationChoices, grammarChoices, type FleChoice } from '@/grammaire/theory/fle/banks'
import { lessonBank, exerciseOf, skills, type Draw } from './enchante/bank'
import { healthUnits } from './health-units'
import { fleActivity, type FleActivity } from './catalog'

export function fleResources(activity: FleActivity, selected?: string): FleChoice[] {
  if (activity.kind === 'skill') {
    const all = communicationChoices(activity.lesson, activity.skill)
    const route = routeB1(activity.topic)
    const choices = !route ? all : all.flatMap(choice => {
      const rank = route.get(situationId(choice.support.id))
      return rank == null ? [] : [{ choice, rank }]
    }).sort((a,b) => a.rank - b.rank).map(entry => entry.choice)
    if (!selected || choices.some(c => c.key === selected)) return choices
    const extra = communicationChoices(activity.lesson, activity.skill, true).find(c => c.key === selected)
    return extra ? [extra, ...choices] : choices
  }
  if (activity.kind === 'drill') return grammarChoices(activity.sheet, selected)
  return []
}

function sourceConfig(page: PageConfig, choice: FleChoice): PageConfig {
  const type = choice.kind === 'grammar' ? choice.type : choice.source.type
  const base: PageConfig = {
    ...page, domain: 'grammaire', exerciseType: type.id, topic: type.topic,
    grammarSupportId: undefined, grammarSnapshot: undefined,
  }
  if (choice.kind === 'communication' && choice.support.kind === 'audio') {
    const { level, id, entry } = choice.support
    const statements = page.grammarCoFormat === 'true-false' ? grammarCoStatements(entry.exercise).length : 0
    return { ...base, grammarCoLevel: level, grammarCoAudioId: id,
      grammarCoFormat: statements ? 'true-false' : 'questions',
      count: Math.max(1, statements || entry.exercise.questions.length) }
  }
  const bank = choice.kind === 'grammar' ? choice.bank : choice.support.kind === 'graded' ? choice.support.bank : undefined
  if (!bank) return choice.kind === 'communication' ? { ...base, grammarSupportId: choice.support.id, count: 1 } : base
  return {
    ...base, ...defaultGrammarPilot(type.id),
    grammarActivityId: bank.activityId, grammarLevel: bank.level, grammarBankRevision: bank.revision,
    grammarPresentation: bank.presentations[0], grammarDocumentCount: bank.presentations.includes('document-set') ? 1 : undefined,
    grammarSupportId: choice.kind === 'communication' ? choice.support.id : undefined,
    count: choice.kind === 'grammar' ? Math.min(page.count, bank.units.length) : 1,
  }
}

export function generateFle(page: PageConfig, seed: number): {
  title: string; instruction: string; items: MathItem[]; bankQuestionCap?: number
} {
  const activity = fleActivity(page.exerciseType)
  const optionsFide = page.fleDossier
  if (activity && optionsFide?.part==='grammaire' && optionsFide.context) {
    const unit=unitFor(activity) || activity.topic
    const objective=contextsFor(unit).find(o=>o.id===optionsFide.context)
    if (objective) {
      const title=objective.title
      const total=contextItems(optionsFide).length
      return {title,instruction:'',items:[{
        layout:'theory', noPoints:true, answer:'', prompt:title,
        flePage:{typeId:activity.id, variant:0, dossier:{
          unit:objective.unit, part:'grammaire', index:0, count:1, options:optionsFide,
          grammarBatch:{offset:0,length:total,total},
        }},
      }]}
    }
  }
  if (activity && optionsFide?.part==='CO' && optionsFide.coMode) {
    const unit=unitFor(activity)||activity.topic
    const title=activity.label
    return {title,instruction:'',items:[{layout:'theory',answer:'',noPoints:true,prompt:title,
      flePage:{typeId:activity.id,variant:seed,dossier:{unit,part:'CO',index:0,count:1,options:optionsFide}}}]}
  }
  if (activity && optionsFide?.fide && titles[optionsFide.fide]) {
    const title = titles[optionsFide.fide]
    const {student,total} = pageCounts(optionsFide.fide)
    const items = Array.from({length:total},(_,index):MathItem=>({
      layout:'theory', noPoints:true, answer:'', prompt:title,
      flePage:{typeId:activity.id,variant:0,dossier:{
        unit:unitFor(activity)||activity.topic,options:optionsFide,part:index>=student?'guide':'bilan',index,count:total,
      }},
    }))
    return {title,instruction:'',items}
  }
  if (activity?.kind === 'page' && activity.greeting && activity.greeting !== 'lexique') {
    const greeting=activity.greeting
    const part=greetingTheory(greeting) ? 'theorie' : 'grammaire'
    const quantity=greetingRange(greeting,page.fleDossier?.practiceQuantity)?.value
    const count=greeting==='sujets' ? 2 : 1
    const options={...page.fleDossier,part,greeting,...(quantity && {practiceQuantity:quantity}),draw:page.fleDossier?.draw ?? Math.abs(seed)} as Options
    return {title:activity.label,instruction:'',items:Array.from({length:count},(_,index):MathItem=>({
      layout:'theory',answer:'',noPoints:true,prompt:activity.label,
      flePage:{typeId:activity.id,variant:seed,dossier:{unit:'salutations',options,part,index,count}},
    }))}
  }
  const settings = page.fleDossier
  const b1 = activity?.lesson === 'B1' && lessonB1(activity.topic)
  const writtenLibrary = activity?.topic==='fle-b1-communication' && settings?.part==='PE'
  if ((b1 || writtenLibrary) && settings && (settings.part === 'PO' ||
      settings.scenario != null && (settings.part === 'CE' || settings.part === 'PE'))) {
    const title=b1 ? b1.title : 'Production écrite'
    const steps = withRoleCards([{part:settings.part, index:0, count:1}])
    const items = steps.map<MathItem>(step => ({
      layout:'theory', answer:'', noPoints:true, prompt:title,
      flePage:{typeId:activity.id, variant:seed, dossier:{
        ...step, unit:activity.topic, options:settings.draws
          ? {...settings, draw:settings.draws[stepId(step)] ?? settings.draw} : settings,
      }},
    }))
    return {title, instruction:'', items}
  }
  if (activity?.kind==='b1' && activity.part==='genre-nombre') {
    const draw=settings?.draw??Math.abs(seed)
    const total=b1NounPractice(activity.topic,draw,settings?.practiceQuantity)?.pool.defaults?.length??0
    return {title:activity.label,instruction:'',items:[{
      layout:'theory',answer:'',noPoints:true,prompt:activity.label,
      flePage:{typeId:activity.id,variant:seed,dossier:{
        unit:activity.topic,part:'vocabulaire',index:0,count:1,options:{...settings,part:'vocabulaire',draw},
        vocabularyBatch:{offset:0,length:total,total},
      }},
    }]}
  }
  if (activity?.kind === 'b1') {
    const unit = grammarUnit(activity,'')
    const faces = activity.part === 'point' && settings?.part === 'grammaire' && settings.grammarRevision
      ? grammarPages({part:'grammaire',index:0,count:1},unit,settings.practiceQuantity)
          .map(step=>({...step,unit,options:settings}))
      : [undefined]
    return { title: activity.label, instruction: '', items: faces.map(dossier=>({
      layout: 'theory', answer: '', noPoints: true, prompt: activity.label,
      flePage: { typeId: activity.id, variant: seed, dossier },
    })) }
  }
  const options: Options | undefined = page.fleDossier ?? (activity?.kind === 'page' && activity.greeting === 'lexique'
    ? {part:'lexique',view:'lexique'}
    : activity?.kind === 'page' && activity.page === 'theory' && !activity.greeting && activity.lesson.id === 'a1-l01'
      ? {part:'theorie',step:{part:'theorie',verb:true,index:0,count:1}}
      : activity && individualVocabulary(activity))
  if (activity && activity.lesson !== 'B1' && options) {
    const unit = unitFor(activity)
    const title = unit === 'salutations' ? 'Les salutations' : chapter(unit)?.title ?? activity.lesson.title
    const steps = dossierSteps(activity.lesson,unit,options)
    const sheets = options.grammarRevision || unit==='identite'
      ? steps.flatMap(step=>grammarPages(step,unit,options.training?.quantity ?? options.practiceQuantity))
      : steps
    const items = sheets.map<MathItem>(step => ({
      layout: 'theory', noPoints: true, answer: '', prompt: title,
      flePage: { typeId: activity.id, variant: seed, dossier: {
        ...step, unit, options: options.training?.sequence || options.grammarRevision
          ? { ...options, draw: options.draws?.[stepId(step)] ?? options.draw ?? options.group ?? seed }
          : options.draws ? { ...options, draw: options.draws[stepId(step)] ?? options.draw } : options,
      } },
    }))
    return { title, instruction: '', items }
  }
  const exercise = activity && exerciseOf(activity)
  if (activity && exercise && !page.fleResourceKey) {
    const avoir = activity.kind === 'page' && activity.sheet.id === 'a1-l01-2'
    const sheetId = activity.kind === 'page' ? activity.sheet.id : undefined
    const bank = lessonBank(activity.topic, activity.accord, sheetId)!
    const health = activity.lesson !== 'B1' && healthUnits[activity.lesson.id]
    const opening = bank.opening(exercise, avoir)
    const firstDraw = (activity.topic.startsWith('fle-a1-') || health) && page.contentSeed == null
    const selection = bank.drawSelection(exercise, seed, page.fleSelection ?? (firstDraw ? opening : undefined))
    const draw: Draw = { sheetId, topic: activity.topic, accord: activity.accord, exercise, avoir, selection, seed }
    const faces = exercise === 'task' ? skills : [activity.kind === 'skill' ? activity.skill : undefined]
    const items = faces.map<MathItem>(skill => ({
      layout: 'theory', noPoints: true, answer: '', prompt: activity.label,
      flePage: { typeId: activity.id, variant: seed, encounter: { ...draw, skill } },
    }))
    return { title: activity.label, instruction: '', items }
  }
  if (activity?.kind === 'page') {
    const title = activity.category === 'Grammaire' ? activity.sheet.titre : activity.lesson.title
    const faces = activity.page === 'theory' ? [1, 2] as const : [undefined]
    const items = faces.map<MathItem>(face => ({
      layout: 'theory', answer: '', noPoints: true, prompt: title,
      flePage: { typeId: activity.id, variant: Math.abs(seed) % 3, face },
    }))
    return { title, instruction: '', items }
  }
  if (activity) {
    const resources = fleResources(activity, page.fleResourceKey)
    const current = page.fleResourceKey ? resources.find(item => item.key === page.fleResourceKey) : resources[0]
    const choice = current?.kind === 'grammar'
      ? {...current, bank:selectedPracticeBank(current.bank, page.fleSelection?.drill)} : current
    if (choice) {
      if(choice.kind==='communication') {
        const audio=audioItems(choice,page,seed)
        if(audio)return audio
      }
      const result = tryGenerateGrammaireBlock(sourceConfig(page, choice), seed)
      if(result && choice.kind==='communication' && result.items[0]?.grammar) {
        const items=readingItems(choice,page,result.items[0].grammar)
        if(items)result.items=items
      }
      const pinned = page.fleSelection?.drill
      if (result && choice.kind === 'grammar' && activity.kind === 'drill' && lessonBank(activity.topic, activity.accord, activity.sheet.id) && pinned?.length) {
        const { units, presentations } = choice.bank
        const byId = new Map(units.map(unit => [unit.id, unit]))
        const ids = new Set([...pinned, ...result.items.map(item => item.grammar!.id)])
        result.items = Array.from(ids).flatMap(id => byId.get(id) ?? []).slice(0, result.items.length).map(unit => ({
          layout: 'grammar', prompt: unit.prompt, answer: unit.answers[0]!,
          grammar: createGrammarQuestion(unit, presentations[0]!, seed),
        }))
      }
      if (result) return { title: choice.kind === 'grammar' ? choice.bank.label : activity.label, ...result }
    }
  }
  return { title: 'FLE', instruction: '', items: [
    { layout: 'text', answer: '', prompt: 'Ce support est indisponible. Choisissez un autre support.' },
  ] }
}
