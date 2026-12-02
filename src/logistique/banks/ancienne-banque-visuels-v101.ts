import { questionEvaluee } from './ancienne-banque-formats'
import { enumerer, rediger, selectionner } from './ancienne-banque-formats-v098'
import { activite, formats } from './ancienne-banque-formats-v101'

function analyserPublicite(ref: number, accroche: string, alt: string, type: 'informative' | 'suggestive', reason: string) {
  const message = `Message « ${accroche} »`
  return questionEvaluee(formats.question(ref, '205',
    `${message}. Identifiez le type dominant et justifiez à partir du visuel et du message.`,
    `${message}. La publicité est-elle surtout informative ou suggestive ? Donnez un indice.`,
    `Publicité ${type}. ${reason}`, {
      photoTask: {
        presentation: 'decrire-photo', lines: 3,
        image: {
          src: `/assets/logistique/200/205/commun/log-205-campagne-${ref}-photo-v101.webp`,
          alt, caption: '', width: 140, placement: 'avant', visibility: 'both',
        },
      },
    }), 'analyser', [1, 'le type dominant'], [1, 'un indice pertinent dans le message ou dans la photo'])
}

export const publicitesV101 = [
  analyserPublicite(2243, 'Flacon de 250 mL. Recharge de 500 mL',
    'Un flacon vert et une recharge de la même couleur sont posés côte à côte.',
    'informative', 'Le message donne deux contenances vérifiables et identifie le type de conditionnement.'),
  analyserPublicite(2276, 'Un instant peut changer le trajet',
    'Le pare-brise d’une voiture arrêtée présente une fissure en étoile. La route est visible sur le côté.',
    'suggestive', 'L’image de la vitre abîmée suscite l’inquiétude pour sensibiliser au risque sur la route.'),
  analyserPublicite(2281, 'Retrouvez le goût du grand air',
    'Un sentier traverse des collines au-dessus d’une côte, dans la lumière du soir.',
    'suggestive', 'Le paysage et la lumière évoquent la liberté et l’évasion.'),
  analyserPublicite(2282, 'Emportez un souvenir du soir',
    'Un flacon rose repose près de pétales et d’un tissu. Des lumières sont floues à l’arrière-plan.',
    'suggestive', 'La scène évoque une ambiance et des émotions associées au parfum.'),
  analyserPublicite(2288, 'Faites une pause ensemble',
    'Deux personnes partagent un biscuit à une table autour de tasses.',
    'suggestive', 'La publicité associe le produit à un moment de convivialité.'),
  analyserPublicite(2292, 'Un peu de plaisir au quotidien',
    'Un flacon rose est posé près d’un évier. Une personne lave une assiette et des fleurs sont visibles.',
    'suggestive', 'La lumière et les fleurs créent une impression de fraîcheur et de plaisir.'),
  analyserPublicite(2294, 'Quelle forêt laisserons-nous demain ?',
    'Une vue aérienne montre une forêt dense à côté d’une zone dégagée.',
    'suggestive', 'Le contraste des paysages et la question veulent susciter une réaction face à la disparition des arbres.'),
  analyserPublicite(2309, 'Pot clair avec huile de palme. Pot vert sans huile de palme',
    'Deux pots de pâte à tartiner sont posés côte à côte. L’un a une étiquette claire et l’autre une étiquette verte.',
    'informative', 'Le message compare une caractéristique vérifiable de la composition des deux produits.'),
]

function figureClient(lettre: 'a' | 'b' | 'c', alt: string) {
  return {
    src: `/assets/logistique/200/208/commun/log-208-client-2290-${lettre}-photo-v101.webp`,
    alt, caption: '', compact: true as const,
  }
}

