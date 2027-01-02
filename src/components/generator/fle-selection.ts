import { anciensAteliers, ateliers } from '@/fle/grammaire/a1/parcours'
import { atelierGrammaire } from '@/fle/grammaire/ateliers'
import { grammarVersion } from '@/fle/grammaire/banks'
import { secondeFeuille } from '@/fle/theorie'
import { shareVocabularyPage } from '@/fle/entrainement/blocs'
import { blockFromPage } from '@/math/page-model'
import { fleActivity } from '@/fle/catalog'
import { fleMenu, menuActivity, type FleMenu, type FleOption } from '@/fle/activity-menu'
import { readingBank, readingFormats, type formats } from '@/fle/ecrits'
import { readingIndices, extraReading, firstWriting, writingIndices, writingType, writtenOrder } from '@/fle/documents'
import { scenarioCount } from '@/fle/scenarios/count'
import { fleResources } from '@/fle/generate'
import { documentsFor, listeningOrder } from '@/fle/co/media'
import { listeningTracks } from '@/grammaire/theory/fle/banks'
import { fleTypeDefaults, lessonTopic } from '@/fle/curriculum'
import { dossierSteps } from '@/fle/dossier/worksheet'
import { unitFor, type Options } from '@/fle/dossier/parcours'
import { supplementDefaults } from '@/fle/grammar'
import { isFleDomain, fleLevelForDomain } from '@/fle/domains'
import type { Domain, ExerciseBlock, PageConfig } from '@/math/types'
import { defaultPage } from '@/math/catalog'
import { randomSeed } from '@/math/rng'
import { applyType, clearLibreContentFreeze } from './page-helpers'

export function selectFleOption(domain:Domain, block:ExerciseBlock, item:FleOption, sameUnit = true):Partial<ExerciseBlock> {
  const before = sameUnit ? block.fleDossier : undefined
  const initial = item.options
  const unit = item.type.topic === block.topic && sameUnit ? menuActivity(block) : undefined
  const saved = unit && block.fleVocabulary?.unit === unitFor(unit) ? block.fleVocabulary : undefined
  const words = before?.words ?? saved?.words
  const fleDossier = initial && {
    ...initial, words, track:initial.coMode!==before?.coMode ? initial.track : before?.track, advanced:before?.advanced,
    ...((initial.familyMode || initial.pronoun || initial.accordA1 || initial.origin || initial.etre || initial.greeting || initial.coMode) && {draw:randomSeed()}),
    ...(initial.context && initial.context===before?.context && {practice:before.practice,practiceQuantity:before.practiceQuantity,draw:before.draw}),
    ...(initial.part==='grammaire' && !initial.context && !before?.context && !initial.training && initial.possessive===before?.possessive && initial.familyMode===before?.familyMode && initial.pronoun===before?.pronoun && initial.greeting===before?.greeting && initial.accordA1===before?.accordA1 && initial.origin===before?.origin && initial.etre===before?.etre && {practiceQuantity:before?.practiceQuantity}),
    questions: before?.part === initial.part && before.coMode===initial.coMode ? before.questions : undefined,
    ...(initial.scenario != null && {scenario:initial.poMode==='scenes' ? (before?.poMode ? before.scenario ?? 0 : 0) :
      initial.part === 'CO' ? before?.track ?? 0 :
      initial.writingMode && (before?.writingMode!==initial.writingMode || before.scenario==null)
        ? writingIndices(item.writingUnit ?? item.type.topic,initial.writingMode)[0] :
      (before?.scenario ?? before?.track ?? 0) % scenarioCount(unit ? unitFor(unit) || unit.topic : item.type.topic, initial.part)}),
    ...(initial.training && {training:{...initial.training,
      ...(before?.training?.subject===initial.training.subject && before.training.ids?.includes(initial.training.ids![0]) &&
        {help:before.training.help,storyRevision:before.training.storyRevision,textIndex:before.training.textIndex,quantity:before.training.quantity,secondQuantity:before.training.secondQuantity,
          syllableColumns:before.training.syllableColumns,reconstruction:before.training.reconstruction,proposals:before.training.proposals}),
    }}),
  }
  if (fleDossier?.part==='CE' && fleDossier.scenario!=null && before?.part!=='CE') {
    const activity=unit ?? fleActivity(item.type.id)
    const indices=readingIndices(activity && unitFor(activity) || item.type.topic)
    if (!indices.includes(fleDossier.scenario)) fleDossier.scenario=indices[0]
  }
  const native = fleActivity(item.id)
  const previous = fleActivity(block.exerciseType)
  const sameCards = sameUnit && previous?.kind === 'page' && native?.kind === 'page' &&
    ['words','images'].includes(previous.page) && ['words','images'].includes(native.page)
  return {
    ...clearLibreContentFreeze(), ...applyType(item.type,block), ...fleTypeDefaults(domain,item.type.id),
    ...(item.supplement && { ...supplementDefaults(item.supplement), topic:block.topic }),
    fleQuestions: sameUnit && block.exerciseType===item.type.id ? block.fleQuestions : undefined,
    tcfFormModes: sameUnit && block.exerciseType===item.type.id && before?.part===initial?.part && before?.coMode===initial?.coMode ? block.tcfFormModes : undefined,
    tcfQuestionPageBreakBefore:sameUnit && before?.part===initial?.part && before?.coMode===initial?.coMode && (initial?.part==='CE'||initial?.part==='CO')
      ? block.tcfQuestionPageBreakBefore : undefined,
    fleDossier, fleVocabulary:!initial && words && unit ? {unit:unitFor(unit),words} : undefined, fleSelection:sameCards ? block.fleSelection : undefined, fleResourceKey:undefined,
  }
}

