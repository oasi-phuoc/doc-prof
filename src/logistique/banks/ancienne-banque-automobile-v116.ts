import { etapeCalcul, nombre } from './ancienne-banque-calculs-v101'
import { enumerer, rediger, selectionner } from './ancienne-banque-formats-v098'
import { activite, cfc, notions } from './ancienne-banque-formats-v116'

const temps = notions('308')
const illustration = '/assets/logistique/500/504/commun'

function duree(distance: number, vitesse: number) {
  return [`Convertir ${nombre(vitesse, 1)} km/h en m/s en divisant par 3,6. Temps = ${distance} ÷ (${nombre(vitesse, 1)} ÷ 3,6).`,
    `${nombre(distance * 3.6 / vitesse)} s.`] as const
}

function vitesse(distance: number, secondes: number) {
  return [`Vitesse = ${distance} ÷ ${secondes} en m/s, puis multiplier par 3,6.`, `${nombre(distance * 3.6 / secondes)} km/h.`] as const
}

export const cadencesV116 = [
  temps.calculer(2522, 'Le convoyeur avance à 1,1 km/h. Le poste accompagne le véhicule sur 9 m. Calculez la durée à 0,01 s près.',
    'La chaîne avance à 1,1 km/h. Le monteur la suit sur 9 m. Combien de secondes sont disponibles ?', ...duree(9, 1.1)),
  temps.calculer(2523, 'Le convoyeur avance à 0,7 km/h. Calculez la durée pour parcourir 12 m.',
    'La chaîne avance à 0,7 km/h sur 12 m. Combien de secondes faut-il ?', ...duree(12, 0.7)),
  temps.calculer(2524, 'Calculez la vitesse maximale du convoyeur pour 7 m en 1,4 min.',
    'Le poste mesure 7 m et le montage dure 1,4 minute. Calculez la vitesse maximum en km/h.', ...vitesse(7, 84)),
  temps.calculer(2525, 'Calculez la vitesse maximale du convoyeur pour 9 m en 1,1 min.',
    'Le poste mesure 9 m et le montage dure 1,1 minute. Calculez la vitesse maximum en km/h.', ...vitesse(9, 66)),
]

const kanban = enumerer('appliquer', 'Complétez dans l’ordre les étapes 2 à 6 de la boucle Kanban.',
  'Le premier bac est vide. Que se passe-t-il ensuite ? Notez cinq étapes dans l’ordre.',
  ['Retour du bac vide au fournisseur', 'Bac vide reçu comme commande', 'Remplissage du bac', 'Retour du bac plein à l’atelier', 'Consommation des pièces'],
  { ordered: true, note: '0,5 point par étape correctement placée' })

const phasesDeuxBacs = ([
  ['Le bac 1 est entamé au-dessus du bac 2 plein.', 'Prélevez les pièces dans le bac 1. Le bac 2 reste en réserve.'],
  ['Le bac 1 est vide. Une flèche montre qu’il est retiré.', 'Déclenchez le réapprovisionnement quand le bac 1 est vide.'],
  ['Le bac 2 contient encore des pièces.', 'Continuez le travail avec les pièces du bac 2 pendant le réapprovisionnement.'],
  ['Un bac plein arrive.', 'Réceptionnez et contrôlez le retour du bac 1 plein.'],
  ['Le bac 2 entamé se trouve au-dessus du bac 1 plein.', 'Gardez le bac 2 en service. Placez le bac 1 plein en réserve pour respecter le FIFO.'],
] as const).map(([alt, answer], index) => ({
  ...rediger('appliquer', 3, `Deux bacs, phase ${index + 1}. Décrivez l’action correspondant à cette étape.`,
    `Étape ${index + 1} du système à deux bacs. Regardez le dessin. Que faites-vous ?`,
    answer, [0.5, 'l’action de cette phase']),
  figure: { src: `${illustration}/log-504-deux-bacs-phase-${index + 1}-schema-v116.webp`,
    alt, caption: '' },
}))

