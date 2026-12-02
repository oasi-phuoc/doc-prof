import type { LogistiqueDocumentQuestion } from '../tables'
import { etapeEvaluee, formatsBanqueHistorique, questionEvaluee } from './ancienne-banque-formats'
import { cas, enumerer, rediger, selectionner } from './ancienne-banque-formats-v098'

const carte = '/assets/logistique/600/610/commun/log-610-passages-douaniers-photo-v098.webp'
const passages = ['Bardonnex', 'Grand-Saint-Bernard', 'Gondo (Simplon)', 'Chiasso', 'Saint-Margrethen', 'Kreuzlingen', 'Bargen', 'Bâle']
const carteAlt = 'Carte schématique de la Suisse avec huit passages frontaliers numérotés et les pays voisins.'

const { question } = formatsBanqueHistorique('v098')

export const carteDouaniereV098 = questionEvaluee(question(1350, '606',
  'Identifiez les huit repères frontaliers.',
  'Nommez les passages de 1 à 8.',
  passages.join('\n'), {
    numberedAnswers: passages, orderedAnswers: true, shortAnswers: true,
    photoTask: { presentation: 'identifier-photo', lines: passages.length,
      image: { src: carte, alt: carteAlt, caption: '', width: 180, placement: 'avant', visibility: 'both' },
    },
  }), 'appliquer', [4, 'les bons repères, 0,5 point chacun'])

function dessiner(type: 'train-routier' | 'vehicule-articule', normal: string, falc: string, reponse: string,
  criteres: [string, string]): LogistiqueDocumentQuestion {
  const dossier = '/assets/logistique/600/610/commun/log-610-'
  return {
    ...etapeEvaluee('appliquer', normal, falc, reponse, [1, criteres[0]], [1, criteres[1]]),
    figure: {
      src: `${dossier}${type}-gabarit-schema-v098.webp`, correctionSrc: `${dossier}${type}-corrige-schema-v098.webp`,
      alt: 'Cadre de dessin avec une ligne de sol pour un attelage vu de côté.', caption: '',
    },
  }
}

function calculRplp(normal: string, falc: string, demarche: string, resultat: string): LogistiqueDocumentQuestion {
  return { ...etapeEvaluee('appliquer', normal, falc, resultat,
    [1, 'distance totale, multiplication du tarif et conversion'], [1, 'montant en francs arrondi au centime']),
    kind: 'calcul', calculation: demarche,
  }
}

