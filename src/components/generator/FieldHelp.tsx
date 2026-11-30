import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export function FieldHelp({ label, id, children }: { label: string; id?: string; children: ReactNode }) {
  const localId = useId()
  const description = id ?? localId
  const trigger = useRef<HTMLButtonElement>(null)
  const tooltip = useRef<HTMLSpanElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [position, setPosition] = useState<CSSProperties | null>(null)

  function cancel() {
    clearTimeout(timer.current)
  }

  function show() {
    cancel()
    const bounds = trigger.current?.closest('[data-control-help]')?.getBoundingClientRect() ?? trigger.current?.getBoundingClientRect()
    if (!bounds) return
    const width = Math.min(288, window.innerWidth - 16)
    const left = Math.max(8, Math.min(bounds.left, window.innerWidth - width - 8))
    const above = bounds.top - 14
    const below = window.innerHeight - bounds.bottom - 14
    setPosition(below >= 110 || below >= above
      ? { width, left, top: bounds.bottom + 6, maxHeight: Math.max(0, below) }
      : { width, left, bottom: window.innerHeight - bounds.top + 6, maxHeight: Math.max(0, above) })
  }

  function leave() {
    cancel()
    if (document.activeElement !== trigger.current) timer.current = setTimeout(() => setPosition(null), 150)
  }

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!position) return
    const close = () => {
      clearTimeout(timer.current)
      setPosition(null)
    }
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) close()
    }
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !trigger.current?.contains(event.target) && !tooltip.current?.contains(event.target)) close()
    }
    const scroll = (event: Event) => {
      if (!(event.target instanceof Node) || !tooltip.current?.contains(event.target)) close()
    }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', scroll, true)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', scroll, true)
    }
  }, [position])

  return <>
    <button
      ref={trigger}
      type="button"
      className="field-help-trigger no-print"
      aria-label={`Aide pour ${label}`}
      aria-describedby={description}
      onFocus={show}
      onClick={show}
      onBlur={() => { cancel(); setPosition(null) }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch') return
        cancel()
        timer.current = setTimeout(show, 600)
      }}
      onPointerLeave={leave}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        cancel()
        setPosition(null)
      }}
    >?</button>
    {typeof document !== 'undefined' && createPortal(
      <span ref={tooltip} id={description} role="tooltip" hidden={!position}
        className="field-help-popover no-print" style={position ?? undefined}
        onPointerEnter={cancel} onPointerLeave={leave}>
        {children}
      </span>,
      document.body,
    )}
  </>
}
