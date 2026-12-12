import tracks from '../../../docs/grammaire/implementation/communication-progressive-a1.json'
import { enrichListening } from './listening-review'
import { listeningCollection, type ListeningTrack } from './listening-collections'

export const communicationProgressiveListening = listeningCollection(tracks as ListeningTrack[], {
  uploadId: 'communication-progressive-a1',
  title: 'Communication progressive A1',
  level: 'A1',
  enrichQuestions: enrichListening,
})
