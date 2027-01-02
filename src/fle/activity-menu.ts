import { writingType } from './documents'
import { parcoursA2 } from './grammaire/a2/parcours'
import { complementA1 } from './grammaire/a1/complements'
import { complementsRencontres, leconsFamille } from './grammaire/a1/rencontres/menu'
import { ateliers, indexTheorie } from './grammaire/a1/parcours'
import { timeThemes } from './vocabulaire/temps'
import { clockTitles } from './vocabulaire/cadrans'
import { formats, modes } from './grammaire/possessifs'
import { sceneRevisionFor } from './co/scene-revision'
import { grammarUnit } from './grammaire/questions'
import { contextsFor } from './grammaire/contextes'
import { initialListeningTrack, oralLabels } from './co/media'
import { identityOrder } from './entrainement/plan'
import { accordMenu } from './grammaire/accords-a1'
import { originLabels } from './dossier/parcours'
import { treeQuestions, treeTitles } from './dossier/tree-reading'
import { familyModes, relationModes, stages } from './grammaire/relations'
import { notionFor, notionsFor, practiceNotion } from './dossier/notions'
import { etreFormats, verbLabel, type EtreFormat } from './grammaire/etre'
import { ready, titles as fideTitles, situationsFor } from './fide/catalogue'
import { notions as otherNotions } from './theorie'
import { greetingExercises, greetingUnit, greetingTheory, subjectPage } from './salutations'
import { exerciseTitle } from './entrainement/titles'
import { writingVersion } from './ecrits'
import { lessonB1 } from './b1/programme'
import type { ExerciseBlock, ExerciseType } from '@/math/types'
import { fleActivity, fleTypes, type FleActivity } from './catalog'
import { lessonActivities } from './curriculum'
import { lessonSupplements, type Supplement } from './grammar'
import { chapter, dossierActivity, parts, plan, unitFor, unitTitles, vocabulary, type Options } from './dossier/parcours'
import { individualVocabulary } from './dossier/worksheet'
import { progression } from './entrainement/progression'
import { catalogue, type Subject } from './entrainement/catalogue'
import { objectives, trainingPlan } from './entrainement/plan'
import { grammarVersion } from './grammaire/banks'
import { isVocabularyPage, vocabularySection } from './vocabulaire'
import type { LessonActivity } from './lesson-activity'

// Garder la catégorie source pour le rattachement aux leçons et aux sous-thèmes.
const situationCategory = 'Mise en situation'
export type Category = FleActivity['category'] | typeof situationCategory
export const categories: Category[] = ['Vocabulaire', 'Grammaire', 'Communication', situationCategory]
const pages = 'Pages de vocabulaire'
const skills = 'Les quatre compétences'
export const writingLabels = {
  PE:'Production écrite I · Consigne seule',
  PE2:'Production écrite II · WhatsApp',
  PE3:'Production écrite III · E-mail',
}
export const speakingLabels = {
  PO:'Production orale I',
  PO2:'Production orale II',
}
const situations = 'Exercices en situation'
const sections = { Vocabulaire: pages, Fiche: 'Fiches', Exercice: 'Exercices' }

export type FleOption = {
  id: string
  label: string
  category: Category
  section: string
  type: ExerciseType
  options?: Options
  supplement?: Supplement
  linked?: LessonActivity
  stage?: string
  guide?: boolean
  explanation?: boolean
  writingUnit?: string
  skill?: 'CO' | 'CE' | 'PO' | 'PE'
}

function sectionFor(type: FleActivity, heading: string) {
  if (type.category === 'Vocabulaire') {
    if (type.kind === 'b1') return type.part === 'practice' || type.part === 'genre-nombre' ? 'Exercices' : pages
    if (type.kind === 'page' && isVocabularyPage(type.page)) return sections[vocabularySection(type.page)]
    return type.kind === 'page' && type.page === 'words' ? 'Fiches' : 'Exercices'
  }
  if (type.category === 'Communication') return type.kind === 'skill' ? skills : situations
  if (type.kind === 'b1' && type.part === 'point') return type.notion
  if (type.kind === 'page' || type.kind === 'drill') return type.accord ? heading : type.sheet.titre
  return heading
}

