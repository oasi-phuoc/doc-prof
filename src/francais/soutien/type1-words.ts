import { displayVocabLabel, isCompoundVocabLabel } from '@/francais/display-vocab-label'
import { resolveGameImageSrc } from '@/jeux/image-resolve'
import { shuffle, type Rng } from '@/math/rng'
import type { SoutienVowelBank } from './banks'
import { soutienAudioFor } from './audio'
import { soutienImageFor } from './images'
import { lessonWordsByLetter } from './phoneme'
import { SOUND_MEMO_EXAMPLES } from './sound-memo-examples'
import { syllabifyFr } from './syllabify-fr'

/**
 * Mot type 1 / 5 / 7 / 9 / 16 : pas de composé, image vocabulaire réelle (fichier).
 * Les types sans image (6, 8, 11, 15, 17…) utilisent `lessonWordsForText`.
 */
export function isSoutienType1Word(raw: string): boolean {
  if (!raw.trim()) return false
  if (isCompoundVocabLabel(raw)) return false
  // Index fichier (public/lib/images/vocabulaire) — ignore les chemins cassés du registre Voc.
  return Boolean(resolveGameImageSrc(raw))
}

const ILLUSTRATED_WORDS_BY_BANK = new WeakMap<SoutienVowelBank, readonly string[]>()

/**
 * Tous les mots type 1 du son (lettre de la leçon) : banque + Voc.
 * Uniquement mots simples avec image.
 */
export function type1WordPool(bank: SoutienVowelBank): string[] {
  const cached = ILLUSTRATED_WORDS_BY_BANK.get(bank)
  if (cached) return [...cached]
  const pool = lessonWordsByLetter(bank).filter(isSoutienType1Word)
  /** Banque d’abord (ordre leçon), puis Voc. */
  const bankSet = new Set(bank.words.map((w) => w.toLowerCase()))
  const fromBank = pool.filter((w) => bankSet.has(w.toLowerCase()))
  const fromVocab = pool.filter((w) => !bankSet.has(w.toLowerCase()))
  // Slugs conservés pour image / phonème ; affichage via displayVocabLabel.
  const words = [...fromBank, ...fromVocab]
  ILLUSTRATED_WORDS_BY_BANK.set(bank, words)
  return [...words]
}

/**
 * Mots type 1 : banque + Voc filtrés (image + mot simple).
 * Avec `rng` : tirage aléatoire.
 */
export function type1Words(bank: SoutienVowelBank, rng?: Rng, count = 16): string[] {
  const want = Math.max(1, Math.min(24, Math.round(count) || 16))
  const pool = type1WordPool(bank)
  if (!rng) return pool.slice(0, want)
  return shuffle(rng, [...pool]).slice(0, Math.min(want, pool.length))
}

/** Entrées type 1 avec libellé affiché + image garantie. */
export function type1EntriesWithImages(
  bank: SoutienVowelBank,
  rng?: Rng,
  count = 16,
): Array<{ id: string; label: string; imageSrc: string }> {
  const words = type1Words(bank, rng, count)
  return words.map((raw, index) => {
    const imageSrc = resolveGameImageSrc(raw) ?? soutienImageFor(raw) ?? ''
    return {
      id: `soutien-${index}-${raw}`,
      label: displayVocabLabel(raw),
      imageSrc,
    }
  })
}

/** Mots concrets du quotidien pour les premières fiches. Les leçons rares
 * disposent aussi de tout le vocabulaire illustré, dans le même ordre de longueur. */
const everyday = new Set(`
  abeille abricot aimant album ami amie animal appareil anneau armoire assiette autobus avion baignoire balai
  balance baleine ballon banane baskets bateau bébé beignet biberon bicyclette bijou biscuit
  blouson bobine bonbon bonjour bonnet bouchon bouquet bouteille brosse bureau cabine cadeau cadeaux café cahier câlin
  camion canapé canard caneton carnet carotte cartable carton casier casquette ceinture cerise chaise chambre
  chameau chanson chapeau chargeur chariot chaton chauffeur chaussettes chaussons chaussures chemin chemise chenille
  cheval cheveux chiffon chocolat cinéma ciseaux citron clavier cochon coiffeur coiffeuse collier conduire copain couleur
  courgette cousin cousine couteau crayon cuillère cuisine cycliste danseuse dauphin déchets dessin dîner domino
  douche dragon drapeau écharpe échelle école écureuil éléphant épaule équipe étiquette étoile facteur famille
  farine fenêtre fermier ficelle fourchette fourmi fromage garage garçon gâteau gâteaux genou girafe glaçon gobelet gomme
  grenouille guidon guitare hamster haricot hibou hiver horloge hôtel image infirmière insecte jambe jardin jeton
  jouet journal jupe kayak képi kiwi lama lapin lézard livre lumière lunettes machine maillot main maison manteau
  matelas matin melon métro miroir monnaie montagne moto moulin mouton musique nez nounours oignon oiseau
  orange oreille oreiller outil panier pantalon papier papillon parapluie parent patates peinture pélican petit
  photo piscine pizza placard pleurer poignée poisson pomme portail portrait poulain poulet poupée poussette purée pyjama radio
  raisin renard repas réveil rideau robot roman ruban salade sauter savon secours serpent soigner soleil stylo tableau
  tapis taxi téléphone ticket tiroir tissu tomate tortue train tricycle trousse trousseau tunnel vélo village
  voiture zéro
`.trim().split(/\s+/u))

/** Deux mots de deux syllabes pour un de trois, à disponibilité égale.
 * Le tirage est stable pour une même graine, y compris dans les exercices liés. */
export function introductoryWords(bank: SoutienVowelBank, rng: Rng, count: number): string[] {
  const byLength = new Map<number, string[]>()
  const images = new Set<string>()
  const reserved = new Set(SOUND_MEMO_EXAMPLES[bank.id]?.map(([, , word]) => word.toLowerCase()))
  const pool = shuffle(rng, type1WordPool(bank).filter(word => !reserved.has(displayVocabLabel(word).toLowerCase())))
  const score = (word: string) => (soutienAudioFor(word) ? 2 : 0) + Number(everyday.has(word))
  const priority = new Map(pool.map(word => [word, score(word)]))
  pool.sort((a, b) => priority.get(b)! - priority.get(a)!)
  for (const word of pool) {
    const image = resolveGameImageSrc(word)!
    if (images.has(image)) continue
    images.add(image)
    const length = syllabifyFr(word).length
    const bucket = byLength.get(length) ?? []
    bucket.push(word)
    byLength.set(length, bucket)
  }
  const two = byLength.get(2) ?? [], three = byLength.get(3) ?? []
  const basicTwos = two.filter(word => everyday.has(word)).length
  const basicThrees = three.filter(word => everyday.has(word)).length
  const first = Math.max(Math.ceil(count * 2 / 3), count - three.length, Math.min(basicTwos, count - basicThrees))
  const longer = [...byLength.keys()].filter(n => n > 3).sort((a, b) => a - b)
  const selected = [
    ...two.slice(0, first), ...three, ...longer.flatMap(n => byLength.get(n)!),
    ...(byLength.get(1) ?? []),
  ]
  return shuffle(rng, selected.slice(0, count))
}
