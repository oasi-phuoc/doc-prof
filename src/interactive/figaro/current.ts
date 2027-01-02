import { createContext } from 'react'
import { domainsForAccount, readAccessAccount } from '@/access'
import { logisticsGameProfile, readSessionUser } from '@/fiches/session'
import type { SavedFiche } from '@/fiches/recipe'
import type { WorksheetCopy } from './worksheet'

// Un même réglage pour les raccourcis du générateur et de la bibliothèque.
// Les droits sur la fiche restent vérifiés au moment de préparer la copie.
export const figaroShortcutsEnabled = import.meta.env.VITE_FIGARO_PILOT !== 'false'

export const PlayCurrentContext = createContext<(() => void) | undefined>(undefined)

export function access() {
  const account = readAccessAccount()
  return { account, domains: domainsForAccount(account) }
}

export function sessionKey() {
  const account = readAccessAccount()
  const profile = account === 'log' ? logisticsGameProfile() : readSessionUser()?.id
  if (account === 'log' && !profile) return ''
  return JSON.stringify([account, profile, domainsForAccount(account)])
}

export type CurrentCopy = WorksheetCopy & { current: SavedFiche }
type Transfer = { scope: string; copy: CurrentCopy | WorksheetCopy }
let pending: Transfer | undefined

// A one-time, same-document transfer. No private material in the URL or the
// history entry of the game. A fresh load always opens the ordinary pilot.
export function openCurrent(copy: Transfer['copy']) {
  pending = { scope: sessionKey(), copy }
  try {
    window.history.pushState(null, '', '/interactif/figaro')
    window.dispatchEvent(new PopStateEvent('popstate'))
  } catch (error) {
    pending = undefined
    throw error
  }
}

export function currentCopy(scope: string) {
  return pending?.scope === scope ? pending.copy : undefined
}
export function clearCurrent() {
  pending = undefined
}
