export const BEACH_ASSETS = '/lib/images/maths/collections/mesures/plage/'

// Abscisse du rivage dessiné sur chaque paysage, échantillonnée tous les dix pour cent de hauteur.
const shores: readonly (readonly number[])[] = [
  [26, 25, 23, 22, 21, 22, 23, 24, 27, 28, 27],
  [26, 28, 29, 27, 23, 20, 19, 19, 21, 23, 24],
  [31, 29, 27, 25, 23, 24, 25, 27, 29, 30, 29],
  [17, 18, 20, 23, 25, 26, 27, 28, 28, 27, 26],
  [28, 27, 25, 24, 24, 25, 27, 29, 30, 29, 28],
  [27, 26, 26, 25, 24, 23, 22, 21, 21, 22, 23],
  [19, 21, 24, 26, 27, 28, 29, 27, 25, 22, 20],
  [31, 30, 28, 26, 25, 24, 25, 27, 29, 30, 30],
  [21, 19, 18, 19, 22, 25, 25, 23, 21, 20, 19],
  [30, 28, 28, 29, 31, 31, 29, 27, 24, 24, 25],
]

export const BEACH_LANDSCAPE_COUNT = shores.length

export function beachShoreAt(beach: number, y: number) {
  const shore = shores[beach - 1] ?? shores[0]!
  const index = Math.floor(y / 10)
  const left = shore[index]!
  return left + ((shore[index + 1] ?? left) - left) * (y / 10 - index)
}
