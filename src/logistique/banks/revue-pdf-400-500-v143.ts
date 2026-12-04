import { diagram, type TheoryAdditions } from './revue-pdf-100-200-v143'

export const warehouseAndProductionAdditions: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '402': {
    '2.3.1': [{
      kind: 'table', headers: ['Organisation', 'Effet à vérifier'], rows: [
        ['Un dépôt central alimente plusieurs sites.', 'Le stock peut être mutualisé. Vérifier la distance et le délai de livraison vers chaque site.'],
        ['Plusieurs dépôts proches des sites gardent une réserve.', 'Les trajets locaux peuvent être plus courts. Vérifier l’espace cumulé, les stocks doublés et les réapprovisionnements.'],
      ],
    }],
  },
  '406': {
    '6.4': [{
      kind: 'table', headers: ['Règle', 'Ordre pour trois arrivages successifs A, B et C'], rows: [
        ['FIFO · premier entré, premier sorti', 'A, puis B, puis C. Le rayonnage dynamique peut séparer la face d’entrée de la face de sortie.'],
        ['LIFO · dernier entré, premier sorti', 'C, puis B, puis A. Dans une travée à accès unique, le lot le plus proche de l’ouverture est prélevé en premier.'],
      ],
    }],
  },
  '407': {
    '7.3': [diagram('407', 'levier-deux-bras', 'Équilibre d’un levier à deux bras',
      'Une force de 200 newtons à 0,4 mètre de l’appui équilibre une force de 100 newtons à 0,8 mètre. Les deux moments valent 80 newtons-mètres. Le schéma montre le principe du levier.')],
  },
  '502': {
    '2.3.1': [{
      kind: 'table', headers: ['Où ?', 'À quoi sert le stock ?'], rows: [
        ['En amont d’un atelier', 'Fournir les matières nécessaires au premier poste.'],
        ['Entre deux opérations', 'Garder des produits semi-finis pour alimenter le poste suivant à son rythme.'],
        ['Près du poste', 'Mettre à portée les pièces utilisées pendant le travail.'],
        ['En aval de la production', 'Préparer les produits terminés pour la distribution.'],
      ],
    }],
  },
  '503': {
    '3.4': [diagram('503', 'organisation-fabrication', 'Fabriquer en atelier ou à la chaîne',
      'En atelier, des postes sont spécialisés et le parcours varie selon le produit. Sur une ligne, les unités suivent les postes dans le même ordre, par exemple découpe, assemblage et contrôle.')],
  },
  '504': {
    '4.2.1': [diagram('504', 'boucle-kanban', 'Le signal Kanban et le retour des pièces',
      'Le poste consommateur envoie le signal de réapprovisionnement au poste amont. Le poste amont renvoie la quantité prévue de pièces conformes.')],
    '4.6': [{
      kind: 'paragraph',
      text: '{g}Exemple{/g} — l’atelier monte le modèle A, puis le modèle B, puis le modèle A. Avec le JIT, les pièces arrivent à l’heure prévue. Avec le JIS, la livraison suit aussi la séquence A, B, A de l’assemblage.',
    }],
  },
  '505': {
    '5.3.1': [
      diagram('505', 'nomenclature-structurelle', 'Nomenclature structurelle d’une caisse',
        'Une caisse comprend deux panneaux et deux ensembles poignée. Chaque ensemble poignée contient une poignée et deux vis. Pour une caisse, il faut donc deux panneaux, deux poignées et quatre vis.'),
      { kind: 'paragraph', text: 'La liste {g}structurelle{/g} montre la hiérarchie et les quantités par ensemble. Pour l’achat, la liste {g}quantitative{/g} rassemble les besoins de pièces : 2 panneaux, 2 poignées et 4 vis par caisse.' },
    ],
  },
  '506': {
    '6.4': [diagram('506', 'tracabilite-lots', 'Suivre un lot vers l’amont et vers l’aval',
      'Le registre relie un lot de composants à l’ordre de fabrication, au lot de produits finis et aux livraisons. L’amont permet de retrouver le fournisseur. L’aval permet d’identifier les clients concernés.')],
  },
}

export const storageOptionWarehouse: Readonly<Partial<Record<string, TheoryAdditions>>> = {
  '408': {
    '8.11': [{
      kind: 'table', headers: ['Partie de l’adresse', 'Exemple · R03–N02–P04'], rows: [
        ['Rayonnage', 'R03 : rejoindre le rayonnage 03.'],
        ['Niveau', 'N02 : trouver le deuxième niveau selon la numérotation du site.'],
        ['Position', 'P04 : vérifier la position 04 et faire coïncider l’adresse physique et l’adresse enregistrée.'],
      ],
    }],
    '8.12': [diagram('408', 'flux-par-zone', 'Parcours d’un lot dans un entrepôt organisé en zones',
      'Le lot arrive à la réception. Le contrôle et la nature des articles orientent les unités vers la réserve de palettes, la zone de prélèvement ou la zone froide. Après prélèvement, les unités sont regroupées à l’expédition.')],
  },
  '409': {
    '9.7.2': [{
      kind: 'table', headers: ['Cycle simple', 'Double jeu'], rows: [
        ['Stocker un lot, puis revenir au point de transfert.', 'Déposer le lot entrant, rejoindre un autre emplacement pour prélever le lot sortant, puis revenir avec celui-ci.'],
      ],
    }, {
      kind: 'paragraph',
      text: 'Le double jeu combine une entrée et une sortie lors d’un même déplacement dans l’allée. Le système de gestion vérifie que les missions, les emplacements et les unités sont compatibles.',
    }],
  },
  '410': {
    '10.2.5': [{
      kind: 'paragraph',
      text: 'L’angle d’inclinaison β se mesure par rapport à la {g}verticale{/g}. Vérifiez la capacité indiquée pour l’accessoire, le nombre de brins et leur angle. Utilisez la plaque, les instructions du fabricant et la procédure du site.',
    }],
    '10.3.3': [diagram('410', 'transferts-convoyeurs', 'Déplacer ou orienter une unité entre convoyeurs',
      'La chaîne de transfert déplace une palette vers une voie parallèle. Un pousseur dévie un colis vers une autre voie. Une table tournante pivote la palette pour l’orienter vers la sortie choisie.')],
  },
}
