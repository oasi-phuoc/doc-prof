import { fleActivity, fleTypes, type FleActivity } from '../catalog'
import { lessonBank } from '../enchante/bank'
import { isThemePage, themeActivity, themeFor } from '../vocabulaire/themes'
import { classList } from '../vocabulaire/identite'
import type { Course } from '@/grammaire/theory/fle/course'
import { familyUnit, isFamilyPage, statuses, portrait } from '../vocabulaire/famille'
import { familyCards } from '../vocabulaire/famille-cartes'
import { isTask, type PracticeUnit } from './pratique'
import { isInvitationUnit, type InvitationUnit } from './invitations'
import { homeLessons, type HomeUnit } from './logement'
import { intro, subthemes, type Intro } from './debut'

export type Word = { word: string, image?: string, audio?: string, note?: string, clue?: string }
export const parts = {
  guide: 'Guide pédagogique', lexique: 'Les mots à apprendre', vocabulaire: 'Exercices de vocabulaire',
  theorie: 'Théorie et expressions', grammaire: 'Exercices de grammaire', CO: 'Compréhension orale',
  CE: 'Compréhension écrite', PO: 'Production orale', PE: 'Production écrite', bilan: 'Synthèse et autoévaluation',
}
export type Part = keyof typeof parts
export type Options = {
  part: Part | 'all', advanced?: boolean, track?: number, words?: Word[],
}
export type Step = { part: Part, index: number, count: number, application?: HomeUnit | PracticeUnit | InvitationUnit }
export type Face = Step & { unit: string, options: Options }
export function unitTitles(topic: string) {
  return subthemes[topic as keyof typeof subthemes]?.map(key => [key, intro[key].title] as const)
}

export function unitFor(activity: FleActivity) {
  if (activity.lesson === 'B1') return ''
  if (activity.kind === 'page' && isThemePage(activity.page)) return themeActivity(activity.page).unit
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

export function vocabulary(lesson: Course, unit: string): Word[] {
  const theme = themeFor(unit)
  if (theme) return theme.cards.slice(0, 6)
  const bank = lessonBank('fle-' + lesson.id, unit === 'nationalites' || unit === 'metiers' ? unit : undefined)!
  if (unit === 'metiers') return classList.map(p => ({
    word: p.job, image: p.picture, note: p.action,
    audio: bank.pairs?.find(row => row.word.endsWith(' ' + p.job))?.audio,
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
    word, image: portrait(id), note,
    clue: ['Je vis sans partenaire.', 'Nous sommes ensemble, sans projet de mariage.', 'Nous allons nous marier.',
      'Nous nous sommes mariés et nous sommes toujours ensemble.', 'Notre mariage est terminé par un divorce.', 'Deux personnes qui partagent leur vie.'][i],
    audio: '/lib/audio/vocabulaire/' + (voice === 'couple' ? 'famille-personnes/' : 'famille/') + voice + '.mp3',
  }))
  if (unit === 'monVisage') return ['les yeux', 'le nez', 'la bouche', 'l’oreille', 'la joue', 'le menton']
    .map((word, i) => {
      const file = ['yeux', 'nez', 'bouche', 'oreille', 'joue', 'menton'][i]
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

export function plan(lesson: Course, unit: string, options: Options): Step[] {
  const defaults = vocabulary(lesson, unit)
  const words = options.words ?? defaults
  const pages = Math.ceil(words.length / 6)
  const practice = chapter(unit) && defaults.every(item => words.some(w => w.word === item.word))
  const application = !practice ? undefined : isTask(unit) || isInvitationUnit(unit) ? unit
    : Object.hasOwn(homeLessons, unit) ? unit as HomeUnit : undefined
  return (Object.keys(parts) as Part[]).filter(p => options.part === 'all' || p === options.part).flatMap(part => {
    const count = part === 'lexique' ? pages + Number(unit === 'nationalites')
      : part === 'vocabulaire' ? pages + Number(!!practice) + Number(!!application)
      : part === 'theorie' || part === 'grammaire' ? chapter(unit) ? 1 : lesson.sheets.length : 1
    return Array.from({ length: count }, (_, index) => ({
      part, index, count,
      ...(part === 'vocabulaire' && index === count - 1 && application && { application }),
    }))
  })
}