export function selectionFor(domain:Domain,block:ExerciseBlock) {
  if (!isFleDomain(domain)) return
  const topic = lessonTopic(fleLevelForDomain(domain),block.exerciseType,block.topic)
  const activity = menuActivity({...block,topic})
  return activity && fleMenu(activity,block)
}

// Associer chaque exercice à sa règle, même après plusieurs fiches préparatoires.
export function theoryFor(items:FleOption[], exercise:FleOption) {
  // Les notions complémentaires n’ont pas toutes une théorie dédiée.
  // Ne pas joindre automatiquement la première règle de la leçon.
  if (exercise.options?.context) return
  if (exercise.options?.grammarNotion)
    return items.find(i=>i.options?.part==='theorie' && i.options.step?.notion===exercise.options?.grammarNotion)
  if (exercise.category==='Grammaire' && (exercise.options?.greeting && exercise.options.part==='grammaire' || exercise.options?.accordA1 || exercise.options?.origin || exercise.options?.etre || !exercise.options && !exercise.supplement))
    return items.find(i=>i.options?.part==='theorie' && i.section===exercise.section)
  if (exercise.options?.part==='grammaire' && exercise.options.training) {
    const fiche=items.find(i=>i.options?.part==='theorie' && i.section===exercise.section)
    if (fiche) return fiche
  }
  if (exercise.options?.part==='grammaire') return items.find(i=>i.options?.part==='theorie' && !i.options.origin &&
    (!i.options.step?.notion || i.id==='theorie') && !!i.options.step?.verb===!!exercise.options?.step?.verb)
  if (exercise.category==='Grammaire' && exercise.supplement) {
    return items.find(i => {
      const type = fleActivity(i.id)
      return i.section === exercise.section && (type?.kind === 'b1' || (type?.kind === 'page' && type.greeting === 'politesse'))
    })
  }
}

// L’éditeur individuel connaît aussi les anciens supports de toute la leçon.
// Pour composer un dossier, ne proposer que le lexique et la grammaire du chapitre.
export function fleExerciseChoices(menu:FleMenu) {
  const objectives = menu.items.find(item=>item.options?.part==='objectifs')
  const available = objectives && menu.unit !== 'salutations'
    ? menu.items.filter(item=>item.options || item.category==='Grammaire' && ['nationalites','metiers'].includes(menu.unit) || item.category==='Communication' || item.category==='Mise en situation')
    : menu.items
  const items = available.filter(item=>item.section!=='Fiche enregistrée' && (item.category!=='Mise en situation' || item.options?.fide))
  const review = items.find(item=>item.id==='vocabulaire-50')
  const vocabulary = items.filter(item=>item.options?.view==='lexique' || item.explanation || item.options?.treeReading || item.options?.clockReading ||
    (item.options?.training?.sequence && item!==review))
  const initial = new Set<string>()
  if (objectives) {
    initial.add(objectives.id)
    if (review) initial.add(review.id)
    if (menu.unit === 'salutations') {
      for (const item of items) if (item.category === 'Grammaire' && !item.options?.context || item.category === 'Communication') initial.add(item.id)
    }
    for (const item of vocabulary) initial.add(item.id)
    for (const item of items) {
      if (item.options?.part==='theorie' || item.options?.part==='grammaire' && !item.options.context) initial.add(item.id)
    }
  }
  // Les compteurs fournissent déjà les compétences à l’ouverture.
  // Les anciens supports de communication restent disponibles sur demande.
  const current = menu.current
  if (!current.guide && current!==review && (menu.unit==='identite' || current.id!=='grammaire-17') && !current.skill && items.includes(current) && fleActivity(current.id)?.kind!=='skill') {
    const theory = theoryFor(items,current)
    if (theory) initial.add(theory.id)
    initial.add(current.id)
  }
  if(menu.complements.includes(current)){
    const theory=theoryFor([...items,...menu.complements],current)
    if(theory)initial.add(theory.id)
    initial.add(current.id)
  }
  return {items,objectives,vocabulary,review,initial}
}

