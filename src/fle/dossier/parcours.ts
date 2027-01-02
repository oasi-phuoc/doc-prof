import { leconsFamille } from '../grammaire/a1/rencontres/menu'
import { clockTitles, type ClockReading } from '../vocabulaire/cadrans'
import { formats as possessiveFormats, type Possessive } from '../grammaire/possessifs'
import { accordMenu, accordTitle, type AccordMode } from '../grammaire/accords-a1'
import { contextTitle } from '../grammaire/contextes'
import { notions } from '../theorie'
import { appearance, character, extraCharacter, feminine, positions } from '../vocabulaire/description'
import { verbLabel, type EtreFormat } from '../grammaire/etre'
import { titles } from '../fide/catalogue'
import { greetingExercise, greetingPages, type GreetingPage, greetingTopic, greetingUnit, greetingWords } from '../salutations'
import { trainingTitle } from '../entrainement/titles'
import { illustratedCard } from '../vocabulaire/dessins'
import type { Training, Session } from '../entrainement/catalogue'
import { wordsPerPage } from '../entrainement/progression'
import { trainingPlan, objectives } from '../entrainement/plan'
import { fleActivity, fleTypes, type FleActivity } from '../catalog'
import { lessonBank } from '../enchante/bank'
import { isThemePage, themeActivity, themeFor } from '../vocabulaire/themes'
import { audioMot } from '../vocabulaire/voix'
import { illustrated } from '../vocabulaire/cartes'
import vocabularyBanks from './banques.json'
import type { Course } from '@/grammaire/theory/fle/course'
import { familyUnit, isFamilyPage, statuses, portrait } from '../vocabulaire/famille'
import { familyCards, scenes } from '../vocabulaire/famille-cartes'
import { isTask, type PracticeUnit } from './pratique'
import { isInvitationUnit, type InvitationUnit } from './invitations'
import { homeLessons, type HomeUnit } from './logement'
import { intro, subthemes, type Intro } from './debut'
import { treeTitles, type TreeReading } from './tree-reading'
import { currentFamilyMode, familyModes, type FamilyMode } from '../grammaire/relations'
import { pronounModes, type PronounMode } from '../grammaire/pronoms-possessifs'
import { notionFor, notionsFor, type Notion } from './notions'

export type Word = { optional?: boolean, feminine?:string, word: string, example?:string, definition?:string, literal?: boolean, image?: string, audio?: string, note?: string, clue?: string, question?: string }
export const parts = {
  guide: 'Guide pédagogique', objectifs: 'Objectifs du cours',
  lexique: 'Les mots à apprendre', vocabulaire: 'Exercices de vocabulaire',
  theorie: 'Théorie et expressions', grammaire: 'Exercices de grammaire', CO: 'Compréhension orale',
  CE: 'Compréhension écrite', PO: 'Production orale', PE: 'Production écrite', bilan: 'Synthèse et autoévaluation',
}
export type Part = keyof typeof parts
export type Options = {
  accordA1?: AccordMode
  grammarNotion?:Notion
  familyMode?:FamilyMode
  pronoun?:PronounMode
  possessive?:Possessive
  treeReading?:TreeReading
  clockReading?:ClockReading
  compareClocks?:boolean
  familyIndex?:number
  context?: string
  notion?: string
  fide?: import('../fide/catalogue').Parcours
  fideTwist?:number
  fideSupport?:import('../fide/parcours').Accompagnement
  cahierA1?: boolean
  grammarRevision?: 1|2|3
  greeting?: GreetingPage
  // Clé historique des quatre formats de conjugaison. Le sous-thème détermine le verbe.
  etre?: EtreFormat
  origin?: import('../grammaire/origine').OriginMode
  practiceQuantity?: number
  grammarOffset?: number
  writingRevision?: 1
  writingMode?: import('../documents').WritingMode
  /** Absente : image proposée. Chaîne vide : retrait explicite. */
  writingPhoto?: string
  practice?: import('../comprehension/questions').Picked
  questions?: import('../comprehension/questions').Picked
  coMode?:'document'|'scenes',
  sceneRevision?:1|2
  sceneRows?:import('../listening-set').SceneRow[]
  poMode?:'scenes',
  part: Part | 'all', scenario?: number, advanced?: boolean, track?: number, words?: Word[],
  lexiconGroup?: number, group?: number, step?: Step, draw?: number, draws?: Record<string, number>,
  training?: Training, view?: 'explanation' | 'lexique' | 'match' | 'practice' | 'application' | 'map',
}
export type Step = { accordA1?:AccordMode, tree?:boolean, familyRoles?:boolean, notion?:string, vocabularyBatch?: import('../grammaire/questions').GrammarBatch, verb?: boolean, grammarBatch?: import('../grammaire/questions').GrammarBatch, cardSide?: 'recto' | 'verso', session?: Session, part: Part, index: number, count: number, map?: boolean, practice?: 'words' | 'task', adapted?: boolean, application?: HomeUnit | PracticeUnit | InvitationUnit }
export type Face = Step & { unit: string, options: Options }

