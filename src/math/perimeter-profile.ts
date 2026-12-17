/**
 * Projection du côté gauche sur la base, puis hauteur commune.
 * Un triangle est le cas où la base supérieure se réduit au sommet.
 * Le décalage peut être négatif, notamment pour un angle obtus.
 */
export function perimeterProfile(left: number, right: number, bottom: number, top = 0) {
  if (![left, right, bottom, top].every(Number.isFinite) || Math.min(left, right, bottom) <= 0 || top < 0) return
  const delta = bottom - top
  const span = Math.abs(delta)
  const tolerance = 1e-9
  if (span < tolerance) {
    // Anciennes fiches avec deux bases et deux côtés opposés de même longueur.
    if (Math.abs(left - right) < tolerance) return { offset: 0, height: left }
    return
  }
  if (span <= Math.abs(left - right) + tolerance || span >= left + right - tolerance) return
  const offset = (delta ** 2 + (left - right) * (left + right)) / (2 * delta)
  const height = Math.sqrt((left - offset) * (left + offset))
  if (height > 0) return { offset, height }
}
