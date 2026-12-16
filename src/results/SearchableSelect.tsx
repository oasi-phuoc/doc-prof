import { useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { optionsFromChildren, positionSelectMenu, scrollSelectOption, type SelectOption } from '@/components/generator/SelectBox'

const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr-CH').trim()

export function SearchableSelect({ label, value, onChange, children, disabled, allowCustom, required, maxLength }: {
  label: string
  value: string | number
  onChange: (value: string) => void
  children: ReactNode
  disabled?: boolean
  allowCustom?: boolean
  required?: boolean
  maxLength?: number
}) {
  const listId = useId()
  const input = useRef<HTMLInputElement>(null)
  const menu = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeValue, setActiveValue] = useState<string>()
  const options = useMemo(() => optionsFromChildren(children), [children])
  const selected = options.find(option => option.value === String(value))
  const displayValue = allowCustom ? String(value) : selected?.label ?? options[0]?.label ?? ''
  const term = normalize(query)
  const visible = useMemo(() => options.filter(option => normalize(option.label).includes(term)), [options, term])
  const presented = open && !disabled && (!allowCustom || visible.length > 0)
  const available = visible.filter(option => !option.disabled)
  const active = available.find(option => option.value === activeValue) ?? available[0]
  const activeId = active ? `${listId}-${visible.indexOf(active)}` : undefined

  useLayoutEffect(() => {
    const field = input.current
    const list = menu.current
    if (!presented || !field || !list) return
    const viewport = window.visualViewport
    const place = () => positionSelectMenu(field, list, viewport)
    place()
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !field.contains(event.target) && !list.contains(event.target)) setOpen(false)
    }
    const onScroll = (event: Event) => {
      if (!(event.target instanceof Node) || !list.contains(event.target)) place()
    }
    document.addEventListener('pointerdown', onPointer)
    window.addEventListener('resize', place)
    window.addEventListener('scroll', onScroll, true)
    viewport?.addEventListener('resize', place)
    viewport?.addEventListener('scroll', place)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', onScroll, true)
      viewport?.removeEventListener('resize', place)
      viewport?.removeEventListener('scroll', place)
    }
  }, [presented, visible.length])

  useLayoutEffect(() => {
    const focused = activeId ? document.getElementById(activeId) : null
    if (presented && focused && menu.current) scrollSelectOption(focused, menu.current)
  }, [presented, activeId, visible])

  function openMenu(direction?: 'up' | 'down') {
    if (open) return
    setQuery('')
    const enabled = options.filter(option => !option.disabled)
    const fallback = direction === 'up' ? enabled.at(-1) : enabled[0]
    setActiveValue((selected?.disabled ? fallback : selected ?? fallback)?.value)
    setOpen(true)
  }

  function choose(option: SelectOption) {
    onChange(option.value)
    setOpen(false)
  }

  function navigate(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const down = event.key === 'ArrowDown'
      if (!presented) {
        openMenu(down ? 'down' : 'up')
        return
      }
      const index = active ? available.indexOf(active) : -1
      const next = down ? Math.min(available.length - 1, index + 1) : Math.max(0, index - 1)
      setActiveValue(available[next]?.value)
    } else if (presented && event.key === 'Enter') {
      if (active || !allowCustom) event.preventDefault()
      if (active) choose(active)
      else setOpen(false)
    } else if (presented && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      setOpen(false)
    }
  }

  return <span className={`select-box results-select${presented ? ' open' : ''}`}>
    <input ref={input} type="text" className="results-select-input" role="combobox"
      aria-label={label} aria-expanded={presented} aria-autocomplete="list" aria-controls={presented ? listId : undefined}
      aria-activedescendant={presented ? activeId : undefined} autoComplete="off" spellCheck={false}
      value={!allowCustom && presented ? query : displayValue} placeholder={presented ? 'Rechercher…' : undefined}
      disabled={disabled} required={required} maxLength={maxLength}
      onFocus={() => openMenu()} onClick={() => openMenu()} onBlur={() => setOpen(false)} onKeyDown={navigate}
      onChange={event => {
        const next = event.target.value
        setQuery(next)
        setActiveValue(undefined)
        setOpen(true)
        if (allowCustom) onChange(next)
      }} />
    {!disabled && <span className="select-caret" aria-hidden />}
    {presented && createPortal(<ul id={listId} ref={menu} className="select-menu results-select-menu no-print" data-empty={!visible.length || undefined}
      role="listbox" aria-label={label} onMouseDown={event => event.preventDefault()}>
      {visible.map((option, index) => <li key={option.value} role="presentation">
        <button type="button" id={`${listId}-${index}`} role="option" className="select-option"
          aria-selected={option === active} disabled={option.disabled} tabIndex={-1} onClick={() => choose(option)}>
          {option.label}
        </button>
      </li>)}
      {!visible.length && <li className="results-select-empty" role="presentation"><span role="status">Aucun choix correspondant</span></li>}
    </ul>, document.body)}
  </span>
}