export const originLabels = {
  theorie:'Théorie · Dire sa provenance',
  choix:'Choisir entre de, du et d’',
  trou:'Compléter avec de, du ou d’',
  pays:'Transformer le nom du pays en phrase',
  portrait:'Présenter une personne',
}

export function stepTitle(step: Step & {options?:Options,unit?:string}) {
  if (step.familyRoles) return 'Vocabulaire · Les liens de famille'
  if (step.part==='lexique' && step.unit && !step.tree && step.options?.view!=='explanation' &&
      (hasFamilyTree(step.unit) || step.unit==='etatCivil')) return 'Vocabulaire · ' + chapter(step.unit)?.title
  if (step.options?.familyMode) return familyModes[currentFamilyMode(step.options.familyMode)][1]
  if (step.options?.pronoun) return pronounModes[step.options.pronoun][0]
  if (step.options?.possessive) return possessiveFormats[step.options.possessive][0]
  if (step.options?.clockReading) return clockTitles[step.options.clockReading]
  if (step.options?.treeReading) return treeTitles[step.options.treeReading]
  if (step.part==='grammaire' && step.unit && step.options?.grammarNotion) {
    const title=notionFor(step.unit,step.options.grammarNotion)?.[1]
    if (title) return title + ' · ' + (step.session ? trainingTitle(step.session,step.options.training) : 'Entraînement')
  }
  if (step.tree) return 'Vocabulaire · L’arbre généalogique'
  if (step.part === 'theorie' && step.unit) {
    if (step.options?.grammarRevision===3 && leconsFamille[step.unit]) return leconsFamille[step.unit]
    const notion = notionFor(step.unit, step.notion)
    if (notion) return notion[1]
  }
  if (step.options?.context) return contextTitle(step.options.context) ?? parts.grammaire
  if (step.notion && step.unit) return notions(step.unit,step.notion).find(n=>n.id===step.notion)?.title ?? parts.theorie
  const accord = step.options?.accordA1 ?? step.accordA1
  if (accord) return accordTitle(accord,step.unit)
  if (step.options?.origin) return originLabels[step.options.origin]
  if (step.options?.etre) return verbLabel(step.options.etre,step.unit)
  if (step.options?.greeting) return greetingPages.find(([key])=>key===step.options!.greeting)![1]
  if (step.options?.fide) return titles[step.options.fide]
  if (step.verb) {
    const verb = step.unit === 'metiers' ? 'avoir' : 'être'
    return (step.part === 'theorie' ? 'Le verbe ' : 'Conjuguer ') + verb + ' au présent'
  }
  if (step.part === 'theorie' && (step.unit === 'metiers' || step.unit === 'nationalites')) return intro[step.unit].heading
  const identity=step.unit==='identite' && step.part==='grammaire'
  const title = identity && !step.session ? 'La bonne forme'
    : step.session ? trainingTitle(step.session,step.options?.training,step.unit,step.options?.grammarRevision ?? 1,
      Object.keys(step.options?.practice?.edits ?? {}).length>0)
    : step.options?.view==='explanation' ? 'Les mots en situation'
    : step.part==='grammaire' ? 'Choisir et réécrire la phrase'
    : step.map ? 'La Suisse et ses cinq voisins'
    : step.practice === 'words' ? step.adapted ? 'Je complète les mots' : 'Les mots en situation'
    : step.practice === 'task' ? step.adapted ? 'Je reconnais les mots' : 'Application'
    : step.part === 'vocabulaire' ? 'Je retrouve les mots'
    : step.part === 'lexique' ? 'Vocabulaire' : parts[step.part]
  return title + (step.count > 1 ? ' · ' + (step.index + 1) : '')
}

