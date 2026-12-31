import type { Intro } from './debut'

// L’identifiant est enregistré dans la fiche. Le titre et l’ordre des notions
// peuvent changer sans déplacer une leçon déjà choisie.
const lessons = {
  'a1-l02': [
    ['mon', 'Mon, ma et mes'],
  ],
  etatCivil: [
    ['ton', 'Ton, ta et tes'],
    ['son', 'Son, sa et ses'],
    ['situation', 'Dire sa situation avec « être »'],
    ['feminin', 'L’accord au féminin'],
    ['pluriel', 'L’accord au pluriel'],
  ],
  parente: [
    ['notre', 'Notre et nos'],
    ['votre', 'Votre et vos'],
    ['leur', 'Leur et leurs'],
    ['lien', 'Les liens de famille avec « de » ou « d’ »'],
    ['voyelle', 'Mon, ton et son devant une voyelle'],
    ['presentation', 'C’est ou ce sont ?'],
  ],
} as const satisfies Partial<Record<Intro, readonly (readonly [string,string])[]>>

type Lesson = typeof lessons[keyof typeof lessons][number]
export type Notion = Lesson[0]

export function notionsFor(unit: string): readonly Lesson[] | undefined {
  return lessons[unit as keyof typeof lessons]
}

// Les anciens dossiers et les exercices reprennent la notion visée par
// la banque de grammaire, même si des fiches préparatoires la précèdent.
const mainNotions: Partial<Record<Intro, Notion>> = { etatCivil: 'situation', parente: 'voyelle' }

export function notionFor(unit: string, notion: string | undefined = mainNotions[unit as Intro]) {
  const pages = notionsFor(unit)
  return pages?.find(([key]) => key === notion) ?? pages?.[0]
}

// Les identifiants des formats restent stables dans les dossiers enregistrés.
const practiceOrder:Partial<Record<Intro,readonly Notion[]>> = {
  etatCivil: ['ton','ton','ton','son','son','son','son','situation','situation','situation',
    'feminin','feminin','feminin','pluriel','pluriel','pluriel'],
  parente: ['notre','notre','notre','votre','votre','votre','leur','leur','leur',
    'lien','lien','voyelle','voyelle','voyelle','presentation','presentation'],
}
export function practiceNotion(unit:string,id:number) {
  return notionFor(unit,practiceOrder[unit as Intro]?.[id-1])
}
