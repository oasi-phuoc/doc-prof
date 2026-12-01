import type { LogistiqueUnit } from '../approved-banks'
import { formatsBanqueHistorique } from './ancienne-banque-formats'

const { multiple, question } = formatsBanqueHistorique('v087')

export const ancienneBanqueEmballageV087: LogistiqueUnit[] = [
  question(873, '602', 'Définissez l’emballage et distinguez ses composants d’un produit emballé.',
    'Dans un colis, le produit est dans une boîte avec du calage et du ruban. Quels éléments forment l’emballage ?',
    'L’emballage réunit le contenant ou moyen d’emballage et les accessoires nécessaires, comme le calage et le ruban. Le produit emballé est son contenu.'),
  multiple(874, '602', 'Sélectionnez les affirmations exactes sur les composants et les fonctions d’un emballage.',
    'Cochez les phrases justes sur le ruban, les chocs et ce que l’emballage doit faire.', [
      'Le ruban adhésif est un accessoire d’emballage.',
      'L’effet d’une chute dépend du type d’impact.',
      'Un emballage associé à son produit forme une unité prête à être manipulée.',
    ], [
      'Le ruban adhésif est un accessoire d’emballage.',
      'L’effet d’une chute dépend du type d’impact.',
      'Un emballage associé à son produit forme une unité prête à être manipulée.',
      'Tous les emballages protègent de la corrosion de la même façon.',
      'La fonction principale du stockage est de faire de la publicité.',
    ]),
  question(878, '602', 'Définissez les accessoires d’emballage et donnez deux exemples d’utilisation.',
    'Le carton est le contenant. Qu’ajoutez-vous pour l’assembler, le fermer ou protéger le contenu ? Donnez deux exemples.',
    'Les accessoires complètent le contenant. Par exemple du ruban pour fermer un carton et du calage pour immobiliser l’article.'),
  question(880, '208', 'Pourquoi évaluer la solvabilité avant de confirmer une vente à crédit ?',
    'Le client paiera après la livraison. Pourquoi le vendeur vérifie-t-il d’abord si le paiement est probable ?',
    'Pour évaluer le risque de non-paiement avant d’accepter l’échéance. Selon la procédure, le vendeur peut adapter les conditions de paiement ou demander un acompte.'),
  question(881, '602', 'Définissez le suremballage et précisez l’effet attendu durant la manutention ou le transport.',
    'Des produits ont déjà chacun leur emballage. Pourquoi les place-t-on ensemble dans un grand carton ou sous un film ?',
    'Le suremballage ajoute une protection ou regroupe des unités déjà conditionnées afin de faciliter leur manipulation et protéger leurs emballages.'),
  question(882, '602', 'Comment sélectionnez-vous le rembourrage d’un objet fragile et de valeur pour un transport prolongé ?',
    'L’objet est fragile et le trajet est long. Quelles caractéristiques devez-vous vérifier pour choisir un bon rembourrage ?',
    'Choisir un calage qui immobilise l’objet et absorbe les chocs attendus. Vérifier la masse, la fragilité, les dimensions, les mouvements prévus et les prescriptions du transporteur. Une mousse formée ou des éléments de calage adaptés peuvent convenir si le système est validé.'),
  question(883, '602', 'Développez le sigle DIN dans la désignation d’un référentiel d’emballage.',
    'Vous voyez « DIN » sur une notice. Quel est le nom complet en allemand ? Que signifie ce nom en français ?',
    'Deutsches Institut für Normung, l’institut allemand de normalisation. Les chiffres qui suivent DIN identifient le document normatif.'),
  question(884, '602', 'Nommez quatre familles de risques qu’un emballage peut devoir maîtriser selon son flux.',
    'Le colis peut rencontrer plusieurs risques pendant le trajet. Donnez un exemple de risque de choc, de météo, de nuisible et de sécurité.',
    'Risques mécaniques, par exemple un choc. Risques climatiques, comme l’humidité. Risques liés aux nuisibles, comme l’attaque d’insectes. Risques de vol ou d’ouverture non autorisée.'),
  question(885, '602', 'Définissez une unité d’emballage prête à être manipulée et donnez un exemple.',
    'Un carton rempli et fermé est prêt à être rangé ou envoyé. Comment appelle-t-on l’ensemble du carton et de ce qu’il contient ?',
    'Une unité d’emballage. Exemple : le produit, son carton fermé et les accessoires qui assurent la protection pendant le stockage ou le transport.'),
]
