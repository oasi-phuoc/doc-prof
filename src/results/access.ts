import { readAccessAccount } from '@/access'
import { readSessionUser } from '@/fiches/session'

export function canManageResults() {
  if (readAccessAccount() === 'admin') return true
  const user = readSessionUser()
  return user?.account === 'full' || user?.account === 'partial' || user?.account === 'admin'
}
