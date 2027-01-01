import { prepareDomains } from '@/banks/load'
import { lazy, useEffect, useState } from 'react'
import './App.css'
import { GeneratorStart } from './components/generator/GeneratorStart'
import {
  clearAccessAccount,
  domainsForAccount,
  hasAccessCookie,
  writeAccessAccount,
  type AccessAccount,
} from '@/access'
import { logoutPersonal, readSessionUser, refreshSessionUser } from '@/fiches/session'
import { onlineLogistiquePath } from '@/logistique-online/model'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { AccessPage } from '@/components/generator/AccessPage'
import { Landing } from '@/components/generator/Landing'
import { navigateTo, resolveRoute } from '@/components/generator/routing'
import { PageLoader } from '@/components/PageLoader'

// A participant joins with a room code. Cards and public participants do
// not need the generator's full course banks.
const ClassroomClient = lazy(() => import('@/interactive/InteractiveApp'))
// An interactive worksheet can combine several domains.
const InteractiveApp = lazy(() => Promise.all([
  import('@/interactive/InteractiveApp'), prepareDomains(['soutien-fr', 'français', 'logistique-eva', 'acm', 'fle-a1', 'fle-a2', 'fle-b1']),
]).then(([module]) => module))

const FigaroPage = lazy(() => import('@/interactive/figaro/FigaroPage'))
const AccountsPage = lazy(() => import('@/components/generator/AccountsPage').then(module => ({ default: module.AccountsPage })))
const SavedFichesPage = lazy(() => import('@/components/generator/SavedFichesPage').then((module) => ({ default: module.SavedFichesPage })))
const ImageGalleryPage = lazy(() => import('@/gallery/ImageGalleryPage').then(module => ({ default: module.ImageGalleryPage })))
const AudioCatalogPage = lazy(() => import('@/audio-catalog/AudioCatalogPage').then(module => ({ default: module.AudioCatalogPage })))
const ResultsPage = lazy(() => Promise.all([import('@/results/ResultsPage'), prepareDomains(['tcf-csc'])]).then(([module]) => ({ default: module.ResultsPage })))
const OnlineTeacherPage = lazy(() => import('@/logistique-online/TeacherPage'))
const OnlineStudentPage = lazy(() => import('@/logistique-online/StudentPage'))

