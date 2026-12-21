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
import { classList } from '../vocabulaire/identite'
import revisions from './revisions-a1.json'
import gallery from './galerie-a1.json'
import { courses, type Course } from '@/grammaire/theory/fle/course'
import { familyUnit, isFamilyPage, statuses, portrait } from '../vocabulaire/famille'
import { familyAlbum, familyCards, scenes } from '../vocabulaire/famille-cartes'
import { isTask, type PracticeUnit } from './pratique'
import { isInvitationUnit, type InvitationUnit } from './invitations'
import { homeLessons, type HomeUnit } from './logement'
import { intro, subthemes, type Intro } from './debut'

export type Word = { word: string, image?: string, audio?: string, note?: string, clue?: string }
export const parts = {
  guide: 'Guide pédagogique', objectifs: 'Objectifs du cours',
  lexique: 'Les mots à apprendre', vocabulaire: 'Exercices de vocabulaire',
  theorie: 'Théorie et expressions', grammaire: 'Exercices de grammaire', CO: 'Compréhension orale',
  CE: 'Compréhension écrite', PO: 'Production orale', PE: 'Production écrite', bilan: 'Synthèse et autoévaluation',
}
export type Part = keyof typeof parts
export type Options = {
  grammarRevision?: 1
  writingRevision?: 1
  questions?: import('../comprehension/questions').Picked
  part: Part | 'all', scenario?: number, advanced?: boolean, track?: number, words?: Word[],
  lexiconGroup?: number, group?: number, step?: Step, draw?: number, draws?: Record<string, number>,
  training?: Training, oralCards?: boolean, view?: 'explanation' | 'lexique' | 'match' | 'practice' | 'application' | 'map',
}
export type Step = { cardSide?: 'recto' | 'verso', session?: Session, part: Part, index: number, count: number, map?: boolean, practice?: 'words' | 'task', adapted?: boolean, application?: HomeUnit | PracticeUnit | InvitationUnit }
export type Face = Step & { unit: string, options: Options }

export function stepTitle(step: Step & {options?:Options}) {
  const title = step.session ? trainingTitle(step.session,step.options?.training)
    : step.options?.view==='explanation' ? 'Les mots en situation'
    : step.part==='grammaire' ? 'Choisir et réécrire la phrase'
    : step.map ? 'La Suisse et ses voisins'
    : step.practice === 'words' ? step.adapted ? 'Je complète les mots' : 'Les mots en situation'
    : step.practice === 'task' ? step.adapted ? 'Je reconnais les mots' : 'Application'
    : step.part === 'vocabulaire' ? 'Je retrouve les mots'
    : step.part === 'lexique' ? 'J’apprends les mots' : parts[step.part]
  return title + (step.count > 1 ? ' · ' + (step.index + 1) : '')
}

export function unitTitles(topic: string) {
  return subthemes[topic as keyof typeof subthemes]?.map(key => [key, intro[key].title] as const)
}

export function unitFor(activity: FleActivity) {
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
  if (topic === 'fle-a1-l01' && id === 'gram-ex-a6-prov-pays') return fleActivity(topic + '-nationalites-words')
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
  return fleTypes.find(type => type.topic === topic)
}

export function chapter(unit: string) {
  return intro[unit as Intro] as typeof intro[Intro] | undefined
}

