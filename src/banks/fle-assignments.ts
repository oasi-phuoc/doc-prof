import { fleAssignments } from './load'

type Source = typeof import('../fle/documents/sujets')
export const communicationTasks: Source['communicationTasks'] = unit => fleAssignments.read().communicationTasks(unit)
export const dedicatedReplies: Source['dedicatedReplies'] = unit => fleAssignments.read().dedicatedReplies(unit)
export const illustratedTasks: Source['illustratedTasks'] = unit => fleAssignments.read().illustratedTasks(unit)
