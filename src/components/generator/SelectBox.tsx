import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'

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

export function SelectBox({
  label,
  value,
  description,
  multipleValues,
  children,
  onChange,
}: {
  label: string
  value?: string
  description?: string
  multipleValues?: readonly string[]
  children: ReactNode
  onChange: (value: string) => void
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

  useEffect(() => {
    if (!open) return
    const available = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
    const active = available.find((option) => option.getAttribute('aria-selected') === 'true')
    const initial = active ?? (openAt.current === 'last' ? available.at(-1) : available[0])
    initial?.focus()
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [open])

  function closeMenu() {
    trigger.current?.focus({ preventScroll: true })
    setOpen(false)
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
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
    options[next]?.focus()
  }

  return (
    <div className="select-shell" ref={rootRef} onKeyDown={navigate}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
      <span id={`${listId}-label`}>{label}</span>
      <div className={`select-box ${open ? 'open' : ''}`}>
        <button
          ref={trigger}
          type="button"
          className="select-control"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${label} · ${displayValue}`}
          aria-describedby={description ? `${listId}-description` : undefined}
          aria-controls={open ? listId : undefined}
          onClick={() => { openAt.current = 'first'; setOpen((current) => !current) }}
        >
          <span className="select-control-value">{displayValue}</span>
          <span className="select-caret" aria-hidden />
        </button>
        {open && (
          <ul ref={menu} className="select-menu" role="listbox" id={listId} aria-labelledby={`${listId}-label`}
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
                      onChange(option.value)
                      if (!multipleValues) closeMenu()
                    }}
                  >
                    {option.label}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {description && <small id={`${listId}-description`}>{description}</small>}
    </div>
  )
}