function mainChoices(base: FleActivity, unit: string, block: ExerciseBlock) {
  const { topic, lesson } = base
  const types = fleTypes.filter(t => t.topic === topic && unitFor(t) === unit)
  const anchor = types[0]!
  if (unit === greetingUnit && lesson !== 'B1') {
    const items: FleOption[] = types.filter(t=>t.kind!=='page' || t.greeting!=='conversation').map(type => ({
      id: type.id, type, label: type.label, category: type.category,
      section: type.category === 'Vocabulaire' ? pages : type.kind==='page' && subjectPage(type.greeting) ? 'Les pronoms sujets' : 'Tu et vous',
      ...(type.category === 'Vocabulaire' ? {label:'J’apprends les mots',options:{part:'lexique' as const,view:'lexique' as const}}
        : type.kind==='page' ? {options:{part:greetingTheory(type.greeting)?'theorie' as const:'grammaire' as const,greeting:type.greeting}} : {}),
    }))
    for (const part of ['objectifs','guide'] as const) {
      items.push({id:part, type:anchor, category:'Vocabulaire', section:pages, label:parts[part], guide:part==='guide', options:{part}})
    }
    items.push({id:'explanation',type:anchor,category:'Vocabulaire',section:pages,label:'Les mots en situation',
      explanation:true,options:{part:'lexique',view:'explanation'}})
    const words = block.fleDossier?.words ?? (block.fleVocabulary?.unit === unit ? block.fleVocabulary.words : undefined) ?? vocabulary(lesson,unit)
    const training = {subject:'vocabulaire',sequence:'a1'} as const
    const available = new Set(trainingPlan(words,training,unit).flatMap(s=>s.session!.tasks.map(t=>t.id)))
    for (const [stage,tasks] of progression) for (const [id] of tasks) {
      if (!available.has(id) || [27,28,31,32,33,34,38].includes(id)) continue
      items.push({id:'vocabulaire-'+id,label:exerciseTitle('vocabulaire',id),stage,category:'Vocabulaire',section:'Exercices',type:anchor,
        options:{part:'vocabulaire',training:{...training,ids:[id]}}})
    }
    const supplements = lessonSupplements(topic)
    for (const [id, [category, label]] of Object.entries(greetingExercises)) {
      // Les anciens compléments sont toujours lisibles dans une fiche enregistrée.
      if (id==='gram-ex-b2-curriculum-a' && block.exerciseType!==id) continue
      if (id==='gram-ex-b2-curriculum-o' && block.exerciseType!==id) continue
      if ((category==='Grammaire' || category==='Communication') && block.exerciseType!==id) continue
      const supplement = supplements.find(entry => entry.type.id === id)!
      const section = category === 'Vocabulaire' ? 'Les salutations' : category === 'Grammaire'
        ? 'Tu et vous' : category === 'Communication' ? skills : situations
      items.push({id, type:supplement.type, category, label, section, supplement})
    }
    const legacy = supplements.find(entry=>entry.type.id===block.exerciseType && entry.notion==='Pronoms sujet')
    if (legacy) items.push({id:legacy.type.id,type:legacy.type,category:'Grammaire',section:'Les pronoms sujets',label:legacy.label,supplement:legacy})
    for (const skill of ['CO','CE','PO','PE'] as const) {
      items.push({id:skill,label:parts[skill],type:anchor,category:'Communication',section:skills,skill,
        options:{part:skill,...(skill!=='CO' && {scenario:0}),...(skill==='PE' && writingVersion(unit))}})
    }
    return items
  }
  const first = chapter(unit)
  const notions = notionsFor(unit)
  const revision=grammarVersion(unit).grammarRevision
  const atelier=!!ateliers(unit)
  const heading = first?.heading === 'Les expressions à retenir' ? objectives.get(unit)?.goal ?? first.heading : first?.heading ?? 'Grammaire'
  const courseB1 = lessonB1(topic)
  // Dans les leçons, le compteur PO est le seul accès aux jeux illustrés.
  // Conserver l’ancien support quand on rouvre une fiche qui l’utilisait.
  const visible = types.filter(t => {
    if (!block.fleDossier && t.id === block.exerciseType) return true
    if (notions && t.kind === 'page' && t.page === 'theory') return false
    return !(first || courseB1) || t.kind !== 'skill' || t.skill !== 'PO'
  })
  const items: FleOption[] = visible.filter(t=>!['nationalites','metiers'].includes(unit) ||
    t.category!=='Grammaire' || t.kind==='page' && (t.accord || t.page==='theory' || t.page==='verbs')).map(type => ({
    id:type.id, label:type.label, type, category:type.category, section:sectionFor(type,heading),
    options: type.kind === 'b1' && type.part === 'genre-nombre' ? {part:'vocabulaire'} : type.kind === 'b1' && type.part === 'point'
      ? { part:'grammaire', ...grammarVersion(grammarUnit(type,'')) } : individualVocabulary(type),
    guide:type.kind === 'b1' && type.part === 'guide',
    skill:type.kind === 'skill' && (type.skill === 'CO' || type.skill === 'CE' || type.skill === 'PO' || type.skill === 'PE') ? type.skill : undefined,
  }))
  const verb = unit === 'nationalites' ? 'être' : unit === 'metiers' ? 'avoir' : undefined
  if (verb) {
    const theory = items.find(i => i.type.id.endsWith('-theory') && i.category === 'Grammaire')
    if (theory) {
      const step = {verb:true, index:0, count:1}
      theory.label = 'Leçon et conjugaison'
      theory.options = {part:'theorie', step:{...step, part:'theorie'}}
      const exercises = (Object.keys(etreFormats) as EtreFormat[]).map<FleOption>(etre=>({
        id:etre==='choix'?'conjugaison':(verb==='être'?'etre-':'avoir-')+etre,
        label:verbLabel(etre,unit), category:'Grammaire',
        section:theory.section, type:theory.type, options:{part:'grammaire',etre},
      }))
      items.splice(items.indexOf(theory)+1,0,...exercises)
    }
  }
  for (const entry of lessonSupplements(topic)) {
    if (unitFor(dossierActivity(topic,entry.type.id) ?? anchor) !== unit) continue
    const {category,notion,type,label} = entry
    // G053 travaille maintenant l’accord sur le matériel du bureau. Seul
    // un document déjà enregistré à cet emplacement garde les nationalités.
    if (topic==='fle-a1-l09' && ['gram-ex-a3-nat-pluriel','gram-ex-f7-curriculum-t'].includes(type.id) && block.exerciseType!==type.id) continue
    const section = category === 'Grammaire'
      ? (lesson === 'B1' ? notion : lesson.sheets.find(s => s.id === notion)?.titre ?? notion)
      : category === 'Vocabulaire' ? 'Exercices' : situations
    items.push({ id:type.id, label, type, category, section, supplement:entry })
  }
  // Les anciens supports restent disponibles à côté des activités liées.
  if (first || courseB1) {
    for (const item of items) {
      if (!item.skill || courseB1 && item.skill === 'CO') continue
      item.category = situationCategory
      item.section = 'Supports complémentaires'
      item.skill = undefined
    }
    for (const skill of ['CO','CE','PO','PE'] as const) {
      if (courseB1 && skill === 'CO') continue
      items.push({id:skill,label:parts[skill],type:anchor,category:'Communication',section:skills,
        skill,options:{part:skill,scenario:0, ...(skill==='PE' && writingVersion(unit || topic))}})
    }
    items.sort((a,b)=>Number(!!b.skill)-Number(!!a.skill))
  }
  if (lesson === 'B1' || !first) return items
  const words = block.fleDossier?.words ?? (block.fleVocabulary?.unit === unit ? block.fleVocabulary.words : undefined) ?? vocabulary(lesson,unit)
  const add = (id:string, label:string, category:Category, section:string, options:Options) => {
    items.push({id,label,category,section,type:anchor,options,guide:id === 'guide'})
  }
  // Les pages thématiques qui utilisent déjà les cartes restent accessibles par leur identifiant.
  const views = new Set(items.map(i=>i.options?.view))
  if (!views.has('lexique')) add('lexique','J’apprends les mots','Vocabulaire',pages,{part:'lexique',view:'lexique'})
  else items.find(i=>i.options?.view === 'lexique')!.label = 'J’apprends les mots'
  add('explanation','Les mots en situation','Vocabulaire',pages,{part:'lexique',view:'explanation'})
  items[items.length-1].explanation = true
  if (unit==='heureInvitation') for (const clockReading of ['time','meeting'] as const) {
    add('cadran-'+clockReading,clockTitles[clockReading],'Vocabulaire','Lire un cadran',{part:'vocabulaire',clockReading,...(clockReading==='meeting' && {compareClocks:true})})
  }
  for (const treeReading of ['names','links'] as const) {
    if (treeQuestions(unit,words,treeReading).length)
      add('arbre-'+treeReading,treeTitles[treeReading],'Vocabulaire','Je lis un arbre généalogique',{part:'vocabulaire',treeReading})
  }
  if (!views.has('match')) add('match','Je retrouve les mots','Vocabulaire','Fiches',{part:'vocabulaire',view:'match'})
  if (!views.has('practice')) add('practice','Je complète les mots','Vocabulaire','Exercices',{part:'vocabulaire',view:'practice'})
  add('guide',parts.guide,'Vocabulaire',pages,{part:'guide'})
  add('objectifs',parts.objectifs,'Vocabulaire',pages,{part:'objectifs'})
  if (unit === 'nationalites') {
    const start=items.length
    for (const origin of ['theorie','choix','trou','pays','portrait'] as const) {
      add(origin==='theorie'?'map':'origine-'+origin,originLabels[origin],'Grammaire','Le pays d’origine',
        {part:origin==='theorie'?'theorie':'grammaire',origin})
    }
    const before=items.findIndex(i=>i.category==='Grammaire')
    items.splice(before,0,...items.splice(start))
  }
  if (plan(lesson,unit,{part:'vocabulaire'}).some(s => s.application)) {
    add('application','Application en situation',situationCategory,'Application du vocabulaire',{part:'vocabulaire',view:'application'})
  }
  const lessons=otherNotions(unit,atelier ? undefined : block.fleDossier?.notion ?? block.fleDossier?.step?.notion)
  if (atelier) {
    // Les anciens supports restent accessibles par leur identifiant enregistré.
    for (let i=items.length-1;i>=0;i--) if (items[i].category==='Grammaire') {
      if (!block.fleDossier && items[i].id===block.exerciseType && !items[i].options) continue
      items.splice(i,1)
    }
  }
  if (notions) {
    const start = items.length
    const main = notionFor(unit)?.[0]
    notions.forEach(([notion,label]) => {
      add(notion === main ? 'theorie' : 'theorie-'+notion,label,'Grammaire',label,
        {part:'theorie',step:{part:'theorie',notion,index:0,count:1}})
    })
    const position = items.findIndex(i => i.category === 'Grammaire')
    items.splice(position,0,...items.splice(start))
  } else if (lessons.length) {
    for(const [i,n] of lessons.entries()) add(i?'theorie-'+n.id:'theorie',n.title,'Grammaire',atelier ? n.title : heading,{part:'theorie',notion:n.id,...(atelier && {grammarRevision:revision})})
  } else add('theorie',verb ? 'Le masculin et le féminin' : parts.theorie,'Grammaire',heading,{part:'theorie',...grammarVersion(unit)})
  if (verb) {
    // Garder les anciens formats dans le moteur pour les fiches sauvegardées.
    // Les nouveaux choix de la notion suivent la théorie, dans l’ordre de travail.
    const theory=items.pop()!
    for (let i=items.length-1;i>=0;i--) {
      if (items[i].category==='Grammaire' && items[i].section===heading) items.splice(i,1)
    }
    items.push(theory)
    for (const {mode,label} of accordMenu(unit)) {
      add('accord-'+mode,label,'Grammaire',heading,{part:'grammaire',accordA1:mode})
    }
  }
  if (notions) {
    for (const [grammarNotion,section] of notions) {
      if(grammarNotion==='situation'||grammarNotion==='prepositions'||grammarNotion==='temps'){
        for(const familyMode of relationModes){
          const [notion,title,,,level]=familyModes[familyMode]
          if(notion!==grammarNotion)continue
          const id=familyMode==='aide'||familyMode==='rappelEtre'?'grammaire':'famille-'+familyMode
          items.push({id,type:anchor,category:'Grammaire',section,label:title,stage:stages[level-1],
            options:{part:'grammaire',grammarNotion,familyMode}})
        }
        continue
      }
      const id=grammarNotion===notionFor(unit)?.[0] ? 'grammaire' : 'grammaire-'+grammarNotion
      if(unit==='a1-l02'){
        for(const possessive of modes) add(possessive==='phrases'?id:'possessif-'+possessive,
          formats[possessive][0],'Grammaire',section,{part:'grammaire',grammarNotion,possessive})
        continue
      }
      add(id,unit==='parente' ? grammarNotion==='lien'?'Relier deux noms':'Présenter une ou plusieurs personnes'
        :'Choisir, transformer et écrire','Grammaire',section,{part:'grammaire',grammarNotion,...grammarVersion(unit)})
    }
  } else if (!verb && !atelier) add('grammaire',unit==='identite' ? 'La bonne forme' : 'Choisir et réécrire la phrase','Grammaire',heading,{part:'grammaire',...grammarVersion(unit)})
  if (objectives.has(unit)) {
    for (const subject of ['vocabulaire','grammaire'] as Subject[]) {
      const grammar = subject === 'grammaire'
      if (grammar && (verb || unit==='etatCivil' || unit==='parente')) continue
      const core = new Set<number>(grammar ? [] : [16,25,26])
      if (!grammar) {
        const training = {subject,sequence:lesson.level === 'A1' ? 'a1' : 'a2'} as const
        const available = new Set(trainingPlan(words,training,unit).flatMap(s=>s.session!.tasks.map(t=>t.id)))
        for (const [stage,tasks] of progression) for (const [id] of tasks) {
          core.add(id)
          if (!available.has(id)) continue
          if (unit==='metiers' && [27,28,31,32,33,34].includes(id)) continue
          items.push({id:'vocabulaire-'+id,label:exerciseTitle('vocabulaire',id),stage,category:'Vocabulaire',section:'Exercices',type:anchor,
            options:{part:subject,training:{...training,ids:[id],
              ...(id===49 && (unit in timeThemes || ['descriptionLieu','portrait','caractere'].includes(unit)) && {storyRevision:2 as const})}}})
        }
        if (lesson.level === 'A1') continue
      }
      // Conserver les exercices A2 supplémentaires après le parcours commun, sans doublons.
      const parcours=grammar && atelier && ateliers(unit)
      if (parcours) {
        lessons.forEach(({title},index)=>{
          const debut=items.findIndex(i=>i.options?.part==='theorie' && i.section===title)
          const series=Object.entries(parcours).filter(([code])=>indexTheorie(unit,Number(code))===index)
          series.forEach(([code,[label]],i)=>items.splice(debut+i+1,0,{
            id:'grammaire-'+code, label, category:'Grammaire',section:title,type:anchor,
            options:{part:'grammaire',grammarRevision:revision,training:{subject,ids:[Number(code)]}},
          }))
        })
        continue
      }
      const available = new Set(trainingPlan(words,{subject},unit,revision).flatMap(s => s.session!.tasks.map(t=>t.id)))
      const tasks=catalogue(subject).flatMap(stage=>stage.titles.map(({id})=>({stage,id})))
      if (grammar && unit==='identite') tasks.sort((a,b)=>identityOrder.indexOf(a.id)-identityOrder.indexOf(b.id))
      for (const { stage,id } of tasks) {
        if (core.has(id) || !available.has(id) || grammar && unit==='a1-l02' && id!==6) continue
        const saved=block.fleDossier
        const target=grammar && notions && (saved?.training?.subject==='grammaire' && saved.training.ids?.[0]===id && saved.grammarNotion
          ? notionFor(unit,saved.grammarNotion) : practiceNotion(unit,id))
        if (target && target[0]==='possessifs') continue
        items.push({
          id:subject+'-'+id, label:exerciseTitle(subject,id,target ? undefined : unit,revision), stage:grammar ? verb || unit==='identite' ? heading : stage.name : 'En plus · '+stage.name, type:anchor,
          category:grammar?'Grammaire':'Vocabulaire', section:target ? target[1] : grammar ? atelier ? lessons[0].title : heading : 'Exercices',
          options:{part:subject,training:{subject,ids:[id]},...(grammar && grammarVersion(unit)),...(target && {grammarNotion:target[0]})},
        })
      }
    }
  }
  if(unit==='etatCivil'){
    // Intercaler la deuxième théorie entre les deux séries, même en sélection complète.
    const time=items.findIndex(i=>i.id==='theorie-temps')
    if(time>=0){
      const [page]=items.splice(time,1)
      items.splice(items.findIndex(i=>i.options?.familyMode==='repere'),0,page)
    }
  }
  add('bilan',parts.bilan,'Communication',situations,{part:'bilan'})
  // Dans l’éditeur de mots, proposer d’abord le lexique et ses définitions.
  const rank = (item:FleOption) => item.options?.treeReading || item.options?.clockReading ? 3 : item.category==='Grammaire' && (unit==='a1-l02' || unit==='parente' || unit==='heureInvitation') ? 4 : item.options?.view === 'lexique' ? 0 : item.explanation ? 1 : 2
  // Les anciens formats restent lisibles dans les documents déjà enregistrés.
  return items.filter(i=>unit!=='a1-l02' || i.category!=='Grammaire' || i.options)
    .filter(i=>!lessons.length || i.options || !block.fleDossier && i.id===block.exerciseType || !(i.id.endsWith('-theory') || i.id.endsWith('-theorie')))
    .filter(i=>lesson.level !== 'A1' || i.category !== 'Vocabulaire' ||
    i.section === pages || i.options?.treeReading || i.options?.clockReading || i.options?.training?.sequence === 'a1').sort((a,b) => rank(a)-rank(b))
}

