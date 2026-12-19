type ActivityResetButtonProps = {
  label: string
  onReset: () => void
  disabled?: boolean
  inline?: boolean
}

export function ActivityResetButton({ label, onReset, disabled, inline }: ActivityResetButtonProps) {
  return <button type="button" className="activity-reset" disabled={disabled}
    aria-label={label} title={label} onClick={onReset}>
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={inline ? 'M6 6l12 12M18 6L6 18' : 'M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1 7'} />
    </svg>
  </button>
}
