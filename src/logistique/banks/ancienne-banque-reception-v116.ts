import { questionEvaluee } from './ancienne-banque-formats'
import { enumerer, rediger, selectionner } from './ancienne-banque-formats-v098'
import { activite, formats, notions } from './ancienne-banque-formats-v116'

const vente = notions('201')
const expedier = notions('602')
const dommages = notions('307')

export const casBulletinV116 = activite(84, '304', 'papier-duplirex', 'Préparer le bulletin de livraison Duplirex',
  'Complétez le bulletin n° 0244053 pour une commande datée du 10 mars 2027. La livraison routière doit avoir lieu sept jours plus tard.',
  'Commande du 10 mars 2027. Le camion livre dans sept jours. Préparez le document n° 0244053.',
  ['Rubrique', 'Donnée de la commande'], [
    ['Client', '4677 · Papeterie Duplirex'], ['Facturation', 'Avenue des Bains 7, 1950 Sion'], ['Livraison', 'Place de la Gare 10, 3960 Sierre'],
  ], [
    enumerer('appliquer', 'Inscrivez la date de livraison, le mode d’expédition et les initiales de validation.',
      'Écrivez la date de livraison, le moyen de transport et vos initiales.', ['17 mars 2027', 'Camion', 'Initiales du préparateur'], { ordered: true }),
    rediger('appliquer', 3, 'Inscrivez la ligne des agrafeuses STRANLEY, réf. 3356, emballées à 15 unités dans un carton de 6 kg.',
      'Article 3356. Un carton pèse 6 kg et contient 15 agrafeuses. Écrivez la ligne du bulletin.',
      '3356 · Agrafeuses STRANLEY · 15 pièces · 1 carton · 6 kg.', [1, 'la référence et la quantité'], [1, 'le conditionnement et le poids']),
    rediger('appliquer', 3, 'Inscrivez la ligne des ciseaux TREX, réf. 9554. Deux palettes consignées avec cadres et couvercles contiennent 870 pièces au total et pèsent 450 kg ensemble.',
      'Article 9554. Deux palettes de ciseaux avec cadres et couvercles sont à échanger. Elles contiennent 870 ciseaux et pèsent 450 kg au total. Écrivez la ligne.',
      '9554 · Ciseaux TREX · 870 pièces · 2 palettes, cadres et couvercles échangeables · 450 kg.', [1, 'la référence et la quantité totale'], [1, 'les supports échangeables et le poids']),
    rediger('appliquer', 3, 'Inscrivez la ligne des cahiers MONECRITURE, réf. 5560. Deux cartons contiennent chacun 35 pièces et pèsent ensemble 27 kg.',
      'Article 5560. Il y a 35 cahiers dans chaque carton. Les deux cartons pèsent ensemble 27 kg. Écrivez la ligne.',
      '5560 · Cahiers MONECRITURE · 70 pièces · 2 cartons · 27 kg.', [1, 'la référence et la quantité totale'], [1, 'le nombre de cartons et le poids']),
    selectionner('appliquer', 'Quelle adresse doit figurer comme lieu de remise du chargement ?',
      'À quelle adresse le chauffeur remet-il la marchandise ?', 'Place de la Gare 10, 3960 Sierre.',
      ['Avenue des Bains 7, 1950 Sion.', 'L’adresse du bureau du chauffeur.']),
  ])

function identifier(ref: number, module: string, fichier: string, alt: string, reponse: string) {
  return questionEvaluee(formats.question(ref, module,
    'Identifiez l’accessoire visible et précisez son rôle dans le contrôle de l’expédition.',
    'Nommez l’objet. À quoi sert-il pendant le transport ?', reponse, {
      photoTask: { presentation: 'identifier-photo', lines: 2,
        image: { src: fichier, alt, caption: '', width: 140, placement: 'droite', visibility: 'both' } },
    }), 'appliquer', [1, 'l’identification de l’objet'], [1, 'la fonction correcte'])
}

export const receptionV116 = [
  expedier.expliquer(80, 'Un colis est manifestement insuffisamment protégé pour le transport. Le guichet peut-il demander son reconditionnement ? Justifiez.',
    'Le colis est mal emballé. Le guichet demande de refaire l’emballage. Pourquoi ?',
    'Le transporteur peut refuser un colis qui ne respecte pas les conditions d’emballage. Protéger le contenu et les autres envois permet de transporter le colis dans les conditions prévues.',
    'le respect des règles d’emballage du service', 'le risque de détérioration ou de blessure', 'appliquer'),
  dommages.expliquer(81, 'Sans autorisation, un conducteur laisse une palette de brochures à l’extérieur sans prévenir le destinataire. Elle est détériorée par la pluie. Appréciez la remise et indiquez qui avertir.',
    'Le conducteur laisse les brochures dehors sans accord. La pluie les abîme. Quel problème voyez-vous ? Qui doit traiter le dommage ?',
    'Le dépôt ne respecte pas les instructions de livraison. Constater le dommage et avertir l’entreprise de transport et le donneur d’ordre. La responsabilité se détermine selon le contrat, la période de garde et les faits établis.',
    'la remise non autorisée et l’exposition à la pluie', 'le signalement au transporteur ou donneur d’ordre', 'evaluer'),
  notions('407').expliquer(82, 'Un vélo est gardé en consigne. Quelle autorisation faut-il pour l’utiliser et que faire si elle manque ?',
    'Un client a laissé son vélo en consigne. Pouvez-vous l’emprunter ? Expliquez votre choix.',
    'Demander l’autorisation du propriétaire ou de la personne habilitée. Sans autorisation, laisser le vélo en consigne. Le restituer ensuite ne remplace pas l’accord.',
    'l’autorisation préalable du propriétaire ou du responsable habilité', 'le vélo reste en consigne en l’absence d’accord', 'appliquer'),
  vente.expliquer(83, 'Mia garde la chatte de sa collègue sans convention de transfert de propriété. L’animal met bas. Qui est propriétaire des chatons ?',
    'Mia garde la chatte d’une collègue. La chatte a quatre petits. À qui appartiennent-ils ? Pourquoi ?',
    'Ils appartiennent à la propriétaire de la chatte. Le fait de garder l’animal temporairement ne transfère pas la propriété à la gardienne.',
    'la propriétaire de la chatte', 'la garde ne transfère pas la propriété', 'appliquer'),
  identifier(119, '307', '/assets/logistique/300/307/commun/log-307-temoin-basculement-photo-v116.webp',
    'Boîtier autocollant rouge avec chambres transparentes et granules bleus.',
    'Un indicateur de basculement. Une trace visible indique que l’angle limite prévu par le fabricant a été dépassé.'),
  identifier(122, '307', '/assets/logistique/300/307/commun/log-307-temoin-choc-photo-v116.webp',
    'Témoin autocollant jaune et noir associé à des repères de couleurs.',
    'Un indicateur de choc. Le témoin réagit lorsque le seuil de choc prévu pour ce modèle est dépassé.'),
  identifier(124, '304', '/assets/logistique/300/304/commun/log-304-sceau-douanier-photo-v116.webp',
    'Plusieurs scellés métalliques de conteneur, à boulon ou à câble.',
    'Des scellés douaniers, notamment à boulon ou à câble. Il matérialise l’intégrité de la fermeture et son numéro permet d’identifier le scellement.'),
]
