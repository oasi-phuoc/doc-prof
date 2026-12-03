import { phraseOrderItem } from '@/francais/phrase'
import { passivePhrase, phraseSentence } from '@/francais/phrase-forms'
import { interrogativeCandidates, type InterrogativePhrase } from '@/francais/phrase-interrogatives'
import { withNegation } from '@/francais/phrase-negation'
import { tagged } from '@/francais/phrase-sentences'
import { phraseVerbGroupOf } from '@/francais/phrase-verb-groups'
import { shuffle, type Rng } from '@/math/rng'
import type { MathItem, PageConfig, PhraseToken } from '@/math/types'

type Model = readonly [infinitive: string, sentence: string]

export const santeOrderModels: Readonly<Partial<Record<string, readonly Model[]>>> = {
  'sante-corps': [
    ['lever', 'Je/pronom lève/verbe le/determinant bras/nom droit/adjectif'],
    ['plier', 'Tu/pronom plies/verbe le/determinant genou/nom gauche/adjectif'],
    ['étirer', 'Elle/pronom étire/verbe la/determinant jambe/nom droite/adjectif'],
    ['tourner', 'Il/pronom tourne/verbe la/determinant tête/nom'],
    ['croiser', 'Vous/pronom croisez/verbe les/determinant bras/nom'],
    ['poser', 'Nous/pronom posons/verbe le/determinant pied/nom gauche/adjectif'],
    ['se laver', 'Lina/nom se_lave/verbe les/determinant mains/nom'],
    ['frotter', 'On/pronom frotte/verbe le/determinant dos/nom'],
    ['bouger', 'Elles/pronom bougent/verbe les/determinant doigts/nom'],
    ['montrer', 'Sami/nom montre/verbe le/determinant coude/nom droit/adjectif'],
    ['tenir', 'Je/pronom tiens/verbe le/determinant poignet/nom'],
    ['ouvrir', 'Tu/pronom ouvres/verbe la/determinant main/nom droite/adjectif'],
    ['mettre', 'Il/pronom met/verbe une/determinant chaussure/nom'],
    ['voir', 'Nous/pronom voyons/verbe un/determinant orteil/nom'],
    ['faire', 'Elle/pronom fait/verbe un/determinant geste/nom'],
    ['prendre', 'Il/pronom prend/verbe la/determinant balle/nom'],
    ['choisir', 'La/determinant classe/nom choisit/verbe un/determinant geste/nom'],
    ['assouplir', 'Les/determinant élèves/nom assouplissent/verbe le/determinant dos/nom'],
    ['dégourdir', 'Nous/pronom dégourdissons/verbe les/determinant jambes/nom'],
    ['applaudir', 'Les/determinant enfants/nom applaudissent/verbe'],
  ],
  'sante-visage': [
    ['fermer', 'Je/pronom ferme/verbe les/determinant yeux/nom'],
    ['toucher', 'Tu/pronom touches/verbe le/determinant nez/nom'],
    ['montrer', 'Elle/pronom montre/verbe la/determinant joue/nom droite/adjectif'],
    ['lever', 'Il/pronom lève/verbe le/determinant sourcil/nom gauche/adjectif'],
    ['se brosser', 'Nous/pronom nous_brossons/verbe les/determinant dents/nom'],
    ['essuyer', 'Vous/pronom essuyez/verbe la/determinant bouche/nom'],
    ['dessiner', 'Mei/nom dessine/verbe un/determinant visage/nom rond/adjectif'],
    ['couper', 'On/pronom coupe/verbe les/determinant cheveux/nom longs/adjectif'],
    ['coiffer', 'La/determinant coiffeuse/nom coiffe/verbe les/determinant cheveux/nom'],
    ['se laver', 'Elle/pronom se_lave/verbe le/determinant visage/nom'],
    ['ouvrir', 'J’/pronom ouvre/verbe la/determinant bouche/nom'],
    ['tirer', 'L’/determinant enfant/nom tire/verbe la/determinant langue/nom'],
    ['sourire', 'Inès/nom sourit/verbe'],
    ['sentir', 'Tu/pronom sens/verbe une/determinant odeur/nom'],
    ['voir', 'Il/pronom voit/verbe une/determinant tache/nom'],
    ['entendre', 'Nous/pronom entendons/verbe un/determinant bruit/nom'],
    ['choisir', 'Aya/nom choisit/verbe une/determinant coiffure/nom simple/adjectif'],
    ['agrandir', 'Elle/pronom agrandit/verbe le/determinant portrait/nom'],
    ['rougir', 'Ses/determinant joues/nom rougissent/verbe'],
    ['réagir', 'Le/determinant visage/nom réagit/verbe'],
  ],
  'sante-organes': [
    ['pomper', 'Le/determinant cœur/nom pompe/verbe le/determinant sang/nom'],
    ['filtrer', 'Les/determinant reins/nom filtrent/verbe le/determinant sang/nom'],
    ['protéger', 'La/determinant peau/nom protège/verbe le/determinant corps/nom'],
    ['contrôler', 'Le/determinant cerveau/nom contrôle/verbe les/determinant mouvements/nom'],
    ['transporter', 'Le/determinant sang/nom transporte/verbe l’/determinant oxygène/nom'],
    ['digérer', 'L’/determinant estomac/nom digère/verbe les/determinant aliments/nom'],
    ['écouter', 'La/determinant médecin/nom écoute/verbe le/determinant cœur/nom'],
    ['dessiner', 'Omar/nom dessine/verbe le/determinant poumon/nom gauche/adjectif'],
    ['nommer', 'Elle/pronom nomme/verbe un/determinant organe/nom'],
    ['montrer', 'Tu/pronom montres/verbe l’/determinant intestin/nom grêle/adjectif'],
    ['battre', 'Le/determinant cœur/nom bat/verbe'],
    ['voir', 'Nous/pronom voyons/verbe un/determinant muscle/nom'],
    ['recevoir', 'Le/determinant cerveau/nom reçoit/verbe un/determinant message/nom'],
    ['prévoir', 'Il/pronom prévoit/verbe un/determinant examen/nom'],
    ['produire', 'Le/determinant foie/nom produit/verbe la/determinant bile/nom'],
    ['grandir', 'Le/determinant cerveau/nom grandit/verbe'],
    ['remplir', 'L’/determinant air/nom remplit/verbe les/determinant poumons/nom'],
    ['choisir', 'Je/pronom choisis/verbe une/determinant image/nom'],
    ['nourrir', 'Le/determinant sang/nom nourrit/verbe les/determinant cellules/nom'],
    ['réagir', 'Le/determinant corps/nom réagit/verbe'],
  ],
  'sante-douleurs': [
    ['avoir', 'J’/pronom ai/verbe mal/nom au/preposition genou/nom droit/adjectif'],
    ['avoir', 'Tu/pronom as/verbe mal/nom au/preposition dos/nom'],
    ['avoir', 'Vous/pronom avez/verbe mal/nom à/preposition l’/determinant épaule/nom gauche/adjectif'],
    ['avoir', 'Elle/pronom a/verbe un/determinant bleu/nom'],
    ['sentir', 'Il/pronom sent/verbe une/determinant douleur/nom'],
    ['voir', 'Nous/pronom voyons/verbe une/determinant bosse/nom'],
    ['montrer', 'Mina/nom montre/verbe une/determinant coupure/nom'],
    ['poser', 'Il/pronom pose/verbe un/determinant pansement/nom propre/adjectif'],
    ['nettoyer', 'Je/pronom nettoie/verbe la/determinant plaie/nom'],
    ['protéger', 'Le/determinant pansement/nom protège/verbe la/determinant peau/nom'],
    ['désinfecter', 'L’/determinant infirmière/nom désinfecte/verbe la/determinant plaie/nom'],
    ['raconter', 'Noa/nom raconte/verbe la/determinant chute/nom'],
    ['observer', 'La/determinant médecin/nom observe/verbe la/determinant brûlure/nom'],
    ['décrire', 'Vous/pronom décrivez/verbe la/determinant blessure/nom'],
    ['chercher', 'Elle/pronom cherche/verbe un/determinant pansement/nom'],
    ['choisir', 'On/pronom choisit/verbe un/determinant pansement/nom large/adjectif'],
    ['fléchir', 'Je/pronom fléchis/verbe la/determinant jambe/nom'],
    ['guérir', 'La/determinant coupure/nom guérit/verbe'],
    ['grossir', 'La/determinant bosse/nom grossit/verbe'],
    ['gonfler', 'La/determinant cheville/nom gonfle/verbe'],
  ],
  'sante-maladies': [
    ['avoir', 'J’/pronom ai/verbe de_la/determinant fièvre/nom'],
    ['avoir', 'Tu/pronom as/verbe un/determinant rhume/nom'],
    ['avoir', 'Elle/pronom a/verbe mal/nom à/preposition la/determinant gorge/nom'],
    ['sentir', 'Nous/pronom sentons/verbe une/determinant odeur/nom'],
    ['tousser', 'Il/pronom tousse/verbe'],
    ['éternuer', 'Sara/nom éternue/verbe'],
    ['avaler', 'J’/pronom avale/verbe l’/determinant eau/nom'],
    ['mesurer', 'Vous/pronom mesurez/verbe la/determinant température/nom'],
    ['noter', 'Le/determinant médecin/nom note/verbe la/determinant température/nom'],
    ['montrer', 'Il/pronom montre/verbe les/determinant boutons/nom'],
    ['décrire', 'Elle/pronom décrit/verbe la/determinant toux/nom'],
    ['chercher', 'Tu/pronom cherches/verbe un/determinant mouchoir/nom propre/adjectif'],
    ['jeter', 'Nous/pronom jetons/verbe le/determinant mouchoir/nom usagé/adjectif'],
    ['se laver', 'On/pronom se_lave/verbe les/determinant mains/nom'],
    ['baisser', 'La/determinant fièvre/nom baisse/verbe'],
    ['couler', 'Le/determinant nez/nom coule/verbe'],
    ['diminuer', 'La/determinant fatigue/nom diminue/verbe'],
    ['vomir', 'Le/determinant malade/nom vomit/verbe'],
    ['guérir', 'Les/determinant patients/nom guérissent/verbe'],
    ['choisir', 'Elle/pronom choisit/verbe un/determinant thermomètre/nom'],
  ],
}

