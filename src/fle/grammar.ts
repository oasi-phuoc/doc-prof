import { greetingExercise } from './salutations'
import { lessonB1 } from './b1/programme'
import { GRAMMAIRE_EXERCISE_TYPES } from '@/grammaire/catalog'
import { defaultGrammarPilot, grammarBankFor } from '@/grammaire/curriculum/registry'
import type { FleActivity } from './catalog'
import paths from './grammar-paths.json'

type Part = FleActivity['category']
type Route = Partial<Record<Part, Record<string, string[]>>>
const routes: Record<string, Route> = paths
const byId = new Map(GRAMMAIRE_EXERCISE_TYPES.map(t => [t.id, t]))

// Un même intitulé historique (« Transformer une phrase ») désigne des tâches différentes.
const actions: Record<string, string> = {
  'gram-ex-a6-prov-pays': 'Nommer le pays d’origine avec une image',
  'gram-ex-b2-curriculum-o': 'Remettre une salutation dans l’ordre',
  'gram-ex-b2-curriculum-a': 'Choisir comment saluer la personne',
  'gram-ex-a1-ecrire-question': 'Retrouver la question sur l’identité',
  'gram-ex-b1-curriculum-a': 'Choisir entre tu et vous',
  'gram-ex-description-physique-curriculum-a': 'Reconnaître une personne à sa description',
  'gram-ex-f5-curriculum-t': 'Présenter une personne ou un lieu',
  'gram-ex-f5-curriculum-c': 'Corriger c’est, il est ou il y a',
  'gram-ex-f3-curriculum-a': 'Accepter ou refuser une proposition',
  'gram-ex-c1-response-negative': 'Répondre par une phrase négative',
  'gram-ex-g2-curriculum-t': 'Choisir le, la, l’ ou les pour remplacer un déterminant',
  'gram-ex-modaux-corriger-erreur': 'Corriger pouvoir, devoir ou vouloir',
  'gram-ex-c1-response-affirmative': 'Répondre par une phrase affirmative',
  'gram-ex-e4-curriculum-a': 'Dire à quelle fréquence on fait une activité',
  'gram-ex-e5-curriculum-o': 'Ordonner les étapes d’une activité',
  'gram-ex-a3-nat-feminin': 'Mettre une nationalité au féminin',
  'gram-ex-a3-nat-pluriel': 'Mettre une nationalité au pluriel',
  'gram-ex-f7-curriculum-t': 'Accorder l’adjectif avec le nouveau nom',
  'gram-ex-f5-curriculum-progressive-commentaire-adjectif': 'Donner son avis ou décrire un article',
  'gram-ex-b3-curriculum-a': 'Choisir une formule de politesse',
  'gram-ex-f11-curriculum-pdf-etapes': 'Donner les consignes d’une recette',
  'gram-ex-a6-prov-prep': 'Dire de quel pays on vient',
  'gram-ex-f4-curriculum-a': 'Relier les situations aux phrases sur la météo',
  'gram-ex-j2-curriculum-t': 'Raconter ce qu’on vient de faire',
  'gram-ex-j1-curriculum-progressive-phases-action': 'Situer le début et la fin d’une action',
  'gram-ex-k1-curriculum-a': 'Dire si on est d’accord',
  'gram-ex-futur-proche-ou-simple-curriculum-c': 'Corriger le futur proche ou le futur simple',
  'gram-ex-i1-curriculum-t': 'Relier deux phrases avec un pronom relatif',
  'gram-ex-d2-curriculum-progressive-pronominaux-reciproques': 'Dire ce que deux personnes font l’une pour l’autre',
  'gram-ex-imparfait-ou-pc-curriculum-t': 'Raconter une action interrompue',
  'gram-ex-f14-curriculum-t': 'Comparer deux quantités',
  'gram-ex-a9-corriger-erreur': 'Corriger la place de la négation',
  'gram-ex-e5-curriculum-t': 'Raconter les étapes avec « après avoir »',
}

// La clé de notion peut désigner une fiche existante ou une notion complémentaire.
export function lessonSupplements(topic: string) {
  const level = topic.startsWith('fle-a1-') ? 'A1' : topic.startsWith('fle-a2-') ? 'A2' : 'B1'
  const b1 = lessonB1(topic)
  const sections: Route = b1 ? { Grammaire: Object.fromEntries(b1.points.map(([name]) =>
    [name, paths['fle-b1-communication'].Grammaire[name]])) } : routes[topic] ?? {}
  return (Object.keys(sections) as Part[]).flatMap(category =>
    Object.entries(sections[category]!).flatMap(([notion, ids]) => ids.map(id => {
      const type = byId.get(id)!
      const bank = grammarBankFor(id, level)
      const name = id.endsWith('-theorie') ? 'Fiche de référence' : type.label.replace(/^Parcours A[12] — /, '')
      const label = actions[id] ?? greetingExercise(id)?.[1] ?? (category === 'Grammaire' ? name : notion + ' · ' + name)
      return { category, notion, type, label, bank }
    })))
}

export type Supplement = ReturnType<typeof lessonSupplements>[number]

export function supplementDefaults({ type, bank }: Supplement) {
  if (type.id === 'gram-ex-co-rencontres-co-theme') return { grammarCoLevel: 'A1' as const, grammarCoAudioId: 'gram-co-bonjour-a11-020' }
  if (!bank) return {}
  const greeting = bank.level === 'A1' && greetingExercise(type.id)
  const count = greeting ? (greeting[0] === 'Mise en situation' ? 1 : 2) : (type.preferredCount ?? 6)
  return { ...defaultGrammarPilot(type.id, bank.level), count: Math.min(count, bank.units.length), columns: 1 as const }
}
