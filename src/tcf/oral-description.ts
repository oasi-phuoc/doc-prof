import { oralRoleInformation, oralSentences, roleLabel, type OralCorrectionExercise } from './interaction-lines'
import { oralVisualDescription, oralVisualVocabulary } from './oral-visual-description'
import { threeThemeImageSrc } from './three-themes-images'
import { tcfImageSrc } from './media'

type Observation = { question: string; answer?: string; steps?: string[]; points?: string[]; habits?: string }

const people = /\b(?:femme|homme|fille|garçon|enfants?|personnes?|collègues?|élèves?|étudiant\p{L}*|client\p{L}*|vendeu\p{L}*|famille|adolescen\p{L}*|parents?|mère|père|ami\p{L}*|jeunes?)\b/iu
const appearance = /(?<!\p{L})(?:porte|portent|habillé\p{L}*|cheveux|barb[eu]\p{L}*|moustache|chauve|blouse|tablier|pull|chemise|veste|chapeau|lunettes|s’habille)(?!\p{L})/iu
const habit = /(?:d[’']habitude|\bsouvent\b|\btous les jours\b|\bchaque (?:jour|matin|soir)\b)/iu
const background = /(?:en arrière.plan|au (?:fond|mur|plafond)|derrière|autour|au premier plan|(?:sur|sous) (?:la|les) (?:table|étagère)|(?:sont|est) (?:rangé|accroché|suspendu)|^(?:on voit|il y a))/iu
const placeWords = /\b(?:marché|école|couloir|bibliothèque|hôtel|quai|cuisine|salle|parc|classe|pharmacie|cabinet|magasin|rue|trottoir|devant|à l’accueil|au guichet)\b/iu
const actionWords = /\b(?:arriv\p{L}*|parl\p{L}*|demand\p{L}*|montr\p{L}*|donn\p{L}*|regard\p{L}*|expliqu\p{L}*|attend\p{L}*|choisi[st]\p{L}*|command\p{L}*|cherch\p{L}*|rempli\p{L}*|prenn\p{L}*|prend\p{L}*|jou\p{L}*|appell?\p{L}*|discut\p{L}*|téléphon\p{L}*|ach\p{L}*|vend\p{L}*|prépar\p{L}*|tient|tiennent)\b/iu
const transition = /^(?:d’abord|au début|ensuite|puis|après|enfin|pour finir|à la fin)\s*,?\s*/iu
const taskSentence = /^(?:expliquez|demandez|décrivez|racontez|présentez|donnez|comparez|proposez|répondez|indiquez|justifiez|jouez|parlez|confirmez|dites|vérifiez)\b/iu
const examinerRole = /^(?:l[’']examinateur|votre interlocuteur) joue\b/iu

function simpleDescription(text: string): string {
  return text.replace(/\s*;\s*(\p{L})/gu, (_, letter: string) => `. ${letter.toUpperCase()}`)
}

function asSentence(text: string): string {
  const clean = roleLabel(simpleDescription(text.trim()))
  return /[.!?]$/u.test(clean) ? clean : `${clean}.`
}

function numberedActions(captions: string[], description: string, imageCount: number): string[] {
  if (captions.length === imageCount && captions.every(line => line.trim())) return captions.map(simpleDescription)
  const sentences = oralSentences(description)
  if (sentences.length === imageCount) return sentences.map(line => roleLabel(simpleDescription(line.replace(transition, ''))))
  const steps = description.split(/\s+(?=(?:ensuite|puis|à la fin|enfin)\b)/iu)
  return steps.length === imageCount ? steps.map(line => roleLabel(simpleDescription(line.replace(transition, '')))) : []
}

export function oralDescription(exercise: OralCorrectionExercise, sourceOverrides: Readonly<Record<string, string>> = {}): {
  images: string[]
  themes?: { title: string; images: string[]; captions: string[] }[]
  observations: Observation[]
  vocabulary?: string[]
} {
  const actualImage = (src: string) => sourceOverrides[tcfImageSrc(src)] ?? src
  if (exercise.type_exercice === 'lecture_progressive') {
    const { titre, texte, description } = exercise.support
    const points = description ?? texte.split(/\n\s*\n/u).map(paragraph => oralSentences(paragraph)[0]!).filter(Boolean)
    return { images: [], observations: [
      { question: 'Quel est le titre du texte ?', answer: titre },
      { question: 'Que raconte le texte ?', points },
      { question: 'Comment lire ce texte ?', answer: 'Lisez le titre, puis le texte. Faites une petite pause aux virgules et aux points. Respirez avant le paragraphe suivant.' },
    ] }
  }
  if (exercise.type_exercice === 'trois_themes') {
    const themes = exercise.support.themes.map(({ theme, images }) => ({ title: theme, images,
      captions: images.map(src => {
        const entry = oralVisualDescription(actualImage(threeThemeImageSrc(src)))
        return entry?.caption ? asSentence(entry.caption) : ''
      }),
    }))
    return { images: [], themes, observations: [
      { question: 'Quels thèmes voyez-vous ?', answer: themes.map(({ title }) => roleLabel(title)).join(' · ') },
      { question: 'Quels détails pouvez-vous décrire ?', answer: 'Décrivez un détail visible dans chaque groupe. Vous pouvez dire « Il y a… » pour nommer un objet et « La personne fait… » pour dire ce qu’elle fait.' },
      { question: 'Comment commencer le dialogue ?', answer: 'Choisissez une image. Posez une question sur son thème. Écoutez la réponse, puis passez au thème suivant.' },
    ] }
  }
  if (exercise.type_exercice === 'entretien') {
    const points = exercise.support.questions.filter(question => question.trim()).slice(0, 8)
    return { images: [], observations: [
      { question: 'Qui parle ?', answer: 'Une personne vous pose des questions. Vous parlez de vous et de votre expérience.' },
      { question: 'De quoi parle l’entretien ?', answer: exercise.scene || exercise.theme, points },
      { question: 'Comment répondre ?', answer: 'Écoutez une question à la fois. Répondez avec une phrase, puis donnez un exemple. Vous pouvez commencer par « Dans ma vie, par exemple… ».' },
    ] }
  }
  const { examinateur, place } = oralRoleInformation(exercise)
  if (exercise.type_exercice === 'dialogue' && !exercise.support.images?.length) {
    const sentences = oralSentences(simpleDescription(exercise.support.situation)).filter(line => !examinerRole.test(line))
    const directions = sentences.filter(line => taskSentence.test(line))
    const situation = sentences.filter(line => !taskSentence.test(line)).join(' ')
    const opening = exercise.support.repliques.find(turn => turn.locuteur === 'examinateur')?.texte
    return { images: [], observations: [
      { question: 'Quelle est la situation ?', answer: situation || exercise.scene || exercise.theme || sentences[0] },
      { question: 'Que devez-vous faire ?', answer: exercise.consigne || directions.join(' ') || 'Écoutez la première question. Répondez avec des phrases courtes.' },
      ...(opening ? [{ question: 'Comment commence l’échange ?', answer: `${roleLabel(examinateur)} commence. Exemple : « ${opening.trim()} »` }] : []),
    ] }
  }
  const visual = exercise.type_exercice === 'image_interaction' ? exercise.support : undefined
  const images = visual?.images ?? (exercise.type_exercice === 'dialogue' ? exercise.support.images ?? [] : [])
  const captions = visual?.descriptions_images ?? (exercise.type_exercice === 'dialogue' ? exercise.support.descriptions_images ?? [] : [])
  const description = visual?.description_modele ?? (exercise.type_exercice === 'dialogue' ? exercise.support.situation : '')
  const originalImageChanged = images.some(src => actualImage(src) !== src)
  const notes = images.map(src => oralVisualDescription(actualImage(src)))
  const scene = notes[0]
  const sentences = originalImageChanged ? [] : (captions.length ? captions : oralSentences(description)).map(simpleDescription)
  const originalSteps = numberedActions(captions, description, images.length)
  const imageActions = images.map((src, index) => notes[index]?.caption || (actualImage(src) === src ? originalSteps[index] : '') || '')
  const steps = images.length > 1 && (imageActions.some(Boolean) || originalImageChanged)
    ? imageActions.map(line => line ? asSentence(line) : 'Regardez cette image. Dites ce que fait la personne.')
    : []
  const names = sentences.find(line => people.test(line))
  const location = sentences.find(line => placeWords.test(line) && !transition.test(line))
  const actions = sentences.filter(line => actionWords.test(line))
  const visibleDetails = sentences.filter(line => appearance.test(line)).slice(0, 2)
  const knownHabits = sentences.filter(line => habit.test(line)).slice(0, 1)
  const decor = sentences.filter(line => background.test(line)).slice(0, 2)
  const overview = scene?.overview || scene?.caption || names?.replace(transition, '') || sentences[0]
  const modelActions = imageActions.filter(Boolean).map(asSentence).join(' ')
  const action = modelActions || (images.length === 1 && actions.length ? actions.slice(0, 3).join(' ') : sentences.join(' '))
  const physical = scene?.people || visibleDetails.join(' ')
  const setting = scene?.setting || decor.join(' ')
  const vocabulary = scene?.vocabulary ?? oralVisualVocabulary([setting, physical, action].join(' '))

  if (scene?.objectsOnly) return { images, vocabulary, observations: [
    { question: 'Que montre l’image ?', answer: overview ? asSentence(overview) : action },
    { question: 'Quels détails voyez-vous ?', answer: setting || 'Observez les couleurs et la forme.' },
  ] }

  return { images, vocabulary, observations: [
    { question: images.length > 1 ? 'Que voyez-vous sur les images ?' : 'Que voyez-vous sur l’image ?',
      answer: overview ? asSentence(overview) : 'Nommez les personnes ou les objets que vous voyez.' },
    { question: 'Où sont les personnes ?', answer: scene?.place || (!originalImageChanged && place && !/dans la situation|au téléphone/i.test(place) ? asSentence(place) : location) || 'Décrivez le lieu à partir des éléments visibles.' },
    { question: 'Qu’est-ce qu’elles font ?', answer: steps.length ? '' : action || 'Dites ce que vous voyez sur chaque image.', steps },
    { question: 'Comment sont les personnes ?',
      answer: physical || 'Nommez un vêtement ou un détail visible du visage.',
      habits: knownHabits.join(' ') || undefined },
    { question: 'Comment est le décor ?',
      answer: setting || 'Nommez un objet et dites où il se trouve. Vous pouvez commencer par « Au fond, il y a… ».' },
  ] }
}