export const SIMPLE_SANTE_PHRASE_CATEGORIES = { adjectif: false, adverbe: false, preposition: false, conjonction: false }

export function isSanteOrderType(type: string) {
  return /-ordre-a[12]$/.test(type) && Boolean(santeOrderModels[type.slice(0, -'-ordre-a1'.length)])
}

function verbGroup(verb: string) {
  return ['fléchir', 'grossir', 'guérir', 'rougir', 'grandir', 'réagir', 'vomir'].includes(verb) ? 'ir' : phraseVerbGroupOf(verb)
}

function distribute<T>(choices: readonly T[], count: number, rng: Rng): T[] {
  const original = shuffle(rng, choices)
  return shuffle(rng, Array.from({ length: count }, (_, index) => original[index % original.length]!))
}

const openQuestionForms = new Set<InterrogativePhrase['form']>(['quel', 'que', 'qui', 'où', 'quand', 'comment'])
const fixedObjects = new Set(['nez', 'visage', 'tête', 'ventre', 'dos', 'bouche', 'langue', 'sang', 'oxygène', 'peau', 'bile'])
const locationActions = new Set([
  'applaudir', 'assouplir', 'choisir', 'coiffer', 'couper', 'dessiner', 'écouter', 'éternuer', 'faire',
  'jeter', 'mesurer', 'montrer', 'nettoyer', 'nommer', 'observer', 'poser', 'prendre', 'se brosser',
  'se laver', 'tousser', 'voir',
])

