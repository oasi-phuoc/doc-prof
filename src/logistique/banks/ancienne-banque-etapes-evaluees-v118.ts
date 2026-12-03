import type { LogistiqueUnit } from '../approved-banks'
import type { LogistiqueDocumentQuestion, LogistiqueQuestionAssessment } from '../tables'
import { reponsesNumerotees } from '../responses'
import type { CritereHistorique } from './ancienne-banque-formats'

type Bloom = LogistiqueQuestionAssessment['bloom']
type Rubrique = {
  bloom: Bloom
  criteres: readonly CritereHistorique[]
  lignes?: 2 | 3
  reponses?: readonly string[]
}

const evaluer = (bloom: Bloom, ...criteres: CritereHistorique[]): Rubrique => ({ bloom, criteres })
const expliquer = (bloom: Bloom, ...criteres: CritereHistorique[]): Rubrique =>
  ({ ...evaluer(bloom, ...criteres), lignes: 3 })
const definir = (bloom: Bloom, ...criteres: CritereHistorique[]): Rubrique =>
  ({ ...evaluer(bloom, ...criteres), lignes: 2 })
const lister = (bloom: Bloom, reponses: string[]): Rubrique => ({
  ...evaluer(bloom, [reponses.length / 2, 'les éléments exacts et distincts, 0,5 point chacun']),
  reponses,
})

const identifierCode = evaluer('memoriser', [0.5, 'le nom exact du code'])
const nomEmballage = evaluer('memoriser', [0.5, 'le terme exact du vocabulaire de l’emballage'])
const ficheStock = evaluer('appliquer',
  [0.5, 'les entrées et les sorties'], [0.5, 'le stock réservé'],
  [0.5, 'les stocks en contrôle qualité et bloqué'], [0.5, 'le stock disponible'], [0.5, 'le stock total'])
const ligneStock = evaluer('appliquer', [0.5, 'le stock disponible exact'], [0.5, 'le stock total exact'])

