import { oralRoleInformation, oralSentences, roleLabel, type OralCorrectionExercise } from './interaction-lines'

type Observation = { question: string; answer: string; steps?: string[]; habits?: string }

const people = /\b(?:femme|homme|fille|garçon|enfants?|personnes?|collègues?|élèves?|étudiant\p{L}*|client\p{L}*|vendeu\p{L}*|famille|adolescen\p{L}*|parents?|mère|père|ami\p{L}*|jeunes?)\b/iu
const appearance = /\b(?:porte|portent|habillé\p{L}*|cheveux|barb[eu]\p{L}*|âgée?\p{L}*|jeune (?:femme|homme|fille|garçon)|blouse|tablier|pull|chemise|veste|chapeau|lunettes|s’habille)\b/iu
const habit = /(?:d[’']habitude|\bsouvent\b|\btous les jours\b|\bchaque (?:jour|matin|soir)\b)/iu
const background = /(?:en arrière.plan|au (?:fond|mur)|derrière|autour)/iu
const objects = /\b(?:billets?|sacs?|vitrines?|tables?|comptoir|chaises?|panneaux?|étagères?|téléphones?|affiches?|vélos?|livres?|dossiers?|plantes?|clés?|cartes?|fenêtres?|arbres?|bancs?|ordinateurs?|paniers?|papiers?|parapluies?|port[ei]ères?|bureaux?|stands?|valises?|formulaires?|plans?)\b/iu
const placeWords = /\b(?:marché|école|couloir|bibliothèque|hôtel|quai|cuisine|salle|parc|classe|pharmacie|cabinet|magasin|rue|trottoir|devant|à l’accueil|au guichet)\b/iu
const actionWords = /\b(?:arriv\p{L}*|parl\p{L}*|demand\p{L}*|montr\p{L}*|donn\p{L}*|regard\p{L}*|expliqu\p{L}*|attend\p{L}*|choisi[st]\p{L}*|command\p{L}*|cherch\p{L}*|rempli\p{L}*|prenn\p{L}*|prend\p{L}*|jou\p{L}*|appell?\p{L}*|discut\p{L}*|téléphon\p{L}*|ach\p{L}*|vend\p{L}*|prépar\p{L}*|tient|tiennent)\b/iu
const transition = /^(?:d’abord|au début|ensuite|puis|après|enfin|pour finir|à la fin)\s*,?\s*/iu

function simpleDescription(text: string): string {
  return text.replace(/\s*;\s*(\p{L})/gu, (_, letter: string) => `. ${letter.toUpperCase()}`)
}

function numberedActions(captions: string[], description: string, imageCount: number): string[] {
  if (imageCount < 2) return []
  if (captions.length === imageCount && captions.every(line => line.trim())) return captions.map(simpleDescription)
  const sentences = oralSentences(description)
  if (sentences.length === imageCount) return sentences.map(line => roleLabel(simpleDescription(line.replace(transition, ''))))
  const steps = description.split(/\s+(?=(?:ensuite|puis|à la fin|enfin)\b)/iu)
  return steps.length === imageCount ? steps.map(line => roleLabel(simpleDescription(line.replace(transition, '')))) : []
}

export function oralDescription(exercise: OralCorrectionExercise): {
  images: string[]
  themes?: { title: string; images: string[] }[]
  observations: Observation[]
} {
  if (exercise.type_exercice === 'trois_themes') {
    const themes = exercise.support.themes.map(({ theme, images }) => ({ title: theme, images }))
    return { images: [], themes, observations: [
      { question: 'Quels thèmes voyez-vous ?', answer: themes.map(({ title }) => roleLabel(title)).join(' · ') },
      { question: 'Quels détails pouvez-vous décrire ?', answer: 'Pour chaque thème, nommez une personne, un lieu ou un objet que vous voyez. Si une personne fait quelque chose, dites ce qu’elle fait.' },
      { question: 'Comment commencer le dialogue ?', answer: 'Choisissez une image. Posez une question sur son thème. Écoutez la réponse, puis passez au thème suivant.' },
    ] }
  }
  const { examinateur, eleve, place } = oralRoleInformation(exercise)
  if (exercise.type_exercice !== 'image_interaction' &&
      (exercise.type_exercice !== 'dialogue' || !exercise.support.images?.length)) {
    const context = exercise.type_exercice === 'dialogue' ? exercise.support.situation : exercise.consigne || ''
    const sentences = oralSentences(context)
    const situation = sentences.slice(0, 2).join(' ') || roleLabel(exercise.scene || exercise.theme || 'Un entretien à deux.')
    return { images: [], observations: [
      { question: 'Qui parle ?', answer: `Les deux rôles sont « ${roleLabel(eleve)} » et « ${roleLabel(examinateur)} ».` },
      { question: 'Quelle est la situation ?', answer: situation },
      { question: 'Que devez-vous faire ?', answer: sentences.slice(2).join(' ') || 'Écoutez la première question. Répondez avec des phrases courtes.' },
    ] }
  }
  const visual = exercise.type_exercice === 'image_interaction' ? exercise.support : undefined
  const images = visual?.images ?? (exercise.type_exercice === 'dialogue' ? exercise.support.images ?? [] : [])
  const captions = visual?.descriptions_images ?? []
  const description = visual?.description_modele ?? (exercise.type_exercice === 'dialogue' ? exercise.support.situation : '')
  const sentences = (captions.length ? captions : oralSentences(description)).map(simpleDescription)
  const steps = numberedActions(captions, description, images.length)
  const names = sentences.find(line => people.test(line))
  const location = sentences.find(line => placeWords.test(line) && !transition.test(line))
  const actions = sentences.filter(line => actionWords.test(line))
  const visibleDetails = sentences.filter(line => appearance.test(line)).slice(0, 2)
  const knownHabits = sentences.filter(line => habit.test(line)).slice(0, 1)
  const decor = sentences.filter(line => background.test(line))
  const decorDetails = decor.length ? decor : sentences.filter(line => objects.test(line))

  return { images, observations: [
    { question: images.length > 1 ? 'Que voyez-vous sur les images ?' : 'Que voyez-vous sur l’image ?',
      answer: names ? roleLabel(names.replace(transition, '')) : sentences[0] || `Dans cette scène, les rôles sont « ${roleLabel(eleve)} » et « ${roleLabel(examinateur)} ».` },
    { question: 'Où sont les personnes ?', answer: location || (place && !/dans la situation|au téléphone/i.test(place) ? roleLabel(place) : 'Regardez autour des personnes. Dites où elles se trouvent.') },
    { question: 'Qu’est-ce qu’elles font ?', answer: steps.length ? '' : (images.length === 1 && actions.length ? actions.slice(0, 3).join(' ') : simpleDescription(description)) || 'Dites ce que chaque personne fait.', steps },
    { question: 'Comment sont les personnes ?',
      answer: visibleDetails.join(' ') || 'Décrivez un détail visible. Par exemple, dites comment une personne est habillée.',
      habits: knownHabits.join(' ') || 'Dites ce qu’une personne fait d’habitude si vous trouvez un indice.' },
    { question: 'Comment est le décor ?',
      answer: decorDetails.slice(0, 2).join(' ') || 'Regardez le fond de l’image. Nommez un objet que vous voyez.' },
  ] }
}
