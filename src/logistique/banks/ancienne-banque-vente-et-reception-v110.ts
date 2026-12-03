import type { LogistiqueUnit } from '../approved-banks'
import { questionEvaluee, type CritereHistorique } from './ancienne-banque-formats'
import { formatsEvalues } from './ancienne-banque-formats-evalues'

const { formats, notions } = formatsEvalues('v110')
const cfc = ['CFC'] as const
const ventes = notions('208')
const sav = notions('209')
const reception = notions('304')
const qualite = notions('506', cfc)

export const historiqueV110 = [
  notions('301').expliquer(48, 'Une entreprise acquiert une calculatrice pour l’utiliser durablement dans son activité. Classez le bien selon son usage et justifiez.',
    'Un atelier achète une calculatrice pour l’utiliser pendant plusieurs années dans son travail. Est-ce un bien de consommation finale ou un bien d’investissement ? Pourquoi ?',
    'Dans ce cas, c’est un bien d’investissement au sens économique. Il équipe l’entreprise dans la durée pour son activité. Le traitement comptable dépend des règles applicables à l’entreprise.',
    'le classement en bien d’investissement dans cette situation', 'l’usage professionnel durable', 'appliquer'),
  sav.expliquer(61, 'Le vendeur est en demeure et l’acheteur peut lui fixer un délai supplémentaire selon l’art. 107 CO. Que peut demander l’acheteur à ce stade ? Que peut-il décider si la livraison manque toujours à l’échéance ?',
    'Le vendeur tarde à livrer. Dans cette situation, vous pouvez lui donner un dernier délai. Que lui demandez-vous ? Que pouvez-vous décider si ce délai passe et que rien n’arrive ?',
    'L’acheteur peut exiger la livraison et fixer un délai supplémentaire convenable. À son expiration, il peut maintenir sa demande ou déclarer immédiatement qu’il renonce à l’exécution et se départir du contrat ou demander réparation de l’inexécution selon les conditions légales.',
    'la demande de livraison avec un délai supplémentaire convenable', 'une option valable à l’échéance avec déclaration immédiate en cas de renonciation', 'appliquer'),
  sav.expliquer(62, 'Dans le régime ordinaire de la garantie légale, l’acheteur a signalé à temps un défaut couvert. Citez deux recours possibles selon les art. 205 et 206 CO.',
    'Vous avez signalé à temps un défaut couvert par la garantie légale. Quelles deux solutions pouvez-vous demander au vendeur ?',
    'Demander une réduction du prix pour la perte de valeur ou la résiliation de la vente selon les conditions du cas. Pour des choses fongibles, accepter aussi la demande de remplacement par un bien conforme.',
    'un premier recours applicable et correctement décrit', 'un second recours distinct et applicable'),
  ventes.expliquer(67, 'Expliquez quand une commande ferme passée sur un site marchand suisse engage le client et si la vente en ligne donne à elle seule un droit de rétractation.',
    'Vous confirmez un achat sur un site suisse et le vendeur accepte votre commande. Qu’avez-vous accepté ? Pouvez-vous annuler simplement parce que l’achat a eu lieu sur Internet ?',
    'Le contrat engage le client quand l’offre et l’acceptation concordent selon les modalités du site. Le client doit en principe payer le prix convenu. Le seul fait d’avoir commandé en ligne ne crée pas de droit général de rétractation en droit suisse. Le vendeur peut accorder un retour dans ses conditions.',
    'l’accord contractuel et l’engagement de payer', 'l’absence de droit général de rétractation du seul fait de la vente en ligne'),
  reception.expliquer(92, 'Une quantité est erronée sur le bulletin de livraison. Expliquez comment rendre la correction traçable sur un document papier.',
    'Le bulletin annonce dix cartons et vous en comptez neuf. Comment notez-vous la correction pour que quelqu’un puisse la vérifier après ?',
    'Garder l’indication d’origine lisible, inscrire la quantité comptée et préciser l’écart. Dater et faire valider la correction par la personne prévue par la procédure. Conserver le document corrigé ou transmettre une copie selon les modalités convenues.',
    'la conservation de l’indication d’origine et la correction lisible', 'la date et la validation ou transmission selon la procédure', 'appliquer'),
  reception.expliquer(97, 'Votre procédure exige la validation de la réserve par le réceptionnaire et la signature du chauffeur quand il est présent. Qui signe à la remise et que consignez-vous si le chauffeur refuse ?',
    'La règle du dépôt demande deux signatures quand le chauffeur est là. Qui signe la réserve pour les cartons manquants ? Que notez-vous si le chauffeur refuse de signer ?',
    'Le réceptionnaire et le chauffeur signent dans la situation donnée. Si le chauffeur refuse, consigner le refus avec la date et l’écart constaté, garder la preuve et signaler le cas selon la procédure.',
    'le réceptionnaire et le chauffeur selon la règle fournie', 'le refus tracé et transmis selon la procédure', 'appliquer'),
  reception.expliquer(100, 'Un bulletin de livraison sert de pièce justificative pour une écriture comptable. Quel délai de conservation fixe en principe l’art. 958f CO et à partir de quand court-il ?',
    'Un bulletin de livraison prouve une opération enregistrée dans la comptabilité. Pendant combien de temps doit-on le garder et à partir de quand compte-t-on ce délai ?',
    'Dix ans à compter de la fin de l’exercice comptable concerné. Le bulletin entre dans ce régime lorsqu’il constitue une pièce comptable justificative.',
    'la durée de dix ans', 'le départ à la fin de l’exercice comptable concerné'),
  reception.expliquer(109, 'Vous ne pouvez pas contrôler toute la marchandise à la livraison. Que notez-vous à la remise et que faites-vous ensuite ?',
    'Vous recevez un colis fermé et vous ne pouvez pas encore compter son contenu. Comment notez-vous cette limite ? Que faites-vous après ?',
    'Noter une réserve précise sur le document de remise, par exemple que le contenu n’a pas pu être compté, puis appliquer la procédure de réception. Contrôler dès que possible et signaler rapidement les défauts constatés selon le contrat et les règles applicables.',
    'la réserve précise correspondant au contrôle impossible', 'le contrôle rapide et le signalement des défauts constatés', 'appliquer'),
  notions('605').definir(140, 'Quel délai La Poste suisse indique-t-elle pour signaler un dommage sur une lettre ou un colis distribué en Suisse ? Précisez son point de départ.',
    'La Poste suisse livre votre lettre ou votre colis abîmé. Combien de jours avez-vous pour signaler le dommage ? À partir de quel jour comptez-vous ?',
    'Huit jours à compter de la distribution.',
    'huit jours à partir de la distribution'),
  notions('305').expliquer(143, 'Qui décide de l’ouverture du passage au pont de chargement lors d’une livraison et à quelle condition ?',
    'Le camion vient de reculer au quai. Qui peut autoriser le passage sur le pont de chargement ? Que faut-il vérifier avant ?',
    'La personne désignée par la procédure du site donne l’autorisation. Elle vérifie notamment que le véhicule est immobilisé, que le pont est correctement en place et que la zone est sûre.',
    'la personne désignée par la procédure du quai', 'l’immobilisation ou la mise en place et la sécurité du pont', 'appliquer'),
  notions('305').expliquer(144, 'Le contrôle d’un transport non accompagné révèle une charge endommagée qui paraît instable. Décidez si le déchargement peut commencer et indiquez la condition de reprise.',
    'Vous découvrez une charge abîmée qui risque de tomber. Pouvez-vous commencer ou continuer à la décharger ? Dans quelles conditions le travail peut-il reprendre ?',
    'Arrêter ou différer le déchargement et maintenir les personnes hors de la zone dangereuse. Informer le responsable. Reprendre uniquement après évaluation du danger, mise en sécurité de la charge et accord de la personne responsable selon la procédure.',
    'l’arrêt et la protection des personnes', 'la mise en sécurité préalable et l’autorisation de reprise', 'appliquer'),
  notions('303').expliquer(149, 'Un vendeur remet une machine à l’acheteur qui en prend possession. La facture est payable plus tard et aucune réserve de propriété ne s’applique. À quel moment la propriété est-elle transférée dans cette vente ordinaire ?',
    'Le vendeur vous remet la machine aujourd’hui. Vous devez payer la facture plus tard. Le vendeur ne garde pas la propriété par une clause valable. Quand devenez-vous propriétaire dans ce cas ?',
    'Dans ce cas ordinaire, au transfert de la possession lors de la remise de la machine, sur la base de la vente. La date prévue pour payer la facture n’est pas le moment du transfert.',
    'le transfert de la possession lors de la remise', 'la distinction entre transfert de propriété et paiement', 'appliquer'),
  questionEvaluee(formats.question(152, '303',
    'Remettez dans l’ordre les étapes d’un achat sur facture dans lequel la facture est établie après la réception : payer, recevoir et contrôler, conclure la vente, émettre la facture.',
    'Remettez ces étapes dans l’ordre. Payer. Recevoir et contrôler la marchandise. Se mettre d’accord sur la vente. Établir la facture après réception.',
    'Conclure la vente.\nRecevoir et contrôler la marchandise.\nÉmettre la facture.\nPayer à l’échéance.',
    { numberedAnswers: ['Conclure la vente', 'Recevoir et contrôler', 'Émettre la facture', 'Payer à l’échéance'], orderedAnswers: true }),
  'appliquer', [2, 'les étapes à la bonne place, 0,5 point chacune']),
  notions('204').expliquer(2463, 'Pour une enquête de marché destinée à décrire une population cible, quelle qualité cherche-t-on dans la composition de l’échantillon et pourquoi ?',
    'Vous interrogez seulement une partie des clients. Comment choisir ces clients pour que les réponses décrivent bien l’ensemble du groupe visé ?',
    'Chercher un échantillon représentatif de la population cible. Éviter une sélection qui exclut ou surreprésente des groupes dont les réponses peuvent différer.',
    'la représentativité par rapport à la population cible', 'la limitation d’un biais de sélection pertinent'),
  notions('601').definir(2513, 'Comment nomme-t-on la durée qui s’écoule du lancement d’une préparation de commande jusqu’à la fin de cette préparation ?',
    'Le préparateur commence sa commande à 10 heures et la termine à 10 h 12. Comment s’appellent ces douze minutes ?',
    'Le temps de préparation de la commande. Accepter « durée totale de préparation », selon le point de départ et la fin définis.',
    'la notion de temps total de préparation'),
  questionEvaluee({ ...formats.classement(2590, '502', 'Situation',
    'Associez chaque exemple au stock de production correspondant : amont, intermédiaire ou aval.',
    'Pour chaque exemple, écrivez le nom du stock. Il peut être avant, entre ou après les étapes de fabrication.', [
      ['Matières premières qui vont bientôt alimenter un atelier.', 'Amont'],
      ['Produits semi-finis en attente de l’opération suivante.', 'Intermédiaire'],
      ['Produits finis en attente de mise à disposition.', 'Aval'],
    ]), approvedFor: cfc }, 'appliquer', [1.5, 'les trois types correctement associés, 0,5 point chacun']),
  qualite.expliquer(2602, 'Choisissez un produit. Citez deux facteurs qui influencent sa qualité et proposez un contrôle concret pour chacun.',
    'Choisissez un produit que vous pourriez fabriquer. Quelles deux choses peuvent modifier sa qualité ? Comment vérifiez-vous chacune ?',
    'Exemple pour un support métallique : vérifier la référence et la qualité de la matière à la réception, puis mesurer la largeur d’une pièce formée et la comparer à la cote prévue. Accepter d’autres facteurs contrôlables justifiés pour le produit choisi.',
    'un premier facteur et un contrôle cohérent', 'un second facteur distinct et un contrôle cohérent', 'appliquer'),
  qualite.lister(2608, 'Donnez un exemple de défaut de conception, un exemple de fabrication et un exemple lié à la présentation du produit pouvant compromettre la sécurité attendue.',
    'Donnez trois exemples pour un produit. Le premier concerne son projet, le deuxième sa fabrication et le troisième ses instructions de sécurité.',
    ['Une protection prévue au plan laisse une partie dangereuse accessible.', 'Une pièce a été mal fixée pendant l’assemblage.', 'La notice ne signale pas un risque prévisible pendant l’usage.'],
    { ordered: true, long: true, bloom: 'appliquer', note: '0,5 point par exemple de défaut pertinent dans la catégorie correspondante' }),
  qualite.expliquer(2610, 'Selon l’art. 2 LRFP, donnez deux exemples de personnes considérées comme producteurs et indiquez dans quel cas un fournisseur peut être assimilé à un producteur.',
    'La loi suisse peut considérer plusieurs personnes comme producteurs. Citez deux exemples. Quand un fournisseur peut-il être traité comme un producteur ?',
    'Le fabricant du produit et l’importateur professionnel qui l’importe pour le distribuer sont des exemples. Sont aussi visés le fabricant d’un composant et celui qui se présente comme producteur par son nom ou sa marque. Lorsque le producteur est introuvable, le fournisseur concerné est assimilé au producteur sauf s’il communique dans un délai raisonnable l’identité du producteur ou de son fournisseur. La règle vaut aussi si l’importateur d’un produit importé ne peut être identifié.',
    'deux exemples de producteurs au sens de l’article 2', 'la condition d’assimilation du fournisseur et la possibilité d’identifier la personne en amont'),
]

const droitVente: Readonly<Partial<Record<string, readonly CritereHistorique[]>>> = {
  'log-208-verification-pdf-0054-v079': [[1, 'la livraison'], [1, 'le transfert de la propriété']],
  'log-208-verification-pdf-0055-v079': [[1, 'le paiement du prix convenu']],
  'log-208-verification-pdf-0056-v079': [[1, 'le droit au prix convenu']],
  'log-208-verification-pdf-0057-v079': [[1, 'la remise du bien'], [1, 'le transfert de la propriété']],
}

export function evaluerVenteHistorique(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map(unit => {
    if (unit.kind !== 'verification') return unit
    const criteres = droitVente[unit.id]
    return criteres ? questionEvaluee(unit, 'memoriser', ...criteres) : unit
  })
}
