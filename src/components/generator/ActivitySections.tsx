import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const sections = [
  { id: 'exercise', label: 'Exercice', path: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1' },
  { id: 'content', label: 'Contenu', path: 'M14 5l5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15z' },
  { id: 'layout', label: 'Options spéciales', path: 'M3 6h4m4 0h10M3 18h10m4 0h4M7 3v6h4V3zM13 15v6h4v-6z' },
] as const
export type ActivitySection = typeof sections[number]['id']

export function ActivitySections({ current, onSelect }: {
  current: ActivitySection
  onSelect: (section: ActivitySection) => void
}) {
  return <div className="activity-sections" role="tablist" aria-label="Réglages de l’activité">
    {sections.map(({ id, label, path }, index) =>
      <button key={id} id={`tab-${id}`} type="button" role="tab" aria-controls={`activity-${id}`}
        aria-selected={current === id} tabIndex={current === id ? 0 : -1} onClick={() => onSelect(id)}
        onKeyDown={event => {
          const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: sections.length - 1 }[event.key]
          if (next == null) return
          event.preventDefault()
          const tab = sections[(next + sections.length) % sections.length]!
          onSelect(tab.id)
          document.getElementById(`tab-${tab.id}`)?.focus({ preventScroll: true })
        }}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
        {label}
      </button>)}
  </div>
}

// Les contrôles métier restent près de leurs règles, mais dans la même rubrique à l’écran.
const LayoutFieldsTarget = createContext<HTMLDivElement | null | undefined>(undefined)

export function LayoutFieldsProvider({ target, children }: { target: HTMLDivElement | null; children: ReactNode }) {
  return <LayoutFieldsTarget.Provider value={target}>{children}</LayoutFieldsTarget.Provider>
}

export function LayoutFields({ children }: { children: ReactNode }) {
  const target = useContext(LayoutFieldsTarget)
  if (target === undefined) return children
  return target && createPortal(children, target)
}
