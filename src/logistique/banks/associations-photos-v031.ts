import type { LogistiqueUnit } from '../approved-banks'
import { logistiqueVisualAnswers, type LogistiqueVisualExercise, type LogistiqueVisualPresentation } from '../visual-exercises'
import type { LogistiqueWording } from '../wording'

type Photo = readonly [file: string, target: string, description: string]

function exercise(
  id: string, module: string, theorySection: string, presentation: LogistiqueVisualPresentation,
  wording: LogistiqueWording, labels: Readonly<Record<string, string>>, sources: readonly Photo[],
): LogistiqueUnit {
  const visualExercise: LogistiqueVisualExercise = {
    presentation,
    photos: sources.map(([file, target, alt]) => ({
      src: `/assets/logistique/${module[0]}00/${module}/commun/log-${module}-${file}.webp`, target, alt,
    })),
    targets: Object.entries(labels).map(([id, text]) => ({ id, text })),
  }
  return {
    id: `log-${module}-photos-v031-${id}`, module, revision: 'associations-photos-v031',
    kind: 'verification', approvedFor: ['CFC', 'AFP'], theorySection, visualExercise, wording,
    prompt: wording.normal, answer: logistiqueVisualAnswers(visualExercise),
  }
}

export const logistiqueVisualExercises = [
  exercise('supports', '306', '6.6 Supports de charge spéciaux', 'associer-photos-termes', {
    normal: 'Reliez chaque photo au nom du support de charge. Vous pouvez inscrire la lettre à côté de la photo.',
    falc: 'Regardez chaque support de charge.\nÉcrivez la lettre du bon nom.',
  }, {
    varitainer: 'Varitainer (palette-réservoir)',
    grillage: 'Cadre grillagé',
    futs: 'Palette à fûts',
  }, [
    ['varitainer-photo-v011', 'varitainer', 'Une cuve translucide est entourée d’une cage métallique.'],
    ['cadre-grillage-photo-v011', 'grillage', 'Une paroi en treillis repose sur une base en bois.'],
    ['palette-futs-photo-v011', 'futs', 'Deux récipients cylindriques fermés reposent sur des berceaux.'],
  ]),
  exercise('fonctions', '306', '6.6 Supports de charge spéciaux', 'associer-photos-definitions', {
    normal: 'Associez chaque contenant à sa fonction. Inscrivez la lettre correspondante.',
    falc: 'Observez la forme de chaque contenant.\nÉcrivez la lettre de sa fonction.',
  }, {
    aerer: 'Aérer les produits dans la caisse.',
    retenir: 'Retenir les petites pièces en vrac.',
    emboiter: 'Emboîter les supports vides pour les empiler.',
  }, [
    ['claire-voie-photo-v011', 'aerer', 'Les lattes d’une caisse en bois sont espacées.'],
    ['box-palette-photo-v011', 'retenir', 'Des petites pièces occupent un bac en métal aux côtés pleins.'],
    ['inka-photo-v011', 'emboiter', 'Deux supports moulés ont des pieds coniques.'],
  ]),
  exercise('direct', '403', '3.3 à 3.5 Rayonnages à palettes et drive-in', 'associer-photos-termes', {
    normal: 'Observez les lisses, les rails et les accès aux travées. Associez chaque photo au type de rayonnage.',
    falc: 'Regardez les rails et les accès.\nÉcrivez la lettre du bon rayonnage.',
  }, {
    palettier: 'Rayonnage à palettes',
    drivein: 'Drive-in à une entrée',
    double: 'Drive-in à double entrée',
  }, [
    ['rayonnage-palettes-photo-v011', 'palettier', 'Les charges sont visibles de face sur les niveaux.'],
    ['drivein-photo-v003', 'drivein', 'Les rails longent une travée chargée et fermée au fond.'],
    ['drive-through-photo-v011', 'double', 'Une ouverture et une allée sont visibles au fond de la travée.'],
  ]),
  exercise('sol', '403', '3.1 Stockage au sol et 3.3 Rayonnage à palettes', 'classer-photos', {
    normal: 'Classez chaque photo selon le support des palettes. Une catégorie peut convenir à plusieurs photos.',
    falc: 'Où reposent les palettes ?\nNotez la lettre. Elle peut servir plusieurs fois.',
  }, {
    sol: 'Stockage au sol',
    rayonnage: 'Stockage sur rayonnage',
  }, [
    ['bloc-plat-photo-v011', 'sol', 'Les charges forment un bloc compact sur une seule couche.'],
    ['rangees-photo-v011', 'sol', 'Des charges sont alignées de part et d’autre d’une allée.'],
    ['rayonnage-palettes-photo-v011', 'rayonnage', 'Des lisses métalliques portent les charges à différents niveaux.'],
  ]),
  exercise('circulation', '403', '3.10 à 3.12 Systèmes de stockage et de prélèvement', 'associer-photos-definitions', {
    normal: 'Associez chaque installation au mouvement qui amène ou déplace la marchandise.',
    falc: 'Regardez ce qui bouge.\nÉcrivez la lettre du bon mouvement.',
  }, {
    carrousel: 'Amener les bacs au poste en les faisant tourner.',
    suspendu: 'Faire avancer les vêtements accrochés sur un rail.',
    navette: 'Déplacer les palettes avec un engin sur rails dans la travée.',
  }, [
    ['carrousel-horizontal-photo-v011', 'carrousel', 'Des colonnes de bacs sont visibles derrière un guichet.'],
    ['suspendu-dynamique-photo-v011', 'suspendu', 'Des vêtements emballés pendent au-dessus du sol.'],
    ['navette-photo-v011', 'navette', 'Un petit engin se trouve à l’entrée d’une travée métallique.'],
  ]),
  exercise('protection', '404', '4.1 Entrepôts ouverts, couverts, fermés', 'associer-photos-termes', {
    normal: 'Identifiez chaque lieu de stockage en observant le toit et les parois.',
    falc: 'Observez le toit et les côtés.\nÉcrivez la lettre du bon nom.',
  }, {
    ouvert: 'Stockage à ciel ouvert',
    abri: 'Entrepôt couvert, semi-ouvert',
    ferme: 'Entrepôt fermé',
  }, [
    ['a-ciel-ouvert-photo-v011', 'ouvert', 'Des caisses et bacs sont disposés sur une aire extérieure.'],
    ['abri-photo-v011', 'abri', 'Des palettes sont placées sous une toiture à côtés ouverts.'],
    ['entrepot-ferme-photo-v011', 'ferme', 'Les marchandises se trouvent dans un bâtiment aux parois continues.'],
  ]),
  exercise('engins', '409', '9.2 Types d’engins au sol', 'associer-photos-definitions', {
    normal: 'Associez chaque engin de manutention à l’usage que sa forme lui permet.',
    falc: 'À quoi sert chaque engin ?\nÉcrivez la lettre de son usage.',
  }, {
    transpalette: 'Déplacer une palette près du sol.',
    gerbeur: 'Lever une palette pour la superposer à une autre.',
    tracteur: 'Tirer plusieurs chariots roulants.',
  }, [
    ['transpalette-photo-v002', 'transpalette', 'Engin compact à timon dont les fourches sont près du sol.'],
    ['gerbeur-photo-v002', 'gerbeur', 'Engin à timon muni d’un mât vertical.'],
    ['tracteur-photo-v003', 'tracteur', 'Petit véhicule auquel plusieurs chariots sont reliés.'],
  ]),
  exercise('cerclage', '603', '3.1 Choisir le bon feuillard', 'classer-photos', {
    normal: 'Classez les photos selon qu’elles montrent un essai en atelier ou le maintien d’une charge.',
    falc: 'Chaque photo montre un essai ou une charge.\nÉcrivez la lettre du bon groupe.',
  }, {
    essai: 'Essai sur un échantillon de bande',
    charge: 'Maintien d’une charge pour son transport',
  }, [
    ['allongement-photo-v010', 'essai', 'Une règle mesure la distance entre deux repères sur une bande.'],
    ['force-de-rupture-photo-v010', 'essai', 'Un morceau de bande se trouve dans un banc protégé.'],
    ['feuillard-photo-v003', 'charge', 'Une bande serrée entoure une pile de cartons et passe sur une cornière.'],
  ]),
] as const
