import tracks from '../../../docs/grammaire/implementation/communication-progressive-a1.json'
import { enrichA1Listening } from './a1-listening-review'
import { listeningCollection, type ListeningTrack } from './listening-collections'

export const communicationProgressiveListening = listeningCollection(tracks as ListeningTrack[], {
  uploadId: 'communication-progressive-a1',
  title: 'Communication progressive A1',
  level: 'A1',
  enrichQuestions: enrichA1Listening,
})
