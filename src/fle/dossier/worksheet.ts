import { parcoursA2 } from '../grammaire/a2/parcours'
import { ateliers } from '../grammaire/a1/parcours'
import { clockPractice } from '../vocabulaire/cadrans'
import { possessivePractice } from '../grammaire/possessifs'
import { sceneRevisionFor } from '../co/scene-revision'
import { renewContext } from '../grammaire/contextes'
import { listeningOrder } from '../co/media'
import { familyPractice, familyModes, relationModes, type FamilyMode } from '../grammaire/relations'
import { pronounPractice } from '../grammaire/exercices-pronoms'
import { treePractice, treeQuestions } from './tree-reading'
import { notionFor } from './notions'
import { notions, secondeFeuille } from '../theorie'
import { accordRange } from '../grammaire/accords-a1'
import { originRange } from '../grammaire/origine'
import { etreRange } from '../grammaire/etre'
import { splitVocabularyBlock } from '../entrainement/blocs'
import { progression } from '../entrainement/progression'
import { readingIndex, readingIndices, writingIndices, writingType } from '../documents'
import { writingVersion } from '../ecrits'
import { grammarVersion } from '../grammaire/banks'
import { scenarioCount } from '../scenarios/count'
import type { PageConfig } from '@/math/types'
import type { Course } from '@/grammaire/theory/fle/course'
import { createRng, randomSeed, shuffle } from '@/math/rng'
import { fleActivity, type FleActivity } from '../catalog'
import { isThemePage, themeActivity } from '../vocabulaire/themes'
import { lessonBank } from '../enchante/bank'
import { oralArt } from './oral-art'
import { babyOnTree, hasFamilyTree, plan, unitFor, vocabulary, wordBank, lexiconSize, type Word, type Options, type Step } from './parcours'

const familyDefaults:Partial<Record<string,FamilyMode>>={situation:'accordChoix',temps:'calendrier',prepositions:'aide'}

/** Une configuration par page. Le lien entre pages survit à la sauvegarde de la fiche. */
export function dossierPages(base: PageConfig, lesson: Course, unit: string, settings?: Options): PageConfig[] {
  const { words, advanced, track } = settings ?? {}
  const series=ateliers(unit) ?? (!settings?.training && parcoursA2[unit] || undefined)
  const training=series && settings?.training?.subject==='grammaire' && !settings.training.ids?.length
    ? {...settings.training,ids:Object.keys(series).map(Number)} : settings?.training
  const revision=grammarVersion(unit).grammarRevision
  const options = { words, advanced, track, training, group: randomSeed(), part: 'all' } as const
  const firstId=Number(Object.keys(series ?? {})[0] ?? 4)
  const introduction: Options['training'] = {subject:'grammaire',ids:[firstId]}
  const firstExercise = !!series && !training
    ? plan(lesson,unit,{part:'grammaire',grammarRevision:revision,training:introduction})[0]
    : undefined
  const steps=plan(lesson, unit, {...options,grammarRevision:revision}).flatMap(step=>
    step.part==='theorie' && ateliers(unit) ? notions(unit).map(page=>({...step,notion:page.id})) : [step])
  const ordered: {step:Step,familyMode?:FamilyMode}[] = unit==='etatCivil'||unit==='parente' ? steps.flatMap(step=>{
    if(step.part==='grammaire')return []
    if(step.part!=='theorie')return [{step}]
    return [{step},...relationModes.filter(mode=>familyModes[mode][0]===step.notion)
      .map(familyMode=>({step:{...step,part:'grammaire' as const},familyMode}))]
  }) : steps.map(step=>({step}))
  return ordered.map(({step,...extra}) => ({
    ...base, tcfFormModes:settings?.part===step.part ? base.tcfFormModes : undefined,
    fleDossier: { ...options, part: step.part, step, ...(step.accordA1 && {accordA1:step.accordA1}),
      ...(step.part==='grammaire' && !extra.familyMode && firstExercise && {step:firstExercise,training:introduction}),
      ...(step.part==='grammaire' && step.notion && {familyMode:familyDefaults[step.notion]}), ...(step.part==='grammaire' && step.notion && {grammarNotion:notionFor(unit,step.notion)?.[0]}), ...((step.part === 'theorie' || step.part === 'grammaire') && grammarVersion(unit)),
      ...extra,
      questions:settings?.part===step.part ? settings.questions : undefined },
  }))
}

