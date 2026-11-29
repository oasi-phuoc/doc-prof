export function TabRemoveButton({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      className="tab-remove"
      aria-label={label}
      title={label}
      onClick={(event) => {
        const button = event.currentTarget
        const panel = button.closest('aside')
        onRemove()
        requestAnimationFrame(() => {
          if (!button.isConnected && document.activeElement === document.body) {
            panel?.querySelector<HTMLButtonElement>('.page-tabs button[aria-pressed="true"]')?.focus()
          }
        })
      }}
    >
      ×
    </button>
  )
}