function santeQuestion(
  ordered: PhraseToken[],
  verbs: string[],
  categories: PageConfig['phraseCategories'],
  used: Map<string, number>,
  rng: Rng,
): InterrogativePhrase | undefined {
  const options = { ...categories, adverbe: true }
  const candidates = interrogativeCandidates(ordered, verbs, options, false, true)
  const open = candidates.filter(({ form, tokens }) =>
    openQuestionForms.has(form) && (form !== 'quel' || !fixedObjects.has(tokens[1]?.text ?? '')))
  if (!open.some(({ form }) => form === 'où') && locationActions.has(verbs[0]!)) {
    const withPlace = [...ordered, ...tagged('dans/preposition la/determinant salle/nom')]
    const place = interrogativeCandidates(withPlace, verbs, options).find(({ form }) => form === 'où')
    if (place) open.push(place)
  }
  const best = open.length ? open : candidates.filter(({ form }) => form === 'pourquoi' || form === 'inversion')
  const key = ({ form, tokens }: InterrogativePhrase) => form === 'quel' ? tokens[0]!.text : form
  const frequency = (question: InterrogativePhrase) => used.get(key(question)) ?? 0
  const selected = shuffle(rng, best.length ? best : candidates).sort((a, b) => frequency(a) - frequency(b))[0]
  if (selected) used.set(key(selected), frequency(selected) + 1)
  return selected
}

