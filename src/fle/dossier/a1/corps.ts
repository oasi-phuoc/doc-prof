import { card, illustrated } from '../../vocabulaire/cartes'
import type { Task } from '../pratique'
import type { Unit } from './index'

export const body = {
  monCorps: {
    title: 'Les parties du corps',
    cards: [
      card('le bras', 'corps/bras'), card('la main', 'corps/main'), card('le dos', 'corps/dos'),
      card('la jambe', 'corps/jambe'), illustrated('genou', 'corps/genou'), card('le pied', 'corps/pied'),
      card('la tête', 'corps/tête', 'sante/tete'), card('le cou', 'corps/cou'),
      card('l’épaule', 'corps/épaule', 'sante/epaule'), card('le ventre', 'corps/ventre'),
      card('le coude', 'corps/coude'), card('le poignet', 'corps/poignet'),
      card('le doigt', 'corps/doigt'), card('la cheville', 'corps/cheville'),
    ],
    goal: 'Je peux nommer les parties du corps et comprendre un geste.',
    situation: 'Tu arrives à un cours de gymnastique. Une personne explique les gestes au groupe.',
    material: 'Montrer les gestes sur soi ou sur une silhouette. Proposer de rester assis.',
    heading: 'Une partie, plusieurs parties',
    rule: 'Pour une partie, je dis le, la ou l’. Pour plusieurs parties, je dis les. Je lève le bras. Je lève les bras.',
    phrases: [['Tu lèves quoi ?', 'Je lève la main.'], ['Et maintenant ?', 'Je lève les mains.'],
      ['Tu plies quoi ?', 'Je plie les genoux.'], ['Où sont tes pieds ?', 'Je pose les pieds au sol.'],
      ['Et ton dos ?', 'Je garde le dos droit.']],
    exercises: [['Je lève … main.', 'la', 'le'], ['Je plie … genoux.', 'les', 'le'],
      ['Je garde … dos droit.', 'le', 'la'], ['Je tends … jambe.', 'la', 'le'], ['Je pose … pieds au sol.', 'les', 'la']],
    practice: [['Je peux le plier entre la cuisse et le pied.', 'Le genou.'],
      ['Je tiens un stylo avec cette partie du corps.', 'La main.'],
      ['Je la tends pour faire un pas.', 'La jambe.'], ['Je le pose dans ma chaussure.', 'Le pied.']],
    roles: ['Montrez trois gestes simples. Nommez les parties du corps.', 'Demandez quel côté utiliser. Répétez les gestes.'],
    example: '– Lève le bras. – Lequel ? – Le bras droit.',
    dialogue: ['On commence ?', 'Oui. Je reste assis ?', 'Oui. Pose les pieds au sol.', 'Les deux pieds ?',
      'Oui. Garde le dos droit.', 'Comme ça ?', 'Oui. Lève le bras.', 'Le bras droit ou gauche ?',
      'Le bras droit. Puis baisse le bras.', 'D’accord. Maintenant, à moi !'],
    check: ['Je nomme six parties du corps.', 'Je distingue un bras et deux bras.', 'Je comprends trois gestes.'],
    model: 'Je lève les bras. Je plie les genoux.',
    transfer: 'Proposez au groupe deux gestes pour faire une pause.',
    readings: [
      ['Pause au travail', 'Asseyez-vous sur une chaise. Posez les pieds au sol. Gardez le dos droit. Lève les bras.',
        [['Où faut-il s’asseoir ?', 'Sur une chaise.'], ['Où poser les pieds ?', 'Au sol.'], ['Que faut-il lever ?', 'Les bras.']],
        'Écrivez deux gestes pour une pause.', 'Je garde le dos droit. Je lève les mains.'],
      ['Une pause à deux', 'Au début, reste assis sur ta chaise. Pose les deux pieds au sol. Lève le bras gauche. Pose la main droite sur le genou droit. Baisse le bras gauche. Change de côté. À la fin, explique les gestes à ton voisin.',
        [['Quelle est la position de départ ?', 'Assis.'], ['Quel bras lever en premier ?', 'Le gauche.'],
          ['Où poser la main droite ?', 'Sur le genou droit.'], ['À qui expliquer les gestes ?', 'Au voisin.']],
        'Expliquez à un ami comment faire une pause sur une chaise. Précisez le côté.',
        'Asseyez-vous sur une chaise. Posez les pieds au sol. Lève la main gauche. Baisse la main gauche. Changez de côté.'],
    ],
  },
} satisfies Record<string, Unit>

export const bodyTasks = {
  monCorps: {
    title: 'Je guide une pause en classe',
    instruction: 'Lisez la fiche. Donnez les consignes à votre partenaire. Il peut montrer les gestes sur un dessin.',
    document: [
      ['Étape', 'Consigne', 'Détail'],
      ['1', 'Posez les pieds au sol.', 'Les deux pieds'],
      ['2', 'Lève un bras.', 'Le bras gauche'],
      ['3', 'Posez une main sur un genou.', 'La main droite sur le genou droit'],
      ['4', 'Baisse le bras.', 'Le bras gauche'],
    ],
    questions: [
      ['Que faut-il poser au sol pour commencer ?', 'Les deux pieds.'],
      ['Quel bras faut-il lever ?', 'Le bras gauche.'],
      ['Où poser la main droite ?', 'Sur le genou droit.'],
      ['Ton partenaire garde le bras levé à la fin. Que lui dis-tu ?', 'Baisse le bras gauche.'],
    ],
  },
  monVisage: {
    title: 'Je vérifie le portrait',
    instruction: 'Comparez la liste de Lina avec le dessin de Noé. Dites à Noé ce qu’il doit changer, puis dessinez le visage.',
    document: [
      ['Partie', 'Lina demande', 'Noé a dessiné'],
      ['Yeux', 'Deux yeux', 'Deux yeux'],
      ['Nez', 'Sous les yeux', 'Sous les yeux'],
      ['Bouche', 'Sous le nez', 'Au-dessus du nez'],
      ['Oreilles', 'Deux oreilles', 'Une oreille à gauche'],
    ],
    questions: [
      ['Combien d’yeux Noé a-t-il dessinés ?', 'Deux.'],
      ['Le nez est-il à la bonne place ?', 'Oui, sous les yeux.'],
      ['Où faut-il dessiner la bouche ?', 'Sous le nez.'],
      ['Que faut-il ajouter à droite ?', 'Une oreille.'],
    ],
  },
} satisfies Record<'monCorps' | 'monVisage', Task>
