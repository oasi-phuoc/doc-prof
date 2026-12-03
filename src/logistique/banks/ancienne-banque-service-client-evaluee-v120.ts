import type { LogistiqueUnit } from '../approved-banks'
import { citerPourBareme as citer, evaluerQuestionsOuvertesHistoriques, evaluerReponseOuverte as evaluer,
  nommerPourBareme as nommer, type BaremeHistoriqueOuvert, type CorrectionHistoriqueOuverte } from './ancienne-banque-formats'

const baremes: Readonly<Partial<Record<number, BaremeHistoriqueOuvert>>> = {
  // 204 · Le marché et son assortiment
  41: citer(2, 'l’offre et la demande', 1),
  744: evaluer('comprendre', 2, [1, 'une personne ou une organisation susceptible d’acheter le produit ou le service']),
  750: evaluer('comprendre', 2, [0.5, 'un marché régulier'], [0.5, 'une occurrence chaque semaine']),
  753: evaluer('comprendre', 1, [1, 'un nombre limité de clients dans le marché considéré']),
  759: evaluer('comprendre', 1, [1, 'l’ensemble des références que le commerce propose à sa clientèle']),
  762: citer(2, 'deux groupes de la distribution alimentaire suisse, comme Migros et Coop'),
  843: evaluer('comprendre', 1, [1, 'l’augmentation du nombre de prestataires au fil du temps']),

  // 205 · Le choix des canaux de vente
  714: evaluer('comprendre', 2, [0.5, 'le producteur ou le fabricant vend au client final'],
    [0.5, 'l’absence d’intermédiaire commercial']),
  715: evaluer('appliquer', 3, [1.5, 'trois conditions pertinentes, comme la proximité des clients ou le besoin de conseil, 0,5 point par condition']),
  716: citer(3, 'trois points de vente ou supports exploités par le producteur, comme le magasin à la ferme ou son propre site'),
  717: citer(2, 'la vente directe et la vente indirecte, chacune associée à la situation correspondante'),
  718: evaluer('comprendre', 2, [0.5, 'l’intervention d’un intermédiaire commercial'],
    [0.5, 'le rôle du revendeur qui propose ou revend le produit au client final']),
  719: evaluer('appliquer', 3,
    [1.5, 'trois facteurs pertinents, comme la dispersion des clients ou l’accès à un réseau de vente, 0,5 point par facteur']),
  720: citer(2, 'deux types de commerces qui achètent au fabricant pour revendre, comme un supermarché ou un concessionnaire indépendant'),
  721: evaluer('analyser', 4, [1, 'les frais de vente et de service assumés par le producteur en direct'],
    [1, 'les opérations prises en charge et une marge pour le revendeur'],
    [1, 'un prix qui varie selon les coûts, le volume ou la politique de vente']),
  741: evaluer('analyser', 4, [1, 'la comparaison des montants encaissés en tenant compte des volumes'],
    [1, 'la prise en compte des coûts propres à chaque canal'], [1, 'la comparaison de ce qui reste après déduction des coûts']),
  743: evaluer('comprendre', 3, [1, 'les acteurs qui relient commercialement le vendeur et le client'],
    [1, 'la distinction avec le trajet matériel suivi par la marchandise']),
  747: evaluer('appliquer', 3,
    [1.5, 'trois difficultés distinctes pour le producteur, comme les déplacements, la fréquentation variable ou les invendus, 0,5 point chacune']),
  748: citer(3, 'trois avantages pertinents pour le producteur, comme le contact direct, l’adaptation des offres ou la maîtrise de la relation commerciale'),
  752: evaluer('comprendre', 2, [1, 'un moyen de rendre l’achat plus attractif, par exemple une offre ou une démonstration']),

  // 208 · Les contrats et le suivi de la vente
  63: nommer('Code des obligations'),
  65: nommer('conditions générales de vente'),
  66: evaluer('comprendre', 2, [1, 'les règles de vente convenues entre les parties, par exemple sur le paiement ou la livraison']),
  70: citer(3, 'l’accord oral, écrit et tacite'),
  72: evaluer('comprendre', 2, [0.5, 'la possibilité de prouver l’existence de l’accord'],
    [0.5, 'la possibilité de prouver son contenu en cas de désaccord']),
  73: evaluer('comprendre', 2, [0.5, 'le montant convenu'], [0.5, 'le paiement au plus tard à la date fixée']),
  110: evaluer('appliquer', 3, [0.5, 'le dépôt pour la garde'], [0.5, 'le transport pour l’acheminement'],
    [0.5, 'la vente pour le transfert de la valise au client contre un prix']),
  111: nommer('le contrat de dépôt'),
  159: citer(2, 'deux biens mobiliers pouvant être vendus, par exemple un meuble, un appareil ou un article courant'),
  582: evaluer('analyser', 4, [1, 'le constat de la remise matérielle par la réception'],
    [1, 'la propriété déterminée selon ses propres règles, notamment la possession'],
    [1, 'les risques appréciés séparément selon le contrat et les règles applicables']),
  607: evaluer('comprendre', 3, [1, 'la remise de la marchandise et les réserves figurant éventuellement sur le bon'],
    [1, 'les règles du contrat et de la vente applicables au transfert des risques']),
  740: evaluer('appliquer', 3,
    [1.5, 'trois contraintes d’enlèvement, par exemple trajet, créneau ou véhicule adapté, 0,5 point par contrainte']),
  746: citer(3, 'trois avantages plausibles, par exemple choix du créneau, contrôle sur place ou économie de livraison selon les conditions'),
  751: evaluer('comprendre', 2, [0.5, 'le retrait au site du fournisseur'], [0.5, 'le transport organisé par le client']),
  772: citer(3, 'trois tâches comptables, comme contrôler la facture, suivre la créance ou envoyer une relance'),
  776: evaluer('comprendre', 3, [1, 'l’extrait du registre des poursuites'],
    [1, 'une limite pertinente, comme le ressort concerné ou l’absence de preuve des moyens de paiement actuels']),
  778: evaluer('comprendre', 2, [1, 'l’estimation de la capacité probable du client à payer dans le délai convenu']),
  880: evaluer('comprendre', 2, [1, 'l’estimation du risque de non-paiement avant d’accepter le crédit ou son échéance']),

  // 209 · Réclamations et garantie
  74: evaluer('comprendre', 3, [1, 'la résolution de la vente'],
    [0.5, 'la restitution de la chose'], [0.5, 'le remboursement selon les règles applicables']),
  75: evaluer('appliquer', 1, [0.5, 'le principe selon lequel le vendeur ne répond pas d’un défaut connu lors de la vente']),
  76: evaluer('comprendre', 2, [1, 'un défaut de la chose, illustré par l’absence d’une qualité promise ou une réduction de son usage ou de sa valeur']),
  78: evaluer('analyser', 3, [1, 'l’avis dès la découverte du défaut caché'],
    [1, 'le délai ordinaire de deux ans'], [0.5, 'le départ de ce délai à la livraison']),
  79: evaluer('appliquer', 3, [1, 'le contrôle dès que possible selon la marche habituelle des affaires'],
    [1, 'l’avis au vendeur sans délai si un défaut apparent est constaté']),
  774: citer(3, 'trois services autour de la commande, par exemple le suivi, les réclamations et les retours'),
}

