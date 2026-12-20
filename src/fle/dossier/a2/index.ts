import type { Text } from '../ecrits'
import type { Task } from '../pratique'
import { lesson1 } from './1'
import { lesson2 } from './2'
import { lesson3 } from './3'
import { lesson4 } from './4'
import { lesson5 } from './5'
import { lesson6 } from './6'
import { lesson7 } from './7'
import { lesson8 } from './8'
import { lesson9 } from './9'
import { lesson10 } from './10'
import { lesson11 } from './11'
import { lesson12 } from './12'
import { lesson13 } from './13'
import { lesson14 } from './14'
import { lesson15 } from './15'
import { lesson16 } from './16'
import { lesson17 } from './17'
import { lesson18 } from './18'
import { lesson19 } from './19'
import { lesson20 } from './20'
import { lesson21 } from './21'
import { lesson22 } from './22'
import { lesson23 } from './23'
import { lesson24 } from './24'

export const unitsA2 = {
  ...lesson1,
  ...lesson2,
  ...lesson3,
  ...lesson4,
  ...lesson5,
  ...lesson6,
  ...lesson7,
  ...lesson8,
  ...lesson9,
  ...lesson10,
  ...lesson11,
  ...lesson12,
  ...lesson13,
  ...lesson14,
  ...lesson15,
  ...lesson16,
  ...lesson17,
  ...lesson18,
  ...lesson19,
  ...lesson20,
  ...lesson21,
  ...lesson22,
  ...lesson23,
  ...lesson24,
}

export type A2Unit = keyof typeof unitsA2

export const topicsA2 = {
  'fle-a2-l01': ['a2-l01', 'achatA2', 'paiementA2', 'livraisonA2', 'savA2'],
  'fle-a2-l02': ['autoA2', 'a2-l02', 'locationAutoA2'],
  'fle-a2-l03': ['a2-l03', 'visiteA2', 'demenagementA2'],
  'fle-a2-l04': ['a2-l04', 'sejourA2', 'banqueA2', 'forfaitA2'],
  'fle-a2-l05': ['reportageA2', 'a2-l05'],
  'fle-a2-l06': ['piqueNiqueA2', 'a2-l06'],
  'fle-a2-l07': ['salsaA2', 'a2-l07'],
  'fle-a2-l08': ['preparatifsA2', 'a2-l08'],
  'fle-a2-l09': ['venteLivresA2', 'a2-l09'],
  'fle-a2-l10': ['collecteA2', 'a2-l10'],
  'fle-a2-l11': ['menuVegetarienA2', 'a2-l11'],
  'fle-a2-l12': ['poterieA2', 'a2-l12'],
  'fle-a2-l13': ['saladeA2', 'a2-l13'],
  'fle-a2-l14': ['sentierA2', 'a2-l14'],
  'fle-a2-l15': ['gardeA2', 'a2-l15'],
  'fle-a2-l16': ['parcoursSanteA2', 'a2-l16'],
  'fle-a2-l17': ['coursesA2', 'a2-l17'],
  'fle-a2-l18': ['loyersA2', 'a2-l18'],
  'fle-a2-l19': ['pauseA2', 'a2-l19'],
  'fle-a2-l20': ['orientationA2', 'a2-l20'],
  'fle-a2-l21': ['boulangerieA2', 'a2-l21'],
  'fle-a2-l22': ['candidatureA2', 'a2-l22'],
  'fle-a2-l23': ['creationA2', 'a2-l23'],
  'fle-a2-l24': ['depotA2', 'a2-l24'],
} as const satisfies Record<string, readonly A2Unit[]>

const entries = Object.entries(unitsA2)
export const readingsA2 = Object.fromEntries(entries.map(([id, unit]) => [id, unit.readings])) as Record<A2Unit, [Text, Text]>
export const tasksA2 = Object.fromEntries(entries.map(([id, unit]) => [id, unit.task])) as Record<A2Unit, Task>
