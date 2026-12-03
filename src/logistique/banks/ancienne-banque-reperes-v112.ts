import { deuxDiplomes, questionEvaluee } from './ancienne-banque-formats'
import { formatsEvalues } from './ancienne-banque-formats-evalues'

const { formats, notions } = formatsEvalues('v112')
const cfc = ['CFC'] as const
const pcp = notions('505', cfc)

const marquage = '/assets/logistique/600/602/commun'

function associer(ref: number, module: string, colonne: string, normal: string, falc: string,
  couples: [string, string][], approvedFor: readonly ('AFP' | 'CFC')[] = deuxDiplomes) {
  const tableau = formats.classement(ref, module, colonne, normal, falc, couples)
  return questionEvaluee({ ...tableau, approvedFor, answer: '' }, 'comprendre',
    [couples.length / 2, 'les associations exactes, 0,5 point chacune'])
}

export const historiqueV112 = [
  notions('306').definir(248, 'Dans quel pays le brevet de 1939 de Raymond et House pour une palette à deux faces a-t-il été délivré ?',
    'En 1939, Raymond et House ont obtenu un brevet pour une palette à deux faces. Dans quel pays ont-ils obtenu ce brevet ?',
    'Aux États-Unis.', 'le pays de délivrance du brevet'),
  notions('605').definir(256, 'Quel opérateur postal suisse désigne par RX la Rollbox destinée aux colis et aux envois encombrants ?',
    'Une entreprise suisse utilise un chariot à roulettes pour déplacer ses colis. Dans ses documents, ce chariot s’appelle « RX ». Quelle est cette entreprise ?',
    'La Poste suisse.', 'le nom de l’opérateur postal'),
  questionEvaluee(formats.question(986, '602',
    'Lisez la fiche de prise et dessinez le repère d’atelier qui indique où placer le diable.',
    'La fiche montre de quel côté prendre la caisse avec le diable. Lisez-la, puis dessinez le repère.',
    'Le côté de prise est à droite. Le dessin indique ce côté de la caisse. Si le côté est inaccessible, il faut le dégager ou suivre une méthode autorisée.',
    { table: {
      presentation: 'lire-document',
      title: 'Indiquer un côté de prise',
      headers: ['Côté gauche de la caisse', 'Côté droit de la caisse'],
      rows: [['Face fermée', 'Côté de prise au diable']],
      questions: [
        {
          prompt: 'Identifiez le côté de prise indiqué sur la fiche.',
          wording: { normal: 'Identifiez le côté de prise indiqué sur la fiche.', falc: 'De quel côté faut-il placer le diable ?' },
          answer: 'Du côté droit.',
        },
        {
          prompt: 'Dessinez la caisse, le diable et une flèche vers le côté de prise.',
          wording: {
            normal: 'Dessinez la caisse, le diable et une flèche vers le côté de prise.',
            falc: 'Dessinez la caisse et le diable du côté indiqué. Ajoutez une flèche vers la caisse.',
          },
          answer: 'Le diable est du côté droit. La flèche pointe vers ce côté de la caisse.',
          figure: {
            src: `${marquage}/log-602-cadre-marquage-schema-v111.webp`,
            correctionSrc: `${marquage}/log-602-diable-cote-schema-v112.webp`,
            alt: 'Cadre pour dessiner le repère de manutention.',
            caption: '',
            compact: true,
          },
        },
        {
          prompt: 'Que faites-vous si le côté prévu est inaccessible ?',
          wording: { normal: 'Que faites-vous si le côté prévu est inaccessible ?', falc: 'Un obstacle bloque l’accès à ce côté. Que faites-vous ?' },
          answer: 'Dégager l’accès si c’est autorisé ou demander une autre méthode validée.',
        },
      ],
    } }), 'appliquer', [1, 'l’identification du côté droit'], [1, 'un diable reconnaissable'],
  [1, 'la flèche et le côté indiqués sur le dessin'], [1, 'la solution sûre si l’accès est bloqué']),
  associer(2464, '204', 'Choix des clients',
    'Associez chaque sélection à sa méthode : aléatoire simple, systématique ou stratifiée.',
    'Nommez les trois méthodes. Choisissez parmi « aléatoire simple », « systématique » et « stratifiée ».', [
      ['Tirage au sort dans toute la liste', 'Aléatoire simple'],
      ['Départ au hasard, puis un nom sur dix', 'Systématique'],
      ['Tirage distinct dans chaque groupe', 'Stratifiée'],
    ]),
  notions('504', cfc).lister(2496, 'Citez trois éléments qui aident à organiser le flux des matières dans un atelier.',
    'Pour organiser les déplacements des pièces, qu’observez-vous sur le produit, les quantités et les étapes de travail ? Donnez trois éléments.',
    ['Nature et caractéristiques des pièces', 'Quantités à déplacer et fréquence', 'Ordre et emplacement des opérations'],
    { long: true, bloom: 'comprendre' }),
  pcp.expliquer(2514, 'À cadence et réglage identiques, expliquez l’effet d’un lot plus grand sur le délai de fin du lot et sur le temps de réglage par pièce.',
    'La machine fabrique le même nombre de pièces par minute. Le réglage dure autant pour les deux lots. Le grand lot finit-il plus tôt ou plus tard ? Que devient le temps de réglage par pièce ?',
    'Le lot finit plus tard, car la machine doit fabriquer plus de pièces. Le même temps de réglage se répartit sur davantage de pièces.',
    'durée totale du lot plus longue à cadence identique', 'temps de réglage par pièce plus faible', 'analyser'),
  pcp.lister(2530, 'Citez deux mesures que l’atelier peut planifier pour réduire les arrêts imprévus des machines.',
    'Une machine s’arrête régulièrement et la production prend du retard. Donnez deux actions à prévoir pour réduire le risque de panne.',
    ['Planifier l’entretien préventif selon les prescriptions', 'Suivre les signes anormaux et faire traiter les écarts avant une panne'],
    { long: true, bloom: 'appliquer' }),
  pcp.expliquer(2560, 'Expliquez comment préparer les ensembles adaptés à une variante de la série V à partir de l’ordre et des nomenclatures.',
    'La série V compte plusieurs modèles. Pour une commande, vous devez préparer les bons ensembles. Que vérifiez-vous sur l’ordre et sur la liste des pièces ?',
    'Identifier la variante et la version sur l’ordre de fabrication. Ouvrir la nomenclature correspondante, puis préparer les sous-ensembles avec les bonnes références et quantités.',
    'variante et version identifiées sur l’ordre', 'sélection des ensembles et quantités dans la nomenclature adaptée', 'appliquer'),
  associer(2611, '506', 'Besoin de l’entreprise',
    'Associez les besoins aux normes ISO 9001, 14001, 22000, 28000, 45001 et 50001.',
    'Pour chaque besoin, choisissez un numéro de norme ISO : 9001, 14001, 22000, 28000, 45001 ou 50001.', [
      ['Qualité et satisfaction du client', 'ISO 9001'],
      ['Effets sur l’environnement', 'ISO 14001'],
      ['Sécurité des aliments', 'ISO 22000'],
      ['Sûreté de la chaîne d’approvisionnement', 'ISO 28000'],
      ['Santé et sécurité au travail', 'ISO 45001'],
      ['Performance énergétique', 'ISO 50001'],
    ], cfc),
]
