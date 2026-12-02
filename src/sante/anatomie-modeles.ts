import { ANATOMY_IMAGES, type AnatomyTopic } from './anatomie'
import type { SanteImage } from './pratique-types'

export type AnatomyModel = {
  image: SanteImage
  points: readonly (readonly [term: string, x: number, y: number])[]
}

function model(file: string, alt: string, points: AnatomyModel['points']): AnatomyModel {
  return { image: { src: ANATOMY_IMAGES + file + '.webp', alt }, points }
}

export const anatomyModels: Record<AnatomyTopic, readonly AnatomyModel[]> = {
  visage: [
    model('visage-jeune', 'Portrait de face d’un jeune adulte.', [
      ['tete', 48, 3], ['cheveux', 50, 10], ['front', 51, 26], ['oeil', 41, 38],
      ['sourcils', 59, 34], ['nez', 51, 46], ['oreilles', 69, 45], ['joues', 62, 48],
      ['dents', 50, 54], ['levres', 53, 58], ['menton', 50, 66], ['cou', 51, 78],
    ]),
    model('visage-adulte', 'Portrait de face d’un homme adulte.', [
      ['tete', 49, 4], ['cheveux', 49, 10], ['front', 48, 26], ['oeil', 43, 40],
      ['sourcils', 62, 35], ['nez', 52, 48], ['oreilles', 78, 46], ['joues', 64, 51],
      ['bouche', 52, 57], ['dents', 53, 59], ['menton', 53, 67], ['cou', 54, 84],
    ]),
    model('visage-age', 'Portrait de face d’une femme âgée.', [
      ['tete', 48, 4], ['cheveux', 50, 11], ['front', 50, 24], ['oeil', 40, 36],
      ['sourcils', 59, 32], ['nez', 50, 46], ['oreilles', 74, 45], ['joues', 64, 47],
      ['levres', 50, 55], ['dents', 48, 54], ['menton', 51, 66], ['cou', 49, 78],
    ]),
  ],
  corps: [
    model('corps-avant', 'Une femme debout, vue de face.', [
      ['tete', 50, 8], ['epaule', 66, 21], ['bras', 66, 31], ['coude', 32, 37],
      ['main', 77, 51], ['doigt', 23, 55], ['ventre', 50, 42],
      ['jambe', 57, 61], ['genou', 42, 73], ['pied', 41, 96], ['orteil', 59, 97],
    ]),
    model('corps-dos', 'Un homme debout, vu de dos.', [
      ['tete', 50, 8], ['epaule', 67, 22], ['bras', 31, 33], ['coude', 27, 38],
      ['main', 74, 53], ['doigt', 24, 56], ['dos', 50, 33], ['jambe', 59, 61],
      ['genou', 43, 72], ['pied', 59, 96],
    ]),
    model('corps-avant-age', 'Un homme âgé debout, vu de face.', [
      ['tete', 51, 8], ['epaule', 65, 23], ['bras', 69, 35], ['coude', 31, 40],
      ['main', 23, 54], ['doigt', 81, 56], ['ventre', 50, 41],
      ['jambe', 40, 64], ['genou', 56, 74], ['pied', 41, 96], ['orteil', 60, 97],
    ]),
  ],
  organes: [
    model('organes-modele', 'Vue simplifiée des organes de la tête et du tronc.', [
      ['cerveau', 50, 6], ['poumons', 36, 40], ['coeur', 55, 45], ['foie', 36, 56],
      ['estomac', 59, 55], ['intestin-grele', 51, 73], ['gros-intestin', 67, 74],
    ]),
    model('organes-reins', 'Vue des voies urinaires.', [
      ['reins', 19, 24], ['vessie', 49, 76],
    ]),
  ],
}