function activeChoice(items:FleOption[], block:ExerciseBlock) {
  const d = block.fleDossier
  if (d?.familyMode) return items.find(item=>item.options?.familyMode===d.familyMode)
  if (d?.possessive) return items.find(item=>item.options?.possessive===d.possessive)
  if (d?.grammarNotion && !d.training) return items.find(item=>item.options?.grammarNotion===d.grammarNotion && !item.options?.training)
  if (d?.clockReading) return items.find(item=>item.options?.clockReading===d.clockReading)
  if (d?.treeReading) return items.find(item=>item.options?.treeReading===d.treeReading)
  if (d?.context) return items.find(item=>item.options?.context===d.context)
  if (d?.part==='CO' && d.coMode) return items.find(item=>item.options?.coMode===d.coMode)
  if (d?.part==='PE' && d.writingMode) {
    const mode=writingType(items.find(i=>i.id==='PE')?.writingUnit ?? block.topic,d.scenario ?? 0)
    return items.find(item=>item.options?.writingMode===mode)
  }
  if (d?.part==='PO' && d.poMode==='scenes') return items.find(item=>item.id==='PO2')
  if (d?.step?.notion && d.part==='theorie' && items.some(i=>i.options?.step?.notion===d.step?.notion))
    return items.find(i=>i.options?.step?.notion===d.step?.notion)
  if (d?.notion || d?.step?.notion) return items.find(i=>i.options?.notion===(d.notion ?? d.step?.notion))
  if (d?.accordA1) return items.find(i=>i.options?.accordA1===d.accordA1)
  if (d?.origin) return items.find(i=>i.options?.origin===d.origin)
  if (d?.etre) return items.find(i=>i.options?.etre===d.etre)
  if (d?.step?.verb && d.part==='grammaire' && items.some(i=>i.options?.etre)) return items.find(i=>i.options?.etre==='choix')
  if (d?.step?.verb) return items.find(i=>i.options?.step?.verb && i.options.part===d.part)
  if (d?.greeting) return items.find(item=>item.options?.greeting===d.greeting)
  if (d?.fide) return items.find(item=>item.options?.fide===d.fide)
  if (!d || (d.part === 'grammaire' && block.topic.startsWith('fle-b1-'))) return items.find(item=>item.id === block.exerciseType)
  if (d.training) {
    const saved = d.step?.session?.tasks[0]?.id ?? d.training.ids?.[0]
    const id = d.training.sequence && saved ? ({16:3,18:17,25:48,26:27} as Record<number,number>)[saved] ?? saved : saved
    return items.find(item=>item.id === d.training!.subject+'-'+id)
  }
  const view = d.view ?? (d.step?.map ? 'map' : d.part === 'lexique' ? 'lexique'
    : d.part === 'vocabulaire' ? d.step?.practice === 'task' ? 'application' : d.step?.practice === 'words' ? 'practice' : 'match' : undefined)
  return items.find(item => view ? item.options?.view === view : item.id === d.part)
}

