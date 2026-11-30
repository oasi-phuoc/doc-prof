import type { ModulePhotoSet } from './module-photos'

export const digitalWorkPhotos: readonly ModulePhotoSet[] = [
  {
    module: '802', scope: 'commun', glossaryRevision: '802-glossaire-illustre-v009',
    photos: {
      'track-trace': ['Track & Trace', 'Un écran de suivi montre les étapes enregistrées pour un envoi.', 'Le suivi donne le dernier événement connu et l’historique des étapes.'],
      quittance: ['Quittance', 'Une personne reçoit un justificatif après le dépôt d’un colis.', 'La quittance permet d’attester le dépôt ou la remise selon le service.'],
      tournee: ['Tournée', 'Le conducteur compare les arrêts de la tournée près du véhicule.', 'Classez les arrêts et tenez compte des contraintes de transport.'],
      'point-passage': ['Point de passage', 'Un colis est identifié à l’entrée d’un dépôt de transport.', 'L’enregistrement permet de savoir que l’envoi est passé par cette étape.'],
    },
    course: [
      ['2.2 Track and Trace', 'Enregistrer et lire le suivi', 'track-trace', 'point-passage'],
      ["2.2.1 Suivi d'un colis postal (ex. Poste Suisse)", 'Garder le justificatif', 'quittance'],
      ['2.3.1 Principe des tournées', 'Organiser les arrêts', 'tournee'],
    ],
    summary: [
      ['2.2 Track and Trace', 'Enregistrer et lire le suivi', 'track-trace', 'point-passage', 'quittance'],
      ['2.3 Planification du transport', 'Organiser les arrêts', 'tournee'],
    ],
  },
  {
    module: '803', scope: 'commun', glossaryRevision: '803-glossaire-illustre-v009',
    photos: {
      crm: ['CRM', 'Une personne consulte l’historique des échanges avec un client.', 'Le CRM aide à suivre la relation avec les clients.'],
      'gestion-materiel': ['Gestion de matériel', 'Deux personnes comparent les emplacements et les quantités reçues.', 'La gestion de matériel organise les entrées, les stocks et les mouvements.'],
      mouvement: ['Mouvement', 'Une personne transfère un bac entre deux positions de stockage.', 'Enregistrez le mouvement pour garder le stock à jour.'],
      creancier: ['Créancier', 'Une personne vérifie la facture d’un fournisseur à payer.', 'Le créancier est la personne ou l’entreprise à laquelle une somme est due.'],
      'controle-gestion': ['Contrôle de gestion', 'Deux personnes comparent ce qui était prévu et ce qui a été réalisé.', 'Analysez les écarts pour prendre une décision.'],
      edi: ['EDI', 'Le même dossier d’ordre est transmis entre deux postes.', 'L’EDI échange des documents selon un format structuré entre systèmes.'],
    },
    course: [
      ['3.2 CRM (Customer Relationship Management)', 'Suivre la relation avec les clients', 'crm'],
      ['3.8.1 Comptabilité', 'Identifier à qui verser un montant', 'creancier'],
      ['3.8.2 Controlling', 'Comprendre un écart de résultat', 'controle-gestion'],
      ['3.9 Gestion de matériel (GM)', 'Suivre les stocks et leurs mouvements', 'gestion-materiel', 'mouvement'],
      ['3.9.2 E-Commerce (WebEDI)', 'Échanger un document structuré', 'edi'],
    ],
    summary: [
      ['3.2 à 3.4 Relation client, vente et RH', 'Suivre la relation avec les clients', 'crm'],
      ['3.8 à 3.9 Finances et matériel', 'Suivre les créanciers et les écarts', 'creancier', 'controle-gestion'],
      ['3.8 à 3.9 Finances et matériel', 'Suivre les stocks et échanger les données', 'gestion-materiel', 'mouvement', 'edi'],
    ],
  },
  {
    module: '804', scope: 'commun', theoryRevision: '804-v005', glossaryRevision: '804-glossaire-illustre-v007',
    photos: {
      ent: ['ENT', 'Une personne ouvre un espace à partir duquel elle accède aux services de son établissement.', 'L’environnement numérique regroupe les accès dont elle a besoin.'],
      'compte-institutionnel': ['Compte institutionnel', 'Une personne reçoit les informations pour utiliser son compte de formation.', 'Le compte est géré par l’établissement. Gardez vos identifiants personnels.'],
      session: ['Session', 'Un poste indique qu’une session de travail est ouverte.', 'Fermez la session après avoir terminé sur un poste partagé.'],
      teams: ['Teams', 'Des collègues travaillent ensemble et utilisent des espaces séparés selon le sujet.', 'Retrouvez les conversations et fichiers dans l’équipe et le canal prévus.'],
      onedrive: ['OneDrive', 'Des fichiers de travail sont consultés sur deux appareils.', 'Le service permet de stocker, synchroniser et partager selon les droits.'],
      outlook: ['Outlook', 'Un poste permet de consulter les messages et le calendrier.', 'Vérifiez le destinataire, les pièces jointes et la date des rendez-vous.'],
      synchronisation: ['Synchronisation', 'Le même document de travail est visible sur deux appareils.', 'Une modification peut se transmettre aux emplacements pris en charge.'],
      'droit-modification': ['Droit de modification', 'Deux possibilités de partage distinguent la lecture et la modification.', 'Donnez le droit de modifier seulement aux personnes qui en ont besoin.'],
      licence: ['Licence', 'Une personne examine les conditions d’usage d’une image avant de la reprendre.', 'La licence indique ce qui est autorisé et dans quelles conditions.'],
      plagiat: ['Plagiat', 'Une personne consulte le document qui lui sert de source pendant la rédaction.', 'Indiquez les sources et respectez les conditions de réutilisation.'],
      'format-regional': ['Format régional', 'Les repères jour, mois et année sont présentés dans deux ordres.', 'Vérifiez les conventions avant de lire ou saisir les données.'],
    },
    course: [
      ["0.1 Utilisation — accéder à l'ENT", 'Accéder aux services avec son compte', 'ent', 'compte-institutionnel'],
      ['0.2 Utilisation — Teams', 'Retrouver son équipe et les ressources', 'teams'],
      ['0.4 Utilisation — OneDrive', 'Conserver les fichiers sur les appareils autorisés', 'onedrive', 'synchronisation'],
      ['Partager et restaurer', 'Choisir le droit d’accès', 'droit-modification'],
      ['0.5 Utilisation — Outlook', 'Consulter messages et rendez-vous', 'outlook'],
      ['4.1.1 Connexion', 'Ouvrir et fermer sa session', 'session'],
      ['4.3 Nombres et dates (pays)', 'Repérer la convention d’affichage', 'format-regional'],
      ["4.8 Droit d'auteur et licences", 'Vérifier l’usage autorisé et indiquer la source', 'licence', 'plagiat'],
    ],
    summary: [
      ['0.1 à 0.3 Accès, Teams et Microsoft 365', 'Accéder à l’espace de travail', 'ent', 'compte-institutionnel', 'teams'],
      ['0.4 Utilisation — OneDrive', 'Conserver et partager les fichiers', 'onedrive', 'synchronisation', 'droit-modification'],
      ['0.5 Utilisation — Outlook', 'Consulter messages et rendez-vous', 'outlook'],
      ['4.1 à 4.7 Session et fichiers', 'Ouvrir la session et lire les données', 'session', 'format-regional'],
      ["4.8 Droit d'auteur et licences", 'Vérifier l’usage autorisé et indiquer la source', 'licence', 'plagiat'],
    ],
  },
  {
    module: '809', scope: 'commun', theoryRevision: '809-v005', glossaryRevision: '809-glossaire-illustre-v009',
    photos: {
      wms: ['WMS', 'La personne au poste de contrôle consulte une quantité et son emplacement.', 'Le logiciel aide à coordonner les opérations de l’entrepôt.'],
      'file-attente': ["File d'attente", 'Les bacs attendent le contrôle dans un ordre visible.', 'Les tâches peuvent aussi attendre dans le système.'],
      'mode-degrade': ['Mode dégradé', 'Le contrôle autorisé est noté sur papier pendant une panne du poste.', 'Appliquez la procédure prévue et gardez une trace des opérations.'],
      escalade: ['Escalade', 'Une personne transmet un incident à la personne responsable.', 'Précisez les faits et les actions déjà faites.'],
    },
    course: [
      ['9.2.1 Objectifs', 'Suivre les opérations et leur attente', 'wms', 'file-attente'],
      ['9.2.2 Rôle', 'Appliquer la procédure et transmettre un incident', 'mode-degrade', 'escalade'],
    ],
    summary: [
      ['9.2 Le poste de contrôle', 'Suivre les opérations et leur attente', 'wms', 'file-attente'],
      ['9.2.2 Rôle', 'Appliquer la procédure et transmettre un incident', 'mode-degrade', 'escalade'],
    ],
  },
]
