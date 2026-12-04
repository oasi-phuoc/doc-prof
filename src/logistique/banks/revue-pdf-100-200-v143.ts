import type { GrammarTheoryBlock } from '@/francais/grammar-theory'

export type ReviewBlock = Exclude<GrammarTheoryBlock, { kind: 'page' }>
export type TheoryAdditions = Readonly<Record<string, ReviewBlock[]>>

export function diagram(module: string, slug: string, caption: string, alt: string): ReviewBlock {
  const range = `${module[0]}00`
  const folder = ['110', '311', '312', '408', '409', '410'].includes(module) ? 'cfc' : 'commun'
  return { kind: 'image', src: `/assets/logistique/${range}/${module}/${folder}/log-${module}-${slug}-schema-v001.webp`, caption, alt }
}

export const foundationsAndServiceAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '102': {
    '2.3': [{
      kind: 'image',
      src: '/assets/logistique/100/104/commun/log-104-chaine-processus-schema-v005.webp',
      caption: 'Chaîne de processus de la logistique',
      alt: 'Approvisionnement, production, distribution et élimination. Le transport, le transbordement et le stockage relient ces étapes. Les partenaires échangent aussi des informations.',
    }],
    '2.4': [diagram('102', 'coordination-scm', 'Coordonner les partenaires de la chaîne d’approvisionnement',
      'Des fournisseurs aux clients, les marchandises passent par le producteur et le distributeur. Les partenaires coordonnent les commandes, les prévisions, les confirmations et les paiements.')],
  },
  '106': {
    '6.4.2': [diagram('106', 'traitement-fumees', 'Trois fonctions du traitement des fumées',
      'Le dépoussiérage retient les particules, le lavage réduit les gaz acides et le traitement DeNOx réduit les oxydes d’azote. Les équipements et leur ordre dépendent de l’installation.')],
    '6.4.3': [
      diagram('106', 'circuit-recyclage', 'Exemple de recyclage du verre', 'Le verre usagé est collecté, trié et préparé en calcin. Le calcin entre dans la fabrication de nouveaux contenants.'),
      diagram('106', 'livraison-redistribution', 'Livraison et retour des matières triées',
        'Le dépôt central livre les points de vente. Ceux-ci trient les matières reprises, qui repartent par un circuit prévu. Le dépôt les dirige vers leur filière.'),
    ],
    '6.5': [diagram('106', 'pyramide-dechets', 'Ordre des priorités dans la gestion des déchets',
      'Prévenir et réduire, réemployer, recycler les matières, valoriser l’énergie des déchets adaptés, puis stocker définitivement les résidus admissibles.')],
    '6.6': [
      { kind: 'heading', sub: true, text: '6.6.1 Liste de contrôle pour la remise d’un déchet' },
      {
        kind: 'table', headers: ['Point à contrôler', 'Exemple au dépôt'], rows: [
          ['Matière et classement', 'Carton sec. Confirmer la filière selon le guide du site.'],
          ['Contenant et consignes', 'Bac identifié. Vérifier les matières admises et les règles de manutention.'],
          ['Collecte et transport', 'Repérer le point de collecte et la personne chargée du transfert.'],
          ['Remise au repreneur', 'Identifier le prestataire. Conserver les documents exigés pour la filière.'],
          ['Risques et signalement', 'Faire confirmer la marche à suivre si le déchet présente une souillure ou un risque.'],
        ],
      },
      { kind: 'paragraph', text: 'Un plan de gestion précise qui trie les déchets, où ils sont rassemblés, quand ils sont collectés et qui vérifie leur remise.' },
    ],
    '6.7': [
      { kind: 'heading', sub: true, text: '6.7.3 Situations d’abandon de déchets' },
      { kind: 'paragraph', text: 'Un emballage peut être abandonné parce qu’une poubelle est pleine, parce qu’un groupe laisse ses déchets en quittant un lieu ou parce qu’une personne pense que quelqu’un nettoiera derrière elle. Sur le terrain, observez les situations pour choisir une mesure adaptée.' },
      { kind: 'examples', items: ['Près d’un arrêt, vérifier l’emplacement et la fréquence de vidage des poubelles.', 'Après une manifestation, organiser le tri et la reprise des contenants à la sortie.'], marker: 'puces' },
    ],
  },
  '107': {
    '7.4': [{
      kind: 'paragraph',
      text: 'Le code du déchet se cherche dans la liste officielle selon son {g}origine{/g} et sa {g}nature{/g}. Conserver l’identification, les données requises sur la remise et le justificatif applicable. En cas d’incertitude sur le classement, faire vérifier le code avant la remise.',
    }],
  },
  '108': {
    '8.2.8': [diagram('108', 'gyres-oceaniques', 'Cinq grands gyres subtropicaux',
      'Carte des zones de convergence approximatives dans le Pacifique Nord et Sud, l’Atlantique Nord et Sud et l’océan Indien. Les courants peuvent y concentrer des débris flottants.')],
  },
  '202': {
    '2.5': [{
      kind: 'table', headers: ['Repère', 'Question à se poser', 'Exemple de pratique'], rows: [
        ['{g}Vision{/g}', 'Vers quoi l’entreprise veut-elle aller ?', 'Être reconnue pour la fiabilité de ses livraisons.'],
        ['{g}Mission{/g}', 'Quel service rend-elle et pour qui ?', 'Livrer les articles nécessaires aux clients convenus.'],
        ['{g}Valeurs{/g}', 'Comment agir au quotidien ?', 'Signaler un écart et tenir le client informé.'],
      ],
    }],
  },
  '203': {
    '3.3': [
      { kind: 'paragraph', text: 'Thomas et Kilmann proposent cinq façons de réagir selon la place accordée à ses propres besoins et aux besoins de l’autre. La réponse dépend de la situation, du temps disponible et du risque.' },
      diagram('203', 'conflits-kilmann', 'Cinq réactions à un conflit selon Thomas et Kilmann',
        'Défendre surtout sa position conduit à s’imposer. Considérer surtout les besoins de l’autre conduit à céder. On peut aussi éviter le conflit, faire un compromis ou collaborer pour tenir compte des deux parties.'),
    ],
  },
  '204': {
    '4.1.3': [diagram('204', 'demarche-etude', 'De la question d’étude à la décision',
      'Définir ce qu’il faut savoir, recueillir des données, analyser les résultats, puis décider si l’offre doit être adaptée.')],
  },
  '205': {
    '5.5.5': [diagram('205', 'formats-publicite-en-ligne', 'Reconnaître trois formats de publicité en ligne',
      'Une bannière occupe un emplacement dans la page. Un contenu sponsorisé s’insère parmi les articles et porte une mention publicitaire. Une fenêtre superposée recouvre une partie du contenu.')],
  },
  '206': {
    '6.2.3': [diagram('206', 'phases-ecoute', 'Trois phases de l’écoute active',
      'Percevoir le message, comprendre en interprétant et en vérifiant, puis répondre par une reformulation ou une question.')],
    '6.3.1': [{
      kind: 'table',
      headers: ['Ce qu’un message peut transmettre', '« Nous attendons toujours la livraison. »'],
      rows: [
        ['{g}Fait{/g}', 'La livraison n’est pas arrivée.'],
        ['{g}Besoin exprimé{/g}', 'Les pièces sont nécessaires pour poursuivre le travail.'],
        ['{g}Demande{/g}', 'Le fournisseur doit confirmer le nouveau délai.'],
        ['{g}Relation{/g}', 'Selon le ton, le destinataire peut entendre un rappel ou un reproche.'],
      ],
    }],
  },
  '207': {
    '7.1.1': [diagram('207', 'pyramide-besoins', 'Les cinq catégories de besoins dans la représentation de Maslow',
      'De la base au sommet figurent les besoins physiologiques, la sécurité, l’appartenance, l’estime et la réalisation de soi. Plusieurs besoins peuvent être présents en même temps.')],
    '7.4': [
      { kind: 'paragraph', text: '{g}Exemple de notation des fournisseurs{/g} — les deux offres répondent aux exigences impératives. Les notes sont données sur 5 et multipliées par leur poids.' },
      {
        kind: 'table',
        headers: ['Critère', 'Poids', 'Fournisseur A', 'Fournisseur B'],
        rows: [['Qualité', '50 %', '5', '4'], ['Délai', '30 %', '3', '5'], ['Prix', '20 %', '4', '3'], ['{g}Note pondérée{/g}', '100 %', '{g}4,2 / 5{/g}', '{g}4,1 / 5{/g}']],
      },
      { kind: 'paragraph', text: 'Pour A : 5 × 0,50 + 3 × 0,30 + 4 × 0,20 = {g}4,2{/g}. Changer les poids peut changer le classement.' },
    ],
  },
  '208': {
    '8.1.3': [{
      kind: 'paragraph',
      text: 'Des études observent aussi le parcours en magasin ou le regard porté sur une annonce. Une observation aide à comprendre ce qui attire l’attention. Le traitement des données de clients suit les règles applicables.',
    }],
  },
  '209': {
    '9.2': [{
      kind: 'paragraph',
      text: '{g}Service à la clientèle{/g} — enregistrer la demande, préciser qui peut y répondre et annoncer un délai de suivi. Confirmer ensuite la solution par le canal convenu avec le client.',
    }],
  },
}

