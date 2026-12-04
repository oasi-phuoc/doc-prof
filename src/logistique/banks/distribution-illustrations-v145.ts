import type { ReviewBlock } from './revue-pdf-100-200-v143'

type Figure = Extract<ReviewBlock, { kind: 'image' }>
type Illustration = { section: string; figure: Figure }

function illustration(module: string, section: string, name: string, caption: string, alt: string): Illustration {
  return { section, figure: {
    kind: 'image', src: `/assets/logistique/600/${module}/commun/log-${module}-${name}-schema-v145.webp`, caption, alt,
  } }
}

export const distributionIllustrations: Readonly<Record<string, readonly Illustration[]>> = {
  '613': [
    illustration('613', '13.13', 'marge-brute', 'Calculer la marge brute par unité',
      'Exemple : un prix de vente de 25 francs moins un prix d’achat de 15 francs donne 10 francs de marge brute par unité avant les autres charges.'),
  ],
  '614': [
    illustration('614', '14.4.1', 'enlevement-domicile', 'Quatre étapes d’un enlèvement à domicile',
      'Vérifier l’ordre, traiter et scanner l’envoi, confirmer la collecte, puis transmettre l’envoi.'),
    illustration('614', '14.5.1', 'levee-boites', 'Cinq étapes d’une levée',
      'Respecter l’horaire, scanner le point, vider complètement la boîte, vérifier la fermeture et observer les abords avant de partir. Protéger les envois et leur confidentialité.'),
  ],
  '615': [
    illustration('615', '15.9', 'separation-sept', 'Les sept filières de préparation du courrier',
      'Trois filières pour le courrier à oblitérer : jusqu’à B5 automatique, autres formats manuels, B4 admissible automatique. Deux filières pour le courrier A déjà prêt et deux pour le B : jusqu’à B5 automatique, autres formats manuels.'),
    illustration('615', '15.18', 'reseau-niveaux', 'Distribution directe et distribution par relais',
      'Un circuit direct relie expéditeur et destinataire. Un circuit à deux niveaux utilise un point intermédiaire. Un réseau à trois niveaux ou plus utilise plusieurs relais.'),
    illustration('615', '15.18', 'cross-docking', 'Regrouper au quai pour repartir',
      'Les flux entrants sont réceptionnés, regroupés par destination, puis expédiés. Le séjour au quai est court.'),
  ],
  '616': [
    illustration('616', '16.5', 'tri-sequentiel', 'Classer le courrier dans l’ordre de la tournée',
      'Le courrier de la zone passe du tri local au tri GFS. Il est rangé dans un bac à lettres BB dans l’ordre de la tournée, puis envoyé à la base.'),
    illustration('616', '16.8', 'tri-colis', 'Les postes du tri des colis',
      'À l’entrée, contrôler l’état. À l’identification, lire le colis. Au tri, choisir une sortie. À la sortie, orienter vers un autre centre ou une base locale.'),
    illustration('616', '16.16', 'pilotage-site', 'Coordonner les mouvements sur le site',
      'La centrale suit les arrivées et les départs, transmet les ordres aux véhicules de site et coordonne les grues de terminal.'),
  ],
  '617': [
    illustration('617', '17.2', 'materiel-tournee', 'Du casier à la tournée',
      'Classer les envois dans le casier, les regrouper dans les contenants, arrimer la charge, puis enregistrer la remise pendant la tournée.'),
  ],
  '618': [
    illustration('618', '18.1', 'risques-tournee', 'Six familles de risques en tournée',
      'Chute sur sol mouillé, choc avec une charge mobile, manœuvre routière, rencontre avec un animal, agression ou vol et effort répété.'),
    illustration('618', '18.5', 'mouvements-charge', 'Sens du déplacement d’une charge libre',
      'Vue de dessus. Une charge libre peut glisser vers l’avant au freinage, vers l’arrière à l’accélération ou vers l’extérieur d’un virage.'),
    illustration('618', '18.7', 'moyens-arrimage', 'Trois effets des moyens d’arrimage',
      'Une paroi, une cale ou une barre bloque. Une sangle ou un filet maintient. Un tapis antidérapant augmente l’adhérence.'),
  ],
  '619': [
    illustration('619', '19.4', 'conduite-anticipative', 'Les gestes d’une conduite anticipative',
      'Regarder loin, garder ses distances, lever le pied à temps et accélérer en douceur.'),
  ],
  '620': [
    illustration('620', '20.4', 'remise-actes', 'Remettre un acte selon sa procédure',
      'Identifier le type d’acte, vérifier qui peut le recevoir, enregistrer la remise ou l’avis et transmettre les justificatifs demandés.'),
  ],
  '621': [
    illustration('621', '21.7', 'mandat-reexpedition', 'Les contrôles d’un mandat de réexpédition',
      'Vérifier les dates du mandat, les produits couverts et la nouvelle adresse, puis tracer la décision dans l’outil prévu.'),
  ],
  '622': [
    illustration('622', '22.3.1', 'depot-panne', 'Garder une preuve si l’outil est indisponible',
      'Constater la panne, relier le lot à sa preuve, transmettre selon la procédure, puis rapprocher les saisies après rétablissement.'),
  ],
  '623': [
    illustration('623', '23.6', 'modes-paiement', 'Le contrôle dépend du mode de paiement',
      'Espèces : montant et quittance. Carte ou mobile : confirmation. Facture : compte et bordereaux.'),
  ],
  '624': [
    illustration('624', '24.5', 'controles-douane', 'Les contrôles avant le passage en douane',
      'Décrire le contenu et sa valeur, joindre les pièces, effectuer les contrôles liés au produit et au pays, puis poursuivre après validation.'),
  ],
  '625': [
    illustration('625', '25.3', 'couches-emballage', 'Les trois éléments de protection',
      'La fermeture maintient l’ensemble. L’emballage extérieur absorbe les contraintes et le calage immobilise l’objet à l’intérieur.'),
    illustration('625', '25.6', 'formes-adresse', 'Adapter l’adresse au mode de remise',
      'Domicile : nom, rue et numéro. Entreprise : raison sociale. Chez un tiers : c/o. Case postale : format du service. International : pays en dernière ligne.'),
  ],
  '626': [
    illustration('626', '26.4', 'charger-rollbox', 'Répartir les colis dans un rollbox',
      'Les colis lourds et stables sont en bas. Les légers ou fragiles sont protégés en haut. Fermer et identifier le support.'),
    illustration('626', '26.6', 'limites-chargement', 'Retenir la plus petite des deux limites',
      'Le volume donne 150 colis dans l’exemple. La masse en permet 250. La limite théorique est donc de 150 colis, à vérifier au chargement.'),
  ],
  '627': [
    illustration('627', '27.1', 'pools-ouvert-ferme', 'Comparer un pool ouvert et un pool fermé',
      'Dans un pool ouvert, les partenaires échangent selon des règles communes. Dans un pool fermé, le support revient au gestionnaire de son circuit.'),
    illustration('627', '27.8', 'materiel-defectueux', 'Isoler et signaler un support défectueux',
      'Retirer le support du service, indiquer le défaut, prévenir le responsable et l’orienter vers la filière prévue.'),
  ],
}

