import { readAccessAccount, resolveAccountFromPassword } from '@/access'
import { readAccessPassword } from '@/fiches/password'
import { readSessionUser } from '@/fiches/session'

export function resultsAccess(): 'server' | 'browser' | null {
  const account = readAccessAccount()
  if (account === 'admin') return 'server'
  const user = readSessionUser()
  if (user?.account === 'full' || user?.account === 'partial') return 'server'
  const password = readAccessPassword()
  return account === 'full' && password && resolveAccountFromPassword(password) === 'full' ? 'browser' : null
}

export function canManageResults() {
  return resultsAccess() !== null
}