export function fleMenu(activity:FleActivity, block:ExerciseBlock) {
  const {topic} = activity
  const linked = lessonActivities(topic)
  const specific = linked.find(i=>i.type.id === block.exerciseType)
  const unit = specific?.source ?? unitFor(dossierActivity(topic,block.exerciseType) ?? activity)
  const titles = unitTitles(topic)
  const units = new Map<string,string>(titles?.map(([id,title],i)=>[id, (i+1)+'. '+title]) ??
    [['',lessonB1(topic)?.title ?? 'Bibliothèque B1']])
  for (const item of linked) units.set(item.source,item.group)
  const original = specific ? linked.filter(i=>i.source === unit).map<FleOption>(i=>({
    id:i.type.id, label:i.label, type:i.type, category:i.category, linked:i,
    section:i.category === 'Grammaire' ? i.group : i.category === 'Vocabulaire' ? 'Exercices' : 'Communication',
  })) : mainChoices(activity,unit,block)
  if (!specific) {
    const position=original.findIndex(i=>i.skill==='CO')
    const anchor=original[position]?.type ?? original[0].type
    // Les supports historiques restent lisibles dans les fiches déjà enregistrées.
    const legacy=original.filter(i=>i.skill==='CO' && !i.options)
    for (const item of legacy) {
      item.category=situationCategory
      item.skill=undefined
    }
    const old=original.findIndex(i=>i.options?.part==='CO')
    if(old>=0)original.splice(old,1)
    const oral=(['CO','CO2'] as const).map<FleOption>(id=>({
      id,type:anchor,category:'Communication',section:skills,label:oralLabels[id],skill:'CO',
      options:id==='CO' ? {part:'CO',coMode:'document',track:initialListeningTrack(unit || topic)} : {part:'CO',coMode:'scenes',sceneRevision:sceneRevisionFor(unit || topic)},
    }))
    original.splice(position<0 ? original.length : position,0,...oral)
    const writing=original.findIndex(item=>item.id==='PE' || topic==='fle-b1-communication' && item.skill==='PE')
    if (writing>=0) {
      const item=original[writing]
      const formats={PE:'prompt',PE2:'sms',PE3:'email'} as const
      const entries=(Object.keys(formats) as (keyof typeof formats)[]).map<FleOption>(id=>({
        ...item,id,writingUnit:unit || topic,label:writingLabels[id],
        options:{...item.options,part:'PE',scenario:0,writingMode:formats[id]},
      }))
      original.splice(writing,1,...entries)
    }
    const speaking=original.findIndex(item=>item.id==='PO')
    if (speaking>=0 && activity.lesson!=='B1' && activity.lesson.level==='A1') {
      const cards=original[speaking]
      cards.label=speakingLabels.PO
      original.splice(speaking+1,0,{...cards,id:'PO2',label:speakingLabels.PO2,
        options:{part:'PO',poMode:'scenes',scenario:0}})
    }
  }
  for (const item of original) {
    if (item.section === situations || item.supplement?.notion === situationCategory ||
        /^Mises? en situation\b/i.test(item.label)) {
      item.category = situationCategory
      item.section = situations
      item.label = item.label.replace(/^Mises? en situation · /i, '')
    }
  }
  // Une fiche sauvegardée peut encore demander le support retiré du menu.
  const saved=block.fleDossier
  if(unit==='parente' && saved && (saved.pronoun || saved.grammarNotion==='possessifs' || saved.step?.notion==='possessifs')){
    const archive:FleOption={id:'archive-pronoms',label:'Les pronoms possessifs',section:'Fiche enregistrée',
      type:original[0].type,category:'Grammaire',options:saved}
    original.push(archive)
  }
  const legacy = original.find(item=>item.id==='archive-pronoms') ?? activeChoice(original,block)
  const items = original.filter(i=>i.category!==situationCategory)
  if (!specific) {
    const anchor=firstInUnit(topic,unit,'Grammaire')!
    for (const objective of contextsFor(unit || topic)) {
      if (ateliers(unit)) continue
      // G013 entraîne les déterminants. Garder la lecture des anciennes fiches.
      if (unit==='etatCivil' && objective.id==='G014' && saved?.context!=='G014') continue
      if (unit==='parente' && objective.id==='G013' && block.fleDossier?.context!==objective.id) continue
      // La nouvelle progression remplace aussi l’ancienne série « Mon, ma et mes ».
      if (objective.id==='G012' && block.fleDossier?.context!=='G012') continue
      items.push({
        id:'contexte-'+objective.id, type:anchor, category:'Grammaire', section:'Grammaire en contexte',
        label:objective.title, options:{part:'grammaire',context:objective.id},
      })
    }
  }
  // Les exercices de référence restent dans leur ordre habituel. Une fiche
  // du cahier peut porter le même numéro qu’un exercice sur les possessifs.
  // Les deux anciennes séries restent consultables dans les fiches sauvegardées.
  const archivedFamily=(unit==='parente'||unit==='etatCivil') && saved?.grammarRevision!==3
  const complements=specific || archivedFamily ? [] : ateliers(unit) ? complementA1(unit,items) : complementsRencontres(unit,items)
  if (!specific && parcoursA2[unit]) {
    // Seuls les ateliers du sous-thème sont proposés par défaut. Conserver
    // toutes les anciennes clés, y compris celle de la fiche courte.
    const anciens=items.filter(i=>i.options?.part==='grammaire' && !i.options.context)
    const anchor=anciens[0]
    if(anchor){
      complements.push(...anciens)
      for(const option of anciens) items.splice(items.indexOf(option),1)
      const ateliers=Object.entries(parcoursA2[unit]).map<FleOption>(([code,[label]])=>({
        id:'grammaire-'+code,label,category:'Grammaire',type:anchor.type,section:anchor.section,
        options:{part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[Number(code)]}},
      }))
      items.splice(items.findIndex(i=>i.id==='theorie')+1,0,...ateliers)
    }
  }
  let conserve:FleOption|undefined
  if(complements.length && saved){
    if(saved.part==='theorie' && leconsFamille[unit] && saved.grammarRevision===3){
      conserve=complements.find(i=>i.id==='theorie-cahier')
    } else if(saved.part==='grammaire'){
      const initial=activeChoice(items,block)
      if(saved.cahierA1 && initial){
        conserve=complements.find(i=>i.id==='cahier-'+initial.id)
          ?? {...initial,options:saved}
      } else if (!initial) {
        conserve=activeChoice(complements,block)
        // Un ancien numéro peut désigner deux banques successives.
        if(conserve && ateliers(unit) && saved.grammarRevision!==conserve.options?.grammarRevision) conserve=undefined
        if(!conserve && !ateliers(unit)){
          conserve={id:'archive-grammaire',type:activity,category:'Grammaire',
            section:'Fiche enregistrée',label:parts.grammaire,options:saved}
          items.push(conserve)
        }
      }
    }
  }
  const published = ready[unit || topic] ?? []
  const ideas = situationsFor(unit || topic,units.get(unit) ?? topic)
  const pending = ideas.planned[0]
  for (const fide of published) items.push({id:'fide-'+fide, label:fideTitles[fide], category:situationCategory,
    section:'Parcours du quotidien', type:original[0].type, options:{part:'bilan',fide}})
  // Les anciens dossiers restent consultables sans proposer leurs activités à la création.
  if (legacy?.category===situationCategory) items.push(legacy)
  if (!conserve && saved && ateliers(unit) && (saved.part==='theorie' || saved.part==='grammaire') &&
      (saved.grammarRevision!==3 || saved.training?.subject==='grammaire' && ateliers(unit)) && !activeChoice(items,block)) {
    const notion=saved.notion ?? saved.step?.notion
    const label=notion && otherNotions(unit,notion).find(n=>n.id===notion)?.title
    const archive:FleOption={id:'archive-grammaire',category:'Grammaire',section:'Fiche enregistrée',
      label:label || parts[saved.part],type:activity,options:saved}
    items.push(archive)
  }
  const current = conserve ?? activeChoice(items,block) ?? items.find(i=>i.id==='archive-grammaire') ?? items[0]!
  const groups = categories.filter(name=>items.some(i=>i.category === name))
  const group = [...items,...complements].filter(i=>i.category === current.category)
  const sections = [...new Set(group.map(i=>i.section))]
  return {topic,units,unit,items,complements,pending,situations:ideas,current,groups,sections,types:group.filter(i=>i.section === current.section)}
}

export type FleMenu = ReturnType<typeof fleMenu>

export function firstInUnit(topic:string,unit:string,category:Category) {
  const linked = lessonActivities(topic).filter(item => item.source === unit)
  const item = linked.find(i=>i.category === category) ?? linked[0]
  if (item) return item.type
  return fleTypes.find(t=>t.topic === topic && unitFor(t) === unit)
}

export function menuActivity(block: ExerciseBlock) {
  return fleActivity(block.exerciseType) ?? fleTypes.find(type=>type.topic === block.topic)
}
