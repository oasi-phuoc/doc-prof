import type { LogistiqueQuestionAssessment } from '../tables'
import { reponsesNumerotees } from '../responses'
import { questionEvaluee, type CritereHistorique, type Verification } from './ancienne-banque-formats'

type Bloom = LogistiqueQuestionAssessment['bloom']
type Bareme = readonly [Bloom, ...CritereHistorique[]]

const identification = [1, 'l’identification exacte du symbole, du terme ou de la consigne'] as const
const exemple = [1, 'un exemple cohérent avec la classification du produit'] as const
const danger = [1, 'un danger ou un effet correctement expliqué'] as const
const precaution = [1, 'une précaution cohérente avec le risque décrit'] as const

const noms = new Set([912, 910, 901, 890, 904, 921])
const consignes = new Set([349, 350, 377, 396, 421, 949])
const exemples = new Set([425, 436, 438, 439, 444, 452])
const identificationEtDanger = new Set([405, 409, 410, 412, 413, 422, 443, 455, 456])
const preciserPrecaution = new Set([426, 433, 445, 451])
const schemas: Readonly<Partial<Record<number, readonly string[]>>> = {
  500: ['2', '3', '1'],
  501: ['3', '2', '1'],
  502: ['3', '4', '2', '5', '1'],
  503: ['5', '3', '4', '2', '1'],
  596: ['Réception', 'Contrôle', 'Stockage', 'Préparation de commandes'],
  597: ['Réception', 'Contrôle', 'Emballage', 'Livraison'],
  598: ['Stockage', 'Préparation de commandes', 'Emballage', 'Livraison'],
  731: ['Entrepôt central ou intermédiaire', 'Client'],
  732: ['Entrepôt central ou grossiste', 'Dépôt de vente ou détaillant', 'Client'],
  761: ['A · Entrepôt central', 'B · Entrepôt régional', 'C · Point de vente', 'D · Fournisseur régional'],
  802: ['Réception du colis', 'Lecture de l’adresse', 'Chargement', 'Transport routier jusqu’au centre'],
  803: ['Transbordement depuis le train', 'Chargement routier', 'Transport routier', 'Remise du colis'],
  830: ['Identification automatique', 'Dépose à la sortie de tri', 'Regroupement par destination', 'Traitement manuel du colis non reconnu'],
  831: ['Réception', 'Mise sur un plateau', 'Collecte dans le support', 'Expédition'],
  832: ['Identification automatique', 'Mise sur un plateau', 'Regroupement par destination', 'Expédition'],
  833: ['Réception', 'Dépose à la sortie de tri', 'Collecte dans le support', 'Traitement manuel du colis non reconnu'],
}
const baremes: Readonly<Partial<Record<number, Bareme>>> = {
  279: ['analyser', [0.5, 'le mouvement discontinu'], [0.5, 'l’implantation au sol'],
    [0.5, 'les déplacements horizontal et vertical'], [0.5, 'la charge unitaire']],
  280: ['analyser', [0.5, 'le mouvement continu'], [0.5, 'l’implantation au sol'],
    [0.5, 'le déplacement horizontal'], [0.5, 'la charge unitaire']],
  387: ['appliquer', [1, 'la précaution au stockage'], [1, 'la précaution au chargement']],
  406: ['comprendre', exemple, danger],
  415: ['appliquer', [1, 'l’identification des documents à consulter'], [1, 'une information utile à l’entreposage']],
  420: ['appliquer', [1, 'la consultation de la fiche de données de sécurité et de l’étiquette'],
    [1, 'le choix de protections adaptées au travail et aux consignes du site']],
  432: ['appliquer', [1, 'une condition thermique ou de ventilation'], [1, 'une condition de sécurisation ou d’implantation']],
  458: ['comprendre', exemple, [1, 'le lien entre la classification et le danger d’inflammation']],
  459: ['appliquer', danger, precaution],
  460: ['comprendre', exemple, danger],
  519: ['analyser', [1, 'la disposition croisée des sacs'], [1, 'l’effet du décalage sur la stabilité']],
  546: ['comprendre', identification, [1.5, 'trois bénéfices distincts pour le prélèvement, 0,5 point chacun']],
  547: ['comprendre', identification, [1.5, 'trois bénéfices pertinents et distincts, 0,5 point chacun']],
  548: ['comprendre', identification, [0.5, 'le type de charge'], [0.5, 'un secteur d’emploi compatible']],
  549: ['comprendre', identification, [0.5, 'l’avantage principal'], [0.5, 'une application adaptée']],
  550: ['analyser', identification, [0.5, 'l’intérêt de cette forme de stockage'], [0.5, 'la conclusion sur l’accès individuel']],
  551: ['analyser', identification, [1, 'deux usages adaptés, 0,5 point chacun'], [1, 'la condition de prélèvement FIFO']],
  552: ['analyser', identification, [0.5, 'un usage adapté'], [1, 'la condition d’un prélèvement FIFO']],
  553: ['comprendre', identification, [1, 'les unités adaptées et le lien avec la structure']],
  554: ['appliquer', identification, [1, 'une condition d’empilage indispensable']],
  555: ['comprendre', identification, [1, 'les lots compatibles avec une seule entrée']],
  556: ['analyser', identification, [1, 'le lien entre les côtés et l’ordre FIFO']],
  574: ['appliquer', [1, 'l’emplacement fixe'], [1, 'la conduite adéquate lorsque la place est vide']],
  575: ['analyser', [1, 'l’affectation libre'], [1, 'l’enregistrement qui rend l’article localisable']],
  693: ['analyser', [1, 'la catégorie de temps appropriée'], [1, 'la justification liée au contrôle effectué']],
  694: ['analyser', [1, 'le temps partiel correspondant'], [1, 'son point de fin']],
  695: ['appliquer', [1, 'le temps de trajet entre deux emplacements']],
  696: ['appliquer', [1, 'le temps d’organisation avant le parcours']],
  697: ['analyser', [1, 'le temps d’attente ou de perturbation'], [1, 'une cause possible']],
  704: ['appliquer', [1.5, 'les liaisons du réseau, 0,5 point par trajet complet'], [1.5, 'les fonctions correctes des types de sites']],
  757: ['analyser', [1, 'les deux sites intermédiaires, 0,5 point chacun'], [1.5, 'les trois volumes correctement attribués, 0,5 point chacun']],
  816: ['appliquer', [1.5, 'les trois centres au repère correct'], [1.5, 'les trois régions exactes']],
  835: ['analyser', [3.5, 'l’ordre du flux principal, 0,5 point par étape exacte'], [0.5, 'la branche 8 pour les envois non identifiés']],
  886: ['creer', [1, 'la séparation et l’immobilisation des bouteilles'], [1, 'un carton et un calage adaptés à l’expédition']],
  891: ['appliquer', [1.5, 'les trois protections associées au bon repère, 0,5 point chacune']],
  894: ['appliquer', [1.5, 'les trois protections adaptées aux zones, 0,5 point chacune']],
  908: ['comprendre', [1, 'le sens du marquage NIMP 15'], [1, 'le traitement thermique associé à HT']],
  917: ['creer', [1, 'la protection des extrémités et des angles'], [1, 'l’immobilisation et le choix d’une enveloppe adaptée']],
  924: ['appliquer', [1.5, 'les trois protections adaptées aux zones, 0,5 point chacune']],
  926: ['creer', [1, 'la protection des livres contre les mouvements et le frottement'], [1, 'la protection contre l’outil d’ouverture']],
  944: ['analyser', [1, 'la différence d’orientation entre les couches'], [1, 'le lien avec le principe de l’empilage croisé']],
  947: ['appliquer', [1, 'le repérage de la nervure'], [1, 'le contrôle de compatibilité du fond avec les rouleaux']],
  964: ['analyser', [1, 'le rapport correct sur le côté de 400 mm'], [1, 'le rapport correct sur le côté de 300 mm']],
}

