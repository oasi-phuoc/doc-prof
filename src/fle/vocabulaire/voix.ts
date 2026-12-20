import index from './voix.json'

const recordings = new Map<string, { src: string }>(Object.entries(index.clips))

// Ne jamais substituer un mot voisin, un autre article ou une autre forme.
export function audioMot(label: string, fallback?: string) {
  const key = label.trim().normalize('NFC').replaceAll("'", '’')
  return recordings.get(key)?.src ?? fallback
}

export function pistesMots(words: string[][]) {
  return words.flatMap(([label, image, audio]) => {
    const src = audioMot(label, audio)
    return src ? [[label, image, src]] : []
  })
}
