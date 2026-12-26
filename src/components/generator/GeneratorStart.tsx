import { prepareDomains, prepareRecipe } from '@/banks/load'
import { useEffect, useState } from 'react'
import { ACTIVE_DOMAIN_OPTIONS, domainsForAccount, readAccessAccount } from '@/access'
import type { Domain } from '@/math/types'
import { LoadingScreen } from '../LoadingScreen'

type Editor = typeof import('./GeneratorPage')['GeneratorPage']
let editor: Editor | undefined
let pending: Promise<void> | undefined
let progress = 0
const subscribers = new Set<(value: number) => void>()

function report(value: number) {
  progress = value
  for (const notify of subscribers) notify(value)
}

// Vite inserts modulepreload and stylesheet links synchronously for a dynamic
// import. Track those resources only, without fetching a second copy. The
// import itself accounts for the final step (evaluation, also in dev).
async function openEditor() {
  const previous = new Set(document.querySelectorAll('link'))
  const module = import('./GeneratorPage')
  const links = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="modulepreload"],link[rel="stylesheet"]'))
    .filter(link => !previous.has(link))
  const controller = new AbortController()
  let done = 0
  const completed = () => report(Math.round(95 * ++done / (links.length + 1)))
  for (const link of links) link.addEventListener('load', completed, { once: true, signal: controller.signal })
  try {
    editor = (await module).GeneratorPage
    report(95)
  } finally {
    controller.abort()
  }
}

export function GeneratorStart({ onLogout }: { onLogout: () => void }) {
  const [percent, setPercent] = useState(progress)
  const [failed, setFailed] = useState(false)
  const [domain, setDomain] = useState<Domain>()
  const allowed = domainsForAccount(readAccessAccount())
  const initial = allowed.includes('algèbre') ? 'algèbre' : allowed[0] ?? 'algèbre'
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (ready) return
    let active = true
    let frame = 0
    subscribers.add(setPercent)
    pending ??= openEditor()
    Promise.all([pending, prepareDomains([initial, domain ?? initial]),
      prepareRecipe(history.state?.clairfleFiche?.recipe)]).then(() => {
      if (active) setPercent(100)
      if (active) frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setReady(true))
      })
    }, error => {
      if (active) {
        console.error(error)
        setFailed(true)
      }
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
      subscribers.delete(setPercent)
    }
  }, [ready, domain, initial])

  const Page = editor
  if (ready && Page) return <Page initialChoice={domain} onLogout={onLogout}/>
  if (failed) return <main className="access-main"><section className="access-card">
    <h1>Le créateur de fiches n’a pas pu s’ouvrir.</h1>
    <button className="button" onClick={() => window.location.reload()}>Réessayer</button>
  </section></main>
  const options = ACTIVE_DOMAIN_OPTIONS.filter(option => allowed.includes(option.id))
  return <LoadingScreen title="Ouverture du créateur de fiches" progress={percent}
    description={percent === 100 ? 'Le créateur est prêt.' : 'Préparation des outils de création…'}>
    {!history.state?.clairfleFiche && options.length > 1 && <label className="cfl-start-domain">
      Domaine
      <select disabled={percent === 100} value={domain ?? initial}
        onChange={event => setDomain(event.target.value as Domain)}>
        {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
      </select>
    </label>}
  </LoadingScreen>
}