const corrections: Readonly<Partial<Record<number, CorrectionHistoriqueOuverte>>> = {
  744: { falc: 'Qu’est-ce qu’un acheteur potentiel ?' },
  750: { falc: 'Qu’est-ce qu’un marché hebdomadaire ? À quelle fréquence a-t-il lieu ?' },
  759: { falc: 'Quels produits font partie de l’assortiment d’un magasin ?' },
  714: { falc: 'Expliquez ce qu’est la vente directe. Qui vend et qui achète ?' },
  718: { falc: 'Expliquez ce qu’est la vente indirecte. Quel est le rôle du revendeur ?' },
  721: {
    normal: 'Comparez les coûts et la marge dans les canaux direct et indirect. Expliquez si le prix est toujours inférieur en vente directe.',
    falc: 'En direct, qui paie la vente et le service ? Que fait le revendeur et comment gagne-t-il de l’argent ? Le direct est-il toujours moins cher ?',
    answer: 'En direct, le producteur paie la vente, la livraison éventuelle et le service. Le revendeur prend en charge une partie des opérations et conserve une marge. Le prix dépend des coûts, du volume et des choix commerciaux.',
  },
  743: { falc: 'Expliquez ce qu’est un canal de vente. Quelle différence y a-t-il avec le trajet suivi par la marchandise ?' },
  73: { falc: 'Un client doit payer le prix convenu dans le délai imparti. Quelle somme doit-il payer et au plus tard quand ?' },
  76: {
    normal: 'Qu’est-ce qu’un vice de la chose vendue ? Donnez un exemple.',
    falc: 'Le contrat parle d’un vice de la marchandise. Expliquez ce mot et donnez un exemple.',
  },
}

export function evaluerServiceClientHistoriqueV120(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return evaluerQuestionsOuvertesHistoriques(units, '2', baremes, corrections)
}
