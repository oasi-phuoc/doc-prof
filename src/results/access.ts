import { readAccessAccount } from '@/access'
import { readSessionUser } from '@/fiches/session'

export function canManageResults() {
  const account = readSessionUser()?.account
  return account === 'full' || account === 'partial' || account === 'admin' || readAccessAccount() === 'admin'
}

export function canOpenResults() {
  return canManageResults() || readAccessAccount() === 'full'
}