export function evaluerPhotoHistoriqueV117(unit: Verification, reference: number): Verification {
  const photoTask = unit.photoTask
  if (!photoTask) return unit
  const reponses = schemas[reference]
  if (reponses) {
    const { columns } = reponsesNumerotees([...reponses])
    const carte = reference >= 500 && reference <= 503
    const notice = 'Écrivez les numéros des repères dans l’ordre des noms donnés.'
    const normal = carte && reference !== 500 ? `${unit.wording?.normal ?? unit.prompt}\n${notice}` : unit.prompt
    return { ...questionEvaluee(unit, carte ? 'appliquer' : 'comprendre',
      [reponses.length / 2, 'les réponses exactes au repère demandé, 0,5 point chacune']),
      ...(carte && unit.wording && { prompt: normal, wording: { normal, falc: unit.wording.falc },
        photoTask: { ...photoTask, image: { ...photoTask.image, placement: 'droite' } } }),
      numberedAnswers: reponses, orderedAnswers: true, shortAnswers: columns === 2 ? true : undefined }
  }
  const barème = baremes[reference] ??
    (noms.has(reference) ? ['memoriser', identification] :
      consignes.has(reference) ? ['comprendre', identification] :
      exemples.has(reference) ? ['comprendre', exemple] :
      identificationEtDanger.has(reference) ? ['comprendre', identification, danger] :
      preciserPrecaution.has(reference) ? ['appliquer', precaution] : undefined)
  if (!barème) return unit
  const [bloom, ...criteres] = barème
  return questionEvaluee(unit, bloom, ...criteres)
}
