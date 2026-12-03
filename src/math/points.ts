export function formatPointsLabel(points: number): string {
  const text = Number.isInteger(points) ? String(points) : String(points).replace('.', ',')
  const unit = points > 1 ? 'points' : 'point'
  return `${text} ${unit}`
}
