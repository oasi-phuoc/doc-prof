import type { LogistiqueUnit } from '../approved-banks'
import { questionEvaluee, type CritereHistorique, type Verification } from './ancienne-banque-formats'
import { formatsEvalues } from './ancienne-banque-formats-evalues'

const { formats, notions } = formatsEvalues('v109')
const cfc = ['CFC'] as const

const reception = notions('304')
const pcp = notions('505', cfc)

export const historiqueV109 = [
  notions('208').definir(77, 'Que signifie « préjudiciable » dans l’expression « une clause préjudiciable à l’acheteur » ?',
    'Une règle du contrat est dite « préjudiciable à l’acheteur ». Que veut dire ce mot ?',
    'La clause peut causer un tort à l’acheteur ou désavantager celui-ci.', 'l’idée de tort ou de désavantage'),
  notions('603').definir(87, 'Quel terme technique désigne un ensemble de marchandises préparé pour être manutentionné ou transporté comme un tout ?',
    'Plusieurs cartons sont fixés sur une palette. On déplace tout ensemble. Comment appelle-t-on cet ensemble ?',
    'Une unité de charge.', 'le terme « unité de charge »'),
  questionEvaluee(formats.question(122, '307',
    'Identifiez le dispositif avec le témoin rouge fixé à la caisse et expliquez sa fonction.',
    'Regardez le petit boîtier rouge et blanc fixé à la caisse. Comment s’appelle-t-il ? À quoi sert-il ?',
    'C’est un indicateur de choc. Il signale qu’un choc a pu dépasser un seuil. Il invite à contrôler la marchandise et ne prouve pas à lui seul qu’elle est abîmée.',
    { photoTask: { presentation: 'identifier-photo', lines: 2, image: {
      src: '/assets/logistique/300/307/glossaire/log-307-indicateur-de-choc-photo-v009.webp',
      alt: 'Petit dispositif avec un témoin rouge fixé sur le côté d’une caisse en bois.',
      caption: '', width: 100, placement: 'droite', visibility: 'both',
    } } }), 'comprendre', [1, 'le nom de l’indicateur'], [1, 'le signal d’un choc dépassant un seuil']),
  reception.expliquer(126, 'Quelle procédure suivre devant un conteneur muni d’un scellé douanier ?',
    'La porte d’un conteneur est fermée avec un scellé douanier. Que vérifiez-vous et quand pouvez-vous ouvrir ?',
    'Contrôler l’état du scellé et rapprocher son numéro des documents. Signaler un écart à la personne responsable. Garder le scellé intact jusqu’à l’autorisation d’ouverture selon la procédure du site.',
    'la vérification du scellé et des documents', 'le maintien du scellé intact jusqu’à l’autorisation'),
  reception.expliquer(132, 'Expliquez les deux étapes d’identification à la réception, dans l’ordre.',
    'Quand une livraison arrive, vous contrôlez d’abord l’envoi entier. Puis vous regardez les articles. Que vérifiez-vous à chaque étape ?',
    'Identification globale : vérifier que l’envoi est destiné au bon site et rapprocher les unités de livraison du document. Identification détaillée : comparer les références, quantités, lots utiles et l’état au dossier de réception.',
    'le contrôle de l’envoi dans son ensemble', 'la comparaison détaillée des articles avec les documents'),
  notions('307').expliquer(137, 'Lors de l’ouverture d’un wagon ou d’un conteneur, vous repérez un chargement déplacé et endommagé. Quelles sont vos premières actions ?',
    'À l’ouverture d’un wagon ou d’un conteneur, vous voyez que des colis sont tombés. Que faites-vous d’abord pour protéger les personnes ? Comment signalez-vous les dégâts ?',
    'Interrompre l’opération, rester hors de la zone dangereuse et empêcher l’accès. Alerter le responsable. Faire constater les dégâts et garder les preuves selon la procédure, depuis une zone sûre.',
    'l’arrêt de l’opération et la mise en sécurité des personnes', 'l’alerte et le constat des dégâts', 'appliquer'),
  notions('307').expliquer(139, 'À la remise d’un colis postal, vous constatez que l’emballage est abîmé. Quelles actions permettent de documenter le dommage ?',
    'Le colis arrive avec un carton abîmé. Que signalez-vous et que gardez-vous pour montrer les dégâts ?',
    'Signaler immédiatement le dommage apparent lors de la remise si possible. Noter la référence de l’envoi, photographier l’état du colis et garder son emballage pour le constat ou la déclaration au transporteur.',
    'le signalement du dommage dès la remise', 'une preuve utile, par exemple les photos ou l’emballage conservé', 'appliquer'),
  pcp.lister(2568, 'Nommez les trois présentations usuelles d’une nomenclature abordées dans le cours, hors nomenclature de variantes.',
    'Donnez le nom de trois listes de fabrication : celle des totaux, celle des niveaux de montage et celle d’un seul sous-ensemble.',
    ['Nomenclature quantitative', 'Nomenclature structurelle', 'Nomenclature modulaire']),
  notions('408').expliquer(2585, 'Expliquez ce qu’est une utilisation optimale de l’espace de stockage.',
    'On réorganise un dépôt. Comment utiliser la place disponible tout en gardant l’accès aux articles ?',
    'Utiliser les emplacements et la hauteur adaptés aux marchandises. Garder les accès, les zones de circulation et les moyens de manutention compatibles avec les règles de sécurité.',
    'l’utilisation de la surface ou de la hauteur selon les marchandises', 'le maintien d’accès et de circulations adaptés et sûrs'),
]

type Evaluation = readonly [
  id: string,
  niveau: NonNullable<Verification['assessment']>['bloom'],
  criteres: readonly CritereHistorique[],
  reponse?: string,
]

const evaluations: readonly Evaluation[] = [
  ['log-303-verification-v004-03', 'comprendre', [[2, 'deux ressources distinctes, 1 point chacune']]],
  ['log-304-verification-pdf-0116-v079', 'comprendre', [[1.5, 'trois vérifications distinctes, 0,5 point chacune']]],
  ['log-401-verification-pdf-0474-v081', 'comprendre', [[1, 'l’achat pour profiter d’une hausse de prix'], [1, 'un risque ou un coût associé']],
    'Un stock de spéculation est constitué dans l’espoir de revendre plus cher plus tard. L’entreprise risque une baisse du prix ou supporte des frais de stockage.'],
  ['log-503-verification-v005-terme-6', 'comprendre', [[1, 'la production allégée ou la réduction des activités inutiles']],
    'Lean Production signifie production allégée. L’organisation réduit le gaspillage et améliore le flux de travail.'],
]

export function evaluerEquivalencesHistoriques(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  const byId = new Map(evaluations.map((evaluation) => [evaluation[0], evaluation]))
  return units.map(unit => {
    const evaluation = byId.get(unit.id)
    if (unit.kind !== 'verification' || !evaluation) return unit
    const [, niveau, criteres, reponse] = evaluation
    return questionEvaluee({ ...unit, answer: reponse ?? unit.answer }, niveau, ...criteres)
  })
}
