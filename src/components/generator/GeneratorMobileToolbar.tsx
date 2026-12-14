import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { isWorksheetPageEntryActive, worksheetPageEntries } from './PageStructureTabs'
import type { WorksheetPage } from '@/math/types'
import './generator-mobile.css'

const mobileQuery = '(width < 900px)'
function subscribeToMobile(update: () => void) {
  const media = window.matchMedia(mobileQuery)
  media.addEventListener('change', update)
  return () => media.removeEventListener('change', update)
}
export function useGeneratorMobile() {
  return useSyncExternalStore(subscribeToMobile, () => window.matchMedia(mobileQuery).matches, () => false)
}

export function GeneratorActionsMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  function openMenu() {
    menu.current?.showModal()
    setOpen(true)
  }

  useEffect(() => {
    const dialog = menu.current
    if (!dialog) return
    function closeAfterAction(event: MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      // Un retrait peut avoir déjà démonté son bouton au moment où le clic atteint le dialogue.
      const path = event.composedPath()
      const action = path.some((node) => node instanceof Element && node.matches('button:not(:disabled), a[href]'))
      const inBody = path.some((node) => node instanceof Element && node.classList.contains('generator-mobile-menu-body'))
      if (event.target === dialog || action && inBody) queueMicrotask(() => dialog?.close())
    }
    // Les boutons de fichier et de structure peuvent être rendus par un portail React.
    dialog.addEventListener('click', closeAfterAction)
    return () => dialog.removeEventListener('click', closeAfterAction)
  }, [])

  return (
    <>
      <button className="generator-mobile-menu-button" type="button" onClick={openMenu}
        aria-expanded={open} aria-haspopup="dialog" aria-controls="generator-actions-menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        Actions
      </button>
      <dialog ref={menu} id="generator-actions-menu" className="generator-mobile-menu no-print"
        aria-labelledby="generator-actions-title" onClose={() => setOpen(false)}>
        <div className="generator-mobile-menu-head">
          <h2 id="generator-actions-title">Actions de la fiche</h2>
          <button type="button" autoFocus className="side-tool-close" aria-label="Fermer les actions" onClick={() => menu.current?.close()}>×</button>
        </div>
        <div className="generator-mobile-menu-body">{children}</div>
      </dialog>
    </>
  )
}

export function GeneratorMobileToolbar({
  view, onView, worksheets, sheetIndex, onPage, feedbackRef, children,
}: {
  view: 'editor' | 'preview'
  onView: (view: 'editor' | 'preview') => void
  worksheets: WorksheetPage[]
  sheetIndex: number
  onPage: (index: number) => void
  feedbackRef: (element: HTMLDivElement | null) => void
  children: ReactNode
}) {
  const entries = worksheetPageEntries(worksheets)
  const activeConfig = worksheets[sheetIndex]?.configIndex ?? sheetIndex
  return (
    <>
      <div className="generator-mobile-toolbar no-print">
        <div className="libre-mobile-switch mode-toggle is-2" role="group" aria-label="Vue du générateur">
          <button type="button" className={view === 'preview' ? 'active' : undefined} aria-pressed={view === 'preview'}
            aria-controls="activity-preview" onClick={() => onView('preview')}>Aperçu</button>
          <button type="button" className={view === 'editor' ? 'active' : undefined} aria-pressed={view === 'editor'}
            aria-controls="activity-editor" onClick={() => onView('editor')}>Édition</button>
        </div>
        <GeneratorActionsMenu>{children}</GeneratorActionsMenu>
      </div>
      {entries.length > 1 && <div className="generator-mobile-page no-print">
        <label htmlFor="generator-mobile-page">Page de la fiche</label>
        <select id="generator-mobile-page" value={entries.find(entry => isWorksheetPageEntryActive(entry, sheetIndex, activeConfig))?.index ?? entries[0]!.index}
          onChange={(event) => onPage(Number(event.target.value))}>
          {entries.map(({ index, label, title }) => (
            <option key={index} value={index}>{title ? `${label} · ${title}` : label}</option>
          ))}
        </select>
      </div>}
      <div className="worksheet-pdf-feedback generator-mobile-feedback no-print" ref={feedbackRef} />
    </>
  )
}
