import { lazy, Suspense, useEffect, useState } from 'react'
import './App.css'
import {
  clearAccessAccount,
  domainsForAccount,
  hasAccessCookie,
  readAccessAccount,
  writeAccessAccount,
  type AccessAccount,
} from '@/access'
import { logoutPersonal } from '@/fiches/session'
import { AccessPage } from '@/components/generator/AccessPage'
import { Landing } from '@/components/generator/Landing'
import { navigateTo, resolveRoute } from '@/components/generator/routing'
import { LoadingScreen } from '@/components/LoadingScreen'

const InteractiveApp = lazy(() => import('@/interactive/InteractiveApp'))
const GeneratorPage = lazy(() => import('@/components/generator/GeneratorPage').then((module) => ({ default: module.GeneratorPage })))
const AccountsPage = lazy(() => import('@/components/generator/AccountsPage').then(module => ({ default: module.AccountsPage })))
const SavedFichesPage = lazy(() => import('@/components/generator/SavedFichesPage').then((module) => ({ default: module.SavedFichesPage })))
const ImageGalleryPage = lazy(() => import('@/gallery/ImageGalleryPage').then(module => ({ default: module.ImageGalleryPage })))
const AudioCatalogPage = lazy(() => import('@/audio-catalog/AudioCatalogPage').then(module => ({ default: module.AudioCatalogPage })))

export default function App() {
  const [route, setRoute] = useState(resolveRoute)
  const [navigationRevision, setNavigationRevision] = useState(0)

  useEffect(() => {
    const sync = () => {
      setRoute(resolveRoute())
      setNavigationRevision(value => value + 1)
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const goAccess = () => {
    if (hasAccessCookie()) {
      navigateTo('/generateur')
      setRoute('generator')
      return
    }
    navigateTo('/acces')
    setRoute('access')
  }

  const openGenerator = (account: AccessAccount) => {
    writeAccessAccount(account)
    navigateTo('/generateur')
    setRoute('generator')
  }

  const showGenerator = () => {
    navigateTo('/generateur')
    setRoute('generator')
  }

  const logout = () => {
    clearAccessAccount()
    logoutPersonal()
    navigateTo('/acces')
    setRoute('access')
  }

  const path = window.location.pathname.replace(/\/+$/, '')
  const interactiveTitle = path === '/interactif/cartes' ? 'Préparation des cartes' : path === '/interactif/diagnostic' ? 'Ouverture du diagnostic' : path.startsWith('/interactif/rejoindre') ? 'Ouverture de la compétition' : path.startsWith('/interactif/salle/') ? 'Ouverture de la salle' : 'Préparation du jeu'
  if (route === 'interactive') return <Suspense fallback={<LoadingScreen title={interactiveTitle} description="Votre séance arrive…" />}><InteractiveApp key={navigationRevision} /></Suspense>
  if (route === 'accounts') return <Suspense fallback={<LoadingScreen title="Comptes enseignants" description="Chargement des accès…"/>}><AccountsPage onOpenGenerator={showGenerator} onLogout={logout}/></Suspense>
  if (route === 'fiches') {
    return <Suspense fallback={<LoadingScreen title="Ouverture des fiches" description="Votre bibliothèque se prépare." />}><SavedFichesPage onOpenGenerator={showGenerator} onLogout={logout} /></Suspense>
  }
  if (route === 'images') return <Suspense fallback={<LoadingScreen title="Ouverture de la galerie" description="Les images se préparent…" />}><ImageGalleryPage onOpenGenerator={showGenerator} /></Suspense>
  if (route === 'audios') return <Suspense fallback={<LoadingScreen title="Ouverture du catalogue audio" description="Les pistes et leurs documents se préparent…" />}><AudioCatalogPage onOpenGenerator={showGenerator}/></Suspense>
  if (route === 'generator') {
    if (domainsForAccount(readAccessAccount()).length === 0) return <main className="access-main">
      <section className="access-card">
        <h1>Aucun module attribué</h1>
        <p>Demandez à l’administrateur de vous donner accès à un module.</p>
        <button className="button" type="button" onClick={logout}>Se déconnecter</button>
      </section>
    </main>
    return <Suspense fallback={<LoadingScreen title="Ouverture du créateur de fiches" description="Votre espace de création arrive…" />}><GeneratorPage key={navigationRevision} onLogout={logout} /></Suspense>
  }
  if (route === 'access') return <AccessPage onSuccess={openGenerator} />
  return <Landing onCreate={goAccess} />
}
