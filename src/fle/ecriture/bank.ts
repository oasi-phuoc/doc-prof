import { readingBank } from '../lectures/bank'
import { identite } from './a1/identite'
import { nationalites } from './a1/nationalites'
import { metiers } from './a1/metiers'

// Le titre relie la tâche au bon document, même après un changement d’ordre.
// Les deux consignes et les deux corrigés sont rédigés séparément.
export type Missions = [consigne: string, exemple: string, consigneAvancee: string, exempleAvance: string]
export type Ecrit = [titre: string, situation: string, situationAvancee: string, ...missions: Missions]

function fromReadings(unit: string, tasks: Record<string, Missions>): Ecrit[] {
  return readingBank(unit)!.map(([title, easy, advanced]) => {
    if (!Object.hasOwn(tasks, title)) throw Error('Production écrite manquante pour « ' + title + ' »')
    return [title, easy, advanced, ...tasks[title]]
  })
}

const banks: Record<string, Ecrit[]> = {
  identite: fromReadings('identite', identite),
  nationalites: fromReadings('nationalites', nationalites),
  metiers: fromReadings('metiers', metiers),
}

export function writingBank(unit: string): Ecrit[] | undefined {
  return Object.hasOwn(banks, unit) ? banks[unit] : undefined
}

export function writingVersion(unit: string) {
  return writingBank(unit) ? { writingRevision: 1 as const } : {}
}
