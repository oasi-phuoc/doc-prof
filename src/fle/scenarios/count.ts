import { writingBank } from '../ecriture/bank'
import { readingBank } from '../lectures/bank'
import { sceneCount } from './scenes'

export function scenarioCount(unit: string, part: string) {
  if (part === 'PE') return writingBank(unit)?.length ?? sceneCount
  if (part === 'CE') return readingBank(unit)?.length ?? sceneCount
  return sceneCount
}
