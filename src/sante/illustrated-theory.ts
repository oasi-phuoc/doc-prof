import { exampleItemText, type GrammarTheoryBlock, type TheoryImageCell } from '@/francais/grammar-theory'
import type { MathTheoryLesson } from '@/math/theory-lessons'
import { santeTheory } from './content'
import { douleursTheory } from './douleurs-theory'
import type { SanteActivity } from './types'

export const santeIllustratedActivities: SanteActivity[] = [
  { id: 'corps-gestes-theorie-a1', topic: 'corps', label: 'Théorie — Les parties du corps', level: 'A1' },
  { id: 'visage-theorie-a1', topic: 'visage', label: 'Théorie — Les parties du visage', level: 'A1' },
  { id: 'organes-theorie-a2', topic: 'organes', label: 'Théorie — Les organes et les tissus', level: 'A2' },
]

const health = '/lib/images/sante'
const anatomy = `${health}/anatomie`

const anatomyLessons: Partial<Record<string, MathTheoryLesson[]>> = {
  'visage-theorie-a1': [
    {
      title: 'Les parties du visage',
      heading: 'Que puis-je montrer sur mon visage ?',
      goal: 'Je reconnais et je nomme les parties du visage.',
      illustration: `${anatomy}/visage-jeune.webp`,
      visualAlt: 'Visage d’une jeune personne vu de face.',
      example: 'Je montre mon nez. Je montre ensuite ma joue droite.',
      steps: [
        'Je regarde le haut du visage. Le front est au-dessus des yeux.',
        'Je repère le nez entre les yeux. Les joues sont à gauche et à droite du nez.',
        'Je repère la bouche sous le nez. Le menton est sous la bouche.',
        'Je repère les oreilles sur les côtés de la tête.',
      ],
      words: [
        ['Le front', 'La partie du visage au-dessus des sourcils.'],
        ['Un œil, les yeux', 'Les yeux servent à voir.'],
        ['Le nez', 'Le nez sert à sentir les odeurs.'],
        ['La joue', 'Une partie du visage sur le côté du nez et de la bouche.'],
        ['Le menton', 'La partie du visage sous la bouche.'],
      ],
    },
    {
      title: 'Le visage en action',
      heading: 'Que font les yeux, la bouche et les oreilles ?',
      goal: 'Je relie une action à une partie du visage.',
      illustration: `${anatomy}/texte/visage-miroir.webp`,
      visualAlt: 'Une jeune personne regarde son visage dans un miroir.',
      example: 'Je regarde dans le miroir avec mes yeux.',
      steps: [
        'Je regarde avec les yeux. Les paupières ferment les yeux.',
        'J’écoute avec les oreilles. Je sens une odeur avec le nez.',
        'Je parle avec la bouche. Les lèvres s’ouvrent et se ferment.',
        'Je mords avec les dents. Je goûte avec la langue.',
      ],
      words: [
        ['Une paupière', 'La peau qui couvre mon œil quand je le ferme.'],
        ['Les lèvres', 'Le bord de ma bouche.'],
        ['Les dents', 'Elles servent à mordre et à mâcher.'],
        ['La langue', 'Elle m’aide à goûter et à parler.'],
      ],
    },
  ],
  'organes-theorie-a2': [
    {
      title: 'Le cœur et le sang',
      heading: 'Comment le sang circule-t-il ?',
      goal: 'Je comprends le rôle du cœur et de ses tissus.',
      illustration: `${anatomy}/texte/coeur-cours.webp`,
      visualAlt: 'Le cœur et les vaisseaux sanguins sont représentés sur une illustration anatomique.',
      example: 'Le cœur pousse le sang dans les vaisseaux.',
      steps: [
        'Le cœur est un organe. Il se trouve dans la poitrine.',
        'Le cœur contient du tissu musculaire. Ce tissu se contracte et pousse le sang.',
        'Le sang circule dans les vaisseaux. Il apporte notamment de l’oxygène aux organes.',
      ],
      words: [
        ['Un organe', 'Une partie du corps qui a un rôle précis.'],
        ['Un tissu', 'Un ensemble de cellules organisées qui remplissent un rôle.'],
        ['Le tissu musculaire', 'Un tissu capable de se contracter.'],
        ['Un vaisseau sanguin', 'Un conduit dans lequel le sang circule.'],
      ],
    },
    {
      title: 'Les poumons et la respiration',
      heading: 'Que devient l’air quand je respire ?',
      goal: 'Je nomme le trajet de l’air et le rôle des poumons.',
      illustration: `${anatomy}/texte/poumons-cours.webp`,
      visualAlt: 'Les deux poumons et la trachée sont représentés sur une illustration anatomique.',
      example: 'Quand j’inspire, l’air arrive dans mes poumons.',
      steps: [
        'Quand j’inspire, l’air entre par le nez ou par la bouche.',
        'L’air passe par la trachée et atteint les poumons.',
        'Dans les poumons, une partie de l’oxygène passe de l’air dans le sang.',
        'Quand j’expire, l’air ressort. Il emporte du dioxyde de carbone.',
      ],
      words: [
        ['Inspirer', 'Faire entrer de l’air dans les poumons.'],
        ['Expirer', 'Faire sortir de l’air des poumons.'],
        ['La trachée', 'Le conduit qui mène l’air vers les bronches.'],
        ['L’oxygène', 'Un gaz que le corps utilise pour vivre.'],
      ],
    },
    {
      title: 'L’estomac et la digestion',
      heading: 'Où va un aliment quand je l’avale ?',
      goal: 'Je distingue les rôles de l’estomac et des intestins.',
      illustration: `${anatomy}/texte/estomac-cours.webp`,
      visualAlt: 'L’estomac est représenté sur une illustration anatomique.',
      example: 'Un aliment avalé descend par l’œsophage, puis arrive dans l’estomac.',
      steps: [
        'Je mâche les aliments. Puis ils descendent par l’œsophage.',
        'L’estomac mélange les aliments avec des sucs digestifs.',
        'Dans l’intestin grêle, une grande partie des nutriments passe dans le sang.',
      ],
      words: [
        ['L’œsophage', 'Le conduit qui relie la gorge à l’estomac.'],
        ['La digestion', 'La transformation des aliments dans le corps.'],
        ['Un nutriment', 'Une substance que le corps peut utiliser.'],
      ],
    },
    {
      title: 'Le cerveau et les nerfs',
      heading: 'Comment ma main réagit-elle quand je sens quelque chose ?',
      goal: 'Je comprends le lien entre la peau, les nerfs et le cerveau.',
      illustration: `${anatomy}/texte/cerveau-cours.webp`,
      visualAlt: 'Le cerveau est représenté sur une illustration anatomique.',
      example: 'Je sens le tissu sous mes doigts. Je choisis de bouger ma main.',
      steps: [
        'Des récepteurs dans la peau réagissent au contact.',
        'Les nerfs transmettent des messages. Le cerveau reçoit des informations sur ce que je touche.',
        'Quand je décide de bouger les doigts, des messages nerveux arrivent aux muscles.',
      ],
      words: [
        ['Le cerveau', 'Un organe qui reçoit des informations et commande des actions.'],
        ['Un nerf', 'Un ensemble de fibres qui transmettent des messages dans le corps.'],
        ['Un récepteur', 'Une structure du corps qui réagit à un signal, par exemple au toucher.'],
      ],
    },
  ],
}