export function stepId(step: Step) {
  if (step.accordA1) return 'accord-'+step.accordA1
  if (step.tree) return 'lexique-tree'
  if (step.familyRoles) return 'lexique-roles'
  if (step.notion) return step.part + '-' + step.notion
  if (step.verb) return step.part + '-verb'
  if (step.session) return step.part + '-session-' + step.session.tasks.map(t => t.id + '.' + t.batch).join('-')
  return step.part + '-' + (step.map ? 'map' : step.practice ?? step.index)
}

// Le menu des activités individuelles affiche aussi « Je retrouve les mots ».
// Il utilise la même banque et la même pagination que le dossier généré.
export function individualVocabulary(activity: FleActivity): Options | undefined {
  if (activity.kind !== 'page' || !isThemePage(activity.page)) return
  const { section } = themeActivity(activity.page)
  if (section === 'Vocabulaire') return { part:'lexique', view:'lexique' }
  return { part:'vocabulaire', view: section === 'Fiche' ? 'match' : 'practice' }
}

export function withRoleCards(steps: Step[]) {
  return steps.flatMap<Step>(s => s.part === 'PO' && !s.cardSide
    ? [s, { ...s, cardSide: 'recto' }, { ...s, cardSide: 'verso' }]
    : [s])
}

export function dossierSteps(lesson: Course, unit: string, options: Options) {
  if (options.familyMode || options.pronoun) {
    const {draw,practiceQuantity}=options
    const bank=options.familyMode ? familyPractice(options.familyMode,draw,practiceQuantity)
      : pronounPractice(options.pronoun!,draw,practiceQuantity)
    const total=bank.pool.defaults!.length
    return [{part:'grammaire',index:0,count:1,grammarBatch:{offset:0,length:total,total}} as Step]
  }
  if(options.possessive){
    const total=options.possessive==='texte'?1:possessivePractice(options.possessive,options).pool.defaults!.length
    return [{part:'grammaire',index:0,count:1,grammarBatch:{offset:0,length:total,total}} as Step]
  }
  if (options.clockReading) {
    const total=clockPractice(options).pool.defaults!.length
    return [{part:'vocabulaire',index:0,count:1,vocabularyBatch:{offset:0,length:total,total}} as Step]
  }
  if (options.treeReading) {
    const words=options.words ?? vocabulary(lesson,unit)
    const total=treePractice(unit,words,options).pool.defaults!.length
    return [{part:'vocabulaire',index:0,count:1,vocabularyBatch:{offset:0,length:total,total}} as Step]
  }
  const accordA1=options.accordA1 ?? options.step?.accordA1
  if (accordA1) {
    const {value}=accordRange(accordA1,options.practiceQuantity)
    return [{part:'grammaire',accordA1,index:0,count:1,grammarBatch:{offset:0,length:value,total:value}} as Step]
  }
  if (options.origin==='theorie') return [{part:'theorie',map:true,index:0,count:1} as Step]
  if (options.origin) {
    const {value}=originRange(options.practiceQuantity,options.origin)
    return [{part:'grammaire',index:0,count:1,grammarBatch:{offset:0,length:value,total:value}} as Step]
  }
  if (options.etre) {
    const {value}=etreRange(options.etre,options.practiceQuantity)
    return [{part:'grammaire',index:0,count:1,grammarBatch:{offset:0,length:value,total:value}} as Step]
  }
  // Les anciennes fiches conservaient la position du groupe et parfois une
  // seconde consigne supprimée depuis. Se fier aux identifiants restés stables.
  const saved = options.step?.session
  if (options.step && saved && options.training?.subject==='vocabulaire' && saved.tasks.some(t=>t.id===18)) {
    const rest = saved.tasks.filter(t=>t.id!==18)
    const tasks = rest.length ? rest : saved.tasks.map(t=>({...t,id:17}))
    return [{...options.step, session:{...saved,stage:options.training.sequence ? progression.findIndex(([,items])=>items.some(([id])=>id===tasks[0].id)) : saved.stage,tasks}}]
  }
  if (options.training?.sequence && options.step && saved) {
    const tasks = saved.tasks.filter(t=>t.id!==16 && t.id!==25)
    const active = tasks.length ? tasks : saved.tasks
    const current = active.map(t=>({...t,id:({16:3,25:48,26:28} as Record<number,number>)[t.id] ?? t.id}))
    const stage = progression.findIndex(([,items])=>items.some(([id])=>id===current[0].id))
    return [{...options.step,session:{stage,tasks:current}}]
  }
  const notion=options.notion ?? options.step?.notion
  // La fiche ancienne sans identifiant conserve sa page de cours originale.
  const pages=!notion && ateliers(unit) && grammarVersion(unit).grammarRevision!==3 ? [] : notions(unit,notion)
  const source = (options.step ? [options.step] : plan(lesson, unit, options)).flatMap(step=>{
    if (step.part!=='theorie' || !pages.length) return [step]
    const id=options.notion ?? step.notion
    // Une ancienne sélection globale se déplie, une sélection précise reste seule.
    const selected=pages.filter(p=>!id || p.id===id)
    return (selected.length ? selected : pages).map(p=>({...step,notion:p.id,index:0,count:1}))
  })
  // Un seul onglet et une seule sélection pour les deux feuilles de théorie,
  // y compris quand l’ancienne fiche mémorise seulement l’étape de départ.
  const expanded = (unit==='etatCivil' && notion==='temps') || unit==='nationalites' || unit==='metiers' || unit==='a1-l02' || secondeFeuille(notion)
    ? source.flatMap(step=>step.part==='theorie' ? [0,1].map(index=>({...step,index,count:2})) : [step])
    : source
  // L’arbre et les cartes explicatives suivent le premier lot de mots.
  // Conserver les indices des autres lots pour les tirages et les QR imprimés.
  const steps = hasFamilyTree(unit) && (!options.view || options.view==='lexique')
    ? expanded.flatMap<Step>(step => {
      if (step.part!=='lexique' || step.tree || step.familyRoles) return step
      const extra = babyOnTree(unit, options.words)
      if (extra && step.index===1) return []
      const count = extra ? 3 : step.count+2
      return step.index===0 ? [
        {...step,count},
        {...step,count,index:1,tree:true},
        {...step,count,index:2,familyRoles:true},
      ] : {...step,count}
    })
    : expanded
  // La fiche et les deux faces partagent la même configuration de PO.
  if (options.view==='lexique' && hasFamilyTree(unit)) return steps
  if (options.training || options.view && options.step || options.poMode==='scenes') return steps
  if (!options.view) return (unit==='salutations' || oralArt(unit)) ? withRoleCards(steps) : steps
  const selected = steps.filter(s => {
    switch (options.view) {
      case 'practice': return s.practice === 'words'
      case 'application': return s.practice === 'task'
      case 'map': return s.map
      default: return !s.practice && !s.map
    }
  })
  return selected.map(s => ({ ...s, count: selected.length, index: s.practice || s.map ? 0 : s.index }))
}

