import type { LogistiqueUnit } from '../approved-banks'

const falcById: Readonly<Partial<Record<string, readonly string[]>>> = {
  'log-407-maths-v005-levier-1': [
    'En classe, vous observez un levier.',
    'Le pivot est le point autour duquel le levier tourne.',
    'Une force de 270 N agit à 0,45 m du pivot.',
    'Calculez le moment de cette force autour du pivot.',
  ],
  'log-407-maths-v005-levier-2': [
    'Vous cherchez le même moment : 121,5 N·m.',
    'Cette fois, la force vaut 150 N.',
    'À quelle distance du pivot faut-il exercer cette force ?',
    'Arrondissez au centième de mètre.',
  ],
  'log-407-maths-v005-levier-3': [
    'La force reste de 270 N.',
    'Elle agit d’abord à 0,45 m du pivot.',
    'Elle agit ensuite à 0,65 m du pivot.',
    'Calculez la variation du moment. Donnez son signe.',
  ],
  'log-407-maths-v005-levier-4': [
    'Les deux forces font tourner le levier dans le même sens.',
    'La première force vaut 270 N à 0,45 m du pivot.',
    'La seconde vaut 120 N à 0,8 m du pivot.',
    'Calculez le moment total.',
  ],
  'log-407-maths-v005-levier-5': [
    'Les deux forces font tourner le levier en sens opposés.',
    'La première force vaut 270 N à 0,45 m du pivot.',
    'La seconde vaut 120 N à 0,8 m du pivot.',
    'Calculez les deux moments. Quel écart les sépare ?',
  ],
  'log-603-maths-v005-force-1': [
    'Vous étudiez un feuillard, une bande qui entoure un colis.',
    'Sa résistance à la traction vaut 470 N/mm².',
    'La section du feuillard vaut 7 mm².',
    'Calculez la force de rupture dans ce modèle.',
  ],
  'log-603-maths-v005-force-2': [
    'La section du feuillard vaut 7 mm².',
    'Le feuillard se rompt sous une force de 3290 N.',
    'Quelle résistance à la traction le modèle donne-t-il ?',
  ],
  'log-603-maths-v005-force-3': [
    'Le premier feuillard a une section de 7 mm².',
    'Le deuxième a une section de 9 mm².',
    'La résistance à la traction vaut 470 N/mm² pour les deux.',
    'Calculez leurs forces de rupture théoriques.',
    'Quel écart sépare ces forces ?',
  ],
  'log-603-maths-v005-force-4': [
    'La bande mesure 480 mm au début de l’essai.',
    'Pendant l’essai, elle s’allonge de 24 mm.',
    'Calculez le pourcentage d’allongement.',
    'Arrondissez au centième de pour cent.',
  ],
  'log-603-maths-v005-force-5': [
    'Le dossier indique une force de rupture de 3290 N.',
    'Pour la conversion, utilisez 1 kN = 1 000 N.',
    'Convertissez cette force en kN.',
  ],
  'log-613-maths-v005-cout-5': [
    'Vous prévoyez 180 livraisons à 21 CHF par livraison.',
    'Le rabais de 6 % touche seulement le prix des livraisons.',
    'Ajoutez les frais fixes de 560 CHF après le rabais.',
    'Quel montant faut-il prévoir en tout ?',
  ],
  'log-701-maths-v005-valeur-1': [
    'La fiche de stock indique 151 pièces.',
    'Vous comptez 143 pièces dans le stock.',
    'Retirez la quantité de la fiche de la quantité comptée.',
    'Écrivez l’écart avec son signe.',
  ],
  'log-701-maths-v005-valeur-2': [
    'Vous comptez 143 pièces pour cette référence.',
    'Chaque pièce vaut 12,5 CHF.',
    'Quelle valeur totale faut-il inscrire pour cette référence ?',
  ],
  'log-701-maths-v005-valeur-3': [
    'La première référence compte 143 pièces.',
    'Chaque pièce vaut 12,5 CHF.',
    'La deuxième référence compte 92 pièces.',
    'Chaque pièce vaut 8,9 CHF.',
    'Calculez la valeur totale des deux références à l’inventaire.',
  ],
  'log-701-maths-v005-valeur-4': [
    'La fiche de stock indique 151 pièces.',
    'Vous comptez 143 pièces.',
    'Chaque pièce vaut 12,5 CHF.',
    'Calculez l’effet de l’écart de quantité sur la valeur du stock.',
  ],
}

export function reviewLogistiqueMeasurementsWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const lines = falcById[unit.id]
    if (unit.kind !== 'maths' || unit.wording || !lines) return unit
    return { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } }
  })
}