// Un groupe par type. Seules les pages divisées en plusieurs lots de mots
// partagent leurs réglages. Remplacer un type ne touche jamais les voisins.
export function selectedFlePages(domain:Domain, block:ExerciseBlock, selected:readonly FlePick[],
  spacing:(id:string,domain:Domain)=>Partial<ExerciseBlock>):PageConfig[] | undefined {
  if (!isFleDomain(domain)) return
  const menu = selectionFor(domain,block)
  if (!menu) return
  const base = defaultPage(domain)
  const byId = new Map([...menu.items,...menu.complements].map(item=>[item.id,item]))
  // Une variante enregistrée sans entrée distincte conserve sa banque.
  if (menu.current.options?.cahierA1) byId.set(menu.current.id,menu.current)
  // Certaines sélections historiques ne contiennent que la clé et la quantité.
  // Résoudre ces clés à l’import, sans les réintroduire dans le menu du cahier.
  if (domain==='fle-a1' && ateliers(menu.unit)) {
    const support=menu.items.find(i=>i.options?.training?.subject==='grammaire')
    if (support) for (const {id} of selected) {
      if (byId.has(id)) continue
      const previous=Number(id.replace(/^grammaire-/,''))
      const archived=anciensAteliers(menu.unit)?.[previous]
      if(archived && id==='grammaire-'+previous){
        byId.set(id,{...support,id,label:archived[0],options:{part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[previous]}}})
        continue
      }
      const ancien=/^grammaire(?:-([1-9]|1[0-6]))?$/.exec(id)
      if (!ancien) continue
      const code=Number(ancien[1] ?? 0)
      const revision=grammarVersion(menu.unit).grammarRevision
      // Les premières versions de la description et du temps avaient 16 formats.
      // Un numéro absent de la révision 3 doit retrouver sa banque de révision 2.
      const grammarRevision=revision===3 && code && !atelierGrammaire(menu.unit,code,3) ? 2 : revision
      byId.set(id,{...support,id,options:{part:'grammaire',grammarRevision,
        ...(code>0 && {training:{subject:'grammaire',ids:[code]}})}})
    }
  }
  const lexiconGroup = domain==='fle-a1' || domain==='fle-a2' ? randomSeed() : undefined
  // Toutes les présentations de la même banque se partagent un tirage sans remise.
  const grammarDraw = randomSeed()
  const activities = selected.flatMap<PageConfig>(({id,key,track,advanced,scenario,aid,format,quantity,secondQuantity,textIndex,reconstruction,proposals,syllableColumns})=>{
    const item = byId.get(id)
    if (!item) return []
    if(item.section==='Fiche enregistrée' && block.fleDossier && item.options===block.fleDossier && quantity==null)
      return [{...base,...block,exerciseType:item.type.id}]
    const patch = selectFleOption(domain,{...block,topic:menu.topic},item)
    if (lexiconGroup && item.category==='Vocabulaire' && !item.guide && item.options?.part!=='objectifs') {
      if (patch.fleDossier) patch.fleDossier.lexiconGroup = lexiconGroup
      else patch.fleVocabulary = {...patch.fleVocabulary,unit:menu.unit,lexiconGroup}
    }
    const training = patch.fleDossier?.training
    if (patch.fleDossier?.grammarRevision) patch.fleDossier.draw = grammarDraw
    if (patch.fleDossier?.possessive) {
      patch.fleDossier.draw=patch.fleDossier.possessive==='tableau'?0:randomSeed()
      patch.fleDossier.practiceQuantity=quantity
    }
    if (patch.fleDossier?.treeReading || patch.fleDossier?.clockReading) {
      patch.fleDossier.draw=randomSeed()
      patch.fleDossier.practiceQuantity=quantity
    }
    if (training && quantity != null) training.quantity = quantity
    if (!training && patch.fleDossier?.part==='grammaire' && quantity!=null) patch.fleDossier.practiceQuantity = quantity
    if (training?.sequence) {
      if (id==='vocabulaire-49' && textIndex!==undefined) training.textIndex = textIndex ?? undefined
      if (secondQuantity != null) training.secondQuantity = secondQuantity
      if (aid != null) training.help = aid ? 'guide' : 'autonome'
      if (proposals) training.proposals = proposals
      if (id==='vocabulaire-3' && syllableColumns) training.syllableColumns = syllableColumns
      if (reconstruction) training.reconstruction = reconstruction
      patch.fleDossier!.draw = randomSeed() % 2147483646 + 1
    }
    // Sans numéro, la PO reprend le jeu original du sous-thème.
    if (patch.fleDossier && id === 'PO' && scenario == null && menu.unit!=='salutations') {
      const previous = block.fleDossier
      patch.fleDossier = {...patch.fleDossier, scenario:undefined, track:undefined,
        ...(previous?.part==='PO' && previous.scenario==null && {draw:previous.draw,draws:previous.draws})}
    }
    if (patch.fleDossier?.coMode==='document') patch.fleDossier.track=track ?? patch.fleDossier.track ?? 0
    if (patch.fleDossier && scenario != null) {
      patch.fleDossier = {...patch.fleDossier,scenario,
        ...(patch.fleDossier.writingMode && {writingMode:writingType(menu.unit || menu.topic,scenario)}),
        ...(id==='CE' && (scenario!==block.fleDossier?.scenario || (advanced!=null && advanced!==!!block.fleDossier?.advanced)) && {questions:undefined}),
        advanced:advanced ?? patch.fleDossier.advanced,track:track ?? patch.fleDossier.track}
    }
    const config:PageConfig = {
      ...base, ...patch, ...spacing(item.type.id,domain), difficulty:block.difficulty,
      ...(id === menu.current.id && !item.options && {
        fleSelection:block.fleSelection,
        fleResourceKey:block.fleResourceKey, grammarCoFormat:block.grammarCoFormat,
        grammarSupportId:block.grammarSupportId, grammarCoAudioId:block.grammarCoAudioId,
      }),
      ...(key && { fleResourceKey:key }),
    }
    if ((key && key!==block.fleResourceKey) ||
        (scenario!=null && block.fleDossier && scenario!==block.fleDossier.scenario)) {
      config.tcfFormModes=undefined
      config.tcfQuestionPageBreakBefore=undefined
    }
    if (id === 'CE' && scenario != null) {
      const lecture = readingBank(menu.unit)?.[scenario]
      const supplement = extraReading(menu.unit,scenario)
      const count = domain==='fle-a1' ? (config.fleDossier?.advanced ? 10 : 5) : 0
      if (supplement) {
        const size = supplement.source.questions.filter(q=>q.type_reponse==='qcm_texte').length
        config.tcfFormModes = format==='lignes' || format==='qcm_texte' ? Array(count || size).fill(format) : undefined
      } else if (lecture) {
        const mode = readingFormats(menu.unit).find(f=>f===format)
        config.tcfFormModes = mode ? Array(count || lecture.length-3).fill(mode) : undefined
      }
    }
    // Le dossier peut reprendre l’exercice ouvert, y compris une ancienne
    // banque de possessifs dont la clé de menu est restée identique. Garder
    // le tirage avec ses indices et ses corrections, sans le propager aux voisins.
    const active=block.fleDossier
    if ((domain==='fle-a1' || domain==='fle-a2') && item===menu.current && active?.part==='grammaire' && active.practice &&
        (quantity==null || quantity===active.practice.ids.length) && (active.training?.ids?.length??1)===1 &&
        (active.step?.session?.tasks.length??1)===1) {
      return [{...config,fleDossier:{...active,group:randomSeed()}}]
    }
    const activity = fleActivity(item.type.id)
    if (!patch.fleDossier || patch.fleDossier.coMode || !activity || activity.lesson === 'B1') return [config]
    const options:Options = {...patch.fleDossier, group:randomSeed(),
      track:track ?? patch.fleDossier.track, advanced:advanced ?? patch.fleDossier.advanced}
    // Un onglet par activité, avec toutes ses feuilles et un tirage commun.
    if (options.part==='theorie' && (menu.unit==='etatCivil' || menu.unit==='a1-l02' || menu.unit==='nationalites' || menu.unit==='metiers' || secondeFeuille(options.notion)))
      return [{...config,fleDossier:options}]
    if (options.possessive || options.familyMode || options.pronoun || options.treeReading || options.clockReading || options.context || options.accordA1 || options.origin || options.etre || options.greeting || options.fide || training?.subject==='vocabulaire' || options.view==='explanation' || options.view==='lexique')
      return [{...config,fleDossier:options}]
    return dossierSteps(activity.lesson,unitFor(activity),options).filter(step=>!step.cardSide).map(step=>({
      ...config, fleDossier:{...options,step},
    }))
  })
  const pages: PageConfig[] = []
  for (const page of activities) {
    const previous=pages.at(-1)
    if (previous && !previous.extraBlocks?.length && shareVocabularyPage(previous,page)) {
      previous.extraBlocks=[blockFromPage(page)]
    } else pages.push(page)
  }
  return pages
}

