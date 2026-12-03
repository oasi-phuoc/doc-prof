import { etapeEvaluee, questionEvaluee } from './ancienne-banque-formats'
import { selectionner } from './ancienne-banque-formats-v098'
import { activite, formats } from './ancienne-banque-formats-v116'

const dossier = '/assets/logistique/600/602/commun'
const image = (id: string) => `${dossier}/log-602-marque-${id}-schema-v116.webp`

const marques = [
  [975, 995, 'sec', 'Garder au sec', 'Parapluie ouvert sous la pluie', 'Protégez le colis de la pluie et de l’humidité.'],
  [976, 989, 'vertical', 'Ce côté vers le haut', 'Deux flèches verticales vers le haut', 'Placez les flèches vers le haut et gardez le colis droit.'],
  [977, 994, 'fragile', 'Fragile', 'Verre à pied', 'Manipulez avec précaution pour éviter les chocs.'],
  [979, 996, 'outil-pointu', 'Ne pas ouvrir avec un outil pointu', 'Lame d’un outil barrée', 'Utilisez un moyen d’ouverture adapté. Gardez la lame pointue à l’écart du contenu.'],
  [980, 997, 'chaleur', 'Protéger de la chaleur', 'Colis sous un toit, avec un soleil sur le côté', 'Éloignez le colis du soleil direct et des sources de chaleur.'],
  [981, 998, 'huit', 'Empilage limité à huit colis', 'Chiffre 8 au-dessus de deux barres horizontales', 'Empilez au maximum huit colis identiques, celui du bas compris.'],
  [982, 999, 'limite-masse', 'Limite de gerbage en masse', 'Poids au-dessus d’une flèche triangulaire pointant vers une ligne horizontale', 'Ne dépassez pas la masse autorisée au-dessus du colis.'],
  [983, 1000, 'centre', 'Centre de gravité', 'Cible circulaire parcourue par deux axes', 'Repérez le centre de gravité pour équilibrer la charge avant la manutention.'],
  [984, 1001, 'pince', 'Saisir ici avec la pince', 'Flèches qui pointent vers les deux côtés du colis', 'Positionnez la pince sur les faces indiquées.'],
  [985, 990, 'elingues', 'Élinguer ici', 'Plusieurs maillons de chaîne en diagonale', 'Placez les élingues aux points de levage indiqués.'],
  [986, 991, 'diable', 'Placer le diable de ce côté', 'Diable avec une roue et une bavette', 'Prenez la charge avec le diable depuis le côté repéré.'],
  [987, 992, 'diable-interdit', 'Ne pas prendre avec le diable de ce côté', 'Diable barré', 'N’abordez pas la charge avec un diable du côté marqué.'],
  [988, 993, 'pince-interdite', 'Ne pas pincer ici', 'Colis entre des flèches latérales barrées', 'Ne posez pas les pinces sur les faces marquées.'],
] as const

export const casMarquagesV116 = activite(975, '602', 'marquer-les-colis', 'Préparer les marquages d’expédition',
  'Vous préparez des colis qui demandent des précautions de manutention différentes. Dessinez chaque signe sur son carreau.',
  'Chaque colis a besoin d’un signe. Dessinez le bon signe dans son quadrillage.',
  ['Destination', 'Travail demandé'], [['Expédition', 'Préparer un marquage par consigne']],
  [selectionner('comprendre', 'Que signalent les marquages de manutention étudiés ici ?',
    'Pourquoi dessine-t-on ces signes sur les colis ?', 'Les précautions pour manipuler, transporter et stocker les colis.',
    ['Le prix de vente.', 'L’adresse du destinataire.']), ...marques.map(([, , id, sens, traits]) => ({
    ...etapeEvaluee('appliquer', `Dessinez le marquage « ${sens} ».`, `Dessinez le signe « ${sens} ».`, traits + '.', [1, 'les traits distinctifs du signe']),
    figure: { src: image('grille'), correctionSrc: image(id), alt: 'Quadrillage à compléter', caption: '' },
  }))])

export const marquagesV116 = marques.map(([, ref, id, titre, alt, reponse]) => questionEvaluee(formats.question(ref, '602',
  'Interprétez le marquage de manutention et indiquez la précaution correspondante.',
  'Regardez le signe. Que devez-vous faire avec le colis ?', `${titre}. ${reponse}`, {
    photoTask: { presentation: 'identifier-photo', lines: 2,
      image: { src: image(id), alt, caption: '', width: 100, placement: 'droite', visibility: 'both' } },
  }), 'appliquer', [1, 'la consigne de manutention exacte']))