const baremes: Readonly<Partial<Record<number, readonly Rubrique[]>>> = {
  329: Array<Rubrique>(4).fill(identifierCode),
  330: Array<Rubrique>(4).fill(identifierCode),
  557: [
    evaluer('comprendre', [1, 'l’identification du rayonnage de grande hauteur']),
    evaluer('appliquer', [1, 'la conversion et l’addition des dimensions'], [1, 'le pas de 1,69 m']),
    evaluer('appliquer', [1, 'la division par le pas et le maximum de 21 niveaux entiers']),
    evaluer('analyser', [1, 'le calcul détaillé du stock maximal de G'], [3.5, 'les sept autres stocks exacts, 0,5 point chacun']),
    evaluer('creer', [0.5, 'les quantités exactes'], [0.5, 'chaque article au sol'], [0.5, 'les regroupements par article']),
  ],
  595: Array<Rubrique>(8).fill(ficheStock),
  630: Array<Rubrique>(14).fill(ligneStock),
  781: [
    lister('memoriser', ['Besoins des clients', 'Caractère périssable', 'Coût', 'Distance', 'Infrastructures']),
    lister('memoriser', ['Vente directe', 'Vente indirecte']),
    expliquer('appliquer', [1, 'le choix d’un canal de vente'], [1, 'le rôle des acteurs dans le canal retenu']),
    expliquer('evaluer', [3, 'trois conditions pertinentes et justifiées, 1 point par condition expliquée']),
    evaluer('appliquer', [1, 'deux débouchés compatibles avec le canal choisi, 0,5 point chacun']),
    expliquer('analyser', [1, 'la différence de formation du prix'], [1, 'la répartition des frais de vente ou de transport']),
    lister('analyser', ['Invendus périssables', 'Clientèle variable', 'Trajet et installation']),
    expliquer('comprendre', [1, 'la présence de relais successifs'], [1, 'leur rôle entre producteur et client']),
    evaluer('analyser', [1, 'la comparaison correcte entre frais du dépôt et économies de transport']),
    evaluer('comprendre', [1.5, 'les trois relais ou destinations à la bonne place, 0,5 point chacun']),
    expliquer('comprendre', [1, 'un équivalent français du terme'], [1, 'le transfert entre réception et expédition sans mise en stock']),
    expliquer('comprendre', [1, 'la vente ou la commande en ligne'], [1, 'le rôle des opérations physiques de préparation ou de livraison']),
    lister('memoriser', ['Enregistrer la commande', 'Envoyer la confirmation', 'Informer le client du suivi', 'Traiter les réclamations']),
    definir('memoriser', [1, 'la capacité du client à payer']),
    lister('memoriser', ['Fiabilité', 'Délais', 'Aptitude au transport de marchandises fragiles ou périssables']),
  ],
  848: [
    evaluer('appliquer', [1, 'les recettes de l’immeuble avec le prix unitaire du prospectus'], [1, 'le coût du temps de livraison']),
    evaluer('appliquer', [1, 'les recettes de la ferme'], [1, 'le coût du trajet']),
    evaluer('analyser', [1, 'les deux résultats nets, 0,5 point pour chacun'], [1, 'la comparaison et l’identification du trajet déficitaire']),
  ],
  849: [
    lister('memoriser', ['Chute ou choc', 'Vibrations', 'Compression']),
    expliquer('creer', [1, 'un carton et un calage adaptés au vase'], [2, 'quatre autres criteres pertinents, 0,5 point chacun']),
    evaluer('memoriser', [0.5, 'le développement de DEC'], [1.5, 'trois prestataires distincts, 0,5 point chacun']),
    evaluer('appliquer', [1, 'le service universel postal non réservé']),
    lister('appliquer', ['Lettre intérieure de 150 g', 'Colis intérieur standard de 10 kg', 'Journal livré régulièrement']),
    expliquer('comprendre', [1, 'l’offre de base du service universel'], [1, 'la portée du service réservé indiquée dans la consigne']),
    expliquer('appliquer', [1, 'le transport routier de Sion à Vétroz'], [1, 'le transport ferroviaire dans le trajet Vétroz–Frauenfeld du scénario']),
    expliquer('comprendre', [1, 'la combinaison du rail principal et des trajets routiers locaux'], [2, 'quatre avantages pertinents, 0,5 point chacun']),
    expliquer('comprendre', [1, 'le lien avec la manutention ou le tri mécanique'], [1, 'un effet concret sur la stabilité, le convoyage ou la lecture']),
    evaluer('analyser', [3.5, 'les sept opérations à la bonne place, 0,5 point par opération'], [0.5, 'le traitement des envois non lus par la branche 8']),
    lister('appliquer', ['Acceptation sans réserve', 'Paiement du transport']),
    lister('memoriser', ['Eclépens', 'Härkingen', 'Zurich-Mülligen']),
    expliquer('comprendre', [1, 'le développement de CLRV dans le dossier historique'], [1, 'l’orientation de la lettre vers Coire dans le scénario']),
    expliquer('analyser', [1, 'les deux fonctions de communication, 0,5 point chacune'],
      [1.5, 'le classement du carton, du rembourrage et du vase, 0,5 point par élément']),
    lister('comprendre', ['Dépôt · regroupement', 'Dépôt · prise', 'Dépôt · empilage', 'Transport · protection', 'Transport · maintien']),
    expliquer('evaluer', [1, 'la fermeture avec un ruban adapté'], [1, 'la justification par le traitement mécanique et la lisibilité du colis']),
  ],
  933: Array<Rubrique>(6).fill(nomEmballage),
  953: [
    evaluer('appliquer', [1, 'le rapport de surface par une disposition de deux par deux'], [1, 'le résultat de quatre petits cartons']),
    evaluer('creer', [1, 'l’implantation des deux grands cartons'], [1, 'l’implantation des huit petits cartons sans chevauchement']),
    expliquer('analyser', [1, 'la conclusion sur la surface restante'], [1, 'la justification par les surfaces occupées et disponibles']),
  ],
  969: [
    evaluer('memoriser', [1, 'le nom Dispobox']),
    evaluer('appliquer', [1, 'la commande sur le service dédié après inscription']),
    evaluer('comprendre', [0.5, 'la remise au fournisseur'], [0.5, 'les bacs vides']),
    expliquer('appliquer', [1, 'le remplissage et le calage'], [1, 'la fermeture et l’identification du bac']),
    evaluer('comprendre', [1, 'la remise à l’atelier destinataire']),
    definir('comprendre', [1, 'la reprise du bac vide par La Poste dans le scénario']),
    expliquer('appliquer', [1, 'le nettoyage et le contrôle du bac'], [1, 'sa remise à disposition']),
    definir('comprendre', [1, 'le classement en pool fermé']),
    lister('evaluer', ['Plusieurs formats', 'Protection rigide', 'Nettoyage et réutilisation', 'Reprise du bac à la livraison']),
  ],
  1173: [
    evaluer('memoriser', [0.5, 'le coin supérieur droit pour l’affranchissement']),
    evaluer('memoriser', [0.5, 'la zone de codage']),
    evaluer('appliquer', [1, 'l’adresse de l’expéditeur complète et bien placée'], [1, 'l’adresse du destinataire complète et bien placée']),
  ],
  1175: [
    evaluer('memoriser', [0.5, 'le sigle PRI']),
    evaluer('memoriser', [0.5, 'le sigle SI']),
    evaluer('appliquer', [1, 'les deux adresses complètes et bien placées, 0,5 point chacune'],
      [0.5, 'la position du code à barres'], [0.5, 'la position des sigles PRI et SI']),
  ],
  2080: [
    lister('memoriser', ['Émetteur', 'Message', 'Récepteur']),
    expliquer('comprendre', [1, 'la distinction entre verbal et non verbal'], [1, 'les deux exemples cohérents, 0,5 point chacun']),
    expliquer('analyser', [1, 'deux indices pertinents, 0,5 point chacun'], [1, 'un moyen de confirmer l’interprétation auprès du client']),
    evaluer('analyser', [1, 'le regard détourné comme indice possible dans ce contexte']),
    definir('analyser', [0.5, 'une interprétation plausible'], [0.5, 'la formulation prudente ou la nécessité de vérifier']),
    evaluer('creer', [1, 'une question ouverte qui permet d’exprimer un ressenti']),
    definir('comprendre', [0.5, 'le terme feedback ou retour d’information'], [1, 'la pratique expliquée']),
    expliquer('comprendre', [1, 'le lien entre écoute et clarification'], [1, 'un exemple de comportement d’écoute active']),
    definir('comprendre', [0.5, 'un frein ou obstacle à la communication'], [1, 'un exemple approprié']),
    expliquer('appliquer', [0.5, 'le choix d’une question fermée'], [0.5, 'la justification par la vérification d’un fait'], [1, 'un exemple correct']),
    expliquer('appliquer', [2.5, 'les cinq techniques, 0,5 point chacune'], [0.5, 'l’exemple adapté à la technique nommée']),
  ],
  2091: [
    evaluer('creer', [1, 'une question fermée qui vérifie l’expédition']),
    expliquer('analyser', [1, 'le contenu factuel'], [1, 'l’expression de soi'], [1, 'la dimension relationnelle'], [1, 'l’appel à agir']),
    expliquer('analyser', [1, 'la définition de l’implicite'], [1, 'un élément implicite repéré et interprété']),
    definir('analyser', [1, 'l’effet de pression lié au risque de perdre la disponibilité']),
    lister('memoriser', ['Volume', 'Débit', 'Intonation', 'Tonalité']),
  ],
}