function coreWords(lesson: Course, unit: string): Word[] {
  const theme = themeFor(unit)
  if (theme) return theme.cards.slice(0, 6)
  const bank = lessonBank('fle-' + lesson.id, unit === 'nationalites' || unit === 'metiers' ? unit : undefined)!
  if (unit === 'metiers') return classList.map(p => ({
    word: p.job, image: p.picture, note: p.action,
    audio: p.audio,
  }))
  if (unit === 'nationalites') return [0,1,2,3,4,5].map(i => {
    const { word, image, audio, masculine, feminine } = bank.pairs![i]
    return { word, image, audio, note: masculine === feminine ? masculine : masculine + ' / ' + feminine }
  })
  if (unit === 'portrait') return [
    { word:'les cheveux', image:'/lib/images/vocabulaire/corps/cheveux.webp', audio:'/lib/audio/vocabulaire/objets/cheveux.mp3' },
    { word:'les yeux', image:'/lib/images/vocabulaire/corps/yeux.webp', audio:'/lib/audio/vocabulaire/objets/yeux.mp3' },
    { word:'l’épaule', image:'/lib/images/vocabulaire/corps/épaule.webp', audio:'/lib/audio/vocabulaire/sante/epaule.mp3' },
    ...['barbe','moustache','chignon'].map(name => ({
      word: (name === 'chignon' ? 'le ' : 'la ') + name, image: '/lib/images/vocabulaire/corps/' + name + '.webp',
      audio:'/lib/audio/vocabulaire/corps/' + name + '.mp3',
    })),
  ]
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

// La banque est propre au sous-thème. Les cartes du dossier passent en premier
// pour conserver leurs images, leurs enregistrements et leurs indices.
const profile = '/lib/images/grammaire/fle/identite/'
const identityWords:Word[] = [
  {word:'la carte d’identité',image:profile+'id-sarah.webp',note:'Voici ma carte.'},
  {word:'le prénom',image:profile+'prenom-sarah.webp',note:'Je m’appelle Sarah.'},
  {word:'le nom de famille',image:profile+'nom-sarah.webp',note:'Mon nom est Ali.'},
  {word:'le pays d’origine',image:'/lib/images/vocabulaire/pays/italie.webp',note:'Je viens d’Italie.'},
  {word:'la nationalité',image:profile+'nationalite-sara.webp',note:'Je suis italienne.'},
  {word:'l’âge',image:profile+'portrait-sara.webp',note:'J’ai 24 ans.',clue:'24 ans',audio:'/lib/audio/vocabulaire/presenter/age.mp3'},
  {word:'le domicile',image:profile+'ville-residence.webp',note:'J’habite à Sion.'},
  {word:'la langue parlée',image:'/lib/images/interactive/discussion.webp',note:'Je parle italien.',clue:'Je parle italien.'},
  {word:'la profession',image:profile+'sara.webp',note:'Je suis couturière.'},
  {word:'le courriel',image:'/lib/images/grammaire/fle/lexique/courriel.webp',note:'Mon e-mail est sara@example.org.',clue:'sara@example.org',audio:'/lib/audio/vocabulaire/technologie/courriel.mp3'},
  {word:'le numéro de téléphone',image:'/lib/images/grammaire/fle/lexique/telephone-portable.webp',note:'Mon numéro est le 077 000 00 00.',clue:'077 000 00 00'},
  {word:'un permis de séjour',image:profile+'sejour-sarah.webp',note:'Je peux vivre en Suisse.'},
  {word:'un badge',image:profile+'badge-sarah.webp'},
]

function originalBank(lesson: Course, unit: string): Word[] {
  const defaults = coreWords(lesson, unit)
  const theme = themeFor(unit)
  const bank = lessonBank('fle-' + lesson.id, unit === 'nationalites' || unit === 'metiers' ? unit : undefined)
  function extras(): Word[] {
    if (theme) return theme.cards
    if (unit === 'etatCivil') return []
    if (unit === 'nationalites' || unit === 'metiers') {
      return (bank?.pairs ?? []).filter(p => !defaults.some(d => d.word === p.masculine || d.word === p.feminine))
        .map(({ word, image, audio, masculine, feminine }) => ({
          word, image, audio, note: masculine === feminine ? masculine : masculine + ' / ' + feminine,
        }))
    }
    if (unit === 'monVisage' || unit === 'portrait') {
      // Les cartes sans flèche ont besoin d’un gros plan du trait à identifier.
      const features = familyCards.filter(w => w.group === 'visage').map(w =>
        w.word === 'le visage' ? w : { ...w, image: '/lib/images/vocabulaire/corps/' + w.word.replace(/^(le|la) /,'') + '.webp' })
      if (unit === 'portrait') return features
      return [
        { word: 'l’œil', image: '/lib/images/vocabulaire/corps/œil.webp', audio: '/lib/audio/vocabulaire/sante/oeil.mp3' },
        { word: 'les cheveux', image: '/lib/images/vocabulaire/corps/cheveux.webp', audio: '/lib/audio/vocabulaire/objets/cheveux.mp3' },
        ...features,
      ]
    }
    if (unit === 'a1-l02') return familyAlbum
    if (unit === 'tenue') return familyCards.filter(w => ['tenues','dehors','accessoires'].includes(w.group))
    if (unit === 'parente') return familyCards.filter(w => ['proches','groupes'].includes(w.group))
    if (unit === 'identite') return (bank?.images ?? []).filter(w =>
      ['argent-administration','ecole-bureau','temps-calendrier','identité'].includes(w.group))
    return bank?.images ?? []
  }
  const entries = new Map<string, Word>()
  for (const item of [...(unit === 'identite' ? identityWords : []), ...defaults, ...extras()]) {
    const key = item.word.toLocaleLowerCase('fr')
    if (!entries.has(key)) entries.set(key, { word: item.word, image: item.image, audio: item.audio, note: item.note, clue: item.clue })
  }
  return [...entries.values()]
}

export { wordsPerPage }
export const definitionsPerPage = 8
const reviewLists = new Map(Object.entries(revisions))
let referenceCards: Map<string,Word> | undefined

// Retrouver les cartes d’origine par libellé, sans dupliquer les chemins des médias.
function reviewCards() {
  if (!referenceCards) {
    const cards = new Map<string,Word>()
    for (const lesson of courses.filter(c => c.level === 'A1')) {
      for (const [unit] of unitTitles('fle-' + lesson.id)) {
        for (const card of originalBank(lesson,unit)) {
          if (!cards.has(card.word)) cards.set(card.word,card)
        }
      }
    }
    for (const [word,file] of Object.entries(gallery)) {
      cards.set(word,{word,image:'/lib/images/vocabulaire/' + file + '.webp'})
    }
    for (const id of ['joyeux','paresseux','mechant'] as const) {
      const card = illustrated(id)
      cards.set(card.word,card)
    }
    referenceCards = cards
  }
  return referenceCards
}

export function wordBank(lesson: Course, unit: string): Word[] {
  const bank = originalBank(lesson,unit)
  const more = lesson.level === 'A1' && reviewLists.get(unit)
  const words = more ? [...bank,...more.flatMap(label => reviewCards().get(label) ?? [])] : bank
  return words.map(card => {
    const audio = audioMot(card.word, card.audio)
    return illustratedCard(audio === card.audio ? card : { ...card, audio })
  })
}

export function vocabulary(lesson: Course, unit: string): Word[] {
  const bank = wordBank(lesson,unit)
  return bank.slice(0,wordsPerPage)
}

export function resizeWords(words: Word[], pool: Word[], count: number) {
  const selected = new Set(words.map(w => w.word.toLocaleLowerCase('fr')))
  const more = pool.filter(w => !selected.has(w.word.toLocaleLowerCase('fr')))
  return [...words, ...more].slice(0, Math.max(1, Math.min(pool.length, Math.floor(count))))
}

export function plan(lesson: Course, unit: string, options: Options): Step[] {
  const defaults = vocabulary(lesson, unit)
  const words = options.words?.length ? options.words : defaults
  if (options.training && objectives.has(unit)) return trainingPlan(words, options.training)
  const pages = Math.ceil(words.length / (options.view==='explanation' ? definitionsPerPage : wordsPerPage))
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
    const count = part === 'lexique' ? pages + Number(unit === 'nationalites' && complete)
      : part === 'vocabulaire' ? pages + Number(practice) + Number(!!application)
      : part === 'theorie' || part === 'grammaire' ? chapter(unit) ? 1 : lesson.sheets.length : 1
    return Array.from({ length: count }, (_, index): Step => ({
      part, index, count,
      ...(part === 'lexique' && index === pages && { map: true }),
      ...(part === 'vocabulaire' && index >= pages && {
        practice: index === pages ? 'words' : 'task',
        ...(selected && (index === pages || !boundTask || !complete)
          && { adapted: true }),
        ...(complete && index === count - 1 && application && { application }),
      }),
    }))
  })
}
