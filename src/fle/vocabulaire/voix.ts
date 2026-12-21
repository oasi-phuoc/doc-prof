import index from './voix.json'

type Clip = { src: string, tag?: string, modelId?: string, voiceId?: string }
const recordings = new Map<string, Clip>(Object.entries(index.clips))

// Ne jamais substituer un mot voisin, un autre article ou une autre forme.
export function audioMot(label: string, fallback?: string) {
  const key = label.trim().normalize('NFC').replaceAll("'", '’')
  const clip = recordings.get(key)
  // Une prise à remplacer reste jouable jusqu’à la publication de sa remplaçante.
  return clip?.modelId === 'eleven_v4' && clip.voiceId ? clip.src : fallback
}

export function pistesMots(words: string[][]) {
  return words.flatMap(([label, image, audio]) => {
    const src = audioMot(label, audio)
    return src ? [[label, image, src]] : []
  })
}