type Visual = Pick<TheoryImageCell, 'src' | 'alt'>
const topicVisuals: Record<string, Visual> = {
  corps: { src: `${anatomy}/corps-avant.webp`, alt: 'Une personne debout, vue de face.' },
  maladies: { src: `${health}/po/a1/ss-po-maladies-03-01.webp`, alt: 'Une personne montre un thermomètre.' },
  specialistes: { src: `${health}/accueil-centre-sante.webp`, alt: 'Une personne demande une information à l’accueil d’un centre de santé.' },
  hygiene: { src: '/lib/images/vocabulaire/hygiene/savon.webp', alt: 'Un savon pour laver les mains.' },
  alimentation: { src: `${health}/po/a1/ss-po-alimentation-02-01.webp`, alt: 'Une élève prend un plateau à la cantine.' },
  'sante-mentale': { src: `${health}/premiere-visite-point-ecoute.webp`, alt: 'Une personne arrive dans un lieu où elle peut parler et être écoutée.' },
  'bien-etre': { src: `${health}/pause-endroit-calme.webp`, alt: 'Une personne fait une pause dans un endroit calme.' },
  stress: { src: `${health}/repeter-un-expose.webp`, alt: 'Une élève s’exerce à présenter un exposé.' },
}

const lessonVisuals: Record<string, Visual> = {
  'dentiste-theorie-a1': {
    src: '/lib/images/sante/theorie/detourees/expliquer-sa-douleur-au-dentiste.webp',
    alt: 'Une patiente montre où elle a mal à la mâchoire. La dentiste l’écoute.',
  },
  'soins-theorie-a1': {
    src: '/lib/images/sante/theorie/detourees/appeler-le-cabinet.webp',
    alt: 'Une femme appelle le cabinet médical. Elle regarde les jours libres dans son agenda.',
  },
  'pharmacie-theorie-a1': {
    src: '/lib/images/sante/theorie/detourees/montrer-son-ordonnance.webp',
    alt: 'Au comptoir de la pharmacie, une cliente tend son ordonnance au pharmacien.',
  },
  'maladies-theorie-b1': {
    src: `${health}/po/a1/ss-po-maladies-04-01.webp`,
    alt: 'Une élève pose son cahier en classe.',
  },
}

