import { loadLegacyPreferences } from '../legacy-preferences'
import { readClassroomPreferences } from '../preferences'
import type { ShapeId } from '../domain/palette'

export type Palette = { colors: string[]; shapes: ShapeId[] }
/** Freeze the printed palette for a local run. A subsequent print-session
 * calibration must not move a player's visual landmarks during a question. */
export async function readCards(): Promise<Palette> {
  const legacy = loadLegacyPreferences()
  const { colors, shapes } = await readClassroomPreferences(legacy)
  return { colors, shapes }
}
