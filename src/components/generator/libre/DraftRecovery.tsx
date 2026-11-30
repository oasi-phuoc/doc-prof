import { useId } from 'react'
import type { LibreDraft } from './drafts'

const date = new Intl.DateTimeFormat('fr-CH', { dateStyle: 'short', timeStyle: 'medium' })

export function DraftRecovery({ drafts, message, error, onResume, onDiscard }: {
  drafts: LibreDraft[]
  message: string
  error: string
  onResume: (draft: LibreDraft) => void
  onDiscard: (draft: LibreDraft) => void
}) {
  const listId = useId()
  if (!drafts.length && !message && !error) return null
  return (
    <div className="libre-drafts no-print">
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
      {drafts.length > 0 && (
        <details>
          <summary>Brouillons sur cet appareil</summary>
          <ul>
            {drafts.map((draft, index) => {
              const siblings = drafts.filter(({ worksheet }) => worksheet === draft.worksheet)
              const description = `${listId}-${index}`
              const { sheetIndex, blockIndex } = draft.snapshot ?? {}
              return (
                <li key={draft.id}>
                  <span id={description}>
                    {draft.snapshot?.fiche?.name || draft.snapshot?.revision?.pages?.[0]?.domain || 'Fiche sans nom'}
                    {siblings.length > 1 && ` · Révision ${siblings.indexOf(draft) + 1}`}
                    {' · '}{Number.isFinite(draft.modifiedAt) ? date.format(draft.modifiedAt) : 'Date inconnue'}
                    {Number.isSafeInteger(sheetIndex) && Number.isSafeInteger(blockIndex) &&
                      ` · Feuille ${sheetIndex + 1}, exercice ${blockIndex + 1}`}
                  </span>
                  <button type="button" aria-describedby={description} onClick={() => onResume(draft)}>Reprendre</button>
                  <button type="button" aria-describedby={description} onClick={() => onDiscard(draft)}>Abandonner</button>
                </li>
              )
            })}
          </ul>
        </details>
      )}
    </div>
  )
}
