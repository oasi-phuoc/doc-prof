import { useEffect, useRef, type ReactNode } from 'react'
import './exercise-picker.css'

export function ExercisePicker({ className, title, subtitle, step, search, onSearch, onClose, children }: {
  className: string
  title: string
  subtitle?: string
  step?: string
  search: string
  onSearch?: (value: string) => void
  onClose: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return <dialog ref={ref} className={'exercise-picker ' + className} onCancel={onClose} aria-labelledby="exercise-picker-title">
    <div className="exercise-picker-top">
      <div>
        {step && <small>{step}</small>}
        <h2 id="exercise-picker-title">{title}</h2>
        <p>{subtitle}</p>
      </div>
      {onSearch && <input type="search" value={search} onChange={e => onSearch(e.target.value)}
        placeholder="Rechercher une notion, un exercice…" aria-label="Rechercher une notion ou un exercice"/>}
      <button type="button" onClick={onClose} aria-label="Fermer">×</button>
    </div>
    {children}
  </dialog>
}