// Les cartes de départ pilotent les activités de cette génération. Adapter
// une activité seule lui donne sa propre sélection, sans modifier les autres.
export function editDossier(pages: PageConfig[], index: number, next: Options) {
  const previous=pages[index]
  if (previous.fleDossier?.training?.sequence && previous.fleDossier.training.ids?.length===2) {
    const {domain,extraBlocks,...original}=previous
    const [first,second]=splitVocabularyBlock(original)
    if (second) {
      pages=pages.slice()
      pages[index]={...first,domain,extraBlocks:[second,...extraBlocks ?? []]}
      if (next.training?.ids?.length===2) next={...next,training:first.fleDossier?.training,step:undefined}
    }
  }
  const before = pages[index].fleDossier!
  if (before.lexiconGroup == null || before.words === next.words) return editGroup(pages,index,next)
  if (before.view !== 'lexique') return editGroup(pages,index,{...next,lexiconGroup:undefined})

  const lexiconGroup = before.lexiconGroup
  const linked = new Set<number>()
  let result = pages.map(page=>{
    const options = page.fleDossier
    if (options?.lexiconGroup === lexiconGroup && options.group != null && options.group !== before.group)
      linked.add(options.group)
    if (page.extraBlocks?.some(block=>block.fleDossier?.lexiconGroup===lexiconGroup)) {
      page={...page,extraBlocks:page.extraBlocks.map(block=>block.fleDossier?.lexiconGroup===lexiconGroup
        ? {...block,fleDossier:{...block.fleDossier,words:next.words}} : block)}
    }
    if (page.fleVocabulary?.lexiconGroup === lexiconGroup)
      return {...page,fleVocabulary:{...page.fleVocabulary,words:next.words}}
    return page
  })
  for (const group of linked) {
    const position = result.findIndex(p=>p.fleDossier?.group===group)
    if (position<0) continue
    const settings = result[position].fleDossier!
    const updated = {...settings,practice:undefined,words:next.words}
    const type = fleActivity(result[position].exerciseType)
    const emptyTree = settings.treeReading && type && next.words && !treeQuestions(unitFor(type),next.words,settings.treeReading,settings.familyIndex).length
    if (emptyTree || (settings.training && type && type.lesson !== 'B1' && !plan(type.lesson,unitFor(type),updated).length)) {
      result = result.filter(page=>page.fleDossier?.group!==group)
    } else result = editGroup(result,position,updated).pages
  }
  return editGroup(result,result.indexOf(pages[index]),next)
}