export const storageOptionFoundations: TheoryAdditions = {
  '10.3': [diagram('110', 'sankey-fabrication', 'Diagramme de Sankey d’un flux de fabrication',
    'Sur 100 tonnes reçues et mises en fabrication, 80 tonnes deviennent des produits finis et 20 tonnes sont des rebuts. La largeur de chaque bande est proportionnelle à la quantité transportée.')],
  '10.5.2': [{
    kind: 'table',
    headers: ['Organisation du prélèvement', 'Exemple en entrepôt'],
    rows: [
      ['{g}Une étape{/g}', 'Préparer les articles de la première commande, puis passer à la suivante.'],
      ['{g}Deux étapes{/g}', 'Prélever plusieurs commandes ensemble, puis répartir les articles par commande.'],
      ['{g}En parallèle{/g}', 'Prélever dans plusieurs zones en même temps, puis regrouper les sous-commandes.'],
      ['{g}Marchandise vers personne{/g}', 'Le système apporte les bacs au poste de préparation.'],
    ],
  }],
  '10.6': [
    diagram('110', 'roi-dupont', 'Décomposition du retour sur investissement (Du Pont)',
      'Le résultat divisé par le chiffre d’affaires, multiplié par le chiffre d’affaires divisé par le capital investi, donne le résultat divisé par le capital investi.'),
    { kind: 'paragraph', text: '{g}Exemple{/g} — résultat de 10 000 CHF, chiffre d’affaires de 200 000 CHF et capital investi de 100 000 CHF. La marge de 5 % multipliée par deux rotations donne un {g}ROI de 10 %{/g}.' },
  ],
}
