/** Télécharge jusqu’à quatre fichiers en parallèle, mais écrit toujours dans
 * l’ordre de la sélection. Les fichiers déjà écrits sont libérés au fil du ZIP.
 */
export async function writeCatalogFiles<T>(
  items: readonly T[],
  signal: AbortSignal,
  fetchFile: (item: T, signal: AbortSignal) => Promise<Blob>,
  writeFile: (item: T, file: Blob, index: number, signal: AbortSignal) => Promise<void>,
) {
  signal.throwIfAborted()
  const group = new AbortController()
  const cancel = () => group.abort(signal.reason)
  signal.addEventListener('abort', cancel, { once: true })
  const queue: Promise<Blob | undefined>[] = []
  let next = 0
  function enqueue() {
    if (next >= items.length) return
    group.signal.throwIfAborted()
    const item = items[next++]!
    // Une erreur sur un fichier en avance doit aussi interrompre le premier.
    queue.push(fetchFile(item, group.signal).catch(error => {
      group.abort(error)
      return undefined
    }))
  }
  try {
    while (next < Math.min(items.length, 4)) enqueue()
    for (let i = 0; i < items.length; i++) {
      const file = await queue.shift()!
      group.signal.throwIfAborted()
      await writeFile(items[i]!, file!, i, group.signal)
      group.signal.throwIfAborted()
      enqueue()
    }
  } catch (error) {
    group.abort(error)
    throw group.signal.reason
  } finally {
    signal.removeEventListener('abort', cancel)
  }
}

/** Écarte les lots impossibles avant de télécharger le premier fichier.
 * Le ZIP classique n'utilise pas ZIP64. Sans écriture sur disque, limiter aussi
 * les données conservées en mémoire comme pour les archives audio.
 */
export function checkCatalogSize(items: readonly { bytes: number }[], toDisk: boolean) {
  const bytes = items.reduce((sum, item) => sum + item.bytes, 0)
  if (bytes >= 0xffffffff || (!toDisk && bytes > 512 * 1024 * 1024)) {
    throw new Error('Ce groupe est trop volumineux. Réduisez la sélection ou téléchargez les fichiers par thème.')
  }
}

/** Le compteur ne doit pas déclencher un rendu de la grille à chaque petit fichier. */
export function catalogProgress(total: number, update: (value: { done: number; total: number }) => void) {
  let last = -Infinity
  return (done: number) => {
    const now = performance.now()
    if (done === total || now - last >= 100) {
      last = now
      update({ done, total })
    }
  }
}
