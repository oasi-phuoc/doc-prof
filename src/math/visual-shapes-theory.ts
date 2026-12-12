import type { MathTheoryLesson } from './theory-lessons'

export const visualShapesTheory = [
  {
    illustration: 'formes-objets-quotidiens',
    title: 'Reconnaître des formes dans les objets',
    goal: 'Je retrouve une figure plane en regardant le bord d’une partie de l’objet.',
    words: [
      ['Contour', 'Le bord que je peux suivre avec le doigt.'],
      ['Face', 'La partie de l’objet que je regarde. Ici, je regarde la face de devant.'],
    ],
    steps: [
      'Je choisis la partie de l’objet à observer. Pour le panneau, je regarde seulement la face rouge.',
      'Je suis le bord. Le cadran a un bord rond. Sur le tableau, je peux compter quatre côtés.',
      'Je compare le contour avec une figure simple.',
    ],
    example: 'Le cadran de l’horloge a la forme d’un cercle. Le panneau STOP a huit côtés. Son contour est un octogone.',
    visualAlt: 'Le cadran d’une horloge, la surface d’un tableau et la face d’un panneau STOP sont associés à leur silhouette.',
  },
  {
    illustration: 'formes-assembler-contours',
    title: 'Trouver une forme en assemblant des pièces',
    goal: 'Je suis le bord extérieur pour reconnaître la silhouette.',
    words: [
      ['Pièce', 'Une partie que je peux réunir avec une autre.'],
      ['Bord commun', 'Le bord par lequel deux pièces se touchent.'],
    ],
    steps: [
      'Je regarde les bords qui se touchent. Le bord commun se trouve à l’intérieur.',
      'Je suis seulement le contour extérieur. Deux segments alignés forment un seul côté.',
      'Je compte les côtés du contour pour reconnaître la figure.',
    ],
    example: 'Deux triangles peuvent former un carré, un rectangle ou un plus grand triangle. Le résultat dépend des pièces et de leur assemblage.',
    visualAlt: 'Trois paires de triangles forment un carré, un rectangle et un triangle.',
  },
] satisfies MathTheoryLesson[]
