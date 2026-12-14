import type { PreviewMode } from '@/math/types'
import type { WorksheetLocation } from '../sheet-items'
import type { LibreRevision } from './history'

export type LibreDraftSnapshot = {
  revision: LibreRevision
  libreMode: boolean
  previewMode?: PreviewMode
  sheetIndex: number
  sheetLocation?: WorksheetLocation
  blockIndex: number
  fields: Record<string, string>
  fiche: { id: string; name: string } | null
}

export type LibreDraft = {
  version: 1
  owner: string
  worksheet: string
  id: string
  parent: string | null
  modifiedAt: number
  snapshot: LibreDraftSnapshot
}

export type LibreDraftView = Pick<LibreDraftSnapshot, 'previewMode' | 'sheetIndex' | 'sheetLocation' | 'blockIndex'>

type WorksheetDrafts = {
  owner: string
  worksheet: string
  revisions: LibreDraft[]
}

type WorksheetDraftViews = {
  owner: string
  worksheet: string
  views: Record<string, LibreDraftView>
}

// Store the view under a separate key so navigation only reads and writes small records.
const draftViewKey = (worksheet: string) => `vue:${worksheet}`

function draftWithView(draft: LibreDraft, views: Record<string, LibreDraftView> | undefined): LibreDraft {
  const view = views?.[draft.id]
  if (!view) return draft
  const { previewMode, sheetIndex, sheetLocation, blockIndex } = view
  return { ...draft, snapshot: { ...draft.snapshot, previewMode, sheetIndex, sheetLocation, blockIndex } }
}

function openDrafts(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('doc-prof-mode-libre', 1)
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore('worksheets', { keyPath: ['owner', 'worksheet'] })
      store.createIndex('owner', 'owner')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error('Une autre fenêtre bloque le stockage du brouillon.'))
  })
}

export async function listLibreDrafts(owner: string): Promise<LibreDraft[]> {
  const db = await openDrafts()
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('worksheets', 'readonly')
      const query = tx.objectStore('worksheets').index('owner').getAll(IDBKeyRange.only(owner))
      query.onsuccess = () => {
        const rows = query.result as (WorksheetDrafts | WorksheetDraftViews)[]
        const views = new Map(rows.flatMap(row => 'views' in row ? [[row.worksheet, row.views] as const] : []))
        const drafts = rows.flatMap(row => 'revisions' in row ? row.revisions : [])
          .map(draft => draftWithView(draft, views.get(draftViewKey(draft.worksheet))))
        resolve(drafts.sort((a, b) => b.modifiedAt - a.modifiedAt))
      }
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    db.close()
  }
}

function updateDraftViews(store: IDBObjectStore, owner: string, worksheet: string,
  update: (views: Record<string, LibreDraftView>) => void,
) {
  const key = [owner, draftViewKey(worksheet)]
  const read = store.get(key)
  read.onsuccess = () => {
    const current = read.result as WorksheetDraftViews | undefined
    const views = current?.views ?? {}
    update(views)
    if (Object.keys(views).length) store.put({ owner, worksheet: key[1], views } satisfies WorksheetDraftViews)
    else if (current) store.delete(key)
  }
}

export async function writeLibreDraftView(draft: Pick<LibreDraft, 'id' | 'owner' | 'worksheet'>, view: LibreDraftView) {
  const db = await openDrafts()
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction('worksheets', 'readwrite')
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
      updateDraftViews(tx.objectStore('worksheets'), draft.owner, draft.worksheet, views => {
        views[draft.id] = view
      })
    })
  } finally {
    db.close()
  }
}

async function updateWorksheet(
  owner: string,
  worksheet: string,
  update: (revisions: LibreDraft[]) => LibreDraft[],
) {
  const db = await openDrafts()
  try {
    return await new Promise<LibreDraft[]>((resolve, reject) => {
      const tx = db.transaction('worksheets', 'readwrite')
      const store = tx.objectStore('worksheets')
      const key = [owner, worksheet]
      const request = store.get(key)
      let revisions: LibreDraft[] = []
      request.onsuccess = () => {
        try {
          const current = request.result as WorksheetDrafts | undefined
          revisions = update(current?.revisions ?? [])
          if (revisions.length) store.put({ owner, worksheet, revisions })
          else store.delete(key)
          const kept = new Set(revisions.map(({ id }) => id))
          updateDraftViews(store, owner, worksheet, views => {
            for (const id of Object.keys(views)) {
              if (!kept.has(id)) delete views[id]
            }
            revisions = revisions.map(draft => draftWithView(draft, views))
          })
        } catch (cause) {
          reject(cause)
          tx.abort()
        }
      }
      tx.oncomplete = () => resolve(revisions)
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    db.close()
  }
}

/** Replace the selected parent atomically. With a shared parent, the two writes leave two heads. */
export async function writeLibreDraft(draft: LibreDraft) {
  return updateWorksheet(draft.owner, draft.worksheet, (revisions) => [
    ...revisions.filter(({ id }) => id !== draft.parent && id !== draft.id),
    draft,
  ])
}

export function discardLibreDraft(draft: Pick<LibreDraft, 'owner' | 'worksheet' | 'id'>) {
  return updateWorksheet(draft.owner, draft.worksheet, (revisions) =>
    revisions.filter(({ id }) => id !== draft.id),
  )
}
