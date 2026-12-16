import { calculateGrades, MAX_RESULTS_BYTES, validResults, type Results, type ResultsSnapshot } from './model'

const storeName = 'results'
const fullKey = 'full'
const readError = 'Le dossier est indisponible dans ce navigateur.'
const saveError = 'Le dossier n’a pas pu être enregistré dans ce navigateur.'

function openResultsDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open('clairfle-results', 1)
    opening.onupgradeneeded = () => opening.result.createObjectStore(storeName)
    opening.onsuccess = () => resolve(opening.result)
    opening.onerror = () => reject(new Error(readError))
  })
}

export async function browserResults(change?: { revision: number; data: Results }): Promise<ResultsSnapshot> {
  if (change && !validResults(change.data)) throw new Error('Vérifiez les candidats, les barèmes et les points.')
  const data = change ? calculateGrades(change.data) : undefined
  if (data && new TextEncoder().encode(JSON.stringify(data)).length > MAX_RESULTS_BYTES) {
    throw new Error('Le dossier est trop volumineux.')
  }
  const db = await openResultsDatabase()
  try {
    return await new Promise<ResultsSnapshot>((resolve, reject) => {
      const transaction = db.transaction(storeName, change ? 'readwrite' : 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(fullKey)
      let snapshot: ResultsSnapshot
      transaction.oncomplete = () => resolve(snapshot)
      transaction.onabort = () => reject(new Error(change ? saveError : readError))
      request.onsuccess = () => {
        snapshot = request.result ?? { revision: 0, data: null }
        if (!change || !data) return
        if (snapshot.revision !== change.revision) {
          reject(new Error('Le dossier a été modifié dans une autre fenêtre. Rechargez les résultats avant de réessayer.'))
          transaction.abort()
          return
        }
        snapshot = { revision: change.revision + 1, data }
        store.put(snapshot, fullKey)
      }
    })
  } finally {
    db.close()
  }
}