export const casWallautoV116 = activite(2528, '505', 'organiser-ligne-electrique', 'Wallauto · Organiser la ligne de voitures électriques',
  'Wallauto prépare une ligne de montage. Pilotez la production, calculez les cadences puis organisez l’alimentation en pièces.',
  'Wallauto fabrique des voitures électriques. Préparez le travail et les livraisons de pièces sans arrêter la chaîne.',
  ['Modèle', 'Atelier'], [['TC-E1', 'Moteur électrique et batterie']], [
    rediger('comprendre', 2, 'Développez le sigle PCP et précisez ce qu’il permet de piloter.',
      'Qu’est-ce que la PCP ? Quels aspects de la fabrication permet-elle d’organiser ?',
      'Planification et contrôle de la production. Elle organise quantités, dates et capacités puis suit les résultats et les écarts.',
      [0.5, 'le sigle correct'], [0.5, 'la planification ou le suivi des résultats']),
    enumerer('comprendre', 'Nommez les activités à coordonner immédiatement en amont et en aval de la production.',
      'Quelle activité apporte les pièces ? Quelle activité prend les voitures prêtes ?', ['Approvisionnement', 'Distribution'], { ordered: true }),
    enumerer('creer', 'Proposez trois mesures contre les arrêts, ruptures ou attentes de la chaîne.',
      'Donnez trois actions pour éviter un manque de pièces ou un arrêt des postes.',
      ['Planifier les livraisons selon les besoins', 'Préparer les changements de série', 'Réduire trajets et temps d’attente'], { pointsParElement: 0.5 }),
    rediger('analyser', 3, 'Expliquez l’effet d’une hausse de la taille du lot sur la durée totale à cadence constante.',
      'On fabrique davantage de véhicules à la même vitesse. Qu’est-ce qui change pour le temps total ?',
      'La durée d’exécution totale augmente avec le nombre d’unités. Le temps de réglage peut être identique et se répartir sur davantage de véhicules.',
      [1, 'la durée totale augmente'], [1, 'la raison liée à la cadence ou au réglage']),
    rediger('comprendre', 2, 'Précisez le début et la fin de la durée de fabrication du véhicule.',
      'De quel moment à quel moment mesurez-vous la fabrication d’une voiture ?',
      'Elle commence à la première opération de fabrication et se termine quand les opérations prévues sont achevées.', [1, 'les deux bornes correctes']),
    enumerer('analyser', 'Donnez trois raisons de conserver une réserve compatible avec le plan de production.',
      'Pourquoi garder une réserve de pièces ? Donnez trois raisons.',
      ['Couvrir les retards fournisseurs', 'Absorber les variations de besoin', 'Éviter un arrêt pendant le réapprovisionnement']),
    etapeCalcul('Le convoyeur avance à 1,1 km/h. Calculez le temps de montage disponible sur un parcours de 20 m.',
      'La chaîne avance à 1,1 km/h. Le monteur dispose de 20 m. Combien de secondes a-t-il ?', ...duree(20, 1.1)),
    etapeCalcul('Le montage de la batterie dure 1,7 min. Le poste ne doit pas dépasser 10 m. Calculez la vitesse maximale.',
      'Le montage de la batterie dure 1,7 minute. Le poste mesure 10 m. Quelle est la vitesse maximum en km/h ?',
      '1,7 min = 102 s. Vitesse = 10 ÷ 102 × 3,6.', '0,35 km/h.'),
    rediger('comprendre', 2, 'Où le Kanban industriel s’est-il développé et dans quel but ?', 'Où est né le Kanban industriel ? Pourquoi l’utilisait-on ?',
      'Chez Toyota au Japon, pour déclencher les fabrications et réapprovisionnements à partir des consommations réelles.', [0.5, 'Toyota au Japon'], [0.5, 'le flux tiré par le besoin']),
    { ...kanban, figure: { src: `${illustration}/log-504-kanban-etapes-schema-v116.webp`,
      correctionSrc: `${illustration}/log-504-kanban-etapes-corrige-schema-v116.webp`, alt: 'Boucle de six étapes dont cinq repérées par un numéro.', caption: '', compact: 'a5' } },
    rediger('analyser', 3, 'Quelles données porte un signal Kanban et sur quelle information doit se déclencher la demande ?',
      'Que doit indiquer le signal de réapprovisionnement ? Quand l’envoyez-vous ?',
      'Il identifie notamment l’article et la quantité à fournir. On l’envoie à la suite de la consommation du poste aval.',
      [1, 'l’identification de l’article et de la quantité'], [1, 'la consommation réelle comme déclencheur']),
    rediger('comprendre', 2, 'Développez JIT et décrivez le principe pour les pièces de Wallauto.',
      'Que veut dire JIT ? Quand doivent arriver les pièces ?',
      'Just in Time, ou juste à temps. Les pièces arrivent en quantité adéquate quand l’atelier en a besoin.', [0.5, 'l’abréviation développée'], [0.5, 'le volume et le moment utiles']),
    rediger('appliquer', 3, 'Comment coordonner livraisons et production pour fiabiliser le JIT ?',
      'Qu’organisez-vous pour que les pièces arrivent au bon moment ?',
      'Communiquer un plan de besoins au fournisseur et synchroniser les arrivées avec les étapes de montage. Vérifier les retards et prévoir les actions en cas d’écart.',
      [1, 'la synchronisation du plan et des livraisons'], [1, 'le suivi de la fiabilité et des écarts']),
    enumerer('analyser', 'Citez deux avantages et deux limites du juste à temps chez Wallauto.',
      'Donnez deux avantages et deux risques si vous recevez les pièces au dernier moment.',
      ['Moins d’encours', 'Moins de place occupée', 'Pannes de production possibles si livraison tardive', 'Dépendance accrue au planning des fournisseurs'], { ordered: true }),
    enumerer('comprendre', 'Citez trois objectifs de la mise en œuvre du JIT.', 'Donnez trois résultats que Wallauto cherche avec le juste à temps.',
      ['Approvisionner au moment utile', 'Réduire le stock immobilisé', 'Limiter les coûts liés au stockage']),
    { ...rediger('appliquer', 3, 'Identifiez le système représenté et précisez quand s’effectue la commande.',
      'Regardez les deux bacs. Quelle méthode voyez-vous et quand commandez-vous des pièces ?',
      'Système à deux bacs. Quand le premier est vide, émettre le signal ou la commande et commencer à prélever dans le second.',
      [1, 'la méthode des deux bacs'], [1, 'le bac vide et le passage au second']),
      figure: { src: `${illustration}/log-504-deux-bacs-schema-v116.webp`, alt: 'Bac 1 entamé au-dessus du bac 2 plein.', caption: '' } },
    ...phasesDeuxBacs,
    selectionner('memoriser', 'Quel concept prévoit la détection et l’arrêt en cas d’anomalie ?',
      'Quel système arrête ou signale la chaîne quand une machine détecte un défaut ?', 'Jidoka.', ['Just-in-Sequence.', 'Stock de proximité.']),
    rediger('comprendre', 3, 'Que demande le Just-in-Sequence en plus d’une arrivée juste à temps ?',
      'Avec le JIS, les pièces arrivent à temps. Quel ordre de livraison faut-il aussi respecter ?',
      'Les pièces respectent l’ordre exact de leur utilisation sur la chaîne, par exemple les sièges livrés dans l’ordre des véhicules à équiper.',
      [1, 'les pièces dans la séquence de montage'], [1, 'un exemple cohérent']),
    rediger('appliquer', 3, 'Comment utiliser un repère de seuil pour déclencher une commande ?',
      'Un repère apparaît dans le bac pendant que vous prenez des pièces. Que faites-vous ?',
      'Envoyer la commande dès que le niveau atteint le repère. Utiliser la réserve restante pendant le délai de livraison.',
      [1, 'la commande au seuil'], [1, 'la réserve couvre le délai']),
    enumerer('comprendre', 'Citez trois données qui figurent sur un schéma de circulation du matériel.',
      'Que montre un schéma du déplacement des pièces ? Donnez trois exemples.',
      ['Trajet suivi', 'Postes et stocks desservis', 'Quantités ou fréquence de passage']),
  ], cfc)
