import { body } from './corps'
import type { Lesson } from '../debut'
import type { Text } from '../ecrits'
import type { card } from '../../vocabulaire/cartes'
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

export type Unit = Lesson & {
  cards: ReturnType<typeof card>[]
  material: string
  dialogue: string[]
  readings: [Text, Text]
}

export const units = {
  ...body,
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
}

export const readings = Object.fromEntries(
  Object.entries(units).map(([id, unit]) => [id, unit.readings]),
) as Record<keyof typeof units, [Text, Text]>
