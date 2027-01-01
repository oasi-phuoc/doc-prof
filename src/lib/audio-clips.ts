/** Une seule lecture par URL et par export, y compris pour les silences répétés.
 * Quatre chargements au plus pour limiter la mémoire et ne pas saturer le réseau.
 * Les appels métier conservent l'ordre de la playlist, indépendamment du réseau.
 */
export async function loadAudioClips<T>(
  urls: readonly string[],
  read: (url: string, signal: AbortSignal) => Promise<T>,
  options: { signal?: AbortSignal; onProgress?: (done: number, total: number) => void },
): Promise<Map<string, T>> {
  const { signal, onProgress } = options
  signal?.throwIfAborted()
  const counts = new Map<string, number>()
  for (const url of urls) counts.set(url, (counts.get(url) ?? 0) + 1)
  const pending = counts.entries()
  const clips = new Map<string, T>()
  const group = new AbortController()
  const cancel = () => group.abort(signal?.reason)
  signal?.addEventListener('abort', cancel, { once: true })
  let done = 0
  async function worker() {
    while (true) {
      group.signal.throwIfAborted()
      const next = pending.next()
      if (next.done) return
      const [url, count] = next.value
      const clip = await read(url, group.signal)
      group.signal.throwIfAborted()
      clips.set(url, clip)
      done += count
      onProgress?.(done, urls.length)
    }
  }
  try {
    await Promise.all(Array.from({ length: Math.min(4, counts.size) }, worker))
    return clips
  } catch (error) {
    group.abort()
    throw error
  } finally {
    signal?.removeEventListener('abort', cancel)
  }
}