export function unitTitles(topic: string) {
  const titles = subthemes[topic as keyof typeof subthemes]?.map(key => [key, intro[key].title] as const)
  return topic === greetingTopic ? [[greetingUnit, 'Les salutations'] as const, ...titles] : titles
}

export function unitFor(activity: FleActivity) {
  if (activity.kind === 'page' && activity.greeting) return greetingUnit
  if (activity.lesson === 'B1') return ''
  if (activity.kind === 'page' && isThemePage(activity.page)) return themeActivity(activity.page).unit
  if (activity.lesson.id === 'a2-l01' && activity.category !== 'Vocabulaire') return 'savA2'
  if (activity.lesson.id === 'a1-l03' && activity.category === 'Grammaire' &&
    activity.kind !== 'skill' && activity.sheet.id === 'a1-l03-1') return 'buffet'
  if (activity.lesson.id === 'a1-l08' && activity.category === 'Communication') return 'tempsJournee'
  if (activity.lesson.id === 'a1-l05') {
    if (activity.category === 'Communication') return 'pannes'
    if (activity.kind !== 'skill' && activity.category === 'Grammaire') {
      if (activity.sheet.id === 'a1-l05-1') return 'reparateurs'
      if (activity.sheet.id === 'a1-l05-3') return 'pannes'
    }
  }
  if (activity.kind === 'page' && isFamilyPage(activity.page)) return familyUnit(activity.page)
  if (activity.lesson.id === 'a1-l21') return 'portrait'
  if (activity.lesson.id === 'a1-l22') return activity.kind !== 'skill' && activity.sheet.id === 'a1-l22-2'
    ? 'heureInvitation' : 'dateInvitation'
  if (activity.lesson.id === 'a1-l23') return 'monCorps'
  if (activity.lesson.id === 'a1-l24') return 'meteo'
  if (activity.lesson.id !== 'a1-l01') return activity.lesson.id
  if (activity.accord) return activity.accord
  if (activity.category === 'Grammaire' && activity.kind !== 'skill') {
    if (activity.sheet.id === 'a1-l01-1') return 'nationalites'
    if (activity.sheet.id === 'a1-l01-2') return 'metiers'
  }
  if (activity.kind === 'page') {
    if (['countryWords','nationalityWords','originSheet','languageQuiz','neighbours'].includes(activity.page)) return 'nationalites'
    if (['jobWords','jobQuiz','jobSheet','trades'].includes(activity.page)) return 'metiers'
  }
  return 'identite'
}

