export const BEACH_ASSETS = '/lib/images/maths/collections/mesures/plage/'
export const BEACH_ASPECT = 4 / 3

type BeachPhoto = {
  crop: readonly [left: number, top: number, width: number, height: number]
  rotation?: 90 | -90
  mirror?: true
  shore: readonly number[]
  credit: string
}

// Le profil donne l’abscisse du rivage, du haut au bas de chaque cadrage, par pas de 10 %.
const photos: readonly BeachPhoto[] = [
  { crop: [.23, .28, .76, .41], rotation: 90, shore: [19, 20, 20, 20, 20, 20, 20, 21, 21, 20, 21], credit: 'Black Bank · Erik Mclean, CC BY-SA 4.0' },
  { crop: [.35, .29, .65, .39], rotation: 90, shore: [30, 29, 29, 28, 28, 28, 28, 27, 27, 25, 24], credit: 'Caspersen Beach · Grendelkhan, CC BY-SA 4.0' },
  { crop: [.32, .30, .68, .42], rotation: -90, shore: [34, 35, 34, 31, 31, 35, 29, 23, 23, 21, 23], credit: 'Kedrodasos · dronepicr, CC BY 2.0' },
  { crop: [.63, .29, .37, .47], shore: [26, 24, 21, 21, 21, 23, 25, 27, 28, 29, 29], credit: 'Littoral photographié par Lance Asper, CC0' },
  { crop: [.30, .54, .70, .46], mirror: true, shore: [29, 27, 26, 25, 24, 23, 21, 18, 16, 14, 13], credit: 'Vigla Beach · En Agris LLC, CC BY-SA 4.0' },
]

export const beachPhoto = (number: number) => photos[number - 1] ?? photos[0]!

export function beachShoreAt(photo: BeachPhoto, y: number) {
  const index = Math.floor(y / 10)
  const left = photo.shore[index]!
  return left + ((photo.shore[index + 1] ?? left) - left) * (y / 10 - index)
}
