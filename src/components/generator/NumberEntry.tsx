import { useState, type ChangeEvent, type ComponentProps } from 'react'

type NumberChange = Pick<ChangeEvent<HTMLInputElement>, 'target' | 'currentTarget'>
type NumberEntryProps = Omit<ComponentProps<'input'>, 'type' | 'onChange'> & {
  onChange?: (event: NumberChange) => void
}

export function NumberEntry({ value, onChange, onBlur, onKeyDown, ...props }: NumberEntryProps) {
  const [cleared, setCleared] = useState(false)

  return <input {...props} type="number" value={value === undefined ? undefined : cleared ? '' : value}
    onChange={event => {
      const input = event.currentTarget
      if (input.validity.badInput) return
      const empty = input.value === ''
      setCleared(empty)
      if (!empty) onChange?.(event)
    }}
    onBlur={event => {
      const input = event.currentTarget
      if (cleared && input.value === '' && !input.validity.badInput) {
        input.value = '1'
        onChange?.(event)
        setCleared(false)
      }
      onBlur?.(event)
    }}
    onKeyDown={event => {
      onKeyDown?.(event)
      if (cleared && event.key === 'Enter' && !event.defaultPrevented) {
        event.preventDefault()
        event.currentTarget.blur()
      }
    }} />
}