// Les compléments de grammaire ont un identifiant de banque à eux.
// Retrouver la même unité depuis le menu et depuis « Générer ».
export function dossierActivity(topic: string, id: string) {
  const native = fleActivity(id)
  if (native || !id.startsWith('gram-') || !topic.startsWith('fle-')) return native
  if (topic === greetingTopic && ['gram-a2-theorie','gram-ex-a2-curriculum-a','gram-ex-a2-curriculum-t'].includes(id))
    return fleActivity(topic + '-salutations-sujets')
  if (topic === greetingTopic && greetingExercise(id)) return fleActivity(topic + '-salutations-lexique')
  if (topic === 'fle-a2-l01') {
    if (id === 'gram-parcours-retour-smartphone-a2') return fleActivity(topic + '-savA2Words')
    if (id === 'gram-ex-co-faire-achats-vocab-illustre') return fleActivity(topic + '-achatA2Words')
  }
  if (topic === 'fle-a2-l02') {
    if (id === 'gram-ex-j1-curriculum-progressive-phases-action') return fleActivity(topic + '-locationAutoA2Words')
    if (id === 'gram-parcours-travaux-metro-a2' || id === 'gram-ex-j2-curriculum-t') return fleActivity(topic + '-a2-l02Words')
  }
  if (topic === 'fle-a2-l03' && id === 'gram-parcours-visiter-studio-a2') return fleActivity(topic + '-visiteA2Words')
  if (topic === 'fle-a2-l04' && (id === 'gram-parcours-lettre-recommandee-a2' || id === 'gram-ex-a-la-poste-vocab-illustre')) {
    return fleActivity(topic + '-sejourA2Words')
  }
  if (topic === 'fle-a1-l01' && ['gram-ex-a6-prov-pays','gram-ex-a3-nat-pluriel','gram-ex-a3-nat-feminin'].includes(id)) return fleActivity(topic + '-nationalites-words')
  if (topic === 'fle-a1-l21' && id.startsWith('gram-') && id.includes('f5-')) return fleActivity(topic+'-descriptionLieuWords')
  if (topic === 'fle-a1-l03') return fleActivity('fle-a1-l03-a1-l03Words')
  if (topic === 'fle-a1-l04') return fleActivity('fle-a1-l04-a1-l04Words')
  if (topic === 'fle-a1-l05' && id === 'gram-parcours-serrure-en-panne-a1') return fleActivity('fle-a1-l05-pannesWords')
  if (topic === 'fle-a1-l08') {
    if (id === 'gram-ex-e4-curriculum-a') return fleActivity(topic + '-quotidienWords')
    if (id === 'gram-ex-pronominaux-vocab-illustre') return fleActivity(topic + '-a1-l08Words')
    if (id === 'gram-ex-e5-curriculum-o') return fleActivity(topic + '-tempsJourneeWords')
  }
  if (topic === 'fle-a1-l07') {
    if (id === 'gram-ex-co-universite-ecole-vocab-illustre') return fleActivity(topic + '-campusWords')
    if (id === 'gram-parcours-carte-etudiant-a1') return fleActivity(topic + '-inscriptionWords')
  }
  if (topic === 'fle-a1-l17') {
    if (id === 'gram-ex-a6-prov-prep') return fleActivity(topic + '-formalitesWords')
  }
  if (topic === 'fle-a1-l18') {
    if (id === 'gram-ex-e6-qcm-verbe') return fleActivity(topic + '-chambreWords')
  }
  if (topic === 'fle-a1-l24') return fleActivity(topic + '-meteoWords')
  if (topic === 'fle-a1-l22' && id === 'gram-ex-meteo-saisons-vocab-illustre') return fleActivity(topic + '-saisonsWords')
  if (topic === 'fle-a1-l20') {
    if (id === 'gram-ex-co-lieux-culturels-vocab-illustre') return fleActivity(topic + '-lieuxCulturelsWords')
  }
  return fleTypes.find(type => type.topic === topic && unitFor(type) !== greetingUnit)
}

export function chapter(unit: string) {
  return intro[unit as Intro] as typeof intro[Intro] | undefined
}

const startingCountries = [
  'la Suisse', 'la France', 'l’Allemagne', 'l’Italie', 'l’Autriche', 'le Liechtenstein',
  'l’Ukraine', 'l’Afghanistan', 'la Syrie', 'la Somalie', 'la Turquie', 'la Russie',
  'l’Érythrée', 'le Portugal', 'l’Espagne',
]