function evaluerEtape(question: LogistiqueDocumentQuestion, rubrique: Rubrique): LogistiqueDocumentQuestion {
  const criteria = rubrique.criteres.map(([points, label]) => ({ points, label }))
  const responseLines = question.responseLines ?? (question.kind === 'choix' || question.kind === 'calcul' || question.figure?.correctionSrc
    ? undefined
    : rubrique.reponses ? reponsesNumerotees([...rubrique.reponses])
      : rubrique.lignes ? { kind: 'simple' as const, count: rubrique.lignes } : undefined)
  return { ...question, points: criteria.reduce((total, critere) => total + critere.points, 0),
    assessment: { bloom: rubrique.bloom, criteria }, ...(responseLines && { responseLines }) }
}

export function evaluerEtapesHistoriquesV118(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map(unit => {
    if (unit.kind !== 'verification' && unit.kind !== 'situation') return unit
    const questions = unit.table?.questions
    const reference = Number(unit.id.match(/-pdf-(\d+)-v\d+$/)?.[1])
    const criteres = baremes[reference]
    if (!unit.table || !questions || !criteres || criteres.length !== questions.length) return unit
    return { ...unit, assessment: undefined, table: { ...unit.table, supportOnce: true,
      questions: questions.map((question, index) => question.assessment ? question : evaluerEtape(question, criteres[index]!)) } }
  })
}
