import type { Intro } from './debut'

// L’identifiant est enregistré dans la fiche. Le titre et l’ordre des notions
// peuvent changer sans déplacer une leçon déjà choisie.
const lessons = {
  'a1-l02': [
    ['mon', 'Mon, ma et mes'],
  ],
} as const satisfies Partial<Record<Intro, readonly (readonly [string,string])[]>>

type Lesson = typeof lessons[keyof typeof lessons][number]
export type Notion = Lesson[0]

export function notionsFor(unit: string): readonly Lesson[] | undefined {
  return lessons[unit as keyof typeof lessons]
}

// Les anciennes fiches de dossier indiquaient seulement « theorie ».
export function notionFor(unit: string, notion?: Notion) {
  const pages = notionsFor(unit)
  return pages?.find(([key]) => key === notion) ?? pages?.[0]
}
