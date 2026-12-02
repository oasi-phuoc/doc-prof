import { pick, type Rng } from '@/math/rng'
import type { TcfPoSequence } from '@/tcf/types'

export const BODY_SPEAKING_TYPE = 'sante-corps-po-illustree-a1'

const situations = [
  ['Faire le portrait d’un mannequin',
    'Nommez trois parties du bras. Racontez ce que les élèves vérifient à la fin.',
    'Les deux élèves regardent un mannequin. Un élève montre son bras. L’autre élève nomme la main et les doigts. À la fin, ils vérifient ces parties sur leur dessin.'],
  ['Imiter un geste simple',
    'Décrivez le geste à reproduire. Précisez de quelle main et de quel pied il s’agit.',
    'L’animatrice est devant le groupe. Elle lève la main droite. Un participant lève sa main droite aussi. Puis l’animatrice montre son pied gauche.'],
  ['Des lunettes pour le personnage',
    'Racontez l’essayage. Nommez les parties du visage qui sont près des lunettes.',
    'D’abord, la personne pose ses lunettes sur la table. Son binôme montre les yeux. Elle pose les lunettes sur son nez. Les branches passent au-dessus de ses oreilles.'],
  ['Ajuster un casque de vélo',
    'Expliquez comment la personne met le casque. Situez le casque et la sangle avec « sur » et « sous ».',
    'La personne choisit un casque. Elle le pose sur sa tête. Son ami montre la sangle sous le menton. Elle montre les oreilles sur les côtés.'],
  ['Décrire les gestes d’une danse',
    'Racontez la danse dans l’ordre. Nommez les parties du corps qui bougent.',
    'L’animatrice montre la première position. Le groupe plie les genoux. Une élève pose ses mains sur ses hanches. Pour finir, le groupe tend les bras.'],
] as const

export const bodySpeakingBank: readonly TcfPoSequence[] = situations.map(([scene, instruction, reponse_modele], index) => {
  const id = 'ss-po-corps-0' + (index + 1)
  return {
    id, niveau: 'A0-A1', competence: 'PO', type_exercice: 'sequence_4_images', scene,
    consigne: 'Regardez les quatre images. Racontez la situation. ' + instruction, questions: [],
    support: {
      images: [1, 2, 3, 4].map((number) => `/lib/images/sante/po/a1/${id}-0${number}.webp`),
      reponse_modele,
    },
  }
})

export function drawBodySpeaking(rng: Rng, id?: string) {
  return bodySpeakingBank.find((exercise) => exercise.id === id) ?? pick(rng, bodySpeakingBank)
}
