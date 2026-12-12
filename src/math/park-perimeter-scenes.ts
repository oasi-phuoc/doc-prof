export type ParkPoint = readonly [x: number, y: number]
export type ParkBox = readonly [left: number, top: number, right: number, bottom: number]
type SceneBase = { id: string; label: string }

export type ParkScene = SceneBase & (
  | { kind: 'rectangle' | 'carre'; box: ParkBox }
  | { kind: 'cercle'; box: ParkBox }
  | { kind: 'demi-cercle'; box: ParkBox; arc: 'haut' | 'bas' }
  | { kind: 'compose'; points: ParkPoint[]; grid: ParkPoint[] }
  | { kind: 'polygone'; points: ParkPoint[]; slots: number[]; measures: number[] }
  | { kind: 'partage'; box: ParkBox; divider: number }
)

export const parkPlanDirectory = '/lib/images/maths/parc-perimetres/'

function rectangle(id: string, label: string, box: ParkBox, kind: 'rectangle' | 'carre' = 'rectangle'): ParkScene {
  return { id, label, box, kind }
}

function circle(id: string, label: string, box: ParkBox): ParkScene {
  return { id, label, box, kind: 'cercle' }
}

function semicircle(id: string, label: string, box: ParkBox, arc: 'haut' | 'bas' = 'haut'): ParkScene {
  return { id, label, box, arc, kind: 'demi-cercle' }
}

function composite(id: string, label: string, points: ParkPoint[], grid: ParkPoint[]): ParkScene {
  return { id, label, points, grid, kind: 'compose' }
}

function polygon(id: string, label: string, points: ParkPoint[], slots: number[], measures: number[]): ParkScene {
  return { id, label, points, slots, measures, kind: 'polygone' }
}

function shared(id: string, label: string, box: ParkBox, divider: number): ParkScene {
  return { id, label, box, divider, kind: 'partage' }
}

export const parkScenes: readonly ParkScene[] = [
  rectangle('terrain-football', 'Terrain de football', [9.9, 18.8, 90.1, 84.8]),
  rectangle('court-tennis', 'Court de tennis', [8.6, 19.9, 91.1, 83.2]),
  rectangle('piscine', 'Piscine rectangulaire', [12.8, 26.2, 87.2, 71.9]),
  rectangle('potager-rectangle', 'Potager rectangulaire', [7, 24.2, 90.6, 77.7]),
  rectangle('place', 'Place carrée', [27.1, 11.7, 72.4, 84], 'carre'),
  rectangle('bassin-carre', 'Bassin carré', [25.8, 9.8, 74.5, 85.5], 'carre'),
  rectangle('pelouse', 'Pelouse carrée', [24, 7.4, 75.8, 85.5], 'carre'),
  rectangle('cour-ecole', 'Cour d’école carrée', [25.5, 7.4, 74.5, 85.9], 'carre'),
  circle('mare-ronde', 'Mare ronde', [21.4, 3.9, 77.6, 89.5]),
  circle('manege', 'Manège d’équitation', [21.6, 5.1, 76.8, 87.5]),
  circle('massif-rond', 'Massif de fleurs rond', [21.6, 4.3, 77.6, 89.5]),
  circle('esplanade', 'Esplanade circulaire', [20.8, 3.5, 77.6, 91.4]),
  composite('potager-l', 'Potager en L', [[22.1, 7.4], [50, 7.4], [50, 49.6], [78.6, 49.6], [78.6, 87.1], [22.1, 87.1]],
    [[0, 0], [3, 0], [3, 3], [6, 3], [6, 6], [0, 6]]),
  composite('promenade-u', 'Promenade en U', [[14.8, 8.6], [84.6, 8.6], [84.6, 91], [66.9, 91], [66.9, 33.2], [32.6, 33.2], [32.6, 91], [14.8, 91]],
    [[0, 0], [6, 0], [6, 5], [4, 5], [4, 2], [2, 2], [2, 5], [0, 5]]),
  composite('aire-t', 'Aire de jeux en T', [[12.5, 7.8], [87.5, 7.8], [87.5, 46.1], [62.5, 46.1], [62.5, 91], [38, 91], [38, 46.1], [12.5, 46.1]],
    [[0, 0], [6, 0], [6, 2], [4, 2], [4, 5], [2, 5], [2, 2], [0, 2]]),
  composite('jardin-angle', 'Jardin à l’angle', [[56.5, 5.9], [79.7, 5.9], [79.7, 84.8], [16.7, 84.8], [16.7, 50.8], [56.5, 50.8]],
    [[3, 0], [6, 0], [6, 5], [0, 5], [0, 2], [3, 2]]),
  polygon('massif-triangle', 'Massif triangulaire', [[49.7, 5.9], [87, 93.8], [12.8, 93.8]], [0, 1, 0], [5, 6]),
  polygon('terrasse-trapeze', 'Terrasse trapézoïdale', [[26.6, 14.5], [72.7, 14.5], [93.2, 91.8], [4.9, 91.8]], [0, 1, 2, 1], [5, 4, 9]),
  polygon('pelouse-parallelogramme', 'Pelouse en parallélogramme', [[26.8, 18.8], [96.4, 18.8], [78.1, 79.7], [8.1, 79.7]], [0, 1, 0, 1], [8, 5]),
  polygon('place-losange', 'Place en losange', [[50, 5.9], [93.8, 46.9], [50, 93], [6.3, 46.9]], [0, 0, 0, 0], [5]),
  shared('terrains-voisins', 'Deux terrains voisins', [13.5, 16.4, 88.8, 85.9], 52.1),
  shared('potagers-voisins', 'Deux potagers voisins', [8.6, 16.8, 91.7, 83.6], 50.5),
  shared('placettes-voisines', 'Deux placettes voisines', [11.5, 18, 89.8, 77], 51.3),
  shared('enclos-voisins', 'Deux enclos voisins', [8.1, 16.8, 91.7, 76.6], 49.7),
  semicircle('mare-demi-cercle', 'Mare en demi-cercle', [6.5, 18, 92.2, 87.5]),
  semicircle('theatre', 'Théâtre en demi-cercle', [6.8, 14.5, 92.2, 85.9]),
  semicircle('parterre', 'Parterre en demi-cercle', [7, 16.4, 90.6, 77.7]),
  semicircle('bassin-demi-cercle', 'Bassin en demi-cercle', [7.8, 18.8, 90.9, 82.4], 'bas'),
]

const parkScenesById = new Map(parkScenes.map(scene => [scene.id, scene]))

export function parkScene(id: string | undefined) {
  return id ? parkScenesById.get(id) : undefined
}

export function parkScenesForVariant(variant: string | undefined) {
  const kind = variant === 'bassin' ? 'cercle' : variant === 'jardin' ? 'compose'
    : variant === 'polygone' || variant === 'partage' || variant === 'demi-cercle' ? variant : 'rectangle'
  return parkScenes.filter(scene => scene.kind === kind || (kind === 'rectangle' && scene.kind === 'carre'))
}
