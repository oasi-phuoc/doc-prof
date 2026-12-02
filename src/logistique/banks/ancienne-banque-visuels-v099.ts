import type { LogistiqueUnit } from '../approved-banks'
import visuels from './ancienne-banque-visuels-v099.json'

const dossier = '/assets/logistique/'
const photos: Readonly<Record<string, string>> = visuels

const revision = 'ancienne-banque-visuels-v099'

function photoPubliee(src: string) {
  const remplacement = src.startsWith(dossier) && photos[src.slice(dossier.length)]
  return remplacement ? dossier + remplacement : src
}

export function visuelsHistoriquesV099(unites: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return unites.flatMap((unite): LogistiqueUnit[] => {
    if (unite.kind === 'verification' && unite.photoTask) {
      const { image } = unite.photoTask
      const src = photoPubliee(image.src)
      if (src === image.src) return []
      const wording = unite.wording && {
        normal: unite.wording.normal.replace('le dessin réalise', 'la photo montre'),
        falc: unite.wording.falc.replace('Regardez le dessin.', 'Regardez la photo.'),
      }
      const alt = src.endsWith('temps-695-photo-v099.webp')
        ? 'Une personne pousse un chariot chargé le long des emplacements.'
        : image.alt
      return [{
        ...unite, revision, wording, prompt: wording?.normal ?? unite.prompt,
        photoTask: { ...unite.photoTask, image: { ...image, src, alt } },
      }]
    }
    if (unite.kind !== 'situation' || !unite.table?.questions) return []
    const questions = unite.table.questions.map((question) => {
      if (!question.figure) return question
      const src = photoPubliee(question.figure.src)
      const correctionSrc = question.figure.correctionSrc && photoPubliee(question.figure.correctionSrc)
      return src === question.figure.src && correctionSrc === question.figure.correctionSrc ? question
        : { ...question, figure: { ...question.figure, src, correctionSrc } }
    })
    if (questions.every((question, index) => question === unite.table?.questions?.[index])) return []
    return [{ ...unite, revision, table: { ...unite.table, questions } }]
  })
}
