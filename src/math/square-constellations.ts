type Point = readonly [number, number]
type Square = readonly [x: number, y: number, dx: number, dy: number]

function corners([x, y, dx, dy]: Square): Point[] {
  return [[x, y], [x + dx, y + dy], [x + dx - dy, y + dy + dx], [x - dy, y + dx]]
}

const largeSquares: readonly Square[] = [
  [10, 12, 68, 0],
  [21, 11, 66, 0],
  [18, 15, 60, 8],
  [23, 9, 56, 10],
  [10, 25, 57, -11],
]
const smallPairs: readonly (readonly [Square, Square])[] = [
  [[27, 30, 8, 0], [56, 54, 17, 0]],
  [[32, 32, 10, 2], [60, 52, 15, -4]],
  [[30, 43, 12, 0], [62, 52, 12, 6]],
  [[27, 37, 9, -3], [58, 56, 14, 3]],
  [[34, 30, 14, 3], [61, 55, 10, 0]],
]
const unusedPoints: readonly Point[] = [
  [6, 48], [18, 93], [37, 17], [47, 86], [52, 31], [76, 39], [93, 61],
]

// Chaque association forme un nuage avec trois carrés et des points inutilisés.
export const squareConstellations = largeSquares.flatMap(large => smallPairs.map(pair =>
  [...corners(large), ...pair.flatMap(corners), ...unusedPoints]))