function coreWords(lesson: Course, unit: string): Word[] {
  if (unit === greetingUnit) return greetingWords
  const theme = themeFor(unit)
  if (theme) return theme.cards.slice(0, 6)
  const bank = lessonBank('fle-' + lesson.id, unit === 'nationalites' || unit === 'metiers' ? unit : undefined)!
  if (unit === 'metiers') return vocabularyBanks.metiers.slice(0,6)
  if (unit === 'nationalites') return wordBank(lesson,unit).slice(0,6)
  if (unit === 'etatCivil') return statuses.map(([id, word, voice, note], i) => ({
    word, note,
    // Léo parle d’Ana, Rosa de Jean. Les indices précisent la situation de chacun.
    image: voice === 'en-couple' ? scenes.couple : voice === 'couple' ? scenes.grandparents
      : voice === 'fiance' ? scenes.engagement : portrait(id),
    clue: ['Je vis sans partenaire.', 'Nous sommes ensemble, sans projet de mariage.', 'Nous allons nous marier.',
      'Nous nous sommes mariés et nous sommes toujours ensemble.', 'Notre mariage est terminé par un divorce.', 'Deux personnes qui partagent leur vie.'][i],
    audio: '/lib/audio/vocabulaire/' + (voice === 'couple' ? 'famille-personnes/' : 'famille/') + voice + '.mp3',
  }))
  if (unit === 'monVisage') return ['les yeux', 'le nez', 'la bouche', 'l’oreille', 'la joue', 'le menton']
    .map((word, i) => {
      const file = ['yeux', 'nez', 'bouche', 'oreille', 'joue', 'menton'][i]
      if (file === 'oreille') return illustrated('oreille', 'corps/oreille')
      return { word, image: '/lib/images/vocabulaire/corps/' + file + '.webp',
        audio: '/lib/audio/vocabulaire/' + (i === 0 ? 'objets/' : 'corps/') + file + '.mp3' }
    })
  const selection = unit === 'identite' ? ['la carte d’identité','un badge','un passeport','un formulaire','un dossier','un stylo']
    : unit === 'a1-l02' ? ['le grand-père','la grand-mère','le père','la mère','le frère','la sœur']
    : unit === 'parente' ? ['l’oncle','la tante','les cousins','la fille','les grands-parents','les parents']
    : unit === 'tenue' ? ['le pull','la chemise','les chaussures','les gants','la casquette','le sac à dos'] : undefined
  if (selection) return selection.map(label => {
    const { word, image, audio } = (unit === 'tenue' || unit === 'parente' ? familyCards : bank.images).find(entry => entry.word === label)!
    return { word, image, audio }
  })
  return lesson.words.map(([word, image, audio]) => ({ word, image, audio }))
}

export { wordsPerPage }
export function lexiconSize(unit:string) {
  return unit==='portrait' ? 12 : wordsPerPage
}
const banks: Readonly<Record<string, readonly Word[]>> = vocabularyBanks
export const definitionsPerPage = 8

export function hasFamilyTree(unit:string) {
  return unit==='a1-l02' || unit==='parente'
}

// La carte de Mila sur la troisième feuille accueille le bébé facultatif.
export function babyOnTree(unit:string, words?:Word[]) {
  return unit==='a1-l02' && words?.length===wordsPerPage+1 && words.at(-1)?.word==='le bébé'
}

// Toutes les cartes restent proposées dans l’éditeur, même celles qui sont facultatives.
export function wordBank(lesson: Course, unit: string): Word[] {
  const cards = unit==='descriptionLieu' ? positions : unit==='caractere' || unit==='portrait' ?
    (unit==='portrait' ? appearance : [...character,...extraCharacter])
      .map(card=>({...card,feminine:feminine[card.word]})) :
    ['dateInvitation','mois','saisons','heureInvitation'].includes(unit) ? themeFor(unit)!.cards :
    banks[unit] ?? coreWords(lesson,unit)
  const pool = unit === 'nationalites' ? [
    ...startingCountries.map(name=>cards.find(card=>card.word===name)!),
    ...cards.filter(card=>!startingCountries.includes(card.word)),
  ] : cards
  return pool.map(card => illustratedCard({ ...card, audio: audioMot(card.word, card.audio || undefined, unit) }))
}