export default function App() {
  const [route, setRoute] = useState(resolveRoute)
  const [navigationRevision, setNavigationRevision] = useState(0)
  const [sessionUser, setSessionUser] = useState(readSessionUser)

  useEffect(() => {
    const sync = () => {
      setRoute(resolveRoute())
      setNavigationRevision(value => value + 1)
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  useEffect(() => {
    if (route === 'logistique-student' || route === 'access' || !readSessionUser()) return
    let current = true
    void refreshSessionUser().then(user => {
      if (!current) return
      setSessionUser(user)
      if (user) writeAccessAccount(user.account)
      else {
        clearAccessAccount()
        navigateTo('/acces')
        setRoute('access')
      }
    }).catch(() => undefined)
    return () => { current = false }
  }, [route, navigationRevision])

  const enter = (path: string, next: typeof route) => { navigateTo(path); setRoute(next) }
  const showGenerator = () => {
    const user = readSessionUser()
    if (user?.createFiches === false) {
      if (user.domains.includes(LOGISTIQUE_EVALUATION_DOMAIN)) enter(onlineLogistiquePath, 'logistique-online')
      else if (user.manageStudents) enter('/comptes', 'accounts')
      else enter('/fiches', 'fiches')
      return
    }
    enter('/generateur', 'generator')
  }

  const goAccess = () => {
    if (hasAccessCookie()) {
      showGenerator()
      return
    }
    navigateTo('/acces')
    setRoute('access')
  }

  const openAuthenticatedRoute = (account: AccessAccount) => {
    writeAccessAccount(account)
    setSessionUser(readSessionUser())
    const destination = new URLSearchParams(window.location.search).get('retour')
    if (destination === 'figaro') {
      enter('/interactif/figaro', 'interactive')
      return
    }
    if (destination === 'logistique-en-ligne') {
      enter(onlineLogistiquePath, 'logistique-online')
      return
    }
    if (destination === 'resultats') {
      navigateTo('/resultats')
      setRoute('results')
      return
    }
    if (destination === 'fiches') {
      navigateTo('/fiches')
      setRoute('fiches')
      return
    }
    if (destination === 'comptes') {
      enter('/comptes', 'accounts')
      return
    }
    showGenerator()
  }

  const logout = () => {
    clearAccessAccount()
    logoutPersonal()
    setSessionUser(null)
    navigateTo('/acces')
    setRoute('access')
  }

  const path = window.location.pathname.replace(/\/+$/, '')
  const interactiveTitle = path === '/interactif/cartes' ? 'Préparation des cartes' : path === '/interactif/diagnostic' ? 'Ouverture du diagnostic' : path.startsWith('/interactif/rejoindre') ? 'Ouverture de la compétition' : path.startsWith('/interactif/salle/') ? 'Ouverture de la salle' : 'Préparation du jeu'
  if (route === 'logistique-student') return <PageLoader key={route + navigationRevision} title="Mes évaluations" description="Chargement de l’espace élève…"><OnlineStudentPage /></PageLoader>
  if (route === 'logistique-online') return <PageLoader key={route + navigationRevision} title="Évaluations Logistique" description="Chargement des évaluations…"><OnlineTeacherPage onOpenGenerator={showGenerator} onLogout={logout} /></PageLoader>
  if (route === 'interactive' && (path === '/interactif/figaro' || path.startsWith('/interactif/figaro/'))) return <PageLoader key={route + navigationRevision} title="Ouverture de Figaro"><FigaroPage /></PageLoader>
  if (route === 'interactive' && (path === '/interactif/cartes' || /^\/interactif\/rejoindre(?:\/\d{6})?$/.test(path))) {
    return <PageLoader key={route + navigationRevision} title={interactiveTitle}><ClassroomClient /></PageLoader>
  }
  if (route === 'interactive') return <PageLoader key={route + navigationRevision} title={interactiveTitle} description="Votre séance arrive…"><InteractiveApp /></PageLoader>
  if (route === 'accounts') return <PageLoader key={route + navigationRevision} title="Comptes enseignants" description="Chargement des accès…"><AccountsPage onOpenGenerator={showGenerator} onLogout={logout}/></PageLoader>
  if (route === 'fiches') {
    return <PageLoader key={route + navigationRevision} title="Ouverture des fiches" description="Votre bibliothèque se prépare."><SavedFichesPage onOpenGenerator={showGenerator} onLogout={logout} /></PageLoader>
  }
  if (route === 'results') return <PageLoader key={route + navigationRevision} title="Résultats TCF et TCM" description="Chargement du dossier…"><ResultsPage onOpenGenerator={showGenerator} onLogout={logout} /></PageLoader>
  if (route === 'images') return <PageLoader key={route + navigationRevision} title="Ouverture de la galerie" description="Les images se préparent…"><ImageGalleryPage onOpenGenerator={showGenerator} /></PageLoader>
  if (route === 'audios') return <PageLoader key={route + navigationRevision} title="Ouverture du catalogue audio" description="Les pistes et leurs documents se préparent…"><AudioCatalogPage onOpenGenerator={showGenerator}/></PageLoader>
  if (route === 'generator') {
    const user = sessionUser
    if (user?.createFiches === false) return <main className="access-main"><section className="access-card">
      <h1>Votre espace enseignant</h1><p>Votre compte donne accès aux outils autorisés par l’administrateur.</p>
      {user.domains.includes(LOGISTIQUE_EVALUATION_DOMAIN) && <a className="text-link" href={onlineLogistiquePath}>Évaluations Logistique en ligne</a>}
      {user.manageStudents && <a className="text-link" href="/comptes">Comptes élèves</a>}
      <a className="text-link" href="/fiches">Catalogue des fiches</a>
      <button className="button" type="button" onClick={logout}>Se déconnecter</button>
    </section></main>
    if (user && domainsForAccount(user.account).length === 0) {
      return <main className="access-main">
        <section className="access-card">
          <h1>Aucun domaine attribué</h1>
          <p className="access-lead">Demandez à votre administrateur de vous attribuer un domaine, puis reconnectez-vous.</p>
          {user.manageStudents && <a className="text-link" href="/comptes">Comptes élèves</a>}
          <button className="button" type="button" onClick={logout}>Se déconnecter</button>
        </section>
      </main>
    }
    return <GeneratorStart key={[navigationRevision, user?.account, ...(user?.domains ?? [])].join(':')} onLogout={logout} />
  }
  if (route === 'access') return <AccessPage onSuccess={openAuthenticatedRoute} />
  return <Landing onCreate={goAccess} />
}
