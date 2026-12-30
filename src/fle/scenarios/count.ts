import { writtenChoices } from '../documents'
import { speakingStories } from './speakingStories'
import { sceneCount } from './scenes'

export function scenarioCount(unit: string, part: string) {
  if (part === 'PO2') return speakingStories(unit).length
  return writtenChoices(unit,part).length || sceneCount
}