function editGroup(pages: PageConfig[], index: number, next: Options) {
  const source = pages[index]
  const before = source.fleDossier!
  const activity = fleActivity(source.exerciseType)!
  if (!before.step) return {pages:pages.map((page,i)=>i===index ? {...page,fleDossier:next} : page),index}
  if (before.group == null || !activity || activity.lesson === 'B1') return { pages, index }
  const lesson = activity.lesson
  const unit = unitFor(activity)
  const resized = next.words !== before.words
  const linked = (p: PageConfig) => p.fleDossier?.group === before.group && p.fleDossier?.step &&
    p.exerciseType === source.exerciseType && p.topic === source.topic
  if (before.training && next.training) {
    const group = pages.filter(linked)
    const steps = plan(lesson, unit, next)
    const activeId = stepId(before.step)
    const saved = new Map(group.map(p => [stepId(p.fleDossier!.step!),p]))
    const rebuilt = steps.map(step => {
      const old = saved.get(stepId(step))
      return { ...(old ?? {...source,extraBlocks:undefined}), fleDossier:{
        ...next, step, draw:old===source ? next.draw : old?.fleDossier?.draw ?? next.draw, draws:undefined,
        practice:resized ? undefined : old===source ? next.practice : old?.fleDossier?.practice,
      }}
    })
    let cursor = 0
    const result = pages.flatMap(page => {
      if (!linked(page)) return [page]
      const start = cursor++
      return rebuilt.slice(start,cursor === group.length ? rebuilt.length : cursor)
    })
    const current = rebuilt.find(p => stepId(p.fleDossier.step) === activeId) ?? rebuilt[Math.min(group.indexOf(source),rebuilt.length-1)]
    return {pages:result,index:result.indexOf(current)}
  }
  const shared = {
    ...(resized && { words: next.words }),
    ...(next.track !== before.track && { track: next.track }),
    ...(next.advanced !== before.advanced && { advanced: next.advanced }),
  }
  // Ne recréer que les pages de cartes devenues nécessaires. Conserver les
  // réglages et le tirage des autres exercices, même après un déplacement.
  const changes = new Map<number, PageConfig[]>()
  if (resized) {
    for (const part of ['lexique', 'vocabulaire'] as const) {
      const positions = pages.flatMap((p, i) => linked(p) && p.fleDossier!.part === part ? [i] : [])
      if (!positions.length) continue
      const steps = dossierSteps(lesson, unit, { ...next, part, step: undefined })
      const oldIds = new Set(dossierSteps(lesson, unit, { ...before, part, step: undefined }).map(stepId))
      const anchor = positions.findLast(i => {
        const step = pages[i].fleDossier!.step!
        return !step.map && !step.practice
      }) ?? positions[0]
      for (const i of positions) {
        const page = pages[i]
        const options = page.fleDossier!
        const step = steps.find(s => stepId(s) === stepId(options.step!))
        const added = i === anchor ? steps.filter(s => !oldIds.has(stepId(s))) : []
        const result = step ? [{ ...page, fleDossier: { ...options, ...shared, step } }] : []
        for (const s of added) result.push({
          ...page, extraBlocks: undefined, fleDossier: { ...options, ...shared, step: s, draw: undefined },
        })
        changes.set(i, result)
      }
    }
  }
  const result: PageConfig[] = []
  let active = index
  pages.forEach((page, i) => {
    if (i === index) active = result.length
    const replacement = changes.get(i)
    if (replacement) {
      if (!replacement.length && i === index) active = Math.max(0, active - 1)
      result.push(...replacement)
    } else if (i === index || (linked(page) && Object.keys(shared).length)) {
      const old = page.fleDossier!
      const options = i === index ? next : {...old,...shared}
      const changed = options.scenario!==old.scenario ||
        (old.part==='CE' && old.advanced!==options.advanced) ||
        (old.part==='CO' && old.track!==options.track)
      result.push({...page, fleDossier:options, ...(changed && {tcfFormModes:undefined})})
    }
    else result.push(page)
  })
  return { pages: result, index: active }
}

