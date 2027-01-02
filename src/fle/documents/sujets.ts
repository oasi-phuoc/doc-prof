export { communicationTasks } from './communication'
import type { Assignment } from './index'
import { correspondenceTasks } from './correspondance'
import { initiatives } from './initiatives'
import { homeTasks } from './maison'
import { invitationTasks } from './invitations'
import { timeTasks } from './temps'
import { descriptionTasks } from './description'
import { occupations } from './metiers'
import { introductions } from './faire-connaissance'
import { greetings } from './salutations'

const assignments:Record<string,Assignment[]>={salutations:greetings,metiers:occupations,...introductions,...descriptionTasks,...timeTasks,...invitationTasks,...homeTasks,...correspondenceTasks}
// Séparer les réponses écrites pour la leçon des anciens renvois au TCF.
export function dedicatedReplies(unit:string):readonly Assignment[] {
  return assignments[unit] ?? []
}

export function illustratedTasks(unit:string):readonly Assignment[] {
  if (unit==='fle-b1-communication') return Object.keys(initiatives)
    .filter(id=>id.startsWith('fle-b1-l')).sort().flatMap(id=>[...dedicatedReplies(id),...initiatives[id]!])
  return initiatives[unit] ?? []
}