export function illustrateDistribution(module: string, source: readonly ReviewBlock[]): ReviewBlock[] {
  const blocks = module === '614' ? source.flatMap<ReviewBlock>((block) => {
    if (block.kind !== 'paragraph' || !block.text.includes('### 14.5.2 Événements particuliers ')) return [block]
    const [levy, incidents] = block.text.split('### 14.5.2 Événements particuliers ')
    return [
      { kind: 'paragraph', text: levy.trim() },
      { kind: 'heading', sub: true, text: '14.5.2 Événements particuliers' },
      { kind: 'paragraph', text: incidents.trim() },
    ]
  }) : source
  const illustrations = distributionIllustrations[module] ?? []
  const byIndex = new Map<number, Figure[]>()
  for (const { section, figure } of illustrations) {
    const start = blocks.findIndex((block) => block.kind === 'heading' &&
      /^\d+(?:\.\d+)*/.exec(block.text)?.[0] === section)
    if (start === -1) continue
    // The seven routes belong before the table. Other diagrams follow their first explanation.
    let index = start
    if (section !== '15.9') {
      for (let cursor = start + 1; cursor < blocks.length && blocks[cursor].kind !== 'heading'; cursor++) {
        if (blocks[cursor].kind === 'paragraph') {
          index = cursor
          break
        }
      }
    }
    byIndex.set(index, [...(byIndex.get(index) ?? []), figure])
  }
  return blocks.flatMap((block, index) => [block, ...(byIndex.get(index) ?? [])])
}