export function canDraw(options: Options) {
  const { part, step } = options
  if (options.context && options.practice && options.draw===undefined) return options.practice.ids.length>1
  return !step?.map && !['guide', 'objectifs', 'theorie', 'bilan'].includes(part)
}

// Le numéro du tirage est enregistré sur la page, jamais déduit de sa position.
// Revenir sur une page ou afficher le corrigé ne doit pas modifier les réponses.
export function redrawDossier(options: Options, seed: number, trackCount: number, target?: string, unit = '') {
  if (!canDraw(options)) return options
  if (options.context && (!options.practice || options.draw!==undefined)) return renewContext(options,seed)
  if(options.possessive==='classer')return {...options,draw:(options.draw??0)+1}
  if(options.practice && options.scenario==null){
    if(options.practice.ids.length<2)return options
    const {ids}=options.practice
    const next=ordered(ids,seed)
    if(next.every((id,i)=>id===ids[i]))next.push(next.shift()!)
    return {...options,practice:{...options.practice,ids:next}}
  }
  const single = options.training?.subject!=='vocabulaire' && !options.step && target?.startsWith('fle:') ? target.slice(4) : undefined
  if(options.possessive || options.treeReading || options.clockReading) return {...options,draw:(options.draw??0)+1,draws:undefined}
  if(options.part==='PE' && options.writingMode && unit) {
    const writingMode=writingType(unit,options.scenario ?? 0) ?? options.writingMode
    const choices=writingIndices(unit,writingMode).filter(i=>i!==options.scenario)
    if (!choices.length) return options
    return {...options,writingMode,writingPhoto:undefined,scenario:choices[Math.abs(seed)%choices.length],practice:undefined,practiceQuantity:undefined}
  }
  if(options.coMode==='document'){
    const available=listeningOrder(unit,options.track ?? 0)
    const track=available[1+Math.abs(seed)%Math.max(1,available.length-1)] ?? available[0]
    return {...options,track,questions:undefined,draw:seed,draws:undefined}
  }
  if (options.coMode==='scenes') return {...options,sceneRows:undefined,sceneRevision:sceneRevisionFor(unit),draw:(options.draw ?? 0)+1}
  if (options.familyMode || options.pronoun || options.accordA1 || options.step?.accordA1 || options.origin || options.etre || options.greeting || unit==='salutations' && options.part==='CO') {
    return {...options,draw:(options.draw ?? 0)+1}
  }
  const previous = (single && options.draws?.[single]) || options.draw || 0
  const draw = Math.abs(seed) % 2147483646 + 1
  const track = options.track ?? 0
  const readings = options.part==='CE' && unit ? readingIndices(unit) : undefined
  const total = readings?.length ?? scenarioCount(unit, options.poMode==='scenes' ? 'PO2' : options.part)
  const current = readings ? readings.indexOf(readingIndex(unit,options.scenario ?? 0)) : options.scenario ?? 0
  const next = (current+1+draw%Math.max(1,total-1))%total
  // Alterner la parité garantit un autre ordre, même avec deux cartes.
  const renewed = draw % 2 === previous % 2 ? draw + 1 : draw
  const listening = single ? single.startsWith('CO-') : options.part === 'CO' || options.part === 'all'
  return {
    ...options, ...(options.part === 'grammaire' && grammarVersion(unit)),
    ...(options.practice && {practice:undefined,practiceQuantity:undefined}),
    ...(single ? { draws: { ...options.draws, [single]: renewed } } : { draw: renewed, draws: undefined }),
    ...(options.scenario != null && !listening && {
      ...(options.part === 'PE' && {...writingVersion(unit),writingPhoto:undefined}),
      ...(readings && {questions:undefined}),
      scenario:readings ? readings[next] : next,
    }),
    ...(listening && trackCount > 1 &&
      { track: (track + 1 + draw % (trackCount - 1)) % trackCount,
        scenario:(track + 1 + draw % (trackCount - 1)) % trackCount }),
  }
}

