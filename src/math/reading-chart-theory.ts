import { changeChart, drawChart, groupedChart, pieChart, scaleChart } from './reading-chart-practice'
import type { MathTheoryLesson } from './theory-lessons'

const lessons = [
  {
    illustration: 'graphiques-axes-theorie',
    title: 'Lire le titre, les axes et les graduations',
    goal: 'Je lis une valeur précise et je note son unité.',
    words: [
      ['Axe horizontal', 'La ligne du bas. Elle peut indiquer une catégorie, une date ou un nombre.'],
      ['Axe vertical', 'La ligne de gauche. Elle indique ici le nombre de livres.'],
      ['Pas', 'La différence entre deux graduations voisines.'],
    ],
    steps: [
      'Je lis le titre, puis le nom et l’unité des axes.',
      'Entre 10 et 20, je compte cinq petits intervalles. Chaque intervalle vaut (20 − 10) ÷ 5 = 2 livres.',
      'Je trouve le jour en bas. Je suis sa barre jusqu’au sommet, puis je lis la valeur à gauche.',
    ],
    example: 'Le jeudi, la barre atteint 28. La bibliothèque a prêté 28 livres ce jour-là.',
    visualAlt: 'Quatre barres montrent les livres prêtés du lundi au vendredi.',
    chart: { ...scaleChart([16, 22, 28, 34], 10), questions: [] },
  },
  {
    illustration: 'graphiques-barres-theorie',
    title: 'Comparer des barres et calculer',
    goal: 'Je calcule un total, un écart ou une moyenne à partir de valeurs lues.',
    words: [
      ['Légende', 'Elle associe chaque série à une couleur ou à un motif.'],
      ['Série', 'Un ensemble de valeurs qui correspondent à la même chose.'],
    ],
    steps: [
      'Pour avril, je lis 12 en dessin et 18 en musique. J’additionne pour trouver le total.',
      'Je soustrais la plus petite valeur de la plus grande pour trouver leur écart.',
      'Pour une moyenne, j’additionne toutes les valeurs de la série, puis je divise par leur nombre.',
    ],
    example: 'Total en avril : 12 + 18 = 30 inscriptions.\nÉcart en avril : 18 − 12 = 6 inscriptions.\nMoyenne en dessin : (8 + 12 + 16 + 20) ÷ 4 = 14 inscriptions par mois.',
    visualAlt: 'Deux barres par mois comparent les inscriptions en dessin et en musique.',
    chart: { ...groupedChart([8, 12, 16, 20], [10, 18, 12, 16]), questions: [] },
  },
  {
    illustration: 'graphiques-courbe-theorie',
    title: 'Lire une courbe et mesurer une variation',
    goal: 'Je lis la valeur à un instant donné et je calcule sa variation.',
    words: [
      ['Relevé', 'Une mesure faite à un instant précis.'],
      ['Variation', 'La valeur d’arrivée moins la valeur de départ.'],
    ],
    steps: [
      'Je pars de l’heure sur l’axe du bas, je monte jusqu’au point, puis je lis la valeur sur l’axe vertical.',
      'De gauche à droite, la courbe monte, descend ou reste horizontale. Je précise les deux heures qui délimitent le passage.',
      'Je soustrais le départ de l’arrivée. Un résultat positif indique une hausse, un résultat négatif une baisse.',
    ],
    example: 'De 10 h à 12 h : 17 − 13 = +4 °C, soit une hausse de 4 °C.\nDe 14 h à 16 h : 15 − 17 = −2 °C, soit une baisse de 2 °C.',
    visualAlt: 'De 8 h à 16 h, la température passe par 14, 13, 17, 17 et 15 degrés.',
    chart: { ...changeChart([14, 13, 17, 17, 15], 12), questions: [] },
  },
  {
    illustration: 'graphiques-secteurs-theorie',
    title: 'Lire un diagramme circulaire',
    goal: 'Je relie chaque secteur à une part du total, à un pourcentage et à un angle.',
    words: [
      ['Secteur', 'Un morceau du disque. Il représente une partie du total.'],
      ['Disque entier', 'Toutes les parts réunies, soit 100 % ou 360°.'],
    ],
    steps: [
      'Je repère le secteur dans la légende et je lis son pourcentage.',
      'Pour retrouver un secteur manquant, je soustrais la somme des autres pourcentages de 100 %.',
      'Pour retrouver une quantité, je multiplie le total par le pourcentage divisé par 100. Pour retrouver l’angle, je fais le même calcul avec 360°.',
    ],
    example: 'Lecture : 100 % − (20 % + 25 % + 45 %) = 10 %.\nSur 80 personnes, 10 % représentent 80 × 10 ÷ 100 = 8 personnes. L’angle du secteur vaut 360° × 10 ÷ 100 = 36°.',
    visualAlt: 'Quatre secteurs représentent la lecture, les jeux, le dessin et la musique.',
    chart: { ...pieChart([10, 20, 25, 45], 80, 0), questions: [] },
  },
  {
    illustration: 'graphiques-construction-theorie',
    title: 'Construire un graphique à partir d’un tableau',
    goal: 'Je choisis une représentation et je place les valeurs du tableau.',
    words: [
      ['Diagramme en bâtons', 'Pour comparer des catégories. Les bâtons ont la même largeur et partent de zéro.'],
      ['Courbe', 'Pour suivre une évolution. Je place les points dans l’ordre des valeurs de l’axe horizontal.'],
    ],
    steps: [
      'J’écris un titre et le nom des axes avec leur unité.',
      'Je choisis une échelle qui permet de représenter la plus grande valeur. Je garde le même écart entre les graduations de chaque axe.',
      'Je reporte les données. Je trace un bâton par catégorie ou je place les points puis je les relie pour suivre l’évolution.',
    ],
    example: 'À 12 h, la cuve contient 13 L. Je place le point au-dessus de 12 h et à la hauteur de 13 L.',
    visualAlt: 'Une courbe à construire à l’aide d’un tableau de cinq mesures.',
    chart: { ...drawChart([7, 10, 13, 16, 19], true), questions: [] },
    showChartSolution: true,
  },
] satisfies MathTheoryLesson[]

const [introduction, ...continuation] = lessons
export const readingChartTheory = { ...introduction!, continuation }