export const casIntentionsV101 = activite(2290, '208', 'observer-les-choix', 'Observer trois clients au magasin',
  'Observez les clients au rayon des cartons.',
  'Regardez les clients au rayon des cartons.',
  ['Rayon', 'Articles'], [['Emballage', 'Cartons']], [
    selectionner('comprendre', 'Quel article les clients trouvent-ils dans ce rayon ?',
      'Que vend-on dans ce rayon ?', 'Des cartons.', ['Des enveloppes.', 'Du ruban adhésif.']),
    {
      ...selectionner('appliquer', 'Quelle action voyez-vous ?', 'Photo A. Que fait la personne ?',
        'Elle paie par carte.', ['Elle compare des cartons.']),
      figure: figureClient('a', 'Une personne présente une carte au comptoir, avec un carton devant elle.'),
    },
    {
      ...selectionner('appliquer', 'Quel comportement est observable en B ?', 'Que fait la personne sur la photo B ?',
        'Elle compare deux cartons.', ['Elle a payé.', 'Elle quitte le magasin.']),
      figure: figureClient('b', 'Une personne regarde les deux cartons qu’elle tient devant un rayonnage.'),
    },
    {
      ...selectionner('appliquer', 'Quel fait pouvez-vous constater en C ?', 'Que voyez-vous sur la photo C ?',
        'Elle se dirige vers la sortie, les mains vides.', ['Elle demande un autre carton.', 'Elle règle à la caisse.']),
      figure: figureClient('c', 'Une personne aux mains vides marche vers une porte de sortie.'),
    },
    enumerer('analyser', 'Classez A, B et C du signal d’achat observable le plus faible au plus fort.',
      'Classez les photos de l’action la moins proche du paiement à la plus proche.', ['C', 'B', 'A'],
      { ordered: true, note: '0,5 point par lettre à sa place selon les actions observées' }),
  ])

export const casLettreV101 = activite(2202, '209', 'lettre-avaries-glass4u', 'Adresser une réclamation à Glass4u',
  'Chez INSTADECO, une livraison de vases arrive avec des cartons écrasés. Préparez une lettre à Glass4u.',
  'Des cartons de vases arrivent écrasés chez INSTADECO. Écrivez au fournisseur.',
  ['Fournisseur', 'Livraison fictive'], [['Glass4u · Mme Stella Larousse', 'BL G-2202']], [
    selectionner('appliquer', 'Quelle information permet au fournisseur de retrouver rapidement la livraison ?',
      'Quelle référence permet de retrouver cette livraison ?', 'Le numéro du bon de livraison.',
      ['La couleur du comptoir.', 'Le nom du magasin le plus proche.']),
    enumerer('appliquer', 'Dossier : 12 Sass Bosh Ø 10 cm, 7 ensembles Leonardo Milano, 8 Riota bleus. Relevez les trois articles avec leurs quantités.',
      'Dossier : 12 Sass Bosh Ø 10 cm, 7 ensembles Leonardo Milano, 8 Riota bleus. Reprenez les trois lignes avec les quantités.',
      ['12 vases cylindriques Sass Bosh, diamètre 10 cm', '7 ensembles Leonardo Milano', '8 vases bleus Riota'],
      { note: '0,5 point par article et quantité correctement associés' }),
    rediger('creer', 3, 'Rédigez l’objet et le constat. Précisez la référence et le dommage observé.',
      'Écrivez le titre et le début de la lettre. Dites quels articles sont abîmés et indiquez le numéro du bon.',
      'Objet – Avarie sur livraison G-2202. Madame Larousse, des cartons sont arrivés écrasés. Douze vases Sass Bosh, sept ensembles Leonardo Milano et huit vases Riota bleus sont endommagés.',
      [0.5, 'objet et bon de livraison'], [0.5, 'dommage observé'], [1, 'articles et quantités exacts']),
    rediger('creer', 3, 'Terminez la lettre avec une solution, une pièce justificative et une formule finale.',
      'Demandez une solution. Indiquez la preuve jointe. Terminez la lettre et signez.',
      'Merci de nous indiquer le délai de remplacement et la marche à suivre pour les articles endommagés. Les photos et le bon de livraison sont joints. Meilleures salutations, Réception INSTADECO.',
      [1, 'demande réalisable et précise'], [0.5, 'pièce justificative'], [0.5, 'salutation et signature']),
  ])
