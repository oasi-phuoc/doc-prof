import { logistiquePublication, type LogistiqueUnit } from '@/logistique/approved-banks'
import type { MathItem } from '@/math/types'
import type { Question } from './catalog'
import { decisionHints, explanations } from './eva-feedback'

type Verification = Extract<LogistiqueUnit, { kind: 'verification' }>
const byPublication = new WeakMap<readonly LogistiqueUnit[], Map<string, Verification>>()

// A definition can also describe one of the distractors on a later question.
// Keep the feedback about this term alone, without defining the other options.
const glossaryTips: [RegExp, string][] = [
  [/^(Personne|Entreprise|Client|Prestataire|Fournisseur|Opérateur|Organisation qui) /, 'Repère qui agit et pour qui. Quel rôle cette personne ou cette organisation joue-t-elle ?'],
  [/^(Engin|Équipement|Instrument|Machine|Dispositif|Véhicule|Matériel|Outil|Appareil|Installation) /, 'Repère la fonction précise de cet équipement. Que permet-il de faire sur le terrain ?'],
  [/^(Rayonnage|Palette|Caisse|Emballage|Bac|Support) /, 'Observe la forme, le contenu et les conditions d’utilisation du support.'],
  [/^(Durée|Date|Temps|Moment|Période|Échéance|Délai|Heure) /, 'Repère l’événement de départ et ce qui marque la fin du délai ou la date recherchée.'],
  [/^(Document|Liste|Justificatif|Formulaire|Message|Certificat|Pièce) /, 'À quelle étape utilise-t-on ce document et quelle information doit-on y retrouver ?'],
  [/^(Site|Zone|Lieu|Espace|Local|Emplacement|Endroit|Bâtiment|Entrepôt|Plateforme) /, 'Imagine une visite du site. Quelle activité se déroule à cet endroit ?'],
  [/^(Déplacement|Transport|Transfert|Circuit|Acheminement|Trajet|Parcours|Remise) /, 'D’où part le flux ? Qui le reçoit et à quelle étape du trajet ?'],
  [/^(Part|Taux|Rapport|Proportion|Pourcentage|Fraction|Quotient) /, 'Identifie les deux grandeurs comparées. Que représente le total de référence ?'],
  [/^(Masse|Distance|Volume|Longueur|Hauteur|Unité|Poids|Grandeur) /, 'Quelle grandeur faut-il mesurer et dans quelle unité peut-on l’exprimer ?'],
  [/^(Nombre|Quantité|Niveau de stock|Limite|Seuil) /, 'Que compte-t-on ? Cherche la condition qui précise quand ou comment compter.'],
  [/^(Écart|Différence|Comparaison) /, 'Repère les deux valeurs ou les deux situations à comparer.'],
  [/^(Coût|Prix|Valeur|Dépense|Somme|Montant|Ressources financières) /, 'Cherche ce que représente le montant et ce qui le fait varier.'],
  [/^(Droit|Règle|Contrat|Obligation|Autorisation|Convention|Ordonnance|Accord|Règlement) /, 'Repère les personnes concernées et les conditions à respecter.'],
  [/^(Identifiant|Code|Symbole|Numéro|Chiffre|Donnée|Information|Indication|Référence) /, 'Demande-toi ce que cette information permet de reconnaître ou de retrouver.'],
  [/^(Protection|Mesure de sécurité|Prévention|Risque|Danger|Dommage|Défaut|Erreur) /, 'Repère ce qui peut être endommagé et ce que l’on cherche à éviter.'],
  [/^(Transformation|Fabrication|Préparation|Traitement|Opération|Action|Mise|Réunion|Retrait|Assemblage) /, 'Compare la situation avant et après l’opération. Qu’est-ce qui change ?'],
  [/^(Contrôle|Vérification|Observation|Examen|Mesure|Évaluation) /, 'Que vérifie-t-on et à quel résultat attendu faut-il le comparer ?'],
  [/^(Méthode|Système|Organisation|Ensemble|Procédé|Mode) /, 'Identifie les éléments à coordonner et le résultat recherché.'],
]
function definitionTip(definition: string) {
  const tip = glossaryTips.find(([pattern]) => pattern.test(definition))
  if (tip) return tip[1]
  const head = definition.split(/[ ,.’']/)[0]?.toLocaleLowerCase('fr')
  return head && head.length > 3
    ? 'Pars du mot « ' + head + ' ». Quelle précision de la définition distingue les propositions ?'
    : 'Repère la fonction recherchée. Vérifie chaque proposition avec tous les éléments de la définition.'
}

/** Only apply notes to an unmodified published single-answer item. A private
 * correction, free text draft or unavailable revision must never pick up a
 * public model answer merely because it carries the same identifier. */
export function evaSupport(q: Question, item: MathItem | undefined, revision?: string) {
  const ref = item?.logistiqueSource
  if (!ref || item?.logistiqueManual || item?.logistiqueChoice || q.audio || q.choiceImages?.some(Boolean)) return
  const units = logistiquePublication(revision)?.units
  if (!units) return
  let index = byPublication.get(units)
  if (!index) {
    index = new Map()
    for (const unit of units) if (unit.kind === 'verification' && unit.options?.includes(unit.answer) && !unit.choice) index.set(unit.id, unit)
    byPublication.set(units, index)
  }
  const unit = index.get(ref.id)
  if (!unit?.options || ref.module !== unit.module || ref.revision !== unit.revision || item?.answer !== unit.answer ||
      q.choices[q.correct] !== unit.answer || q.choices.length !== unit.options.length ||
      !q.choices.every(option => unit.options!.includes(option)) ||
      ![unit.prompt, unit.wording?.normal, unit.wording?.falc].includes(q.prompt)) return
  const legacy = explanations[unit.id]
  if (legacy) [q.hint, q.explanation] = legacy
  else if (decisionHints[unit.id] && unit.variants?.explanation) {
    q.hint = decisionHints[unit.id]
    q.explanation = unit.variants.explanation
  } else if (/^log-\d+-notion-\d+-v156$/.test(unit.id)) {
    const definition = unit.prompt.split('\n')[1]
    if (!definition) return
    q.hint = definitionTip(definition)
    q.explanation = 'Glossaire du module ' + unit.module + ' · ' + unit.answer + '. ' + definition
  }
}