export function vocabulary(lesson: Course, unit: string): Word[] {
  const bank = wordBank(lesson,unit)
  const active=bank.filter(card=>!card.optional)
  return unit==='portrait' ? active : active.slice(0,wordsPerPage)
}

export function resizeWords(words: Word[], pool: Word[], count: number) {
  const selected = new Set(words.map(w => w.word.toLocaleLowerCase('fr')))
  const more = pool.filter(w => !selected.has(w.word.toLocaleLowerCase('fr')))
  return [...words, ...more].slice(0, Math.max(1, Math.min(pool.length, Math.floor(count))))
}

export function plan(lesson: Course, unit: string, options: Options): Step[] {
  const defaults = vocabulary(lesson, unit)
  const words = options.words?.length ? options.words : defaults
  if (options.familyMode || options.pronoun) return [{part:'grammaire',index:0,count:1}]
  if (options.treeReading || options.clockReading) return [{part:'vocabulaire',index:0,count:1}]
  if (options.training && (unit === greetingUnit || objectives.has(unit) || options.training.sequence)) return trainingPlan(words, options.training, unit, options.grammarRevision)
  const pages = Math.ceil(words.length / (options.view==='explanation' ? definitionsPerPage : lexiconSize(unit)))
  const complete = coreWords(lesson,unit).every(item => words.some(w => w.word === item.word))
  const practice = !!chapter(unit)
  // Les anciens documents en situation sont aussi proposés séparément.
  // Dans la fiche générée, seules ces applications demandent exactement
  // les noms des six cartes (ou les heures indiquées sur leurs cadrans).
  const boundTask = ['a1-l04', 'a1-l05', 'heureInvitation'].includes(unit)
  // Une page générée possède toujours un groupe. La mise en pratique d’origine
  // reste disponible tant que le lexique de départ est intact.
  const originalTask = lesson.id.startsWith('a2-') || ['a1-l12', 'a1-l23', 'a1-l13', 'a1-l14'].includes(lesson.id)
  const selected = !!options.words || (options.view === 'practice' && lesson.level !== 'A2') || (options.group != null && !originalTask)
  const application = isTask(unit) || isInvitationUnit(unit) ? unit
    : Object.hasOwn(homeLessons, unit) ? unit as HomeUnit : undefined
  return (Object.keys(parts) as Part[]).filter(p => options.part === 'all' || p === options.part).flatMap(part => {
    if ((part === 'theorie' || part === 'grammaire') && options.part === 'all') {
      const pages = notionsFor(unit)
      if (pages) return pages.map(([notion]): Step => ({ part, notion, index:0, count:1 }))
    }
    if (options.part === 'all' && (unit === 'nationalites' || unit === 'metiers') &&
        (part === 'theorie' || part === 'grammaire')) {
      if (part==='grammaire') return [
        {part:'theorie' as const,index:0,count:1},
        ...accordMenu(unit).map(({mode}):Step=>({part:'grammaire',accordA1:mode,index:0,count:1})),
      ]
      return (['theorie','grammaire'] as const).map(part => ({part, index:0, count:1, verb:true}))
    }
    if (part === 'lexique' && unit === 'nationalites') return [
      {part,index:0,count:1,map:true},
      ...Array.from({length:pages},(_,index)=>({part,index,count:pages})),
    ]
    const count = part === 'lexique' ? pages
      : part === 'vocabulaire' ? pages + Number(practice) + Number(!!application)
      : part === 'theorie' || part === 'grammaire' ? chapter(unit) ? 1 : lesson.sheets.length : 1
    return Array.from({ length: count }, (_, index): Step => ({
      part, index, count,
      ...(part === 'vocabulaire' && index >= pages && {
        practice: index === pages ? 'words' : 'task',
        ...((!complete || (selected && (index === pages || !boundTask)))
          && { adapted: true }),
        ...(complete && index === count - 1 && application && { application }),
      }),
    }))
  })
}
