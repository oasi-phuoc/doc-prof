import { activitySentences, formalActivityWording } from '@/lib/activity-wording'

export function removePrintScaleInstruction(instruction?: string): string | undefined {
  const cleaned = instruction
    ?.replace(/(^|[.!?\n][ \t]*)Imprimez?\s+à\s+100\s*%\s*,\s*puis\s+(\p{L})/giu,
      (_, prefix: string, letter: string) => prefix + letter.toLocaleUpperCase('fr'))
    .replace(/(^|[.!?\n][ \t]*)(?:\*\*)?Imprimez?(?:\*\*)?\s+à\s+100\s*%(?:\*\*)?(?:\.(?:\*\*)?|(?=\n|$))[ \t]*/giu, '$1')
  return cleaned === instruction ? instruction : cleaned?.trim()
}

export function mathInstructionLines(text: string): string[] {
  return formalActivityWording(text).split('\n').flatMap(activitySentences)
}

export const mathColorNames: Readonly<Record<string, string>> = {
  bleu: 'blue', bleue: 'blue', bleus: 'blue', bleues: 'blue',
  vert: 'green', verte: 'green', verts: 'green', vertes: 'green',
  jaune: 'yellow', jaunes: 'yellow', rouge: 'red', rouges: 'red',
  violet: 'violet', violette: 'violet', violets: 'violet', violettes: 'violet',
  orange: 'orange', oranges: 'orange', rose: 'pink', roses: 'pink',
  brun: 'brown', brune: 'brown', bruns: 'brown', brunes: 'brown', marron: 'brown',
  gris: 'gray', grise: 'gray', grises: 'gray', noir: 'black', noire: 'black', noirs: 'black', noires: 'black',
  blanc: 'white', blanche: 'white', blancs: 'white', blanches: 'white',
}
