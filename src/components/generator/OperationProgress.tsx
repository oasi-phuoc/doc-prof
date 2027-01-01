import { useSyncExternalStore, type ComponentProps } from 'react'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import type { operationProgressStore } from './operation-progress-store'

type Props = Omit<ComponentProps<typeof OperationProgressDialog>, 'progress'> & {
  store: ReturnType<typeof operationProgressStore>
}

export function OperationProgress({ store, ...props }: Props) {
  const progress = useSyncExternalStore(store.subscribe, store.getSnapshot)
  return <OperationProgressDialog {...props} progress={progress} />
}
