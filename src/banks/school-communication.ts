import { schoolCommunication } from './load'

type Source = typeof import('../vie-scolaire/communication')
export const schoolCommunicationBank: Source['schoolCommunicationBank'] = (...args) =>
  schoolCommunication.read().schoolCommunicationBank(...args)
