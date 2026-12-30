import { domainsForAccount, readAccessAccount } from '@/access'
import { listFiches } from '@/fiches/api'
import { accessibleWorksheet } from './worksheet-access'
import { versionOf, type Reference } from './worksheet'

export function access() {
  const account = readAccessAccount()
  return { account, domains: domainsForAccount(account) }
}

export async function library() {
  const sheets = await listFiches()
  const current = access()
  return sheets.filter(sheet => accessibleWorksheet(current, sheet))
}

export async function currentSheet(reference: Pick<Reference, 'id' | 'version'>) {
  const sheet = (await library()).find(sheet => sheet.id === reference.id)
  if (!sheet) throw Error('Cette fiche n’est plus accessible.')
  return versionOf(sheet) === reference.version ? sheet : null
}
