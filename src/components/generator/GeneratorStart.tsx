import { prepareDomains, prepareRecipe } from '@/banks/load'
import { useEffect, useState } from 'react'
import { domainsForAccount, initialGeneratorDomain, readAccessAccount } from '@/access'
import { LoadingScreen } from '../LoadingScreen'
import { shuffle } from '@/math/rng'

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
  const completed = () => report(Math.round(60 * ++done / (links.length + 1)))
  for (const link of links) link.addEventListener('load', completed, { once: true, signal: controller.signal })
  try {
    editor = (await module).GeneratorPage
    report(60)
  } finally {
    controller.abort()
  }
}

const messages = [
  'Le participe hésite encore…',
  'Le sujet cherche son verbe.',
  'On réveille les accents.',
  'Le futur arrive bientôt.',
  'Le passé est déjà parti.',
  'Le H reste muet.',
  'La virgule reprend son souffle.',
  'Le pluriel vient à deux.',
  'Le verbe sèche le cours.',
  'Le point final attend son tour.',
  'Le dictionnaire tourne la page.',
  'Les guillemets vont par deux.',
  'Le tréma compte ses deux points.',
  'Le nom retrouve son déterminant.',
  'La cédille se glisse sous le C.',
  'L’adjectif cherche le bon accord.',
  'Les lettres se mettent en rang.',
  'La majuscule ouvre la marche.',
  'Le point d’interrogation hésite.',
  'Le verbe change de temps.',
  'La gomme efface une petite faute.',
  'Les syllabes forment des mots.',
  'Les synonymes font connaissance.',
  'Le crayon taille sa mine.',
  'Les mots croisés se rencontrent.',
]

function LoadingMessage() {
  const [phrases] = useState(() => shuffle(Math.random, messages))
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex(previous => (previous + 1) % phrases.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [phrases])
  return <span aria-hidden="true">{phrases[index]}</span>
}

export function GeneratorStart({ onLogout }: { onLogout: () => void }) {
  const [percent, setPercent] = useState(progress)
  const [failed, setFailed] = useState(false)
  // App remonte ce composant si les droits de la session changent.
  const [initial] = useState(() => initialGeneratorDomain(domainsForAccount(readAccessAccount())))
  const [slow, setSlow] = useState(false)
  const [waiting, setWaiting] = useState({editor: !editor, banks: true})
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (ready) return
    let active = true
    let frame = 0
    const timer = window.setTimeout(() => setSlow(true), 12000)
    let banksProgress = 0
    const update = () => {
      if (active) setPercent(progress + banksProgress)
    }
    subscribers.add(update)
    // Préparer seulement la première matière et, le cas échéant, tous les
    // domaines de la fiche enregistrée. usePageNavigation gère les suivants.
    pending ??= openEditor().catch(error => {
      pending = undefined
      throw error
    })
    const loadEditor = pending.then(() => {
      if (active) setWaiting(current => ({ ...current, editor: false }))
    })
    const loadBanks = Promise.all([
      prepareDomains([initial], fraction => {
        banksProgress = Math.round(29 * fraction)
        update()
      }),
      prepareRecipe(history.state?.clairfleFiche?.recipe),
    ]).then(() => {
      banksProgress = 39
      update()
      if (active) setWaiting(current => ({ ...current, banks: false }))
    })
    Promise.all([loadEditor, loadBanks]).then(() => {
      window.clearTimeout(timer)
      if (active) setPercent(100)
      if (active) frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setReady(true))
      })
    }, error => {
      window.clearTimeout(timer)
      if (active) {
        console.error(error)
        setFailed(true)
      }
    })
    return () => {
      active = false
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      subscribers.delete(update)
    }
  }, [ready, initial])

  const Page = editor
  if (ready && Page) return <Page onLogout={onLogout}/>
  if (failed) return <main className="access-main"><section className="access-card">
    <h1>Le créateur de fiches n’a pas pu s’ouvrir.</h1>
    <p>Vérifiez votre connexion, puis relancez le chargement.</p>
    <button className="button" onClick={() => window.location.reload()}>Réessayer</button>
    <button className="text-link" onClick={onLogout}>Se déconnecter</button>
  </section></main>
  return <LoadingScreen title="Ouverture du créateur de fiches" progress={percent}
    description={<LoadingMessage/>}>
    <div className="cfl-opening-step">{waiting.editor ? 'Chargement de l’éditeur…'
      : waiting.banks ? 'Préparation des exercices…' : 'Affichage de la fiche…'}</div>
    {slow && percent < 100 && <div className="cfl-opening-recovery">
      <p>Le chargement prend plus de temps que prévu. Vous pouvez patienter ou réessayer.</p>
      <button className="button" onClick={() => window.location.reload()}>Réessayer</button>
      <button className="text-link" onClick={onLogout}>Se déconnecter</button>
    </div>}
  </LoadingScreen>
}
