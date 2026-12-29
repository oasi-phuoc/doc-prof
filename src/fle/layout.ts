import type { Options } from './dossier/parcours'

// Même valeur dans le panneau, la mesure de la feuille et le PDF.
export function flePadding(options?:Options) {
  const training=options?.training
  if (training?.ids?.[0]===48) return 25
  if (training?.subject==='vocabulaire' && ![38,40,51].includes(training.ids?.[0] ?? 0)) return 8
  if (['CO','CE'].includes(options?.part ?? '') || options?.greeting==='conversation') return 12
  return 25
}
