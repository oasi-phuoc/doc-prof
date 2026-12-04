import type { TheoryAdditions } from './revue-pdf-100-200-v143'
import { figure, table } from './distribution-617-621-v144'

export const transportAndOperationsAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '601': {
    '1.1.7': [{
      kind: 'paragraph',
      text: '{g}Exemple de prélèvement groupé{/g} — A demande 3 pièces et B en demande 2. Prélevez 5 pièces en un passage, puis répartissez 3 en A et 2 en B. Vérifiez les deux commandes avant le transfert.',
    }],
  },
  '602': {
    '2.5.1': [figure('602', 'modes-empilage', 'Comparer un empilage en colonne et un empilage imbriqué',
      'En colonne, les angles des cartons s’alignent entre les couches. En couches imbriquées, les jointures se décalent. Choisir selon les propriétés des cartons et la stabilité du lot.')],
  },
  '603': {
    '3.2.4': [table(['Fermeture', 'Cas illustré dans le module'], [
      ['Boucle', 'Fermeture mécanique adaptée au feuillard et au système utilisé.'],
      ['Chape', 'Sertissage de la pièce de jonction par l’outil prescrit.'],
      ['Sans chape', 'Assemblage, soudage ou verrouillage selon le feuillard et l’appareil.'],
      ['Ficelle', 'Regroupement léger selon la procédure et les limites du support.'],
    ])],
  },
  '604': {
    '4.2.2': [figure('604', 'niveaux-distribution', 'Distribution directe et distribution par un réseau',
      'Le circuit direct va du site au destinataire. Le circuit à plusieurs niveaux passe par un dépôt central et un dépôt régional avant la tournée locale.')],
  },
  '605': {
    '5.1': [{
      kind: 'paragraph',
      text: 'Le {g}NPA{/g} et la localité dirigent l’envoi dans le réseau. Le {g}numéro de suivi{/g} distingue l’envoi et relie les événements enregistrés. Vérifiez ces deux informations à des endroits différents de l’étiquette.',
    }],
  },
  '606': {
    '6.1.1': [figure('606', 'efforts-route', 'Sens des efforts sur le chargement',
      'Au freinage, la charge tend à se déplacer vers l’avant. À l’accélération, elle tend vers l’arrière. En virage, elle tend vers l’extérieur de la courbe.')],
  },
  '607': {
    '7.1.4': [figure('607', 'axes-nlfa', 'Deux axes ferroviaires alpins et trois tunnels de base',
      'Schéma de liaison, hors échelle. L’axe du Lötschberg relie la région de Berne au Valais. L’axe du Gothard et du Ceneri relie la Suisse centrale au Tessin.')],
  },
  '608': {
    '8.8.4': [table(['Point de lecture de l’AWB', 'Vérification'], [
      ['Dossier', 'Numéro AWB, expéditeur et destinataire.'],
      ['Marchandise', 'Nombre de colis, description et masse déclarée.'],
      ['Trajet', 'Départ, destination et instructions liées au service.'],
      ['Rapprochement', 'Comparer le document, les unités physiques et les données du dossier.'],
    ])],
  },
  '609': {
    '9.4': [figure('609', 'mouvements-navire', 'Trois mouvements du navire qui influencent l’arrimage',
      'Le roulis incline le navire latéralement. Le tangage fait monter et descendre l’avant et l’arrière. Le pilonnement déplace le navire verticalement.')],
  },
  '610': {
    '10.3.4': [{
      kind: 'paragraph',
      text: 'Pour comparer une solution route–rail à un trajet routier direct, ajoutez les trajets d’approche et de livraison, les manutentions au terminal et le délai de correspondance. Vérifiez la compatibilité du support avec les deux modes.',
    }],
  },
  '701': {
    '1.4': [{
      kind: 'paragraph',
      text: 'Exemple d’écart : 96 pièces réellement comptées pour 100 pièces en système donnent {g}−4 pièces{/g}. Recomptez, rapprochez les dernières entrées et sorties, puis documentez la correction autorisée.',
    }],
  },
  '702': {
    '2.2': [{
      kind: 'paragraph',
      text: 'Avec 3 000 CHF de frais fixes par mois et 2 CHF de frais variables par unité, 500 unités coûtent 4 000 CHF, soit 8 CHF par unité. À 1 000 unités, le coût total est de 5 000 CHF, soit 5 CHF par unité. L’exemple suppose la même capacité et le même coût variable unitaire.',
    }],
  },
  '801': {
    '1.4': [table(['Identifiant d’application', 'Donnée lue'], [
      ['(00)', 'SSCC de l’unité logistique.'],
      ['(01)', 'GTIN de l’article commercial.'],
      ['(10)', 'Numéro de lot.'],
      ['(17)', 'Date d’expiration au format attendu.'],
    ])],
  },
  '802': {
    '2.2.2': [figure('802', 'statuts-suivi', 'Les événements d’un envoi suivi',
      'Le suivi associe le numéro d’envoi à des événements, par exemple dépôt, tri, mise en distribution, remise ou exception.')],
  },
  '803': {
    '3.9.2': [{
      kind: 'paragraph',
      text: 'Exemple : via EDI ou WebEDI, la commande est envoyée avec la référence article et la quantité, le fournisseur confirme, puis le bon de livraison et la facture reprennent la même référence de dossier.',
    }],
  },
}