export function generateSanteOrder(config: PageConfig, rng: Rng) {
  const categories = { ...SIMPLE_SANTE_PHRASE_CATEGORIES, ...config.phraseCategories }
  const models = (santeOrderModels[config.topic] ?? []).filter(([verb]) => {
    const group = config.verbGroup
    return !group || group === 'mixte' || group === 'libre' || group === verbGroup(verb)
  })
  const pool = shuffle(rng, models).flatMap(([verb, template]) => {
    const tokens = tagged(template).filter(({ category }) => category !== 'adjectif' || categories.adjectif)
    const verbIndex = tokens.findIndex(({ category }) => category === 'verbe')
    if (categories.adverbe && verb !== 'être') tokens.splice(verbIndex + 1, 0, { text: 'encore', category: 'adverbe' })
    if (categories.preposition) {
      const place = config.topic !== 'sante-organes' ? 'à/preposition la/determinant maison/nom'
        : ['dessiner', 'nommer', 'montrer', 'voir', 'choisir'].includes(verb) ? 'sur/preposition le/determinant schéma/nom'
          : 'dans/preposition le/determinant corps/nom'
      if (!template.endsWith('corps/nom')) tokens.push(...tagged(place))
    }
    const passive = config.phraseVoice === 'passive' || config.phraseVoice === 'mixed'
      ? passivePhrase(tokens, [verb], categories.preposition) : undefined
    if (config.phraseVoice === 'passive' && !passive) return []
    return [{ verb, tokens, passive }]
  })
  const count = Math.min(Math.max(1, config.count || 8), pool.length)
  const polarities = distribute(config.phrasePolarity === 'mixed' ? ['positive', 'negative'] : [config.phrasePolarity ?? 'positive'], count, rng)
  const types = distribute(config.phraseSentenceType === 'mixed' ? ['declarative', 'interrogative'] : [config.phraseSentenceType ?? 'declarative'], count, rng)
  const usedQuestionForms = new Map<string, number>()
  const items: MathItem[] = pool.slice(0, count).map(({ verb, tokens, passive }, index) => {
    const usePassive = passive && (config.phraseVoice === 'passive' || index % 2 === 0)
    const verbs = [usePassive ? 'être' : verb]
    const positive: PhraseToken[] = [...(usePassive ? passive : tokens)]
    if (categories.conjonction && !usePassive) {
      const next = config.topic === 'sante-organes'
        ? 'et/conjonction le/determinant cœur/nom bat/verbe'
        : 'et/conjonction le/determinant médecin/nom prend/verbe des/determinant notes/nom'
      positive.push(...tagged(next))
      verbs.push(config.topic === 'sante-organes' ? 'battre' : 'prendre')
    }
    const ordered = polarities[index] === 'negative' ? withNegation(positive, verbs) : positive
    const isQuestion = types[index] === 'interrogative'
    const form = isQuestion ? santeQuestion(ordered, verbs, categories, usedQuestionForms, rng) : undefined
    const sentence = form?.tokens ?? ordered
    return {
      ...phraseOrderItem(rng, { tokens: sentence, sentence: phraseSentence(sentence, isQuestion, Boolean(form)) }),
      ...(form ? { phraseQuestion: true, phraseQuestionForm: form.form } : {}),
    }
  })
  return { items, bankQuestionCap: pool.length,
    instruction: items.length ? 'Remettez les mots dans l’ordre pour écrire chaque phrase.' : 'Aucune phrase pour cette combinaison de réglages.',
  }
}