export type FlePick = {id:string, syllableColumns?:1|2, quantity?:number, secondQuantity?:number, textIndex?:number|null, proposals?:'colors'|'plain'|'none', reconstruction?:'puzzle'|'slashes', format?:typeof formats[number], aid?:boolean, key?:string, track?:number, advanced?:boolean, scenario?:number}

// Les trois compteurs partagent la banque PE. Les numéros des sujets restent absolus.
export function writingPicks(menu:FleMenu,block:ExerciseBlock) {
  if (!menu.items.some(o=>o.id==='PE2')) return {PE:comprehensionPicks(menu,block,'PE'),PE2:[] as FlePick[],PE3:[] as FlePick[]}
  const current=block.fleDossier?.part==='PE' ? block.fleDossier.scenario : undefined
  function group(id:'PE'|'PE2'|'PE3') {
    const ids=writingIndices(menu.unit || menu.topic,menu.items.find(i=>i.id===id)!.options!.writingMode)
    if (current!=null && ids.includes(current)) ids.unshift(...ids.splice(ids.indexOf(current),1))
    return ids.map(scenario=>({id,scenario}))
  }
  return {PE:group('PE'),PE2:group('PE2'),PE3:group('PE3')}
}

// Commencer par le support affiché et ne jamais réutiliser une piste dans la fiche.
export function comprehensionPicks(menu:FleMenu, block:ExerciseBlock, skill:NonNullable<FleOption['skill']>|'CO2'|'PO2'):FlePick[] {
  const seen = new Set<string>()
  const picks:FlePick[] = []
  if (skill==='CO2') return menu.items.some(o=>o.id==='CO2') ? Array.from({length:6},()=>({id:'CO2'})) : []
  if (skill==='PO2') {
    if (!menu.items.some(o=>o.id==='PO2')) return []
    const total=scenarioCount(menu.unit,skill)
    const start=block.fleDossier?.poMode ? block.fleDossier.scenario ?? 0 : 0
    return Array.from({length:total},(_,i)=>({id:'PO2',scenario:(start+i)%total}))
  }
  const choices = menu.items.filter(o=>o.skill === skill && o.id!=='CO2' && o.id!=='PO2' && o.id!=='PE2' && o.id!=='PE3')
    .sort((a,b)=>Number(b === menu.current)-Number(a === menu.current) || Number(!!b.options)-Number(!!a.options))
  function add(pick:FlePick, keys:string[]) {
    if (keys.some(key=>seen.has(key))) return
    keys.forEach(key=>seen.add(key))
    picks.push(pick)
  }
  for (const {id,options,type} of choices) {
    if (options) {
      if (skill !== 'CO') {
        const unit = menu.unit || menu.topic
        const start = skill==='PE' && block.fleDossier?.part!=='PE' ? firstWriting(unit)
          : block.fleDossier?.scenario ?? block.fleDossier?.track ?? 0
        if (skill==='PE' || skill==='CE') {
          for (const scenario of writtenOrder(unit,skill,start)) picks.push({id,scenario})
        } else {
          const total = scenarioCount(unit,skill)
          for (let i=0; i<total; i++) picks.push({id,scenario:(start+i)%total})
        }
        if (skill==='PO' && menu.unit!=='salutations') {
          if (block.fleDossier?.part==='PO' && block.fleDossier.scenario==null) picks.unshift({id})
          else picks.push({id})
        }
      } else {
        const unit = menu.unit || menu.topic
        const available = documentsFor(unit)
        const start = block.fleDossier?.coMode==='document' ? block.fleDossier.track : undefined
        for (const track of listeningOrder(unit,start)) add({id,track},[available[track].src])
      }
      continue
    }
    const activity = fleActivity(type.id)
    if (!activity) continue
    const selected = block.exerciseType === id ? block.fleResourceKey : undefined
    const resources = fleResources(activity,selected)
    const start = selected ? resources.findIndex(r=>r.key === selected) : block.fleDossier?.scenario ?? 0
    for (let i=0;i<resources.length;i++) {
      const scenario = ((start>=0 && start<resources.length ? start : 0)+i)%resources.length
      const choice = resources[scenario]
      if (choice.kind !== 'communication') continue
      add({id,key:choice.key,scenario},[choice.support.id,...listeningTracks(choice.support)])
    }
    if (!resources.length) picks.push({id})
  }
  return picks
}