export const storageTransportAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '611': {
    '11.5': [figure('611', 'temps-preparation', 'Répartir le temps de préparation d’une commande',
      'L’exemple répartit 100 secondes entre organisation, déplacement, prélèvement, activités secondaires et attente. Un relevé comparable permet de rechercher les causes des écarts.')],
    '11.6': [{
      kind: 'paragraph',
      text: 'Mesurez le temps complet par position pour une comparaison de capacité. Si le prélèvement représente 15 secondes et 15 % du temps, la position mobilise 100 secondes, soit 36 positions par heure dans cet exemple.',
    }],
  },
  '612': {
    '12.3.2': [
      table(['Critère', 'Poids', 'Flotte interne', 'Prestataire'], [
        ['Coût', '40 %', '4 / 5', '5 / 5'], ['Maîtrise des horaires', '35 %', '5 / 5', '3 / 5'],
        ['Flexibilité', '25 %', '3 / 5', '4 / 5'], ['Score pondéré', '100 %', '4,10 / 5', '4,05 / 5'],
      ]),
      { kind: 'paragraph', text: 'Sommez chaque note multipliée par le poids du critère. Dans cet exemple, les deux solutions sont proches. Vérifiez les exigences impératives et l’effet d’un changement de poids avant de décider.' },
    ],
    '12.4.4': [figure('612', 'chaine-froid', 'Suivre le froid de quai à quai',
      'Vérifier la température et la consigne au départ, conserver le relevé pendant le transport et contrôler l’arrivée avant de décider du statut du lot.')],
  },
  '704': {
    '4.1': [figure('704', 'releves-stock', 'Variation du stock au fil des relevés',
      'Le stock passe par 13 relevés entre l’ouverture et la fin de l’année. La moyenne des relevés mensuels est d’environ 985 pièces, contre 1 750 si seuls le premier et le dernier relevé sont retenus.')],
  },
  '705': {
    '5.3.4': [{
      kind: 'paragraph',
      text: 'Exemple : 25 pièces par jour pendant 4 jours donnent un stock de couverture de 100 pièces. Avec 30 pièces de sécurité, le point de commande est de 130 pièces. Vérifiez le délai retenu et les commandes déjà en cours.',
    }, figure('705', 'seuil-commande', 'Lire un point de commande et un réapprovisionnement',
      'À 130 pièces, la commande est déclenchée. La consommation prévue de 100 pièces pendant quatre jours laisse 30 pièces au moment de la réception.')],
  },
  '809': {
    '9.2.2': [figure('809', 'poste-flux-decision', 'Traiter un écart au poste de contrôle',
      'Le poste repère l’écart entre le prévu et le réalisé, vérifie le signal avec l’équipe de terrain, coordonne l’action autorisée puis enregistre le résultat.')],
  },
}

export const postalDistributionAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '613': {
    '13.20': [figure('613', 'trois-flux-distribution', 'Marchandises, informations et paiement',
      'Les envois passent de l’expéditeur au destinataire. Le suivi relie les événements et les personnes. La facture et le paiement relèvent du flux financier.')],
  },
  '614': {
    '14.5.4': [
      { kind: 'heading', sub: true, text: '14.5.5 Point commercial en self-service' },
      { kind: 'paragraph', text: 'Le client admis prépare les lots et les place dans les supports identifiés selon la convention. Le personnel relève les unités et rapproche les volumes et les prestations avant de les acheminer.' },
    ],
  },
  '615': {
    '15.7': [
      { kind: 'heading', sub: true, text: '15.9 Lire la séparation par sept' },
      table(['Affranchissement', 'Prestation', 'Format', 'Traitement de l’exemple'], [
        ['À oblitérer', 'A ou B', 'Normal jusqu’à B5', 'Automatique'],
        ['À oblitérer', 'A ou B', 'Formats restants', 'Manuel'],
        ['À oblitérer', 'A ou B', 'Grand format B4 admissible', 'Automatique'],
        ['Prêt à traiter', 'A', 'Normal jusqu’à B5', 'Automatique'],
        ['Prêt à traiter', 'A', 'Formats restants', 'Manuel'],
        ['Prêt à traiter', 'B', 'Normal jusqu’à B5', 'Automatique'],
        ['Prêt à traiter', 'B', 'Formats restants', 'Manuel'],
      ]),
      { kind: 'paragraph', text: 'Le schéma de la source distingue l’oblitération, le produit et la compatibilité avec le tri automatique. Utilisez le gabarit et les étiquettes en vigueur au centre.' },
    ],
  },
  '616': {
    '16.5': [figure('616', 'tri-entree-sortie', 'Deux sorties après le premier tri',
      'Le centre alimente, identifie et trie les envois. Le flux local entre dans le tri de distribution. Les autres envois repartent vers le centre compétent.')],
  },
}
