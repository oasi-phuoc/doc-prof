import type { Text } from '../ecrits'
import type { Task } from '../pratique'
import { lesson1 } from './1'
import { lesson2 } from './2'
import { lesson3 } from './3'
import { lesson4 } from './4'

export const unitsA2 = {
  ...lesson1,
  ...lesson2,
  ...lesson3,
  ...lesson4,
}

export type A2Unit = keyof typeof unitsA2

export const topicsA2 = {
  'fle-a2-l01': ['a2-l01', 'achatA2', 'paiementA2', 'livraisonA2', 'savA2'],
  'fle-a2-l02': ['autoA2', 'a2-l02', 'locationAutoA2'],
  'fle-a2-l03': ['a2-l03', 'visiteA2', 'demenagementA2'],
  'fle-a2-l04': ['a2-l04', 'sejourA2', 'banqueA2', 'forfaitA2'],
} as const satisfies Record<string, readonly A2Unit[]>

const entries = Object.entries(unitsA2)
export const readingsA2 = Object.fromEntries(entries.map(([id, unit]) => [id, unit.readings])) as Record<A2Unit, [Text, Text]>
export const tasksA2 = Object.fromEntries(entries.map(([id, unit]) => [id, unit.task])) as Record<A2Unit, Task>
