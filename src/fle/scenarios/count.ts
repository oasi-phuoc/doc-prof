import { writtenChoices } from '../documents'
import { sceneCount } from './scenes'

export function scenarioCount(unit: string, part: string) {
  if (part === 'PO2') return 10
  return writtenChoices(unit,part).length || sceneCount
}
