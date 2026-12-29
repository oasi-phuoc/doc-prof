import type { MathItem } from '@/math/types'
import type { LogistiqueUnit } from './approved-banks'

function key(text = '') {
  return text.normalize('NFKC').toLowerCase().replace(/[’']/g, '’').replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '')
}

function signature(prompt: string, answer: string, photo?: string, verdict?: string) {
  // Les lettres A/B/C changent à chaque permutation. Comparer la photo attendue.
  // Pour un vrai/faux, c’est le raisonnement porté par le verdict qui distingue les exercices.
  return [key(prompt), key(photo ?? verdict ?? answer)] as const
}

export function itemSignature(item: MathItem) {
  const visual = item.logistiqueVisualExercise
  const photo = visual?.presentation === 'qcm-photos' ? visual.photos.find(p => p.target === 'correcte')?.src : undefined
  const verdict = item.logistiqueChoice?.kind === 'true-false' ? item.logistiqueChoice.justification || item.prompt : undefined
  return signature(item.prompt ?? '', item.answer, photo, verdict)
}

export function unitSignature(unit: LogistiqueUnit) {
  if (!('prompt' in unit)) return ['', ''] as const
  // Le passage entre FALC et formulation normale doit conserver le tirage et son ordre.
  const prompt = unit.prompt
  if (unit.kind !== 'verification') return signature(prompt, unit.answer)
  const visual = unit.visualExercise ?? unit.variants?.visual
  const photo = visual?.presentation === 'qcm-photos' ? visual.photos.find(p => p.target === 'correcte')?.src : undefined
  const verdict = unit.choice?.kind === 'true-false' ? unit.choice.justification || prompt : undefined
  return signature(prompt, unit.answer, photo, verdict)
}

export function questionHistory(existing: readonly MathItem[] = []) {
  const prompts = new Set<string>()
  const answers = new Set<string>()
  function remember([prompt, answer]: readonly string[]) {
    if (prompt) prompts.add(prompt)
    if (answer) answers.add(answer)
  }
  for (const item of existing) remember(itemSignature(item))
  return {
    remember,
    accepts: ([prompt, answer]: readonly string[]) => !(prompt && prompts.has(prompt)) && !(answer && answers.has(answer)),
  }
}
