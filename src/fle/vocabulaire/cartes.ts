import { flePicture } from './dessins'
import illustrations from '../dossier/illustrations.json'

export function card(word: string, file: string, voice = file) {
  return {
    word,
    image: flePicture('/lib/images/' + (/^(grammaire|fle|tcf|sante\/anatomie)\//.test(file) ? file : 'vocabulaire/' + file) + '.webp'),
    audio: '/lib/audio/vocabulaire/' + voice + '.mp3',
  }
}

export function illustrated(id: keyof typeof illustrations, voice = 'lecture/' + id) {
  return card(illustrations[id], 'grammaire/fle/lexique/' + id, voice)
}
