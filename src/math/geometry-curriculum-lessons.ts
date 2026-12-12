import { areaHalfCells, cubeLayers, figureContours, measureWithTwoUnits, planScale, readProtractor, reduceOnGrid, sharedPerimeter } from './geometry-curriculum-practice'
import type { MathTheoryGeometryGuide, MathTheoryLesson } from './theory-lessons'

type Content = {
  title: string
  goal: string
  words: MathTheoryLesson['words']
  steps: string[]
  recall: string
  context: string
  examples: readonly [string, string, string][]
  visualAlt: string
  studyDiagram?: MathTheoryLesson['studyDiagram']
  illustration?: string
}

function lesson({ recall, context, examples, ...part }: Content): MathTheoryLesson & { geometry: MathTheoryGeometryGuide } {
  return {
    ...part,
    example: '',
    geometry: {
      objectives: [part.goal], recall, context,
      examples: examples.map(([label, text, calculation]) => ({ label, text, calculation })),
    },
  }
}

export const geometryCurriculumLessons = {
  'formes-contours': lesson({
    title: 'Reconnaître un contour et un polygone',
    goal: 'Je distingue un contour fermé, une ligne ouverte et un polygone.',
    words: [['Contour', 'Bord d’une figure.'], ['Côté', 'Segment qui forme une partie du contour d’un polygone.'], ['Sommet', 'Point où deux côtés se rejoignent.']],
    steps: ['Suivez le tracé avec le doigt. Une ligne est fermée quand on revient au départ, sans interrompre le tracé.', 'Regardez le bord. Pour reconnaître un polygone, vérifiez qu’il est fermé et composé de segments.', 'Comptez les côtés pour nommer la famille du polygone. Un triangle a trois côtés. Un quadrilatère en a quatre.'],
    recall: 'Un segment est droit et relie deux points.',
    context: 'On compare quatre tracés sur une feuille.',
    examples: [['Ligne ouverte', 'Le tracé C a deux extrémités séparées.', 'C est une ligne ouverte.'], ['Polygones', 'A et D ont un contour fermé formé uniquement de segments.', 'A est un triangle. D est un pentagone.']],
    studyDiagram: figureContours(['triangle', 'cercle', 'ouvert', 'pentagone']),
    visualAlt: 'A : triangle. B : cercle. C : ligne brisée ouverte. D : pentagone.',
  }),
  'formes-carres': lesson({
    title: 'Construire des figures sur un quadrillage',
    goal: 'Je me sers des carreaux pour trouver les sommets et terminer une figure.',
    words: [['Nœud du quadrillage', 'Point de croisement de deux lignes du quadrillage.'], ['Carré', 'Quadrilatère qui a quatre côtés égaux et quatre angles droits.']],
    steps: ['Repérez les sommets et les côtés déjà tracés.', 'Comptez les carreaux sur un côté horizontal ou vertical. Pour un côté oblique, comptez le déplacement horizontal et le déplacement vertical.', 'Pour compléter un carré, gardez des côtés égaux. Vérifiez un angle droit avec une équerre ou en faisant un quart de tour avec le déplacement.'],
    recall: 'Les lignes du quadrillage se coupent à angle droit.',
    context: 'On complète des motifs à partir de sommets donnés.',
    examples: [['Carré droit', 'Un côté horizontal mesure 3 carreaux.', 'Le côté voisin monte de 3 carreaux.'], ['Carré tourné', 'Un côté va de 2 carreaux à droite et 1 carreau en haut.', 'Après un quart de tour, le suivant peut aller 1 carreau à gauche et 2 en haut.']],
    illustration: 'figures-copier-theorie',
    visualAlt: 'Une figure tracée et sa reproduction sur quadrillage à partir des déplacements.',
  }),
  'grandeurs-distance': lesson({
    title: 'Comparer des longueurs et des distances',
    goal: 'Je compare les longueurs à partir du même repère ou avec la même unité.',
    words: [['Longueur', 'Mesure d’un objet ou d’une ligne.'], ['Distance', 'Longueur en ligne droite entre deux points.'], ['Étalon', 'Longueur de référence utilisée plusieurs fois.']],
    steps: [
      'Pour comparer deux objets, j’aligne leurs extrémités d’un côté. Je regarde lequel dépasse.',
      'Pour trouver l’objet le plus proche, je mesure en ligne droite depuis le même point.',
      'Pour mesurer un trajet qui tourne, je mesure chaque partie.',
      'J’écris toutes les longueurs dans la même unité. J’additionne les parties de chaque trajet.',
    ],
    recall: 'Le segment qui relie deux points donne le chemin le plus court entre eux.',
    context: 'À la pétanque, la boule qui est la plus près du cochonnet remporte le point.',
    examples: [['Deux boules', 'La boule A est à 22 cm du cochonnet. La boule B est à 18 cm.', '18 cm < 22 cm. B est la plus proche.'], ['Deux trajets', 'Sur le plan, A mesure 4 + 3 = 7 cm et B mesure 2 + 3 + 4 = 9 cm.', 'A est plus court de 2 cm.']],
    illustration: 'grandeurs-distance',
    visualAlt: 'Deux lignes brisées de 7 cm et 9 cm en tout.',
  }),
  'grandeurs-etalon': lesson({
    title: 'Mesurer une longueur avec un étalon',
    goal: 'Je reporte la même unité et j’explique pourquoi une mesure dépend de l’unité.',
    words: [['Mesure', 'Nombre accompagné d’une unité.'], ['Unité', 'Longueur choisie comme référence, par exemple un centimètre.']],
    steps: ['Je pose la bande unité au début du segment.', 'Je marque la place de son autre bord.', 'Je déplace la bande. Je recommence à la marque.', 'Je compte les bandes. Une bande plus petite se reporte plus de fois.'],
    recall: 'La longueur de l’objet reste la même si on change d’unité.',
    context: 'Une même bande est mesurée avec deux unités de taille différente.',
    examples: [['Petite unité', 'Sept petites unités ne couvrent pas toute la longueur.', 'Il en faut 8.'], ['Grande unité', 'Une grande unité mesure autant que deux petites unités.', '8 ÷ 2 = 4 grandes unités.']],
    studyDiagram: measureWithTwoUnits(4, 2),
    visualAlt: 'Le même segment est couvert par huit petites unités ou quatre grandes unités.',
  }),
  'grandeurs-regle': lesson({
    title: 'Lire une règle et tracer à la bonne longueur',
    goal: 'Je trouve la longueur d’un segment en centimètres et en millimètres.',
    words: [['Graduation', 'Trait qui repère une valeur sur la règle.'], ['Millimètre (mm)', 'Dixième de centimètre.'], ['Centimètre (cm)', 'Longueur de dix millimètres.']],
    steps: [
      'Je place la règle le long du segment.',
      'Quand je peux, je place le zéro sous le premier point. Je lis la longueur sous le deuxième point.',
      'Si je commence après 0, je lis les deux graduations. Je retire la plus petite de la plus grande.',
      'Pour tracer 4 cm, je marque un point à 0 et un autre à 4 cm. Je relie les deux points.',
    ],
    recall: 'Entre 0 et 1 cm, il y a dix intervalles de 1 mm.',
    context: 'On veut couper une bande à la bonne longueur, même avec une règle dont le bord est abîmé.',
    examples: [['Départ à zéro', 'L’extrémité tombe trois petits traits après le 5.', '5 cm et 3 mm = 53 mm.'], ['Départ décalé', 'Une extrémité est sur 2 cm et l’autre sur 7,5 cm.', '7,5 cm − 2 cm = 5,5 cm.']],
    illustration: 'grandeurs-regle',
    visualAlt: 'Sur la règle graduée, le segment part de 2 cm et arrive à 7,5 cm.',
  }),
  'grandeurs-contenance': lesson({
    title: 'Comparer des quantités de liquide',
    goal: 'Je compare les quantités de liquide en choisissant un verre gradué ou des récipients identiques.',
    words: [['Contenance', 'Quantité maximale qu’un récipient peut contenir.'], ['Millilitre (mL)', 'Unité de contenance. Un litre vaut mille millilitres.'], ['Niveau', 'Hauteur de la surface du liquide.']],
    steps: [
      'Dans des récipients identiques, je compare la hauteur du liquide.',
      'Pour des récipients différents, je verse le liquide dans un verre doseur posé à plat.',
      'Je mets mes yeux à la hauteur du liquide.',
      'Entre 200 et 300 mL, je compte 2 espaces. Chaque espace vaut 50 mL.',
      'Le liquide atteint le trait entre 200 et 300 mL. Je lis 250 mL.',
    ],
    recall: 'Un verre haut et étroit peut contenir moins d’eau qu’un verre bas et large.',
    context: 'On compare le liquide versé dans plusieurs récipients.',
    examples: [['Deux verres identiques', 'L’eau monte plus haut dans A que dans B.', 'A contient plus d’eau.'], ['De la place dans le verre', 'Un verre de 400 mL contient déjà 250 mL.', 'Je peux ajouter 400 − 250 = 150 mL.']],
    illustration: 'grandeurs-contenance',
    visualAlt: 'Le liquide atteint le trait entre 200 mL et 300 mL sur le verre doseur.',
  }),
  'grandeurs-superposition': lesson({
    title: 'Comparer des figures par superposition',
    goal: 'Je reconnais deux figures qui ont les mêmes dimensions.',
    words: [['Superposer', 'Placer une figure exactement sur une autre.'], ['Papier calque', 'Papier transparent pour reproduire et déplacer un tracé.']],
    steps: [
      'Je décalque la première figure. Je choisis un coin comme repère.',
      'Je fais glisser le calque pour aligner ce coin avec celui de la deuxième figure.',
      'Si besoin, je tourne ou je retourne le calque.',
      'Je regarde tous les bords. S’ils se recouvrent exactement, les figures sont superposables.',
    ],
    recall: 'En tournant une figure, ses longueurs et ses angles restent les mêmes.',
    context: 'On vérifie si deux pièces découpées ont exactement la même forme.',
    examples: [['Figure tournée', 'Tout le bord coïncide après avoir tourné le calque.', 'Les figures sont superposables.'], ['Figure agrandie', 'Un côté mesure 3 cm sur A et le côté correspondant mesure 6 cm sur B.', 'Les longueurs diffèrent. Les figures ne se superposent pas.']],
    illustration: 'grandeurs-superposition',
    visualAlt: 'Deux rectangles de même taille, avec un quart de tour entre les deux.',
  }),
  'proprietes-rapporteur': lesson({
    title: 'Mesurer un angle avec le rapporteur',
    goal: 'Je choisis la bonne graduation du rapporteur et je lis l’angle en degrés.',
    words: [['Rapporteur', 'Instrument gradué pour mesurer les angles.'], ['Sommet', 'Point de départ commun des deux côtés.'], ['Degré (°)', 'Unité de mesure d’un angle.']],
    steps: ['Placez le centre du rapporteur sur le sommet de l’angle.', 'Alignez un côté de l’angle avec la ligne 0° du rapporteur.', 'Suivez la série de graduations qui commence à 0° sur ce côté. Lisez le nombre que traverse le second côté.'],
    recall: 'Un angle droit mesure 90°. Un angle plat mesure 180°.',
    context: 'Les deux séries de nombres du rapporteur permettent de mesurer depuis la droite ou depuis la gauche.',
    examples: [['Départ à droite', 'Le côté monte jusqu’à 60° en partant du zéro de droite, comme sur le dessin.', '60° < 90°. L’angle est aigu.'], ['Départ à gauche', 'En partant du zéro de gauche, la lecture donne 120°.', '120° > 90°. L’angle est obtus.']],
    studyDiagram: readProtractor(60, true),
    visualAlt: 'Un rapporteur mesure un angle de 60 degrés à partir du zéro de droite.',
  }),
  'conversions-echelle': lesson({
    title: 'Passer du plan à la distance réelle',
    goal: 'Je calcule une longueur sur un plan ou dans la réalité à partir de l’échelle.',
    words: [['Échelle', 'Correspondance entre une longueur du plan et la distance réelle.'], ['Distance réelle', 'Longueur mesurée sur le terrain.']],
    steps: ['Lisez la correspondance écrite sur le plan. Ici, un centimètre représente 25 mètres.', 'Pour aller du plan au terrain, multipliez le nombre de centimètres par la distance représentée par 1 cm.', 'Pour aller du terrain au plan, divisez la distance réelle par la distance représentée par 1 cm. Vérifiez les unités avant de calculer.'],
    recall: 'L’échelle est la même dans toutes les directions du plan.',
    context: 'Le plan d’un parc indique les distances de A à B et de B à C en centimètres.',
    examples: [['Du plan au terrain', 'Sur le plan, A et B sont à 3 cm.', '3 × 25 m = 75 m.'], ['Du terrain au plan', 'Une allée mesure 100 m sur le terrain.', '100 ÷ 25 = 4. Elle mesure 4 cm sur le plan.']],
    studyDiagram: planScale(25, 3, 2),
    visualAlt: 'Sur un plan à 25 m par centimètre, AB mesure 3 cm et BC 2 cm.',
  }),
  'perimetres-partage': lesson({
    title: 'Suivre le contour extérieur de plusieurs figures',
    goal: 'Je calcule le périmètre d’une figure composée en repérant les bords communs.',
    words: [['Contour extérieur', 'Bord qui sépare la figure de ce qui l’entoure.'], ['Côté commun', 'Bord partagé par deux parties de la figure.']],
    steps: ['Repérez les deux parties et la limite qui les sépare.', 'Suivez le bord extérieur jusqu’au point de départ. Laissez de côté la séparation intérieure.', 'Additionnez les longueurs du bord. Si vous partez de la somme des deux périmètres, retirez deux fois la longueur commune.'],
    recall: 'Le périmètre s’exprime en unités de longueur.',
    context: 'Deux enclos rectangulaires ont une séparation commune de 5 m. Ils mesurent 8 m et 12 m de large.',
    examples: [['Un seul tour', 'Après le retrait de la séparation, le rectangle mesure 20 m sur 5 m.', '2 × (20 + 5) = 50 m.'], ['Avec les deux périmètres', 'Les tours séparés mesurent 26 m et 34 m.', '26 + 34 − 2 × 5 = 50 m.']],
    studyDiagram: sharedPerimeter(8, 12, 5),
    visualAlt: 'Deux rectangles de 8 m et 12 m de large partagent un côté de 5 m.',
  }),
  'aires-demi-carreaux': lesson({
    title: 'Compter des carreaux entiers et des moitiés',
    goal: 'Je trouve l’aire d’une figure qui couvre des carreaux en entier ou en partie.',
    words: [['Unité d’aire', 'Surface choisie pour compter. Ici, un carreau vaut 1 cm².'], ['Demi-carreau', 'Moitié d’un carreau.']],
    steps: ['Comptez les carreaux entièrement coloriés.', 'Repérez les carreaux dont une diagonale sépare deux moitiés. Regroupez les demi-carreaux par deux.', 'Additionnez les carreaux entiers et les moitiés. Gardez un demi-carreau si le nombre de moitiés est impair.'],
    recall: 'Deux demi-carreaux forment l’équivalent d’un carreau entier.',
    context: 'Le bord du triangle traverse quatre carreaux exactement par leur diagonale.',
    examples: [['Avec quatre moitiés', 'Le dessin couvre 6 carreaux entiers et 4 demi-carreaux.', '6 + 4 ÷ 2 = 8 cm².'], ['Avec trois moitiés', 'Une autre figure couvre 5 carreaux entiers et 3 demi-carreaux.', '5 + 3 ÷ 2 = 6,5 cm².']],
    studyDiagram: areaHalfCells(4, false),
    visualAlt: 'Triangle composé de six carreaux entiers et quatre demi-carreaux.',
  }),
  'volumes-couches': lesson({
    title: 'Décomposer un solide en couches',
    goal: 'Je retrouve le volume d’une construction dont les couches contiennent des nombres de cubes différents.',
    words: [['Couche', 'Ensemble des cubes posés à la même hauteur.'], ['Pile', 'Cubes placés les uns au-dessus des autres.'], ['Centimètre cube', 'Volume d’un cube de 1 cm de côté.']],
    steps: ['Observez chaque couche séparément, de bas en haut.', 'Comptez les cases occupées dans chaque couche, y compris celles des cubes cachés sur la vue du solide.', 'Additionnez les nombres obtenus. Multipliez par le volume d’un cube si ce volume diffère de 1 cm³.'],
    recall: 'On peut multiplier par le nombre de couches lorsqu’elles contiennent toutes le même nombre de cubes.',
    context: 'Une construction comporte trois couches dont les cases colorées représentent des cubes.',
    examples: [['Couches différentes', 'Les couches ont 12, 8 et 3 cubes de 1 cm³.', '12 + 8 + 3 = 23 cm³.'], ['Couches identiques', 'Deux couches ont chacune 15 cubes de 1 cm³.', '2 × 15 = 30 cm³.']],
    studyDiagram: cubeLayers(3, 8, 3),
    visualAlt: 'Trois couches de 12, 8 et 3 cubes, de la couche du bas à celle du haut.',
  }),
  'transformations-reduction': lesson({
    title: 'Réduire une figure en gardant sa forme',
    goal: 'Je divise toutes les longueurs par le même nombre.',
    words: [['Réduction', 'Copie plus petite d’une figure qui conserve sa forme et ses angles.'], ['Sommet correspondant', 'Sommet de la copie qui occupe la même place dans le contour.']],
    steps: ['Repérez un sommet de départ et choisissez le nombre par lequel toutes les longueurs seront divisées.', 'Pour chaque sommet, divisez le déplacement horizontal et le déplacement vertical par ce même nombre.', 'Reliez les sommets dans le même ordre. Vérifiez que les angles et les directions des côtés sont conservés.'],
    recall: 'Une réduction de moitié divise les longueurs par deux.',
    context: 'On recopie un motif pour une étiquette deux fois moins large et deux fois moins haute.',
    examples: [['Côté du haut', 'Le bord mesure 4 carreaux avant la réduction de moitié.', '4 ÷ 2 = 2 carreaux.'], ['Déplacement oblique', 'Le sommet est 2 carreaux à gauche et 2 carreaux plus bas.', 'Je vais 1 carreau à gauche et 1 carreau plus bas.']],
    studyDiagram: reduceOnGrid(2, 1),
    visualAlt: 'Une figure et sa réduction de moitié sur deux quadrillages identiques.',
  }),
} satisfies Record<string, MathTheoryLesson & { geometry: MathTheoryGeometryGuide }>
