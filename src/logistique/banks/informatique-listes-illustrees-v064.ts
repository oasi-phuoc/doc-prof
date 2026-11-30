import type { TheoryImageCell } from '@/francais/grammar-theory'
import type { LogistiqueUnit } from '../approved-banks'
import { addLogistiqueTheoryPhotoRows, type TheoryPhotoTable } from './module-photos'

function example(module: string, slug: string, caption: string, alt: string, description: string): TheoryImageCell {
  const scope = module === '805' || module === '807' ? 'cfc' : 'commun'
  return { src: `/assets/logistique/800/${module}/${scope}/log-${module}-${slug}-exemple-v001.webp`, caption, alt, description }
}

const assignment = example('804', 'devoir', 'Remettre un devoir', 'Les étapes montrent le devoir, le fichier joint et le statut remis.',
  'Vérifiez le statut après avoir envoyé le fichier.')
const desktop = example('804', 'outils-bureau', 'Repérer les outils du bureau', 'Quatre outils sont associés à leur rôle sur le poste.',
  'Utilisez la recherche, les fenêtres, l’explorateur et la zone de notification selon le besoin.')
const session = example('804', 'connexion', 'Ouvrir et quitter sa session', 'Les actions du début et de la fin de session sont séparées.',
  'Utilisez le compte attribué. Fermez la session à la fin sur un poste partagé.')
const characters = example('805', 'options-police', 'Comparer les réglages des caractères', 'Un mot illustre l’espacement, la couleur et des effets.',
  'Les options de police modifient la présentation des caractères.')
const media = example('805', 'types-illustrations', 'Choisir un type d’illustration', 'Des exemples distinguent image, forme, graphique et zone de texte.',
  'Choisissez un type d’objet adapté à ce que vous voulez montrer.')
const insert = example('805', 'inserer-image', 'Insérer et placer l’image', 'Un rapport comporte un emplacement illustré et une légende.',
  'Importez l’image, vérifiez son emplacement et ajoutez la légende si nécessaire.')
const borders = example('805', 'bordures', 'Ajouter une bordure', 'Deux zones montrent le texte avant et après ajout d’une bordure.',
  'Vérifiez le style et les côtés auxquels la bordure s’applique.')
const fills = example('805', 'trames-formats', 'Choisir un remplissage', 'Un tableau compare remplissage uni, trame à 25 % et texture.',
  'Choisissez une trame qui laisse le texte lisible.')
const width = example('805', 'taille-cellule', 'Régler la taille d’une cellule', 'Les mêmes données sont présentées avec deux largeurs de colonne.',
  'Ajustez la largeur ou la hauteur selon le contenu.')
const structure = example('805', 'modifier-tableau', 'Ajouter des lignes et colonnes', 'Une version du tableau comporte une ligne et une colonne supplémentaires.',
  'Sélectionnez l’emplacement avant d’insérer ou de supprimer.')
const style = example('805', 'style', 'Appliquer un style', 'Le même style est appliqué à deux titres.',
  'Placez le curseur dans le paragraphe et choisissez le style voulu.')
const createStyle = example('805', 'creer-style', 'Créer un style', 'Les étapes montrent le texte modèle, le nom du style et l’aperçu.',
  'Donnez un nom au style et vérifiez la mise en forme avant de valider.')
const contents = example('805', 'table-actions', 'Gérer la table des matières', 'Le visuel présente l’insertion, la mise à jour et la suppression.',
  'Après une modification, mettez à jour les pages ou la table entière selon le besoin.')
const source = example('805', 'source', 'Renseigner une source', 'Un formulaire d’exemple indique l’auteur, le titre et l’année.',
  'Rassemblez les renseignements avant d’insérer la citation.')
const video = example('807', 'video', 'Vérifier une vidéo', 'Un aperçu vidéo indique le démarrage à la demande.',
  'Testez la source et la lecture sur le poste de projection.')
const save = example('807', 'enregistrer', 'Conserver la présentation et sa copie vidéo', 'Un fichier PPTX et un fichier MP4 sont comparés.',
  'Gardez un fichier modifiable. Vérifiez le minutage, l’audio et la résolution pour la vidéo.')