export const casTraficCombineV098 = cas(1407, 'transport-combine-vers-les-alpes', '610',
  'Livraisons vers Verbier et Locarno',
  'Un magasin de sport organise deux livraisons. Vous préparez leur acheminement.',
  'Un magasin de sport attend deux livraisons. Vous préparez leurs trajets.',
  ['Origine', 'Destinations'], [['Union européenne', 'Verbier et Locarno']], [
    selectionner('appliquer', 'Quel point de passage professionnel vérifiez-vous avant d’entrer en Suisse ?',
      'Qu’est-ce que vous vérifiez avant de franchir la frontière ?',
      'Le passage douanier compétent.', ['Un arrêt de tram.', 'Un bureau de poste.']),
    {
      ...enumerer('appliquer', 'Identifiez les huit passages de la carte.',
        'Nommez les passages de 1 à 8.', passages,
        { ordered: true, columns: 2, note: '0,5 point par repère. Accepter Genève pour Bardonnex et Simplon pour Gondo.' }),
      figure: { src: carte, alt: carteAlt, caption: '', compact: true },
    },
    enumerer('appliquer', 'Outre le type et le nombre de wagons, citez trois données à transmettre à l’opérateur.',
      'Le nombre et le type de wagons sont connus. Quelles trois autres informations donnez-vous ?', [
        'Donneur d’ordre et chargeur', 'Gares de départ et d’arrivée', 'Date ou créneau de chargement',
      ], { note: '0,5 point par donnée pertinente. Accepter aussi les moyens de manutention.' }),
    rediger('appliquer', 3, 'Choisissez un wagon pour les palettes à destination de Verbier. Justifiez.',
      'Les cartons de Verbier craignent la pluie. Quel wagon choisissez-vous et pourquoi ?',
      'Un wagon couvert protège les palettes contre la pluie pendant le trajet.', [1, 'wagon couvert'], [1, 'protection des cartons contre la pluie']),
    rediger('appliquer', 3, 'Choisissez un wagon pour les profilés destinés à Locarno. Justifiez.',
      'Les pièces de Locarno sont longues et ne craignent pas la pluie. Quel wagon peut les porter ? Expliquez.',
      'Un wagon plat adapté à la longueur et aux charges. Les profilés résistent aux intempéries et doivent être arrimés selon les exigences.',
      [1, 'wagon plat adapté'], [1, 'longueur ou résistance aux intempéries avec arrimage']),
    enumerer('memoriser', 'Citez deux opérateurs de fret transalpin suisse autres que CFF Cargo International.',
      'Donnez deux autres entreprises qui font traverser les Alpes suisses aux marchandises par train.', ['BLS Cargo', 'DB Cargo']),
    enumerer('comprendre', 'Citez trois avantages possibles du rail sur le tronçon principal.',
      'Donnez trois avantages possibles du train sur la partie longue du trajet.', [
        'Capacité importante par convoi', 'Émissions potentiellement plus faibles', 'Moindre exposition aux embouteillages routiers',
      ]),
    enumerer('comprendre', 'Citez trois avantages possibles d’une solution routière pour la distribution.',
      'Donnez trois avantages possibles du camion pour la livraison.', [
        'Desserte porte à porte', 'Souplesse d’horaires', 'Moins de transbordements dans un trajet direct',
      ]),
    rediger('memoriser', 2, 'Développez l’acronyme NLFA.', 'Que veulent dire les lettres NLFA ?',
      'Nouvelle ligne ferroviaire à travers les Alpes.', [1, 'signification de NLFA']),
    rediger('comprendre', 3, 'Expliquez deux objectifs de la NLFA pour le corridor de fret.',
      'Pourquoi la Suisse a-t-elle construit ces tunnels de base ? Donnez deux raisons.',
      'Créer des liaisons ferroviaires à plus faible pente et mieux adaptées au fret. Faciliter le transfert de marchandises de la route vers le rail.',
      [1, 'amélioration du corridor ferroviaire'], [1, 'transfert de la route vers le rail']),
    enumerer('memoriser', 'Nommez les trois tunnels de base de la NLFA en service.',
      'Quels sont les trois tunnels de base de la NLFA ?', ['Lötschberg', 'Gothard', 'Ceneri']),
    enumerer('appliquer', 'La liaison prévue vers le Valais est interrompue. Nommez le tunnel de base de l’itinéraire par Berne et ses portails nord et sud.',
      'La ligne de Verbier est bloquée. Pour le trajet par Berne, donnez le nom du tunnel de base et les lieux des entrées nord et sud.',
      ['Lötschberg', 'Frutigen', 'Rarogne'], { ordered: true, note: '0,5 point par repère. Le tunnel de base est réservé au rail.' }),
    enumerer('appliquer', 'La liaison prévue vers Locarno est aussi interrompue. Nommez le tunnel de base de l’itinéraire par Uri et ses portails nord et sud.',
      'La ligne de Locarno est aussi bloquée. Pour le trajet par Uri, donnez le nom du tunnel de base et les lieux des entrées nord et sud.',
      ['Gothard', 'Erstfeld', 'Bodio'], { ordered: true, note: '0,5 point par repère. Le tunnel routier du Gothard est un ouvrage distinct.' }),
    dessiner('train-routier', 'Dessinez en vue latérale un train routier. Distinguez le camion porteur, la remorque et l’attelage.',
      'Dessinez un camion et sa remorque vus de côté. Montrez le lien qui les attache.',
      'Le camion porteur transporte une charge. Une remorque distincte est tirée par un timon et repose sur son propre train roulant.',
      ['camion porteur identifiable', 'remorque distincte reliée par un attelage']),
    dessiner('vehicule-articule', 'Dessinez le véhicule articulé. Faites apparaître le tracteur, la semi-remorque et la zone d’appui.',
      'Dessinez un tracteur avec une semi-remorque. Montrez où la semi-remorque repose sur le tracteur.',
      'Le tracteur porte l’avant de la semi-remorque sur la sellette. Des essieux soutiennent l’arrière de la semi-remorque.',
      ['tracteur et semi-remorque identifiables', 'appui de la semi-remorque sur la sellette']),
    selectionner('appliquer', 'Dans l’exemple de chaussée roulante, le camion entier voyage sur le train et le conducteur est à bord dans une voiture dédiée. Identifiez la formule.',
      'Le camion et son chauffeur voyagent avec le train. Comment s’appelle ce transport ?', 'Ferroutage accompagné',
      ['Transport combiné non accompagné', 'Train de voyageurs ordinaire']),
    selectionner('appliquer', 'Au terminal, seule la semi-remorque compatible voyage par rail et un autre tracteur la reprend à l’arrivée. Identifiez la formule.',
      'La semi-remorque prend le train seule. Un autre tracteur la récupère. Comment s’appelle ce transport ?', 'Transport combiné non accompagné',
      ['Ferroutage accompagné', 'Transport routier direct']),
    rediger('memoriser', 2, 'Indiquez les véhicules de fret concernés par la RPLP, hors exceptions.',
      'Quels véhicules de transport de marchandises paient normalement cette redevance ?', 'Les véhicules à moteur et les remorques concernés par le transport de choses, au-delà de 3,5 t de poids total autorisé.',
      [0.5, 'transport de marchandises'], [0.5, 'poids autorisé supérieur à 3,5 t']),
    rediger('memoriser', 2, 'Développez l’acronyme RPLP.', 'Que veulent dire les lettres RPLP ?',
      'Redevance sur le trafic des poids lourds liée aux prestations.', [1, 'signification de RPLP']),
    enumerer('memoriser', 'Citez les trois facteurs de calcul de la RPLP.', 'De quelles trois informations avez-vous besoin pour calculer la redevance ?',
      ['Distance sur le territoire douanier', 'Poids total déterminant', 'Tarif de la classe d’émission']),
    rediger('comprendre', 3, 'Expliquez deux objectifs de la RPLP mise en place en 2001.',
      'Pourquoi la Suisse a-t-elle introduit cette redevance ? Donnez deux raisons.',
      'Faire participer le trafic lourd aux coûts qu’il occasionne et favoriser le transfert du trafic de marchandises vers le rail.',
      [1, 'coûts du trafic lourd'], [1, 'transfert vers le rail']),
    calculRplp('Variante Verbier. Tronçons routiers de 306 et 266 km. Poids déterminant de 23 t. Tarif d’exercice de 2,24 ct. par tonne-km. Calculez la RPLP au centime.',
      'Pour Verbier, le camion roule 306 km à l’aller et 266 km au retour. Le poids retenu est de 23 tonnes. Le tarif d’exercice est de 2,24 centimes par tonne et par km. Quel est le total en francs ?',
      '306 + 266 = 572 km. 572 × 23 × 2,24 ÷ 100 = 294,6944 CHF.', 'CHF 294,69 au centime.'),
    calculRplp('Variante Locarno. Tronçons routiers de 291 et 401 km. Poids déterminant de 33 t. Tarif d’exercice de 1,87 ct. par tonne-km. Calculez la RPLP au centime.',
      'Pour Locarno, le camion roule 291 km à l’aller et 401 km au retour. Le poids retenu est de 33 tonnes. Le tarif d’exercice est de 1,87 centime par tonne et par km. Quel est le total en francs ?',
      '291 + 401 = 692 km. 692 × 33 × 1,87 ÷ 100 = 427,0332 CHF.', 'CHF 427,03 au centime.'),
    rediger('analyser', 3, 'Une palette chargée par l’expéditeur s’est déplacée chez le sous-traitant. Distinguez le contrôle de départ et la détermination de la responsabilité pour l’avarie.',
      'L’équipe du magasin a chargé une palette. Le chauffeur d’une autre entreprise l’a transportée. La palette arrive abîmée. Que devait vérifier le chauffeur ? Que faut-il examiner avant d’attribuer la responsabilité ?',
      'Le conducteur devait contrôler la sécurité et l’arrimage visibles avant le départ. Pour imputer l’avarie, examiner le contrat et les obligations de chargement, la prise en charge, les constats et la cause du déplacement.',
      [1, 'contrôle du chargement avant le départ'], [1, 'responsabilité appréciée selon obligations et cause de l’avarie']),
    enumerer('appliquer', 'Après l’avarie, citez trois contrôles de chargement à rappeler à l’équipe.',
      'Donnez trois contrôles à faire au prochain chargement.', ['Masse totale et charges par essieu', 'Répartition stable', 'Arrimage adapté à la charge']),
    selectionner('memoriser', 'Identifiez l’appareil qui enregistre vitesse, distance et temps de conduite.',
      'Quel appareil du camion garde ces informations ?', 'Tachygraphe', ['Wagon-mètre', 'Thermomètre']),
    rediger('comprendre', 3, 'Expliquez pourquoi les temps enregistrés par le tachygraphe contribuent à la sécurité routière.',
      'Pourquoi faut-il garder une trace des heures de conduite et de repos ?',
      'Le relevé permet de contrôler les temps de conduite et de repos. Le respect de ces limites réduit la fatigue et le risque d’accident.',
      [1, 'contrôle des temps'], [1, 'limite la fatigue ou améliore la sécurité']),
    enumerer('memoriser', 'Citez trois données enregistrées par le tachygraphe.', 'Donnez trois informations que l’appareil garde.',
      ['Vitesse', 'Distance parcourue', 'Temps de conduite et de repos']),
    enumerer('appliquer', 'Le magasin prépare ensuite une livraison en Italie. Citez deux franchissements routiers depuis le Valais.',
      'Pour aller du Valais en Italie par la route, donnez deux passages possibles.', ['Simplon', 'Grand-Saint-Bernard'],
      { note: '0,5 point par franchissement, sous réserve des conditions de circulation et du gabarit.' }),
  ])
