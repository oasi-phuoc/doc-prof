import type { MathTheoryLesson } from '@/math/theory-lessons'

export const douleursTheory: Readonly<Partial<Record<string, MathTheoryLesson[]>>> = {
  'douleurs-theorie-a1': [
    {
      title: 'Blessures et douleurs',
      heading: 'Où avez-vous mal ?',
      goal: 'Je nomme la partie du corps qui me fait mal.',
      illustration: '/lib/images/sante/anatomie/douleur-genou.webp',
      visualAlt: 'Une personne assise pose sa main sur son genou.',
      example: '« J’ai mal au genou. »',
      steps: [
        'Je commence par « J’ai mal ».',
        'Je cherche le nom de la partie du corps.',
        'Je choisis l’article contracté selon le genre et le nombre du nom.',
      ],
      words: [
        ['au + masculin singulier', 'le genou → J’ai mal au genou.', 'given'],
        ['à la + féminin singulier', 'la tête → J’ai mal à la tête.', 'given'],
        ['à l’ + voyelle ou h muet au singulier', 'l’épaule → J’ai mal à l’épaule.', 'given'],
        ['aux + pluriel', 'les dents → J’ai mal aux dents.', 'given'],
      ],
    },
  ],
  'douleurs-theorie-a2': [
    {
      title: 'Raconter une chute',
      heading: 'Que s’est-il passé, où et quand ?',
      goal: 'Je raconte l’événement dans l’ordre.',
      illustration: '/lib/images/sante/po/a1/ss-po-douleurs-02-02.webp',
      visualAlt: 'Dans un parc, un jeune montre sa cheville à une passante.',
      example: '« Vers neuf heures, j’ai glissé dans le parc. J’ai mal à la cheville. »',
      steps: [
        'Je dis « J’ai glissé » ou « Je suis tombé(e) ».',
        'J’indique le lieu et l’heure.',
        'Je nomme la partie du corps et je précise le côté.',
      ],
      words: [
        ['Glisser', 'Mon pied glisse sur un sol mouillé.'],
        ['Vers', '« Vers neuf heures » indique une heure approximative.'],
        ['La cheville', 'La cheville relie le pied à la jambe.'],
      ],
    },
    {
      title: 'Préciser depuis quand j’ai mal',
      heading: 'Quand la douleur a-t-elle commencé ?',
      goal: 'Je dis depuis quand la douleur est là.',
      illustration: '/lib/images/vocabulaire/corps/poignet.webp',
      visualAlt: 'Un doigt montre le poignet, entre la main et l’avant-bras.',
      example: '« J’ai mal au poignet droit depuis ce matin. »',
      steps: [
        'Je nomme la partie du corps et le côté.',
        'Je me rappelle le début de la douleur.',
        'J’ajoute « depuis » et le moment ou la durée.',
        'Je m’entraîne avec le genou et « depuis hier ».',
      ],
      words: [
        ['Le poignet', 'Le poignet relie la main à l’avant-bras.'],
        ['Depuis ce matin', 'La douleur a commencé ce matin. Elle est encore là.'],
        ['Depuis dix minutes', 'Dix minutes se sont écoulées depuis le début.'],
      ],
    },
  ],
}
