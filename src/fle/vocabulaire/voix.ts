import index from './voix.json'

type Clip = { src: string, tag?: string, modelId?: string, voiceId?: string }
const recordings = new Map<string, Clip>(Object.entries(index.clips))

// Ne jamais substituer un mot voisin, un autre article ou une autre forme.
export function audioMot(label: string, fallback?: string) {
  const key = label.trim().normalize('NFC').replaceAll("'", '’')
  const clip = recordings.get(key)
  return clip?.tag === 'v4' && clip.modelId === 'eleven_v4' && clip.voiceId === index.voiceId
    ? clip.src : fallback
}

export function pistesMots(words: string[][]) {
  // Les numéros des cartes doivent rester stables même sans enregistrement.
  return words.map(row => {
    const [label, image, audio] = row
    const src = audioMot(label)
    return src && src !== audio ? [label, image, src, ...row.slice(3)] : row
  })
}
