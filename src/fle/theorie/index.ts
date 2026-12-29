import { description } from './description'
import type { Notion } from './model'
export function notions(unit:string):Notion[] {
  return description[unit] ?? []
}
