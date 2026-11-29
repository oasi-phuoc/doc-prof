/**
 * Consignes CO liées au type / emplacement d’exercice (pas à chaque audio).
 * Marqueurs : [[em]]…[[/em]] = gras couleur thème ; [[bell]] = icône sonnerie.
 */
import type { TcfExercise, TcfTypeExercice } from './types'

/** La situation du dialogue PE est déjà affichée avant le premier échange. */
export function tcfPeConsigne(ex: TcfExercise): string | undefined {
  if (ex.competence !== 'PE') return undefined
  const consigne = ex.consigne?.trim()
  if (ex.type_exercice !== 'dialogue_a_completer' || !ex.support.situation?.trim()) return consigne
  // Anciennes fiches : retirer seulement le préambule de situation connu ;
  // conserver l'action et les éventuelles instructions qui la suivent.
  const action = consigne?.search(/\bComplétez le dialogue\b/iu) ?? -1
  if (consigne && action > 0 && /^(?:Vous\b|Un ami\b|Une amie\b|Des amis\b|Un collègue\b|Au\b)/iu.test(consigne)) {
    return consigne.slice(action)
  }
  return consigne || 'Complétez le dialogue.'
}

export const TCF_CO_CONSIGNE_SIX_COURTS = [
  'Vous allez écouter [[em]]6 documents audio[[/em]] différents. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Lisez les questions.',
  '[[em]]2.[[/em]] Écoutez les documents audio',
  '[[em]]3.[[/em]] Répondez aux questions',
  'Il y a 1 question par document audio.',
].join('\n')

export const TCF_CO_CONSIGNE_TROIS_MOYENS = [
  'Vous allez écouter [[em]]3 documents audio[[/em]] différents. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Lisez les questions.',
  '[[em]]2.[[/em]] Écoutez les documents audio',
  '[[em]]3.[[/em]] Répondez aux questions',
  'Il y a 2 questions par document audio.',
].join('\n')

export const TCF_CO_CONSIGNE_LONG = [
  'Vous allez écouter [[em]]1 document audio[[/em]] différent. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Lisez les questions.',
  '[[em]]2.[[/em]] Écoutez le document audio',
  '[[em]]3.[[/em]] Répondez aux questions',
].join('\n')

export const TCF_CO_CONSIGNE_SCENARIO = [
  'Vous allez écouter [[em]]4 documents audio[[/em]]. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Regardez les images',
  '[[em]]2.[[/em]] Écoutez les documents audio',
  '[[em]]3.[[/em]] Notez le numéro (1 - 2 - 3 - 4) du document audio sous l’image',
  'Attention, il y a six images (A, B, C, D, E et F) mais seulement 4 documents audio.',
].join('\n')

export const TCF_CO_CONSIGNE_OBJETS = [
  'Vous allez écouter [[em]]1 document audio[[/em]] différent. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Regardez les images.',
  '[[em]]2.[[/em]] Écoutez le document audio',
  '[[em]]3.[[/em]] Cochez [[em]]oui[[/em]] sous l’image quand vous [[em]]entendez le nom[[/em]] de l’objet',
  '[[em]]4.[[/em]] Cochez [[em]]non[[/em]] sous l’image quand vous [[em]]n’entendez pas le nom[[/em]] de l’objet',
].join('\n')

/** Consigne d’un emplacement CO CSC / TPF (1…5). */
export function tcfCoConsigneForSlot(numero: number | undefined): string | undefined {
  if (numero === 1) return TCF_CO_CONSIGNE_SIX_COURTS
  if (numero === 2) return TCF_CO_CONSIGNE_TROIS_MOYENS
  if (numero === 3) return TCF_CO_CONSIGNE_LONG
  if (numero === 4) return TCF_CO_CONSIGNE_SCENARIO
  if (numero === 5) return TCF_CO_CONSIGNE_OBJETS
  return undefined
}

/** Consigne d’un type d’exercice CO (mode libre / catalogue). */
export function tcfCoConsigneForType(typeExercice: TcfTypeExercice): string | undefined {
  switch (typeExercice) {
    case 'six_courts':
      return TCF_CO_CONSIGNE_SIX_COURTS
    case 'trois_moyens':
      return TCF_CO_CONSIGNE_TROIS_MOYENS
    case 'complet':
      return TCF_CO_CONSIGNE_LONG
    case 'association_images':
      return TCF_CO_CONSIGNE_SCENARIO
    case 'images_a_reconnaitre':
      return TCF_CO_CONSIGNE_OBJETS
    default:
      return undefined
  }
}

/** Accompagne les quantités modifiées dans une recette, en gardant les consignes saisies. */
export function tcfCoConsigneForExercise(ex: TcfExercise): string | undefined {
  if (ex.type_exercice === 'association_images') {
    const count = ex.support.nb_dialogues
    if (count === 4 && ex.situations.length === 6) return TCF_CO_CONSIGNE_SCENARIO
    return [
      `Vous allez écouter [[em]]${count} document${count === 1 ? '' : 's'} audio[[/em]]. Il y a 2 écoutes.`,
      'Avant chaque écoute, vous entendez le son suivant [[bell]].',
      '[[em]]1.[[/em]] Regardez les images.',
      '[[em]]2.[[/em]] Écoutez les documents audio.',
      '[[em]]3.[[/em]] Notez sous chaque image le numéro du document correspondant.',
      ...(ex.situations.length > count ? ['Certaines images ne correspondent à aucun document.'] : []),
    ].join('\n')
  }
  if (ex.type_exercice !== 'six_courts' && ex.type_exercice !== 'trois_moyens') return tcfCoConsigneForType(ex.type_exercice)
  const count = ex.support.audios.length
  const questions = ex.type_exercice === 'six_courts' ? 1 : 2
  const uniform = ex.support.audios.every((_, index) => ex.questions.filter((question, position) =>
    (question.audio ?? position + 1) === index + 1).length === questions)
  if (uniform && count === (questions === 1 ? 6 : 3)) return tcfCoConsigneForType(ex.type_exercice)
  const documents = count === 1 ? '1 document audio[[/em]] différent' : `${count} documents audio[[/em]] différents`
  return [
    `Vous allez écouter [[em]]${documents}. Il y a 2 écoutes.`,
    'Avant chaque écoute, vous entendez le son suivant [[bell]].',
    '[[em]]1.[[/em]] Lisez les questions.',
    count === 1 ? '[[em]]2.[[/em]] Écoutez le document audio.' : '[[em]]2.[[/em]] Écoutez les documents audio.',
    '[[em]]3.[[/em]] Répondez aux questions.',
    ...(uniform && count > 1 ? [`Il y a ${questions} question${questions === 1 ? '' : 's'} par document audio.`] : []),
  ].join('\n')
}