const control = example('809', 'objectifs', 'Suivre les priorités du poste de contrôle', 'Le tableau réunit préparation, transport, départ, réception et cadence.',
  'Comparez l’activité réelle avec les priorités et le volume prévus.')

const modules: Record<string, { course: readonly TheoryPhotoTable[]; summary: readonly TheoryPhotoTable[] }> = {
  '804': {
    course: [
      ['Remettre un devoir', 'Envoyer et confirmer', assignment],
      ['4.1.1 Connexion', 'Se connecter et quitter son espace', session],
      ['4.2.8–4.2.12 Barre des tâches & outils', 'Choisir le bon outil', desktop],
    ],
    summary: [
      ['0.1 à 0.3 Accès, Teams et Microsoft 365', 'Envoyer et confirmer', assignment],
      ['4.1 à 4.7 Session et fichiers', 'Utiliser ses outils sur un poste partagé', session, desktop],
    ],
  },
  '805': {
    course: [
      ['5.2.3 Paramètres avancés', 'Régler l’apparence des lettres', characters],
      ['5.4 Illustrations', 'Choisir l’objet à insérer', media],
      ['Insérer des images', 'Vérifier l’image dans le rapport', insert],
      ['Comment ajouter des bordures', 'Encadrer la zone choisie', borders],
      ['Comment ajouter des trames', 'Comparer les fonds', fills],
      ['5.12.3 Changer la taille', 'Ajuster le tableau', width],
      ['5.12.4 Ajouter ou supprimer des lignes / colonnes', 'Modifier la grille', structure],
      ['5.12.7 Encadrer des cellules', 'Définir les contours', borders],
      ['5.13.3 Appliquer un style', 'Utiliser la galerie de styles', style],
      ['5.13.5 Créer un style', 'Préparer un style réutilisable', createStyle],
      ['5.14.2 Créer une table des matières à partir de la galerie', 'Choisir et insérer une table', contents],
      ['5.14.4 Mettre à jour la table des matières', 'Rafraîchir la table', contents],
      ['5.14.5 Supprimer une table des matières', 'Retirer la table du document', contents],
      ['Insérer des sources', 'Renseigner les éléments de la référence', source],
      ['5.15.3 Légendes et table des illustrations', 'Relier la légende à l’image', insert],
    ],
    summary: [
      ['5.1 à 5.3 Rédiger et organiser', 'Régler l’apparence des lettres', characters],
      ['5.4 Illustrations', 'Choisir et placer une illustration', media, insert],
      ['5.7 à 5.11 Styles, table et impression', 'Préparer les styles et leur répertoire', createStyle, contents],
      ['5.12 Tableaux', 'Régler la grille et ses contours', width, structure, borders],
      ['5.12 Tableaux', 'Choisir le fond', fills],
      ["5.15 Référencements — Référencer c'est quoi ?", 'Renseigner les éléments de la référence', source],
    ],
  },
  '807': {
    course: [
      ['7.9 Vidéo', 'Préparer et tester la lecture', video],
      ['7.18 Enregistrer', 'Enregistrer puis exporter', save],
    ],
    summary: [
      ['7.7 à 7.14 Illustrer et personnaliser', 'Préparer et tester la lecture', video],
      ['7.17 Diaporama', 'Enregistrer puis exporter', save],
    ],
  },
  '809': {
    course: [['9.2.1 Objectifs', 'Suivre les priorités en cours', control]],
    summary: [['9.2 Le poste de contrôle', 'Suivre les priorités en cours', control]],
  },
}

export function illustrateLogistiqueComputingLists(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const module = modules[unit.module]
    if (!module || unit.kind !== 'theorie') return unit
    return { ...unit, revision: `${unit.module}-v006`, blocks: addLogistiqueTheoryPhotoRows(unit.blocks, module.course),
      summaryBlocks: unit.summaryBlocks && addLogistiqueTheoryPhotoRows(unit.summaryBlocks, module.summary) }
  })
}