const vocabularyLessons: Record<string, Pick<MathTheoryLesson, 'goal' | 'steps' | 'words' | 'example'>> = {
  'Le nez': {
    goal: 'Je décris une gêne au niveau du nez.',
    steps: ['Je nomme la partie du corps.', 'Je dis ce que je ressens avec des mots simples.'],
    words: [['Le nez bouché', 'J’ai de la peine à respirer par le nez.']],
    example: '« J’ai le nez bouché depuis ce matin. »',
  },
  'La serviette': {
    goal: 'Je choisis l’objet qui me permet de me sécher.',
    steps: ['Je mets une serviette propre dans le sac.', 'Après la piscine, je me sèche avec la serviette.'],
    words: [['Se sécher', 'Enlever l’eau sur le corps avec une serviette.']],
    example: '« Je prends une serviette pour la piscine. »',
  },
  'L’omelette': {
    goal: 'Je nomme un plat sur le menu de la cantine.',
    steps: ['Je lis le nom du plat sur le menu.', 'Je demande le plat avec « Je voudrais… ».'],
    words: [['Une omelette', 'Un plat préparé avec des œufs battus.']],
    example: '« Je voudrais l’omelette, s’il vous plaît. »',
  },
  'Le riz': {
    goal: 'Je nomme ce que je veux en accompagnement.',
    steps: ['Je choisis le plat principal.', 'J’ajoute « avec » et le nom de l’accompagnement.'],
    words: [['Un accompagnement', 'Un aliment servi avec le plat principal.']],
    example: '« Je prends l’omelette avec du riz. »',
  },
}

function lessonFromBlocks(blocks: GrammarTheoryBlock[], visual: Visual): MathTheoryLesson[] {
  const title = blocks.find(block => block.kind === 'heading')?.text ?? ''
  const goal = blocks.find(block => block.kind === 'paragraph')?.text ?? ''
  const sections = blocks.flatMap(block => block.kind === 'section' ? block.blocks : [])
  const examples = sections.flatMap(block => block.kind === 'examples' ? block.items.map(exampleItemText) : [])
  const words = sections.flatMap(block => block.kind === 'table'
    ? block.rows.map(([word, definition]): [string, string] => [word!, definition!]) : [])
  const images = sections.flatMap<TheoryImageCell>(block =>
    block.kind === 'image-row' ? block.cells : block.kind === 'image' ? [block] : [])
  const steps = [
    ...examples.slice(images[0] ? 0 : 1),
    ...sections.flatMap(block => block.kind === 'paragraph' ? [block.text] : []),
    ...sections.flatMap(block => block.kind === 'practice' ? block.items.map(item => item.explanation) : []),
  ]
  const mainVisual = images[0] ?? visual
  const main = {
    title, goal, steps, words, example: images[0]?.caption ?? examples[0] ?? '',
    illustration: mainVisual.src, visualAlt: mainVisual.alt,
    studyPractice: sections.find(block => block.kind === 'practice'),
  }
  return [main, ...images.slice(1).flatMap(image => {
    const lesson = vocabularyLessons[image.caption]
    return lesson ? [{ ...lesson, title: image.caption, illustration: image.src, visualAlt: image.alt }] : []
  })]
}

export function santeIllustratedTheory(activity: SanteActivity): MathTheoryLesson[] | undefined {
  if (activity.id === 'specialistes-deplacements-theorie-a1') return undefined
  const custom = douleursTheory[activity.id] ?? anatomyLessons[activity.id]
  if (custom) return custom
  const blocks = activity.id === 'corps-gestes-theorie-a1' ? santeTheory['corps-theorie-a1']
    : activity.theory ?? santeTheory[activity.id]
  const visual = lessonVisuals[activity.id] ?? topicVisuals[activity.topic]
  if (blocks && visual && activity.id.endsWith(`-theorie-${activity.level.toLowerCase()}`)) {
    return lessonFromBlocks(blocks, visual)
  }
}
