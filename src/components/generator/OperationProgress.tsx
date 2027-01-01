import { useSyncExternalStore, type ComponentProps } from 'react'
import { OperationProgressDialog, type OperationProgress as Progress } from '@/components/OperationProgressDialog'

// Une notification par feuille produite. Seule la fenêtre de progression
// doit être recalculée pendant une génération ou un export de plusieurs pages.
export function operationProgressStore() {
  let current: Progress | null = null
  const listeners = new Set<() => void>()
  return {
    getSnapshot: () => current,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    publish(progress: Progress | null) {
      current = progress
      for (const listener of listeners) listener()
    },
  }
}

type Props = Omit<ComponentProps<typeof OperationProgressDialog>, 'progress'> & {
  store: ReturnType<typeof operationProgressStore>
}

export function OperationProgress({ store, ...props }: Props) {
  const progress = useSyncExternalStore(store.subscribe, store.getSnapshot)
  return <OperationProgressDialog {...props} progress={progress} />
}
