import rows from './menu.generated.json'
import { allows, type Access, type Subject } from './policy'

export type MenuUnit = { id: string; name: string; year?: number }
type MenuBranch = { topic: string; name: string; units: MenuUnit[] }

/** Public labels only. prepareSelection still resolves and checks every
 * activity against the actual source catalogue before generating anything. */
export function menuFor(access: Access, domain: Subject): MenuBranch[] {
  if (!allows(access, { domain })) return []
  return rows.flatMap(row => {
    if (row.domain !== domain || !allows(access, row)) return []
    const units = row.units.filter(unit => allows(access, { domain, topic: row.topic, exerciseType: unit.id }))
    return units.length ? [{ topic: row.topic, name: row.name, units }] : []
  })
}