export function ordered<T>(values: readonly T[], draw = 0) {
  if (!draw || values.length < 2) return values.slice()
  const result = shuffle(createRng(draw), values)
  const start = result.findIndex(item => values.indexOf(item) % 2 === draw % 2)
  if (start > 0) [result[0],result[start]] = [result[start],result[0]]
  return result
}

// Le QR et le téléchargement suivent la pagination et les tirages de l’imagier.
export function lexiconOrder(words: Word[], options: Options, unit = '') {
  const size = lexiconSize(unit)
  const result: Word[] = []
  for (let i = 0; i < words.length; i += size) {
    const draw = options.draws?.['lexique-' + i / size] ?? options.draw
    result.push(...ordered(words.slice(i,i+size),draw))
  }
  return result
}

// Les sélecteurs « Mot 1, Mot 2… » des activités courtes peuvent aussi
// servir de point de départ au dossier.
export function selectedWords(activity: FleActivity, rows?: number[]) {
  if (!rows?.length || activity.kind !== 'page' || !['words','images'].includes(activity.page)) return
  const bank = lessonBank(activity.topic, activity.accord, activity.sheet.id)
  if (!bank) return
  const available = wordBank(activity.lesson, unitFor(activity))
  const picked = [...new Set(rows)].flatMap(row => {
    const word = bank.images[row]?.word
    return available.find(item => item.word === word) ?? []
  })
  if (picked.length) return picked
}
