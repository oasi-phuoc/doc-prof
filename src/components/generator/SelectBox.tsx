import {
  Children,
  isValidElement,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'

export type SelectOption = { value: string; label: string; disabled?: boolean }

export function optionsFromChildren(children: ReactNode): SelectOption[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child) || child.type !== 'option') return []
    const el = child as ReactElement<{ value?: string | number; children?: ReactNode; disabled?: boolean }>
    return [
      {
        value: String(el.props.value ?? ''),
        label: Children.toArray(el.props.children).join(''),
        disabled: Boolean(el.props.disabled),
      },
    ]
  })
}

export function scrollSelectOption(option: HTMLElement, menu: HTMLElement) {
  const bounds = option.getBoundingClientRect()
  const viewport = menu.getBoundingClientRect()
  if (bounds.top < viewport.top) menu.scrollTop -= viewport.top - bounds.top
  if (bounds.bottom > viewport.bottom) menu.scrollTop += bounds.bottom - viewport.bottom
}

function focusOption(option: HTMLButtonElement | undefined, menu: HTMLUListElement | null) {
  if (!option || !menu) return
  option.focus({ preventScroll: true })
  scrollSelectOption(option, menu)
}

export function positionSelectMenu(anchor: HTMLElement, list: HTMLElement, viewport?: VisualViewport | null) {
  const bounds = anchor.getBoundingClientRect()
  const gap = 6
  const margin = 8
  const top = viewport?.offsetTop ?? 0
  const start = viewport?.offsetLeft ?? 0
  const viewportWidth = viewport?.width ?? window.innerWidth
  const above = bounds.top - top - gap - margin
  const below = top + (viewport?.height ?? window.innerHeight) - bounds.bottom - gap - margin
  const width = Math.min(bounds.width, viewportWidth - 2 * margin)
  const left = Math.max(start + margin, Math.min(bounds.left, start + viewportWidth - width - margin))
  list.style.width = `${width}px`
  list.style.left = `${left}px`
  list.style.setProperty('--app-font-scale', getComputedStyle(anchor).getPropertyValue('--app-font-scale').trim() || '1')
  const height = Math.min(260, list.scrollHeight + 2)
  const opensAbove = below < height && above > below
  list.style.top = opensAbove ? 'auto' : `${bounds.bottom + gap}px`
  list.style.bottom = opensAbove ? `${window.innerHeight - bounds.top + gap}px` : 'auto'
  list.style.maxHeight = `${Math.max(0, Math.min(260, opensAbove ? above : below))}px`
}

export function SelectBox({
  label,
  value,
  disabled = false,
  description,
  multipleValues,
  children,
  onChange,
}: {
  label: string
  value?: string
  disabled?: boolean
  description?: string
  multipleValues?: readonly string[]
  children: ReactNode
  onChange?: (value: string) => void
}) {
  const options = useMemo(() => optionsFromChildren(children), [children])
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const openAt = useRef<'first' | 'last'>('first')
  const listId = useId()
  const selected = options.find((option) => option.value === value) ?? options[0]
  const displayValue = multipleValues
    ? `${multipleValues.length} sélectionné${multipleValues.length === 1 ? '' : 's'}`
    : selected?.label ?? '—'

  useLayoutEffect(() => {
    if (!open) return
    const button = trigger.current
    const list = menu.current
    if (!button || !list) return
    const placeMenu = () => positionSelectMenu(button, list)
    placeMenu()
    const available = Array.from(list.querySelectorAll<HTMLButtonElement>('button:not(:disabled)'))
    const active = available.find((option) => option.getAttribute('aria-selected') === 'true')
    const initial = active ?? (openAt.current === 'last' ? available.at(-1) : available[0])
    focusOption(initial, list)
    const onPointer = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Node && !rootRef.current?.contains(target) && !list.contains(target)) setOpen(false)
    }
    const onScroll = (event: Event) => {
      if (!(event.target instanceof Node) || !list.contains(event.target)) placeMenu()
    }
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('resize', placeMenu)
    window.addEventListener('scroll', onScroll, true)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('resize', placeMenu)
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [open])

  function closeMenu() {
    trigger.current?.focus({ preventScroll: true })
    setOpen(false)
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return
    const { key } = event
    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault()
        openAt.current = key === 'ArrowUp' ? 'last' : 'first'
        setOpen(true)
      }
      return
    }
    if (key === 'Escape' || key === 'Tab') {
      if (key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
      }
      closeMenu()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
    event.preventDefault()
    const options = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
    const at = options.indexOf(document.activeElement as HTMLButtonElement)
    const next = key === 'Home' ? 0 : key === 'End' ? options.length - 1
      : key === 'ArrowDown' ? Math.min(options.length - 1, at + 1) : Math.max(0, at - 1)
    focusOption(options[next], menu.current)
  }

  // Un choix imposé reste lisible, sans proposer de menu inutile.
  if (!multipleValues && options.length === 1 && selected?.value === value) {
    if (label === 'Variante') return null
    return <div className="select-shell activity-readonly-field">
      <span>{label}</span><strong>{displayValue}</strong>
      {description && <small className="muted">{description}</small>}
    </div>
  }
  return (
    <div className="select-shell" ref={rootRef} onKeyDown={navigate}
      onBlur={(event) => {
        const target = event.relatedTarget
        if (target && !event.currentTarget.contains(target) && !menu.current?.contains(target)) setOpen(false)
      }}>
      <span id={`${listId}-label`}>{label}</span>
      <div className={`select-box ${open ? 'open' : ''}`}>
        <button
          ref={trigger}
          type="button"
          disabled={disabled}
          className="select-control"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${label} · ${displayValue}`}
          aria-describedby={description ? `${listId}-description` : undefined}
          aria-controls={open ? listId : undefined}
          onClick={() => { openAt.current = 'first'; setOpen((current) => !current) }}
        >
          <span className="select-control-value">{displayValue}</span>
          {!disabled && <span className="select-caret" aria-hidden />}
        </button>
        {open && createPortal(
          <ul ref={menu} className="select-menu no-print" role="listbox" id={listId} aria-labelledby={`${listId}-label`}
            aria-multiselectable={multipleValues ? true : undefined}>
            {options.map((option) => {
              const checked = multipleValues ? multipleValues.includes(option.value) : option === selected
              return (
                <li key={option.value} role="presentation">
                  <button
                    type="button"
                    role="option"
                    className={`select-option ${checked ? 'selected' : ''}`}
                    aria-selected={checked}
                    tabIndex={-1}
                    disabled={option.disabled}
                    onClick={() => {
                      if (option.disabled) return
                      onChange?.(option.value)
                      if (!multipleValues) closeMenu()
                    }}
                  >
                    {option.label}
                  </button>
                </li>
              )
            })}
          </ul>,
          document.body,
        )}
      </div>
      {description && <small id={`${listId}-description`}>{description}</small>}
    </div>
  )
}
